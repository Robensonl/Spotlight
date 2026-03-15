'use strict'

require('dotenv').config()

const express = require('express')
const cors = require('cors')
const subscribeRouter = require('./routes/subscribe.cjs')

const app = express()
const PORT = process.env.PORT || 4000

// Allowed origins: local dev + deployed portfolio
const allowedOrigins = [
  'http://localhost:3000',
  'https://robenson-portlight.vercel.app',
  process.env.FRONTEND_URL,
].filter(Boolean)

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. curl, Postman) in dev
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true)
      } else {
        callback(new Error('Not allowed by CORS'))
      }
    },
    methods: ['POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  }),
)

app.use(express.json({ limit: '10kb' }))

// Routes
app.use('/api/subscribe', subscribeRouter)

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

// Global error handler
app.use((err, _req, res, _next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Internal server error' })
})

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`)
})

module.exports = app
