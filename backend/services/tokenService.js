const jwt = require('jsonwebtoken')
const crypto = require('crypto')
const env = require('../config/env')
const RefreshToken = require('../models/RefreshToken')

const hash = (value) => crypto.createHash('sha256').update(value).digest('hex')

function signAccessToken(userId) {
  return jwt.sign({ sub: userId }, env.jwt.accessSecret, { expiresIn: env.jwt.accessExpires })
}

async function issueRefreshToken(userId) {
  const raw = crypto.randomBytes(48).toString('hex')
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
  await RefreshToken.create({ userId, tokenHash: hash(raw), expiresAt })
  return raw
}

async function verifyRefreshToken(raw) {
  const record = await RefreshToken.findOne({ tokenHash: hash(raw), revokedAt: null })
  if (!record || record.expiresAt < new Date()) return null
  return record
}

async function revokeRefreshToken(raw) {
  await RefreshToken.updateOne({ tokenHash: hash(raw) }, { revokedAt: new Date() })
}

const cookieOptions = (maxAgeMs) => ({
  httpOnly: true,
  secure: env.nodeEnv === 'production', // HTTPS only in production
  sameSite: 'lax',
  maxAge: maxAgeMs,
})

module.exports = { signAccessToken, issueRefreshToken, verifyRefreshToken, revokeRefreshToken, cookieOptions }
