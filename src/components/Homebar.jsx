import { useState, useEffect } from 'react'

function Homebar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className={`homebar ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="homebar__content">
        <div className="homebar__text">
          <p className="homebar__subtitle">Welcome to</p>
          <h1 className="homebar__title">Studio Loop</h1>
          <p className="homebar__description">Creative Design & Print Studio</p>
        </div>
        <div className="homebar__scroll-hint">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 16 12 8 8 12 M16 12 L12 8"></polyline>
          </svg>
          <span>Scroll to explore</span>
        </div>
      </div>
    </div>
  )
}

export default Homebar
