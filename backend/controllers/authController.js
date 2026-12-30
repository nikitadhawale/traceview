const bcrypt = require('bcryptjs')
const { z } = require('zod')
const User = require('../models/User')
const asyncHandler = require('../utils/asyncHandler')
const { ok, fail } = require('../utils/apiResponse')
const { signAccessToken, issueRefreshToken, verifyRefreshToken, revokeRefreshToken, cookieOptions } = require('../services/tokenService')

const registerSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Full name must be at least 2 characters.'),
    email: z.string().trim().email('Enter a valid email address.'),
    password: z.string().min(8, 'Password must be at least 8 characters.'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, { message: 'Passwords do not match.', path: ['confirmPassword'] })

const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(1, 'Password is required.'),
})

const setAuthCookies = async (res, userId) => {
  const accessToken = signAccessToken(userId)
  const refreshToken = await issueRefreshToken(userId)
  res.cookie('accessToken', accessToken, cookieOptions(15 * 60 * 1000))
  res.cookie('refreshToken', refreshToken, cookieOptions(7 * 24 * 60 * 60 * 1000))
}

const publicUser = (u) => ({ id: u._id, fullName: u.fullName, email: u.email, profilePicture: u.profilePicture })

// POST /api/auth/register
exports.register = asyncHandler(async (req, res) => {
  const parsed = registerSchema.safeParse(req.body)
  if (!parsed.success) return fail(res, parsed.error.issues[0].message)
  const { fullName, email, password } = parsed.data

  const existing = await User.findOne({ email })
  if (existing) return fail(res, 'An account with this email already exists.', 409)

  const hashed = await bcrypt.hash(password, 12)
  const user = await User.create({ fullName, email, password: hashed })
  return ok(res, { message: 'Account created. Please log in.', user: publicUser(user) }, 201)
})

// POST /api/auth/login
exports.login = asyncHandler(async (req, res) => {
  const parsed = loginSchema.safeParse(req.body)
  if (!parsed.success) return fail(res, parsed.error.issues[0].message)
  const { email, password } = parsed.data

  const user = await User.findOne({ email }).select('+password')
  if (!user) return fail(res, 'No account found with this email. Please register first.', 404)

  const matches = await bcrypt.compare(password, user.password)
  if (!matches) return fail(res, 'Incorrect email or password.', 401)

  await setAuthCookies(res, user._id.toString())
  return ok(res, { user: publicUser(user) })
})

// POST /api/auth/logout
exports.logout = asyncHandler(async (req, res) => {
  if (req.cookies?.refreshToken) await revokeRefreshToken(req.cookies.refreshToken)
  res.clearCookie('accessToken')
  res.clearCookie('refreshToken')
  return ok(res, { message: 'Logged out.' })
})

// POST /api/auth/refresh — silently issues a new access token using the refresh cookie
exports.refresh = asyncHandler(async (req, res) => {
  const raw = req.cookies?.refreshToken
  if (!raw) return fail(res, 'Not authenticated.', 401)
  const record = await verifyRefreshToken(raw)
  if (!record) return fail(res, 'Session expired. Please log in again.', 401)

  const accessToken = signAccessToken(record.userId.toString())
  res.cookie('accessToken', accessToken, cookieOptions(15 * 60 * 1000))
  return ok(res, { message: 'Session refreshed.' })
})

// GET /api/auth/me
exports.me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id)
  if (!user) return fail(res, 'User not found.', 404)
  return ok(res, { user: publicUser(user) })
})

const updateProfileSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters.'),
})

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required.'),
  newPassword: z.string().min(8, 'New password must be at least 8 characters.'),
})

// PUT /api/auth/profile
exports.updateProfile = asyncHandler(async (req, res) => {
  const parsed = updateProfileSchema.safeParse(req.body)
  if (!parsed.success) return fail(res, parsed.error.issues[0].message)

  const user = await User.findByIdAndUpdate(
    req.user.id,
    { fullName: parsed.data.fullName },
    { new: true }
  )
  if (!user) return fail(res, 'User not found.', 404)
  return ok(res, { message: 'Profile updated.', user: publicUser(user) })
})

// PUT /api/auth/password
exports.changePassword = asyncHandler(async (req, res) => {
  const parsed = changePasswordSchema.safeParse(req.body)
  if (!parsed.success) return fail(res, parsed.error.issues[0].message)

  const user = await User.findById(req.user.id).select('+password')
  if (!user) return fail(res, 'User not found.', 404)

  const matches = await bcrypt.compare(parsed.data.currentPassword, user.password)
  if (!matches) return fail(res, 'Current password is incorrect.', 401)

  user.password = await bcrypt.hash(parsed.data.newPassword, 12)
  await user.save()
  return ok(res, { message: 'Password updated successfully.' })
})
