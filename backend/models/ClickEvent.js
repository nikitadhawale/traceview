const { Schema, model } = require('mongoose')

// One row per click on a tracking link. Only permitted, non-invasive
// metadata is stored — never raw IP addresses or anything from the
// destination site itself.
const clickEventSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    trackedUrlId: { type: Schema.Types.ObjectId, ref: 'TrackedUrl', required: true, index: true },
    trackingId: { type: String, required: true, index: true },
    anonymousVisitorId: { type: String, required: true, index: true },
    browser: { type: String, default: 'Unknown' },
    browserVersion: { type: String, default: '' },
    operatingSystem: { type: String, default: 'Unknown' },
    deviceType: { type: String, enum: ['Desktop', 'Mobile', 'Tablet', 'Unknown'], default: 'Unknown' },
    language: { type: String, default: '' },
    referrer: { type: String, default: '' },
    approximateLocation: {
      country: { type: String, default: '' },
      region: { type: String, default: '' },
      city: { type: String, default: '' },
    },
    redirectStatus: { type: String, enum: ['success', 'failed', 'inactive', 'invalid'], default: 'success' },
    timestamp: { type: Date, default: Date.now, index: true },
  },
  { timestamps: false }
)

module.exports = model('ClickEvent', clickEventSchema)
