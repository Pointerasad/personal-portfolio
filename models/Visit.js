const mongoose = require('mongoose')

const visitSchema = new mongoose.Schema({
  ip: String,
  page: String,
  referrer: String,
  fullUrl: String,
  language: String,
  platform: String,
  screen: String,
  browserName: String,
  osName: String,
  deviceType: String,
  timezone: {
    type: String,
  },
},
  {timestamps: true}
)

module.exports = mongoose.model('Visit', visitSchema)