const jwt = require('jsonwebtoken')
const env = require('../config/env')

// Reads the access token from the HTTP-only cookie, verifies it, and
// attaches { id } to req.user. Every private route uses this.
function requireAuth(req, res, next) {
  const token = req.cookies?.accessToken
  if (!token) return res.status(401).json({ success: false, message: 'Please log in to continue.' })

  try {
    const payload = jwt.verify(token, env.jwt.accessSecret)
    req.user = { id: payload.sub }
    next()
  } catch {
    return res.status(401).json({ success: false, message: 'Your session has expired. Please log in again.' })
  }
}

module.exports = requireAuth
