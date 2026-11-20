import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import Icon from './Icon'
import Logo from './Logo'
import './Navbar.css'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/blog', label: 'Writing' },
  { to: '/contact', label: 'Contact' },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}${menuOpen ? ' navbar--menu-open' : ''}`}>
      <div className="navbar-inner container">
        <Link to="/" className="navbar-brand" aria-label="Zvi Marmor, home">
          <Logo size={34} className="navbar-logo" />
          <span>Zvi Marmor</span>
        </Link>

        <nav className={`nav${menuOpen ? ' nav--open' : ''}`} aria-label="Main">
          <ul className="nav-links">
            {navItems.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink to={to} end={end} className={({ isActive }) => (isActive ? 'active' : '')}>
                  {label}
                </NavLink>
              </li>
            ))}
            <li>
              <a href="/zvimarmor_cv.pdf" target="_blank" rel="noopener noreferrer">
                Resume
                <Icon name="arrowUpRight" size={13} className="external-icon" />
              </a>
            </li>
          </ul>
        </nav>

        <div className="navbar-actions">
          <ThemeToggle />
          <button
            type="button"
            className={`hamburger${menuOpen ? ' hamburger--active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>
        </div>
      </div>

      {menuOpen && <div className="nav-backdrop" onClick={() => setMenuOpen(false)} />}
    </header>
  )
}

export default Navbar
