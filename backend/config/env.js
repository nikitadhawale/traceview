// Loads and validates environment variables once, so every other file can
// just `require('./config/env')` instead of reading process.env directly.
require('dotenv').config()

const required = ['MONGODB_URI', 'JWT_ACCESS_SECRET', 'JWT_REFRESH_SECRET']
const missing = required.filter((key) => !process.env[key])
if (missing.length && process.env.NODE_ENV !== 'test') {
  console.warn(`[config] Missing env vars: ${missing.join(', ')} — check your .env file against .env.example`)
}

module.exports = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  mongoUri: process.env.MONGODB_URI,
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET,
    refreshSecret: process.env.JWT_REFRESH_SECRET,
    accessExpires: process.env.JWT_ACCESS_EXPIRES || '15m',
    refreshExpires: process.env.JWT_REFRESH_EXPIRES || '7d',
  },
  search: {
    apiKey: process.env.WEBSITE_SEARCH_API_KEY || '',
    baseUrl: process.env.WEBSITE_SEARCH_API_BASE_URL || 'https://autocomplete.clearbit.com/v1/companies/suggest',
  },
  trackingBaseUrl: process.env.TRACKING_BASE_URL || 'http://localhost:5000',
}
