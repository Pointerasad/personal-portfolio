const express = require('express')
const router  = express.Router()
const { sendMessage, getAllMessages, markAsRead, deleteMessage } = require('../controllers/contactController')
const { protect, adminOnly } = require('../middleware/auth')

// POST   /api/contact           — send message (public)
router.post('/', sendMessage)

// GET    /api/contact           — all messages (admin only)
router.get('/', protect, adminOnly, getAllMessages)

// PUT    /api/contact/:id/read  — mark as read (admin only)
router.put('/:id/read', protect, adminOnly, markAsRead)

// DELETE /api/contact/:id      — delete message (admin only)
router.delete('/:id', protect, adminOnly, deleteMessage)

module.exports = router
