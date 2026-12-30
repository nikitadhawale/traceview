const UAParser = require('ua-parser-js')

// Turns a raw User-Agent header into the fields the spec asks for.
// This reads only what the browser already volunteers in that header —
// no fingerprinting script runs on the visitor's device.
function parseUserAgent(uaString) {
  const parser = new UAParser(uaString || '')
  const browser = parser.getBrowser()
  const os = parser.getOS()
  const device = parser.getDevice()

  const deviceType =
    device.type === 'mobile' ? 'Mobile' : device.type === 'tablet' ? 'Tablet' : uaString ? 'Desktop' : 'Unknown'

  return {
    browser: browser.name || 'Unknown',
    browserVersion: browser.version || '',
    operatingSystem: os.name ? `${os.name}${os.version ? ' ' + os.version : ''}` : 'Unknown',
    deviceType,
  }
}

module.exports = parseUserAgent
