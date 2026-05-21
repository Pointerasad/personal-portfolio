const mongoose = require('mongoose')

const ProjectSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref:  'User',
      required: true,
    },
    title:      { type: String, required: [true, 'Title is required'], trim: true },
    short_desc: { type: String, required: [true, 'Short description is required'], trim: true },
    desc:       { type: String, required: [true, 'Description is required'] },
    image:      { type: String, default: '' },
    live_url:   { type: String, default: '' },
    github_url: { type: String, default: '' },
    tech_stack: [{ type: String, trim: true }],
    category:   {
      type: String,
      enum: ['Web', 'Mobile', 'Backend', 'Full Stack'],
      default: 'Web',
    },
    featured: { type: Boolean, default: false },
    status:   { type: String, enum: ['published', 'draft'], default: 'published' },
    order:    { type: Number, default: 0 },
  },
  { timestamps: true, versionKey: false }
)

// Index for faster queries
ProjectSchema.index({ status: 1, featured: -1, createdAt: -1 })
ProjectSchema.index({ user: 1, createdAt: -1 })

module.exports = mongoose.model('Project', ProjectSchema)
