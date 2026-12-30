const { z } = require('zod')
const TrackedUrl = require('../models/TrackedUrl')
const asyncHandler = require('../utils/asyncHandler')
const { ok, fail } = require('../utils/apiResponse')
const generateTrackingId = require('../utils/generateTrackingId')
const { isSafeDestinationUrl } = require('../utils/urlValidator')
const env = require('../config/env')

const createSchema = z.object({
  title: z.string().trim().max(150).optional().default(''),
  originalUrl: z.string().trim().min(1, 'A destination URL is required.'),
})

const withTrackingUrl = (doc) => ({
  ...doc.toObject(),
  trackingUrl: `${env.trackingBaseUrl}/track/${doc.trackingId}`,
})

// POST /api/urls
exports.createUrl = asyncHandler(async (req, res) => {
  const parsed = createSchema.safeParse(req.body)
  if (!parsed.success) return fail(res, parsed.error.issues[0].message)

  const check = isSafeDestinationUrl(parsed.data.originalUrl)
  if (!check.valid) return fail(res, check.reason)

  // Regenerate on the rare chance of a collision.
  let trackingId = generateTrackingId()
  while (await TrackedUrl.exists({ trackingId })) trackingId = generateTrackingId()

  const url = await TrackedUrl.create({
    userId: req.user.id,
    title: parsed.data.title,
    originalUrl: check.url,
    trackingId,
  })
  return ok(res, withTrackingUrl(url), 201)
})

// GET /api/urls  (supports ?search=&status=&page=&limit=&sort=)
exports.listUrls = asyncHandler(async (req, res) => {
  const { search = '', status, page = 1, limit = 10, sort = '-createdAt' } = req.query
  const query = { userId: req.user.id }
  if (search) query.$or = [{ title: new RegExp(search, 'i') }, { originalUrl: new RegExp(search, 'i') }]
  if (status === 'active') query.isActive = true
  if (status === 'inactive') query.isActive = false

  const skip = (Number(page) - 1) * Number(limit)
  const [items, total] = await Promise.all([
    TrackedUrl.find(query).sort(sort).skip(skip).limit(Number(limit)),
    TrackedUrl.countDocuments(query),
  ])
  return ok(res, { items: items.map(withTrackingUrl), total, page: Number(page), pages: Math.ceil(total / limit) || 1 })
})

// GET /api/urls/:id
exports.getUrl = asyncHandler(async (req, res) => {
  const url = await TrackedUrl.findOne({ _id: req.params.id, userId: req.user.id })
  if (!url) return fail(res, 'Tracked URL not found.', 404)
  return ok(res, withTrackingUrl(url))
})

// PUT /api/urls/:id
exports.updateUrl = asyncHandler(async (req, res) => {
  const parsed = createSchema.partial().safeParse(req.body)
  if (!parsed.success) return fail(res, parsed.error.issues[0].message)
  if (parsed.data.originalUrl) {
    const check = isSafeDestinationUrl(parsed.data.originalUrl)
    if (!check.valid) return fail(res, check.reason)
    parsed.data.originalUrl = check.url
  }
  const url = await TrackedUrl.findOneAndUpdate({ _id: req.params.id, userId: req.user.id }, parsed.data, { new: true })
  if (!url) return fail(res, 'Tracked URL not found.', 404)
  return ok(res, withTrackingUrl(url))
})

// PATCH /api/urls/:id/status
exports.toggleStatus = asyncHandler(async (req, res) => {
  const url = await TrackedUrl.findOne({ _id: req.params.id, userId: req.user.id })
  if (!url) return fail(res, 'Tracked URL not found.', 404)
  url.isActive = !url.isActive
  await url.save()
  return ok(res, withTrackingUrl(url))
})

// DELETE /api/urls/:id
exports.deleteUrl = asyncHandler(async (req, res) => {
  const result = await TrackedUrl.findOneAndDelete({ _id: req.params.id, userId: req.user.id })
  if (!result) return fail(res, 'Tracked URL not found.', 404)
  return ok(res, { message: 'Tracked URL deleted.' })
})
