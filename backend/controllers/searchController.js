const asyncHandler = require('../utils/asyncHandler')
const { ok, fail } = require('../utils/apiResponse')
const { searchWebsites } = require('../services/websiteSearchProvider')

// GET /api/search/websites?q=
exports.search = asyncHandler(async (req, res) => {
  const q = req.query.q || ''
  try {
    const results = await searchWebsites(q)
    return ok(res, results)
  } catch (err) {
    // The search provider being briefly unavailable shouldn't break URL
    // creation — the admin can still paste a URL manually.
    console.error('[search] provider error:', err.message)
    return fail(res, 'Website search is temporarily unavailable. You can still paste a URL manually.', 503)
  }
})
