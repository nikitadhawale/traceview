const { z } = require('zod')
const PermissionTestEvent = require('../models/PermissionTestEvent')
const asyncHandler = require('../utils/asyncHandler')
const { ok, fail } = require('../utils/apiResponse')

const eventSchema = z.object({
  permissionType: z.enum(['camera', 'microphone', 'location', 'screenShare']),
  permissionResult: z.enum(['granted', 'denied', 'error', 'dismissed']),
  testStatus: z.enum(['completed', 'stopped', 'failed']).optional().default('completed'),
})

// POST /api/permissions/test-event
// The frontend calls this only after the browser's own native permission
// dialog has been answered — never silently, and never with media content.
exports.logEvent = asyncHandler(async (req, res) => {
  const parsed = eventSchema.safeParse(req.body)
  if (!parsed.success) return fail(res, parsed.error.issues[0].message)
  const event = await PermissionTestEvent.create({ ...parsed.data, userId: req.user.id })
  return ok(res, event, 201)
})

// GET /api/permissions/logs
exports.listEvents = asyncHandler(async (req, res) => {
  const events = await PermissionTestEvent.find({ userId: req.user.id }).sort('-timestamp').limit(100)
  return ok(res, events)
})
