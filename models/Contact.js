const mongoose = require('mongoose')

const ContactSchema = new mongoose.Schema(
  {
    name:    { type: String, required: [true, 'Name is required'], trim: true },
    email:   { type: String, required: [true, 'Email is required'], trim: true, lowercase: true },
    subject: { type: String, required: [true, 'Subject is required'], trim: true },
    message: { type: String, required: [true, 'Message is required'] },
    read:    { type: Boolean, default: false },
    replied: { type: Boolean, default: false },
  },
  { timestamps: true, versionKey: false }
)

module.exports = mongoose.model('Contact', ContactSchema)
