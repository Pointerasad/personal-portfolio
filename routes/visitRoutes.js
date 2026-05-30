const express = require('express')
const router = express.Router()
const Visit = require('../models/Visit')

router.post('/', async (req, res) => {
  try {
    const ip =
  req.headers['x-forwarded-for']?.split(',')[0] ||
  req.socket.remoteAddress

  await Visit.create({
    ip,
    userAgent: req.headers['user-agent'],
    referrer: req.body.referrer,
    path: req.body.path,
    currentUrl: req.body.currentUrl,
    language: req.body.language,
    platform: req.body.platform,
    screen: req.body.screen,
    timezone: req.body.timezone,
  })

    res.status(201).json({
      success: true,
      data: Visit,
    })
  } catch (error) {
    console.error(error)

    res.status(500).json({
      success: false,
      message: 'Tracking failed',
    })
  }
})

module.exports = router