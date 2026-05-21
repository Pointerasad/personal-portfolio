import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../store'

export default function Navbar() {
  const { user } = useSelector(s => s.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [active, setActive] = useState('hero')
  const [menuOpen, setMenuOpen] = useState(false)

  /* scroll spy — only on home page */
  useEffect(() => {
    if (pathname !== '/') return
    const ids = ['hero','skills','experience','about','projects','services','testimonials','contact']
    const onScroll = () => {
      let cur = 'hero'
      ids.forEach(id => {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) cur = id
      })
      setActive(cur)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  const close = () => setMenuOpen(false)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
    close()
  }

  const isHome = pathname === '/'

  return (
    <nav>
      <div className="nav-brand">Asadul Islam Asad<span>.</span></div>

      <button className="nav-toggle" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
        {menuOpen ? '✕' : '☰'}
      </button>

      <div className={`nav-links${menuOpen ? ' open' : ''}`}>
        {isHome ? (
          <>
            <a href="#hero"          className={active==='hero'         ? 'active':''} onClick={close}>Home</a>
            <a href="#about"         className={active==='about'        ? 'active':''} onClick={close}>About</a>
            <a href="#skills"        className={active==='skills'       ? 'active':''} onClick={close}>Skills</a>
            <a href="#experience"    className={active==='experience'   ? 'active':''} onClick={close}>Experience</a>
            <a href="#projects"      className={active==='projects'     ? 'active':''} onClick={close}>Projects</a>
            <a href="#services"      className={active==='services'     ? 'active':''} onClick={close}>Services</a>
            <a href="#testimonials"  className={active==='testimonials' ? 'active':''} onClick={close}>Testimonials</a>
          </>
        ) : (
          <>
            <Link to="/"         className={pathname==='/'         ? 'active':''} onClick={close}>Home</Link>
            <Link to="/projects" className={pathname==='/projects' ? 'active':''} onClick={close}>Projects</Link>
          </>
        )}

        {user ? (
          <>
            <Link to="/dashboard" className={pathname==='/dashboard' ? 'active':''} onClick={close}>Dashboard</Link>
            <button className="btn btn-outline btn-sm" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <a href={isHome ? '#contact' : '/login'} className="nav-cta" onClick={close}>
            {isHome ? 'Contact me' : 'Login'}
          </a>
        )}
      </div>
    </nav>
  )
}
