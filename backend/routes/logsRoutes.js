const express = require('express')
const logs = require('../controllers/logsController')
const requireAuth = require('../middleware/auth')

const router = express.Router()
router.use(requireAuth)
router.get('/export', logs.exportLogs) // before /:id so "export" isn't read as an id
router.get('/', logs.listLogs)
router.get('/:id', logs.getLog)

module.exports = router
