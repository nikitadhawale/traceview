const geoip = require('geoip-lite')

// Coarse, city-level location derived from the IP address — never stored
// alongside the raw IP, and never claimed to be GPS-accurate.
function approximateLocationFromIp(ip) {
  if (!ip) return { country: '', region: '', city: '' }
  const clean = ip.replace('::ffff:', '') // normalize IPv4-mapped IPv6 addresses
  const geo = geoip.lookup(clean)
  if (!geo) return { country: '', region: '', city: '' }
  return { country: geo.country || '', region: geo.region || '', city: geo.city || '' }
}

module.exports = { approximateLocationFromIp }
