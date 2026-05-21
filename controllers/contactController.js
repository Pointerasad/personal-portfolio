const Contact = require('../models/Contact')

// ─────────────────────────────────────────────
// POST /api/contact  — public
// Matches: sendContactAPI in frontend store.js
// ─────────────────────────────────────────────
const sendMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body

    // Validate
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required: name, email, subject, message',
      })
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email address' })
    }

    const contact = await Contact.create({ name, email, subject, message })

    res.status(201).json({
      success: true,
      message: 'Message sent successfully! I will get back to you soon.',
      data:    { _id: contact._id, createdAt: contact.createdAt },
    })
  } catch (error) {
    next(error)
  }
}

// ─────────────────────────────────────────────
// GET /api/contact  — admin only, all messages
// ─────────────────────────────────────────────
const getAllMessages = async (req, res, next) => {
  try {
    const filter = {}
    if (req.query.read === 'true')  filter.read = true
    if (req.query.read === 'false') filter.read = false

    const messages = await Contact.find(filter).sort({ createdAt: -1 })
    const unread   = await Contact.countDocuments({ read: false })

    res.status(200).json({
      success: true,
      count:   messages.length,
      unread,
      data:    messages,
    })
  } catch (error) {
    next(error)
  }
}

// ─────────────────────────────────────────────
// PUT /api/contact/:id/read  — admin, mark as read
// ─────────────────────────────────────────────
const markAsRead = async (req, res, next) => {
  try {
    const msg = await Contact.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    )
    if (!msg) return res.status(404).json({ success: false, message: 'Message not found' })

    res.status(200).json({ success: true, message: 'Marked as read', data: msg })
  } catch (error) {
    next(error)
  }
}

// ─────────────────────────────────────────────
// DELETE /api/contact/:id  — admin, delete message
// ─────────────────────────────────────────────
const deleteMessage = async (req, res, next) => {
  try {
    const msg = await Contact.findByIdAndDelete(req.params.id)
    if (!msg) return res.status(404).json({ success: false, message: 'Message not found' })

    res.status(200).json({ success: true, message: 'Message deleted' })
  } catch (error) {
    next(error)
  }
}

module.exports = { sendMessage, getAllMessages, markAsRead, deleteMessage }
