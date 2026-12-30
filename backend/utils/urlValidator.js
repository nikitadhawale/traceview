const { URL } = require('url')

// Private/loopback hosts that a destination URL must never resolve to.
// Blocking these by name prevents the tracking redirect from being used to
// probe the server's own internal network (a form of SSRF).
const BLOCKED_HOSTS = new Set(['localhost', '127.0.0.1', '0.0.0.0', '::1'])
const PRIVATE_IP_PATTERNS = [/^10\./, /^192\.168\./, /^172\.(1[6-9]|2\d|3[0-1])\./, /^169\.254\./]

function isSafeDestinationUrl(rawUrl) {
  let parsed
  try {
    parsed = new URL(rawUrl)
  } catch {
    return { valid: false, reason: 'That does not look like a valid URL.' }
  }
  if (!['http:', 'https:'].includes(parsed.protocol)) {
    return { valid: false, reason: 'Only http:// and https:// links can be tracked.' }
  }
  const host = parsed.hostname.toLowerCase()
  if (BLOCKED_HOSTS.has(host) || PRIVATE_IP_PATTERNS.some((re) => re.test(host))) {
    return { valid: false, reason: 'That destination is not allowed.' }
  }
  return { valid: true, url: parsed.toString() }
}

module.exports = { isSafeDestinationUrl }
