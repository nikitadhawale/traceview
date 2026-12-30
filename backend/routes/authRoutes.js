const express = require('express')
const auth = require('../controllers/authController')
const requireAuth = require('../middleware/auth')
const { authLimiter } = require('../middleware/rateLimiter')

const router = express.Router()
router.post('/register', authLimiter, auth.register)
router.post('/login', authLimiter, auth.login)
router.post('/logout', auth.logout)
router.post('/refresh', auth.refresh)
router.get('/me', requireAuth, auth.me)
router.put('/profile', requireAuth, auth.updateProfile)
router.put('/password', requireAuth, auth.changePassword)

module.exports = router
