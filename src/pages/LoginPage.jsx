import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { login, clearError } from '../store'

export default function LoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error, token } = useSelector(s => s.auth)
  const [form, setForm] = useState({ email: '', password: '' })
  const [localError, setLocalError] = useState('')

  useEffect(() => { if (token) navigate('/dashboard') }, [token, navigate])
  useEffect(() => {
    if (error) { setLocalError(error); dispatch(clearError()) }
  }, [error, dispatch])

  const onChange = e => {
    setLocalError('')
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const onSubmit = e => {
    e.preventDefault()
    setLocalError('')
    if (!form.email || !form.password) return setLocalError('Email and password are required.')
    dispatch(login(form))
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* <div className="auth-logo">Asadul <span>Islam Asad</span></div> */}
        <h1 className="auth-title">Admin Login</h1>
        <p className="auth-sub">Sign in to manage your portfolio projects</p>

        {localError && (
          <div style={{ background:'rgba(192,64,64,0.08)', color:'var(--red)', border:'1px solid rgba(192,64,64,0.2)', borderRadius:'var(--radius-sm)', padding:'12px 16px', marginBottom:'16px', fontSize:'13px' }}>
            {localError}
          </div>
        )}

        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label className="form-label">Email address</label>
            <input
              className="form-control"
              type="email"
              name="email"
              placeholder="admin@example.com"
              value={form.email}
              onChange={onChange}
              autoComplete="email"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              className="form-control"
              type="password"
              name="password"
              placeholder="••••••••"
              value={form.password}
              onChange={onChange}
              autoComplete="current-password"
            />
          </div>
          <button
            className="btn btn-primary btn-full"
            type="submit"
            disabled={loading}
            style={{ marginTop: '8px' }}
          >
            {loading ? 'Signing in...' : '→ Sign in'}
          </button>
        </form>

        <p style={{ marginTop:'20px', fontSize:'12px', color:'var(--text3)', textAlign:'center', lineHeight:'1.6' }}>
          This page is for the portfolio owner only.<br />
          No public registration available.
        </p>
      </div>
    </div>
  )
}
