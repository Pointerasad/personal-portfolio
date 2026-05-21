const User = require('../models/User')
const fs   = require('fs')
const path = require('path')

// ─────────────────────────────────────────────
// GET /api/user/profile  (auth)
// ─────────────────────────────────────────────
const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id)

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' })
    }

    res.status(200).json({ success: true, data: user })
  } catch (error) {
    next(error)
  }
}

// ─────────────────────────────────────────────
// PUT /api/user/profile  (auth)
// ─────────────────────────────────────────────
const updateProfile = async (req, res, next) => {
  try {
    const { name, bio, github, linkedin, twitter, location } = req.body

    const updateData = {}
    if (name     !== undefined) updateData.name     = name
    if (bio      !== undefined) updateData.bio      = bio
    if (github   !== undefined) updateData.github   = github
    if (linkedin !== undefined) updateData.linkedin = linkedin
    if (twitter  !== undefined) updateData.twitter  = twitter
    if (location !== undefined) updateData.location = location

    // Handle avatar upload
    if (req.file) {
      // Delete old avatar if it exists
      const existing = await User.findById(req.user._id)
      if (existing.avatar && existing.avatar.startsWith('/uploads/')) {
        const oldPath = path.join(__dirname, '..', existing.avatar)
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath)
      }
      updateData.avatar = `/uploads/${req.file.filename}`
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      updateData,
      { new: true, runValidators: true }
    )

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data:    user,
    })
  } catch (error) {
    next(error)
  }
}

// ─────────────────────────────────────────────
// PUT /api/user/change-password  (auth)
// ─────────────────────────────────────────────
const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current password and new password are required',
      })
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters',
      })
    }

    const user = await User.findById(req.user._id).select('+password')
    const isMatch = await user.matchPassword(currentPassword)

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect',
      })
    }

    user.password = newPassword
    await user.save()

    res.status(200).json({
      success: true,
      message: 'Password changed successfully',
    })
  } catch (error) {
    next(error)
  }
}

module.exports = { getProfile, updateProfile, changePassword }
