// Centralized error handler. Any error passed to next(err) — or thrown
// inside an asyncHandler-wrapped route — ends up here.
function errorHandler(err, req, res, next) {
  console.error('[error]', err.message)
  const status = err.status || 500
  const message = status === 500 ? 'Something went wrong on our end. Please try again.' : err.message
  res.status(status).json({ success: false, message })
}

function notFound(req, res) {
  res.status(404).json({ success: false, message: 'That route does not exist.' })
}

module.exports = { errorHandler, notFound }
