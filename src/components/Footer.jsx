import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="brand">
            <span className="brand__mark" aria-hidden="true">▦</span>
            <span className="brand__name">Hack<em>Board</em></span>
          </div>
          <p className="footer-tag">Pin an idea. Beat the clock. Ship something real.<br />Sept 12–13, 2026 · Hybrid.</p>
        </div>

        <nav aria-label="Footer">
          <h3>Site</h3>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/schedule">Schedule</Link></li>
            <li><Link to="/prizes">Prizes</Link></li>
            <li><Link to="/sponsors">Sponsors</Link></li>
            <li><Link to="/register">Register</Link></li>
          </ul>
        </nav>

        <div>
          <h3>Contact</h3>
          <ul>
            <li><a href="mailto:team@hackboard.dev">team@hackboard.dev</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Discord</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom mono">
        <span>© 2026 HackBoard — built by students, for students.</span>
      </div>
    </footer>
  )
}
