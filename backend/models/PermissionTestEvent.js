const { Schema, model } = require('mongoose')

// Logs only that a permission test happened and its outcome — never the
// media/location content itself.
const permissionTestEventSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  permissionType: { type: String, enum: ['camera', 'microphone', 'location', 'screenShare'], required: true },
  permissionResult: { type: String, enum: ['granted', 'denied', 'error', 'dismissed'], required: true },
  testStatus: { type: String, enum: ['completed', 'stopped', 'failed'], default: 'completed' },
  timestamp: { type: Date, default: Date.now },
})

module.exports = model('PermissionTestEvent', permissionTestEventSchema)
