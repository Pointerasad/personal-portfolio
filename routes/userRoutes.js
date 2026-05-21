const express = require('express')
const router  = express.Router()
const { getProfile, updateProfile, changePassword } = require('../controllers/userController')
const { protect } = require('../middleware/auth')
const upload      = require('../middleware/upload')

// GET  /api/user/profile         — get my profile
router.get('/profile', protect, getProfile)

// PUT  /api/user/profile         — update profile (with optional avatar image)
router.put('/profile', protect, upload.single('avatar'), updateProfile)

// PUT  /api/user/change-password — change password
router.put('/change-password', protect, changePassword)

module.exports = router
