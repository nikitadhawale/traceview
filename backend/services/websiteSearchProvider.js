const axios = require('axios')
const env = require('../config/env')

// Provider abstraction: swap what's inside searchWebsites() to change
// providers without touching the controller or frontend.
//
// Default: Clearbit Autocomplete API (free, no key needed for light use,
// rate-limited). Returns company name, domain and logo — good enough for
// "type a brand name, get a real domain" search.
//
// To switch providers later (e.g. a paid search API with more coverage),
// keep the same return shape: [{ name, domain, url, logo, description }]
async function searchWebsites(query) {
  if (!query || query.trim().length < 2) return []

  const { data } = await axios.get(env.search.baseUrl, {
    params: { query: query.trim() },
    headers: env.search.apiKey ? { Authorization: `Bearer ${env.search.apiKey}` } : {},
    timeout: 5000,
  })

  // Clearbit's response shape: [{ name, domain, logo }]
  return (Array.isArray(data) ? data : []).map((item) => ({
    name: item.name || item.domain,
    domain: item.domain,
    url: `https://${item.domain}`,
    logo: item.logo || '',
    description: '',
  }))
}

module.exports = { searchWebsites }
