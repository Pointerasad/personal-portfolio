const multer = require('multer')
const path   = require('path')
const fs     = require('fs')

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, '..', 'uploads')
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true })

// Storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename:    (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e6)}`
    cb(null, `${unique}${path.extname(file.originalname)}`)
  },
})

// File filter — images only
const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|webp|gif/
  const extOk   = allowed.test(path.extname(file.originalname).toLowerCase())
  const mimeOk  = allowed.test(file.mimetype)
  if (extOk && mimeOk) return cb(null, true)
  cb(new Error('Only image files are allowed (jpeg, jpg, png, webp, gif)'))
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB max
})

module.exports = upload
