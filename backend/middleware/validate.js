// Validates req.body against a Zod schema. If it fails, responds with a
// 400 and the first readable error message instead of reaching the controller.
module.exports = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body)
  if (!result.success) {
    const message = result.error.issues[0]?.message || 'Invalid input.'
    return res.status(400).json({ success: false, message })
  }
  req.body = result.data
  next()
}
