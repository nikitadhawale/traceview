const express = require('express')
const perm = require('../controllers/permissionController')
const requireAuth = require('../middleware/auth')

const router = express.Router()
router.use(requireAuth)
router.post('/test-event', perm.logEvent)
router.get('/logs', perm.listEvents)

module.exports = router
