import { NavLink, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import useCountdown from './useCountdown.js'
import Magnetic from './Magnetic.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/schedule', label: 'Schedule' },
  { to: '/prizes', label: 'Prizes' },
  { to: '/sponsors', label: 'Sponsors' },
]

function pad(n) { return String(n).padStart(2, '0') }

export default function Header() {
  const { days, hours, minutes, seconds } = useCountdown()
  const [open, setOpen] = useState(false)

  useEffect(() => { setOpen(false) }, [])

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand" aria-label="HackBoard home">
          <span className="brand__mark" aria-hidden="true">▦</span>
          <span className="brand__name">Hack<em>Board</em></span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => 'site-nav__link' + (isActive ? ' is-active' : '')}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-right">
          <div className="mini-countdown mono" aria-label={`${days} days ${hours} hours ${minutes} minutes ${seconds} seconds until kickoff`}>
            <span>{pad(days)}<em>d</em></span>
            <span>{pad(hours)}<em>h</em></span>
            <span>{pad(minutes)}<em>m</em></span>
            <span>{pad(seconds)}<em>s</em></span>
          </div>
          <Magnetic as="div" className="header-cta-wrap">
            <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
          </Magnetic>
          <button
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className="mobile-nav__link" onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/register" className="btn btn-primary" onClick={() => setOpen(false)}>Register</Link>
        </nav>
      )}
    </header>
  )
}
