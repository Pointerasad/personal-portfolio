const express = require('express')
const router = express.Router()
const Visit = require('../models/Visit')
const UAParser = require("ua-parser-js");


router.post('/', async (req, res) => {
  try {
    const ip = req.headers['x-forwarded-for']?.split(',')[0] ||req.socket.remoteAddress
    const parser = new UAParser(req.headers["user-agent"]);
    const result = parser.getResult();

    const browserName = result.browser.name;
    const osName = result.os.name;
    const deviceType = result.device.type || "Desktop";  
    console.log("asad"+deviceType)

  await Visit.create({
    ip,
    referrer: req.body.referrer,
    fullUrl: req.body.fullUrl,
    page: req.body.page,
    referrer: req.body.referrer,
    language: req.body.language,
    platform: req.body.platform,
    screen: req.body.screen,
    browserName: browserName,
    osName: osName,
    deviceType: deviceType,
    timezone: req.body.timezone,
  })

    res.status(201).json({
      success: true,
      data: Visit,
      message: "asad-succeffuly tracked"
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