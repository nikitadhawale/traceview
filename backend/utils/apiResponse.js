// Tiny helpers so every endpoint replies in the same shape:
// { success, data } or { success, message }.
exports.ok = (res, data, status = 200) => res.status(status).json({ success: true, data })
exports.fail = (res, message, status = 400) => res.status(status).json({ success: false, message })
