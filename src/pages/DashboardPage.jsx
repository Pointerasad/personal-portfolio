import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchProfile, updateProfile, logout,
  fetchMyProjects, createProject, updateProject, deleteProject,
} from '../store'

/* ── PROJECT FORM (create & edit) ── */
function ProjectForm({ initial, onSubmit, loading, onCancel }) {
  const empty = {
    title:'', short_desc:'', desc:'', live_url:'', github_url:'',
    tech_stack:'', category:'Web', featured:false, status:'published',
  }
  const [form, setForm] = useState(initial || empty)
  const [img,  setImg]  = useState(null)
  const [err,  setErr]  = useState('')

  const onChange = e => {
    const { name, value, type, checked } = e.target
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = e => {
    e.preventDefault()
    setErr('')
    if (!form.title || !form.short_desc || !form.desc) {
      return setErr('Title, short description, and description are required.')
    }
    const fd = new FormData()
    Object.entries(form).forEach(([k, v]) => {
      if (k === 'tech_stack') {
        fd.append(k, JSON.stringify(v.split(',').map(t => t.trim()).filter(Boolean)))
      } else {
        fd.append(k, v)
      }
    })
    if (img) fd.append('image', img)
    onSubmit(fd)
  }

  return (
    <form onSubmit={handleSubmit} className="proj-form">
      {err && (
        <div style={{ background:'rgba(192,64,64,0.08)', color:'var(--red)', border:'1px solid rgba(192,64,64,0.2)', borderRadius:'var(--radius-sm)', padding:'10px 14px', marginBottom:'16px', fontSize:'13px' }}>
          {err}
        </div>
      )}

      <div className="form-row2">
        <div className="form-group">
          <label className="form-label">Project title *</label>
          <input className="form-control" name="title" placeholder="My awesome project" value={form.title} onChange={onChange} />
        </div>
        <div className="form-group">
          <label className="form-label">Category</label>
          <select className="form-control" name="category" value={form.category} onChange={onChange}>
            {['Web','Mobile','Backend','Full Stack'].map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Short description * <span style={{color:'var(--text3)'}}>(shown on card)</span></label>
        <input className="form-control" name="short_desc" placeholder="One-line summary of the project" value={form.short_desc} onChange={onChange} />
      </div>

      <div className="form-group">
        <label className="form-label">Full description *</label>
        <textarea className="form-control" name="desc" rows={4} placeholder="Detailed description of what you built, how, and why..." value={form.desc} onChange={onChange} />
      </div>

      <div className="form-row2">
        <div className="form-group">
          <label className="form-label">Live URL</label>
          <input className="form-control" name="live_url" placeholder="https://myproject.vercel.app" value={form.live_url} onChange={onChange} />
        </div>
        <div className="form-group">
          <label className="form-label">GitHub URL</label>
          <input className="form-control" name="github_url" placeholder="https://github.com/username/repo" value={form.github_url} onChange={onChange} />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Tech stack <span style={{color:'var(--text3)'}}>(comma separated)</span></label>
        <input className="form-control" name="tech_stack" placeholder="React, Node.js, MongoDB, Stripe" value={form.tech_stack} onChange={onChange} />
      </div>

      <div className="form-row2">
        <div className="form-group">
          <label className="form-label">Project image</label>
          <input type="file" accept="image/*" className="form-control" onChange={e => setImg(e.target.files[0])} />
        </div>
        <div className="form-group">
          <label className="form-label">Status</label>
          <select className="form-control" name="status" value={form.status} onChange={onChange}>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      <div className="form-check">
        <input type="checkbox" id="featured" name="featured" checked={form.featured} onChange={onChange} />
        <label htmlFor="featured">Mark as featured <span style={{color:'var(--text3)'}}>(shows on homepage top 6)</span></label>
      </div>

      <div className="form-actions">
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? 'Saving...' : (initial ? '✓ Update project' : '✓ Publish project')}
        </button>
        {onCancel && (
          <button className="btn btn-outline" type="button" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  )
}

/* ── MINI PROJECT CARD (dashboard) ── */
function DashProjectCard({ project, onEdit, onDelete }) {
  const { _id, title, short_desc, tech_stack, status, image } = project
  return (
    <div className="proj-card-wrap">
      <div className="proj-card-thumb" style={{ background: image ? 'transparent' : 'var(--bg3)' }}>
        {image
          ? <img src={image} alt={title} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
          : '💻'
        }
      </div>
      <div className="proj-card-body">
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'4px' }}>
          <div className="proj-card-title">{title}</div>
          <span className={status === 'published' ? 'badge-pub' : 'badge-draft'}>{status}</span>
        </div>
        <div className="proj-card-desc">{short_desc}</div>
        <div className="proj-card-tags">
          {tech_stack?.slice(0,3).map(t => <span key={t} className="tag">{t}</span>)}
        </div>
        <div className="proj-card-actions">
          <button className="btn btn-outline btn-sm" onClick={() => onEdit(project)} style={{flex:1}}>✎ Edit</button>
          <button className="btn btn-danger btn-sm"  onClick={() => onDelete(_id)}  style={{flex:1}}>🗑 Delete</button>
        </div>
      </div>
    </div>
  )
}

/* ── DASHBOARD PAGE ── */
const TABS = ['My Projects', 'Add Project', 'Profile']

export default function DashboardPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user, token } = useSelector(s => s.auth)
  const { my, loading: projLoading } = useSelector(s => s.projects)

  const [tab,      setTab]      = useState('My Projects')
  const [editing,  setEditing]  = useState(null)
  const [profForm, setProfForm] = useState({ name:'', bio:'', github:'', linkedin:'', twitter:'', location:'' })
  const [profMsg,  setProfMsg]  = useState('')
  const [passForm, setPassForm] = useState({ currentPassword:'', newPassword:'', confirm:'' })
  const [passMsg,  setPassMsg]  = useState('')
  const [projMsg,  setProjMsg]  = useState('')

  /* Redirect if not logged in */
  useEffect(() => { if (!token) navigate('/login') }, [token, navigate])

  /* Load data on mount */
  useEffect(() => {
    if (token) {
      dispatch(fetchProfile())
      dispatch(fetchMyProjects())
    }
  }, [token, dispatch])

  /* Sync profile form when user loads */
  useEffect(() => {
    if (user) {
      setProfForm({
        name:     user.name     || '',
        bio:      user.bio      || '',
        github:   user.github   || '',
        linkedin: user.linkedin || '',
        twitter:  user.twitter  || '',
        location: user.location || '',
      })
    }
  }, [user])

  /* ── Handlers ── */
  const handleCreate = fd => {
    dispatch(createProject(fd)).then(r => {
      if (!r.error) { setProjMsg('Project published successfully!'); setTab('My Projects') }
      else setProjMsg('Error: ' + r.payload)
    })
  }

  const handleUpdate = fd => {
    dispatch(updateProject({ id: editing._id, data: fd })).then(r => {
      if (!r.error) { setProjMsg('Project updated!'); setEditing(null); setTab('My Projects') }
      else setProjMsg('Error: ' + r.payload)
    })
  }

  const handleDelete = id => {
    if (!window.confirm('Are you sure you want to delete this project? This cannot be undone.')) return
    dispatch(deleteProject(id)).then(r => {
      if (!r.error) setProjMsg('Project deleted.')
      else setProjMsg('Error: ' + r.payload)
    })
  }

  const handleProfileSave = e => {
    e.preventDefault()
    setProfMsg('')
    dispatch(updateProfile(profForm)).then(r => {
      setProfMsg(r.error ? 'Error: ' + r.payload : 'Profile updated successfully!')
    })
  }

  const handleLogout = () => { dispatch(logout()); navigate('/') }

  const switchTab = t => { setTab(t); setEditing(null); setProjMsg('') }

  if (!token) return null

  return (
    <div className="dash-page">
      <div className="dash-layout">

        {/* ── SIDEBAR ── */}
        <aside className="dash-sidebar">
          <div className="dash-user">
            <div className="dash-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || 'A'}
            </div>
            <div className="dash-user-name">{user?.name || 'Admin'}</div>
            <div className="dash-user-email">{user?.email}</div>
          </div>

          {TABS.map(t => (
            <button
              key={t}
              className={`dash-nav-item${tab === t && !editing ? ' active' : ''}`}
              onClick={() => switchTab(t)}
            >
              {t === 'My Projects'  ? '📁' : t === 'Add Project' ? '➕' : '👤'} {t}
            </button>
          ))}

          <div style={{ marginTop:'auto', paddingTop:'12px', borderTop:'1px solid var(--border)' }}>
            <button className="dash-nav-item" style={{ color:'var(--red)', width:'100%' }} onClick={handleLogout}>
              🚪 Logout
            </button>
          </div>
        </aside>

        {/* ── MAIN CONTENT ── */}
        <main className="dash-main">

          {/* ── MY PROJECTS ── */}
          {tab === 'My Projects' && !editing && (
            <div>
              <div className="dash-header">
                <h2 className="dash-title">
                  My projects
                  <span className="count-badge">{my.length}</span>
                </h2>
                <button className="btn btn-primary btn-sm" onClick={() => switchTab('Add Project')}>
                  + New project
                </button>
              </div>

              {projMsg && (
                <div style={{ background: projMsg.startsWith('Error') ? 'rgba(192,64,64,0.08)' : 'var(--green-bg)', color: projMsg.startsWith('Error') ? 'var(--red)' : 'var(--green)', border: `1px solid ${projMsg.startsWith('Error') ? 'rgba(192,64,64,0.2)' : 'rgba(26,158,117,0.2)'}`, borderRadius:'var(--radius-sm)', padding:'10px 14px', marginBottom:'16px', fontSize:'13px' }}>
                  {projMsg}
                </div>
              )}

              {projLoading ? (
                <div className="loader-wrap"><div className="spinner"></div></div>
              ) : my.length === 0 ? (
                <div className="empty-state">
                  <p>No projects yet. Add your first one!</p>
                  <button className="btn btn-primary" onClick={() => switchTab('Add Project')}>+ Add project</button>
                </div>
              ) : (
                <div className="proj-cards-grid">
                  {my.map(p => (
                    <DashProjectCard
                      key={p._id}
                      project={p}
                      onEdit={p => { setEditing(p); setProjMsg('') }}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── EDIT PROJECT (inline) ── */}
          {tab === 'My Projects' && editing && (
            <div>
              <div className="dash-header">
                <h2 className="dash-title">Edit project</h2>
              </div>
              {projMsg && (
                <div style={{ background: projMsg.startsWith('Error') ? 'rgba(192,64,64,0.08)' : 'var(--green-bg)', color: projMsg.startsWith('Error') ? 'var(--red)' : 'var(--green)', borderRadius:'var(--radius-sm)', padding:'10px 14px', marginBottom:'16px', fontSize:'13px', border:'1px solid rgba(26,158,117,0.2)' }}>
                  {projMsg}
                </div>
              )}
              <ProjectForm
                initial={{ ...editing, tech_stack: editing.tech_stack?.join(', ') || '' }}
                onSubmit={handleUpdate}
                loading={projLoading}
                onCancel={() => { setEditing(null); setProjMsg('') }}
              />
            </div>
          )}

          {/* ── ADD PROJECT ── */}
          {tab === 'Add Project' && (
            <div>
              <div className="dash-header">
                <h2 className="dash-title">Add new project</h2>
              </div>
              {projMsg && (
                <div style={{ background: projMsg.startsWith('Error') ? 'rgba(192,64,64,0.08)' : 'var(--green-bg)', color: projMsg.startsWith('Error') ? 'var(--red)' : 'var(--green)', borderRadius:'var(--radius-sm)', padding:'10px 14px', marginBottom:'16px', fontSize:'13px', border:'1px solid rgba(26,158,117,0.2)' }}>
                  {projMsg}
                </div>
              )}
              <ProjectForm
                onSubmit={handleCreate}
                loading={projLoading}
              />
            </div>
          )}

          {/* ── PROFILE ── */}
          {tab === 'Profile' && (
            <div>
              <div className="dash-header">
                <h2 className="dash-title">Edit profile</h2>
              </div>

              {profMsg && (
                <div style={{ background: profMsg.startsWith('Error') ? 'rgba(192,64,64,0.08)' : 'var(--green-bg)', color: profMsg.startsWith('Error') ? 'var(--red)' : 'var(--green)', borderRadius:'var(--radius-sm)', padding:'10px 14px', marginBottom:'16px', fontSize:'13px', border:'1px solid rgba(26,158,117,0.2)' }}>
                  {profMsg}
                </div>
              )}

              <form onSubmit={handleProfileSave} className="profile-form">
                <div className="form-row2">
                  <div className="form-group">
                    <label className="form-label">Full name</label>
                    <input className="form-control" value={profForm.name}
                      onChange={e => setProfForm(f => ({ ...f, name: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Location</label>
                    <input className="form-control" placeholder="Dhaka, Bangladesh"
                      value={profForm.location}
                      onChange={e => setProfForm(f => ({ ...f, location: e.target.value }))} />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Bio</label>
                  <textarea className="form-control" rows={3} placeholder="Tell visitors about yourself..."
                    value={profForm.bio}
                    onChange={e => setProfForm(f => ({ ...f, bio: e.target.value }))} />
                </div>

                <div className="form-row2">
                  <div className="form-group">
                    <label className="form-label">GitHub URL</label>
                    <input className="form-control" placeholder="github.com/username"
                      value={profForm.github}
                      onChange={e => setProfForm(f => ({ ...f, github: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">LinkedIn URL</label>
                    <input className="form-control" placeholder="linkedin.com/in/username"
                      value={profForm.linkedin}
                      onChange={e => setProfForm(f => ({ ...f, linkedin: e.target.value }))} />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Twitter / X URL</label>
                  <input className="form-control" placeholder="twitter.com/username"
                    value={profForm.twitter}
                    onChange={e => setProfForm(f => ({ ...f, twitter: e.target.value }))} />
                </div>

                <div className="form-actions">
                  <button className="btn btn-primary" type="submit">✓ Save changes</button>
                </div>
              </form>
            </div>
          )}

        </main>
      </div>
    </div>
  )
}
