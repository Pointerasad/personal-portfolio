const mongoose = require('mongoose')

const visitSchema = new mongoose.Schema({
  ip: String,
  userAgent: String,
  referrer: String,
  path: String,
  currentUrl: String,
  language: String,
  platform: String,
  screen: String,
  timezone: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

module.exports = mongoose.model('Visit', visitSchema)