const express = require('express')
const { trackAndRedirect } = require('../controllers/trackController')

// Deliberately NOT behind requireAuth — this is the public link visitors click.
const router = express.Router()
router.get('/:trackingId', trackAndRedirect)

module.exports = router
