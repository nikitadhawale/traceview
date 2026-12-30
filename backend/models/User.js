const { Schema, model } = require('mongoose')

// A registered admin. Passwords are never stored in plain text — see the
// pre-save hook in services/auth logic (hashing happens in authController
// using bcryptjs directly, so the model itself just defines the shape).
const userSchema = new Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    password: { type: String, required: true, select: false }, // bcrypt hash; select:false hides it by default
    profilePicture: { type: String, default: '' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
)

module.exports = model('User', userSchema)
