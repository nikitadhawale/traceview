const express = require('express')
const helmet = require('helmet')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const morgan = require('morgan')

const env = require('./config/env')
const connectDB = require('./config/db')
const { apiLimiter } = require('./middleware/rateLimiter')
const { errorHandler, notFound } = require('./middleware/errorHandler')

const authRoutes = require('./routes/authRoutes')
const urlRoutes = require('./routes/urlRoutes')
const trackRoutes = require('./routes/trackRoutes')
const analyticsRoutes = require('./routes/analyticsRoutes')
const logsRoutes = require('./routes/logsRoutes')
const permissionRoutes = require('./routes/permissionRoutes')
const searchRoutes = require('./routes/searchRoutes')

const app = express()

// --- Security & core middleware ---
app.use(helmet())
app.use(cors({ origin: env.clientUrl, credentials: true })) // credentials:true is required for HTTP-only cookies
app.use(express.json({ limit: '10kb' }))
app.use(cookieParser())
if (env.nodeEnv !== 'production') app.use(morgan('dev'))

// --- Public redirect route (no /api prefix, no rate limit: real visitors use this) ---
app.use('/track', trackRoutes)

// --- API routes ---
app.use('/api', apiLimiter)
app.use('/api/auth', authRoutes)
app.use('/api/urls', urlRoutes)
app.use('/api/search', searchRoutes)
app.use('/api/analytics', analyticsRoutes)
app.use('/api/logs', logsRoutes)
app.use('/api/permissions', permissionRoutes)

app.get('/api/health', (req, res) => res.json({ success: true, message: 'TraceView API is running.' }))

app.use(notFound)
app.use(errorHandler)

connectDB().then(() => {
  app.listen(env.port, () => console.log(`[server] TraceView API listening on port ${env.port}`))
})
