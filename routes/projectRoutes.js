const express = require('express')
const router  = express.Router()
const {
  getTopProjects,
  getAllProjects,
  getMyProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} = require('../controllers/projectController')
const { protect } = require('../middleware/auth')
const upload      = require('../middleware/upload')

// ── Public routes ──────────────────────────────
// GET /api/projects/top  — top 6 featured (used on homepage)
router.get('/top', getTopProjects)

// GET /api/projects/my   — my projects (auth required)
router.get('/my', protect, getMyProjects)

// GET /api/projects      — all published projects
router.get('/', getAllProjects)

// GET /api/projects/:id  — single project
router.get('/:id', getProjectById)

// ── Auth required routes ───────────────────────
// POST   /api/projects        — create project
router.post('/', protect, upload.single('image'), createProject)

// PUT    /api/projects/:id    — update project
router.put('/:id', protect, upload.single('image'), updateProject)

// DELETE /api/projects/:id   — delete project
router.delete('/:id', protect, deleteProject)

module.exports = router
