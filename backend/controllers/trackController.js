const crypto = require('crypto')
const TrackedUrl = require('../models/TrackedUrl')
const ClickEvent = require('../models/ClickEvent')
const AnonymousVisitor = require('../models/AnonymousVisitor')
const asyncHandler = require('../utils/asyncHandler')
const parseUserAgent = require('../utils/parseUserAgent')
const { approximateLocationFromIp } = require('../utils/geoLookup')

const VISITOR_COOKIE = 'tv_vid'

// GET /track/:trackingId — the public redirect endpoint. No auth: anyone
// with the link can use it, same as clicking any shortened URL.
exports.trackAndRedirect = asyncHandler(async (req, res) => {
  const { trackingId } = req.params
  const url = await TrackedUrl.findOne({ trackingId })

  if (!url) return res.status(404).send('This tracking link does not exist.')
  if (!url.isActive) return res.status(410).send('This tracking link has been deactivated.')

  // Identify a repeat visitor with a random cookie — not a device fingerprint.
  let visitorId = req.cookies?.[VISITOR_COOKIE]
  let isNewVisitor = false
  if (!visitorId) {
    visitorId = crypto.randomBytes(16).toString('hex')
    isNewVisitor = true
    res.cookie(VISITOR_COOKIE, visitorId, { maxAge: 365 * 24 * 60 * 60 * 1000, httpOnly: true, sameSite: 'lax' })
  }

  const ua = parseUserAgent(req.headers['user-agent'])
  const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim()
  const location = approximateLocationFromIp(ip) // IP itself is never stored below

  await Promise.all([
    ClickEvent.create({
      userId: url.userId,
      trackedUrlId: url._id,
      trackingId: url.trackingId,
      anonymousVisitorId: visitorId,
      browser: ua.browser,
      browserVersion: ua.browserVersion,
      operatingSystem: ua.operatingSystem,
      deviceType: ua.deviceType,
      language: (req.headers['accept-language'] || '').split(',')[0] || '',
      referrer: req.headers['referer'] || '',
      approximateLocation: location,
      redirectStatus: 'success',
    }),
    AnonymousVisitor.findOneAndUpdate(
      { anonymousVisitorId: visitorId },
      { $set: { lastSeen: new Date() }, $inc: { totalVisits: 1 }, $setOnInsert: { firstSeen: new Date() } },
      { upsert: true }
    ),
    TrackedUrl.updateOne(
      { _id: url._id },
      { $inc: { totalClicks: 1, uniqueVisitors: isNewVisitor ? 1 : 0 } }
    ),
  ])

  return res.redirect(302, url.originalUrl)
})
