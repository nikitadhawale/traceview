const { Parser } = require('json2csv')
const ClickEvent = require('../models/ClickEvent')
const asyncHandler = require('../utils/asyncHandler')
const { ok, fail } = require('../utils/apiResponse')

function buildFilter(userId, q) {
  const filter = { userId }
  if (q.trackingId) filter.trackingId = q.trackingId
  if (q.browser) filter.browser = q.browser
  if (q.operatingSystem) filter.operatingSystem = new RegExp(q.operatingSystem, 'i')
  if (q.deviceType) filter.deviceType = q.deviceType
  if (q.from || q.to) {
    filter.timestamp = {}
    if (q.from) filter.timestamp.$gte = new Date(q.from)
    if (q.to) filter.timestamp.$lte = new Date(q.to)
  }
  return filter
}

// GET /api/logs
exports.listLogs = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20 } = req.query
  const filter = buildFilter(req.user.id, req.query)
  const skip = (Number(page) - 1) * Number(limit)
  const [items, total] = await Promise.all([
    ClickEvent.find(filter).sort('-timestamp').skip(skip).limit(Number(limit)),
    ClickEvent.countDocuments(filter),
  ])
  return ok(res, { items, total, page: Number(page), pages: Math.ceil(total / limit) || 1 })
})

// GET /api/logs/:id
exports.getLog = asyncHandler(async (req, res) => {
  const log = await ClickEvent.findOne({ _id: req.params.id, userId: req.user.id })
  if (!log) return fail(res, 'Log entry not found.', 404)
  return ok(res, log)
})

// GET /api/logs/export — CSV download of the current filter set
exports.exportLogs = asyncHandler(async (req, res) => {
  const filter = buildFilter(req.user.id, req.query)
  const logs = await ClickEvent.find(filter).sort('-timestamp').limit(5000).lean()
  const parser = new Parser({
    fields: ['timestamp', 'trackingId', 'browser', 'operatingSystem', 'deviceType', 'language', 'referrer', 'approximateLocation.country', 'approximateLocation.region', 'approximateLocation.city', 'redirectStatus'],
  })
  const csv = parser.parse(logs)
  res.header('Content-Type', 'text/csv')
  res.attachment('traceview-logs.csv')
  return res.send(csv)
})
