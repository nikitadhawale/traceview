const { Schema, model } = require('mongoose')

// Refresh tokens are stored hashed (never the raw token) so a database leak
// alone can't be used to mint new sessions. revokedAt lets us invalidate a
// token on logout without deleting the audit trail immediately.
const refreshTokenSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  tokenHash: { type: String, required: true, index: true },
  expiresAt: { type: Date, required: true },
  revokedAt: { type: Date, default: null },
})

module.exports = model('RefreshToken', refreshTokenSchema)
