const express      = require('express')
const cors         = require('cors')
const dotenv       = require('dotenv')
const path         = require('path')
const connectDB    = require('./config/db')
const errorHandler = require('./middleware/errorHandler')

// Load env vars
dotenv.config()

// Connect to MongoDB
connectDB()

const app = express()

// ── Core Middleware ─────────────────────────────
app.use(cors({
  origin:      process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
  methods:     ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// ── Serve Uploaded Files ────────────────────────
// Uploaded images are served at /uploads/filename.jpg
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// ── Request Logger (development) ───────────────
if (process.env.NODE_ENV === 'development') {
  app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`)
    next()
  })
}

// ── API Routes ──────────────────────────────────
app.use('/api/auth',     require('./routes/authRoutes'))
app.use('/api/user',     require('./routes/userRoutes'))
app.use('/api/projects', require('./routes/projectRoutes'))
app.use('/api/contact',  require('./routes/contactRoutes'))

// ── Health Check ────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Portfolio API is running ✅',
    version: '1.0.0',
    endpoints: {
      auth:     '/api/auth',
      user:     '/api/user',
      projects: '/api/projects',
      contact:  '/api/contact',
    },
  })
})

// ── 404 Handler ─────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  })
})

// ── Global Error Handler ────────────────────────
app.use(errorHandler)

// ── Start Server ────────────────────────────────
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log('\n─────────────────────────────────────────')
  console.log(`🚀  Server running in ${process.env.NODE_ENV || 'development'} mode`)
  console.log(`🌐  http://localhost:${PORT}`)
  console.log(`📁  Uploads: http://localhost:${PORT}/uploads`)
  console.log('─────────────────────────────────────────\n')
})
