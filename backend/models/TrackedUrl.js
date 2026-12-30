const { Schema, model } = require('mongoose')

const trackedUrlSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, trim: true, maxlength: 150, default: '' },
    originalUrl: { type: String, required: true },
    trackingId: { type: String, required: true, unique: true, index: true },
    isActive: { type: Boolean, default: true },
    totalClicks: { type: Number, default: 0 },     // denormalized counter, updated on each click
    uniqueVisitors: { type: Number, default: 0 },  // denormalized counter, updated on each new AnonymousVisitor
  },
  { timestamps: true }
)

module.exports = model('TrackedUrl', trackedUrlSchema)
