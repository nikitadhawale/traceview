const express = require('express')
const urls = require('../controllers/urlController')
const requireAuth = require('../middleware/auth')

const router = express.Router()
router.use(requireAuth) // every route below requires a logged-in user
router.post('/', urls.createUrl)
router.get('/', urls.listUrls)
router.get('/:id', urls.getUrl)
router.put('/:id', urls.updateUrl)
router.patch('/:id/status', urls.toggleStatus)
router.delete('/:id', urls.deleteUrl)

module.exports = router
