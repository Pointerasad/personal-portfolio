const Project = require('../models/Project')
const fs      = require('fs')
const path    = require('path')

// ─────────────────────────────────────────────
// GET /api/projects/top  — public, top 6 featured
// Matches: fetchTopProjects in frontend store.js
// ─────────────────────────────────────────────
const getTopProjects = async (req, res, next) => {
  try {
    const projects = await Project.find({ status: 'published', featured: true })
      .sort({ order: 1, createdAt: -1 })
      .limit(6)
      .populate('user', 'name avatar')

    res.status(200).json({
      success: true,
      count:   projects.length,
      data:    projects,
    })
  } catch (error) {
    next(error)
  }
}

// ─────────────────────────────────────────────
// GET /api/projects  — public, all published
// Matches: fetchAllProjects in frontend store.js
// Query params: ?category=Web
// ─────────────────────────────────────────────
const getAllProjects = async (req, res, next) => {
  try {
    const filter = { status: 'published' }

    if (req.query.category && req.query.category !== 'All') {
      filter.category = req.query.category
    }

    const projects = await Project.find(filter)
      .sort({ order: 1, createdAt: -1 })
      .populate('user', 'name avatar')

    res.status(200).json({
      success: true,
      count:   projects.length,
      data:    projects,
    })
  } catch (error) {
    next(error)
  }
}

// ─────────────────────────────────────────────
// GET /api/projects/my  — auth, owner's projects
// Matches: fetchMyProjects in frontend store.js
// ─────────────────────────────────────────────
const getMyProjects = async (req, res, next) => {
  try {
    const projects = await Project.find({ user: req.user._id })
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count:   projects.length,
      data:    projects,
    })
  } catch (error) {
    next(error)
  }
}

// ─────────────────────────────────────────────
// GET /api/projects/:id  — public, single project
// ─────────────────────────────────────────────
const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('user', 'name avatar email')

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' })
    }

    res.status(200).json({ success: true, data: project })
  } catch (error) {
    next(error)
  }
}

// ─────────────────────────────────────────────
// POST /api/projects  — auth, create project
// Matches: createProject in frontend store.js
// Accepts: multipart/form-data (image upload)
// ─────────────────────────────────────────────
const createProject = async (req, res, next) => {
  try {
    const {
      title, short_desc, desc, live_url, github_url,
      tech_stack, category, featured, status, order,
    } = req.body

    // Validate required fields
    if (!title || !short_desc || !desc) {
      return res.status(400).json({
        success: false,
        message: 'Title, short description, and description are required',
      })
    }

    // Parse tech_stack — frontend sends JSON string
    let parsedStack = []
    if (tech_stack) {
      try {
        parsedStack = JSON.parse(tech_stack)
      } catch {
        // Fallback: comma-separated string
        parsedStack = tech_stack.split(',').map(t => t.trim()).filter(Boolean)
      }
    }

    const projectData = {
      user:       req.user._id,
      title:      title.trim(),
      short_desc: short_desc.trim(),
      desc:       desc.trim(),
      live_url:   live_url   || '',
      github_url: github_url || '',
      tech_stack: parsedStack,
      category:   category   || 'Web',
      featured:   featured === 'true' || featured === true,
      status:     status     || 'published',
      order:      order      ? Number(order) : 0,
    }

    // Attach uploaded image path
    if (req.file) {
      projectData.image = `/uploads/${req.file.filename}`
    }

    const project = await Project.create(projectData)

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data:    project,
    })
  } catch (error) {
    next(error)
  }
}

// ─────────────────────────────────────────────
// PUT /api/projects/:id  — auth, update project
// Matches: updateProject in frontend store.js
// ─────────────────────────────────────────────
const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' })
    }

    // Owner check
    if (project.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this project',
      })
    }

    const {
      title, short_desc, desc, live_url, github_url,
      tech_stack, category, featured, status, order,
    } = req.body

    // Parse tech_stack
    let parsedStack = project.tech_stack
    if (tech_stack !== undefined) {
      try {
        parsedStack = JSON.parse(tech_stack)
      } catch {
        parsedStack = tech_stack.split(',').map(t => t.trim()).filter(Boolean)
      }
    }

    const updateData = {
      title:      title      ? title.trim()       : project.title,
      short_desc: short_desc ? short_desc.trim()  : project.short_desc,
      desc:       desc       ? desc.trim()         : project.desc,
      live_url:   live_url   !== undefined ? live_url   : project.live_url,
      github_url: github_url !== undefined ? github_url : project.github_url,
      tech_stack: parsedStack,
      category:   category   || project.category,
      featured:   featured !== undefined ? (featured === 'true' || featured === true) : project.featured,
      status:     status     || project.status,
      order:      order      !== undefined ? Number(order) : project.order,
    }

    // Handle new image upload
    if (req.file) {
      // Delete old image
      if (project.image && project.image.startsWith('/uploads/')) {
        const oldPath = path.join(__dirname, '..', project.image)
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath)
      }
      updateData.image = `/uploads/${req.file.filename}`
    }

    const updated = await Project.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    )

    res.status(200).json({
      success: true,
      message: 'Project updated successfully',
      data:    updated,
    })
  } catch (error) {
    next(error)
  }
}

// ─────────────────────────────────────────────
// DELETE /api/projects/:id  — auth, delete project
// Matches: deleteProject in frontend store.js
// ─────────────────────────────────────────────
const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' })
    }

    // Owner check
    if (project.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this project',
      })
    }

    // Delete image file from disk
    if (project.image && project.image.startsWith('/uploads/')) {
      const imgPath = path.join(__dirname, '..', project.image)
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath)
    }

    await project.deleteOne()

    res.status(200).json({
      success: true,
      message: 'Project deleted successfully',
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  getTopProjects,
  getAllProjects,
  getMyProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
}
