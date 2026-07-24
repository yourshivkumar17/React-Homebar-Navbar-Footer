import { useState } from 'react'

function Navbar() {
  const [open, setOpen] = useState(false)

  const links = [
    { label: 'Home', href: '#top' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#studio' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' }
  ]

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a href="#top" className="navbar__brand" onClick={() => setOpen(false)}>
          <span className="navbar__mark">◐</span>
          <span className="navbar__text">Studio Loop</span>
        </a>

        <nav className={`navbar__links ${open ? 'is-open' : ''}`}>
          {links.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="navbar__link"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="navbar__cta" onClick={() => setOpen(false)}>Start a project</a>

        <button
          className="navbar__toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

export default Navbar
