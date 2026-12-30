const ClickEvent = require('../models/ClickEvent')
const TrackedUrl = require('../models/TrackedUrl')
const asyncHandler = require('../utils/asyncHandler')
const { ok } = require('../utils/apiResponse')

// Turns ?range=7d|30d|90d|today or ?from=&to= into a concrete date filter.
function dateRange(query) {
  if (query.from || query.to) {
    return { $gte: query.from ? new Date(query.from) : new Date(0), $lte: query.to ? new Date(query.to) : new Date() }
  }
  const now = new Date()
  const days = { today: 0, '7d': 7, '30d': 30, '90d': 90 }[query.range] ?? 30
  const start = new Date(now)
  start.setDate(start.getDate() - days)
  start.setHours(0, 0, 0, 0)
  return { $gte: start, $lte: now }
}

// GET /api/analytics/overview
exports.overview = asyncHandler(async (req, res) => {
  const userId = req.user.id
  const todayStart = new Date(); todayStart.setHours(0, 0, 0, 0)

  const [totalClicks, totalUrls, activeUrls, todaysClicks, uniqueVisitorIds, returning] = await Promise.all([
    ClickEvent.countDocuments({ userId }),
    TrackedUrl.countDocuments({ userId }),
    TrackedUrl.countDocuments({ userId, isActive: true }),
    ClickEvent.countDocuments({ userId, timestamp: { $gte: todayStart } }),
    ClickEvent.distinct('anonymousVisitorId', { userId }),
    ClickEvent.aggregate([
      { $match: { userId: require('mongoose').Types.ObjectId.createFromHexString(userId) } },
      { $group: { _id: '$anonymousVisitorId', count: { $sum: 1 } } },
      { $match: { count: { $gt: 1 } } },
      { $count: 'returning' },
    ]),
  ])

  return ok(res, {
    totalClicks,
    uniqueVisitors: uniqueVisitorIds.length,
    totalTrackedUrls: totalUrls,
    activeTrackingUrls: activeUrls,
    todaysClicks,
    returningVisitors: returning[0]?.returning || 0,
  })
})

// GET /api/analytics/clicks — clicks + distinct visitors per day, for a line/area chart
exports.clicksOverTime = asyncHandler(async (req, res) => {
  const range = dateRange(req.query)
  const rows = await ClickEvent.aggregate([
    { $match: { userId: require('mongoose').Types.ObjectId.createFromHexString(req.user.id), timestamp: range } },
    { $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$timestamp' } },
        clicks: { $sum: 1 },
        visitors: { $addToSet: '$anonymousVisitorId' },
      } },
    { $project: { day: '$_id', clicks: 1, visitors: { $size: '$visitors' }, _id: 0 } },
    { $sort: { day: 1 } },
  ])
  return ok(res, rows)
})

// Shared shape-builder for the three breakdown endpoints below.
const breakdownBy = (field) => asyncHandler(async (req, res) => {
  const range = dateRange(req.query)
  const rows = await ClickEvent.aggregate([
    { $match: { userId: require('mongoose').Types.ObjectId.createFromHexString(req.user.id), timestamp: range } },
    { $group: { _id: `$${field}`, value: { $sum: 1 } } },
    { $project: { name: '$_id', value: 1, _id: 0 } },
    { $sort: { value: -1 } },
  ])
  return ok(res, rows)
})

// GET /api/analytics/browsers
exports.browsers = breakdownBy('browser')
// GET /api/analytics/devices
exports.devices = breakdownBy('deviceType')

// GET /api/analytics/locations
exports.locations = asyncHandler(async (req, res) => {
  const range = dateRange(req.query)
  const rows = await ClickEvent.aggregate([
    { $match: { userId: require('mongoose').Types.ObjectId.createFromHexString(req.user.id), timestamp: range } },
    { $group: { _id: '$approximateLocation.country', value: { $sum: 1 } } },
    { $project: { country: { $ifNull: ['$_id', 'Unknown'] }, value: 1, _id: 0 } },
    { $sort: { value: -1 } },
  ])
  return ok(res, rows)
})

// GET /api/analytics/top-urls
exports.topUrls = asyncHandler(async (req, res) => {
  const urls = await TrackedUrl.find({ userId: req.user.id }).sort('-totalClicks').limit(10)
  return ok(res, urls)
})
