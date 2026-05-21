/**
 * SEED SCRIPT — Run once to create your admin account
 *
 * Usage (from portfolio-backend folder):
 *   node utils/seed.js
 *   OR
 *   npm run seed
 */

require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt   = require('bcryptjs')
const User     = require('../models/User')

// ── Change these before running ──
const ADMIN = {
  name:     'Md. Asadul Islam Asad',
  email:    'asadoraclebd7@gmail.com',
  password: 'Asad@123456',           // change to a strong password
  role:     'admin',
  bio:      'Senior Software Engineer with 6+ years of experience in Java, Spring Boot, Microservices, and ReactJS.',
  location: 'Dhamrai, Dhaka, Bangladesh',
  linkedin: 'https://linkedin.com/in/md-asadul-islam-asad',
  github:   '',
  twitter:  '',
}

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✅ Connected to MongoDB\n')

    // Check if admin already exists
    const existing = await User.findOne({ email: ADMIN.email })
    if (existing) {
      console.log('⚠️  Admin account already exists:')
      console.log('   Email:', ADMIN.email)
      console.log('   Run the app and log in at /login\n')
      process.exit(0)
    }

    // Hash password and create user
    const hashed = await bcrypt.hash(ADMIN.password, 12)
    await User.create({ ...ADMIN, password: hashed })

    console.log('✅ Admin account created successfully!\n')
    console.log('   Name:     ', ADMIN.name)
    console.log('   Email:    ', ADMIN.email)
    console.log('   Password: ', ADMIN.password)
    console.log('\n→ Go to http://localhost:5173/login to sign in')
    console.log('→ IMPORTANT: Change your password after first login!\n')

    process.exit(0)
  } catch (err) {
    console.error('❌ Seed failed:', err.message)
    process.exit(1)
  }
}

seed()
