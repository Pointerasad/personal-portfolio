const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode
  let message    = err.message || 'Server error'

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    statusCode = 404
    message    = 'Resource not found (invalid ID)'
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    statusCode = 400
    const field = Object.keys(err.keyValue)[0]
    message    = `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    statusCode = 400
    message    = Object.values(err.errors).map(e => e.message).join(', ')
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError')  { statusCode = 401; message = 'Invalid token' }
  if (err.name === 'TokenExpiredError')  { statusCode = 401; message = 'Token expired' }

  // Multer file size error
  if (err.code === 'LIMIT_FILE_SIZE') { statusCode = 400; message = 'File too large. Max 5MB allowed.' }

  console.error(`[ERROR] ${statusCode} — ${message}`)
  if (process.env.NODE_ENV === 'development') console.error(err.stack)

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  })
}

module.exports = errorHandler
