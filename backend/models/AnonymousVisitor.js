const { Schema, model } = require('mongoose')

// A privacy-conscious repeat-visit estimator. anonymousVisitorId is a random
// token stored in a cookie on the visitor's device (see trackController) —
// NOT a fingerprint derived from device characteristics. If the cookie is
// cleared or a different device/browser is used, the visitor is counted
// again — this is an estimate, and the dashboard should say so.
const anonymousVisitorSchema = new Schema({
  anonymousVisitorId: { type: String, required: true, unique: true, index: true },
  firstSeen: { type: Date, default: Date.now },
  lastSeen: { type: Date, default: Date.now },
  totalVisits: { type: Number, default: 1 },
})

module.exports = model('AnonymousVisitor', anonymousVisitorSchema)
