const express = require('express')
const a = require('../controllers/analyticsController')
const requireAuth = require('../middleware/auth')

const router = express.Router()
router.use(requireAuth)
router.get('/overview', a.overview)
router.get('/clicks', a.clicksOverTime)
router.get('/browsers', a.browsers)
router.get('/devices', a.devices)
router.get('/locations', a.locations)
router.get('/top-urls', a.topUrls)

module.exports = router
