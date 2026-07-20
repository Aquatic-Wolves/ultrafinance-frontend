import { useState, useEffect } from 'react'

function Navbar() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('uf-theme') || 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('uf-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="nav-brand">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="nav-logo-icon">
            <rect x="2" y="2" width="20" height="20" rx="6" fill="var(--accent)" opacity="0.15"/>
            <path d="M7 17V10l5-3 5 3v7" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 7v10" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <span className="nav-wordmark">UltraFinance</span>
        </div>

        <nav className="nav-links">
          <a href="#dashboard" className="nav-link active">Dashboard</a>
          <a href="#portfolio" className="nav-link">Portfolio</a>
          <a href="#transactions" className="nav-link">Transactions</a>
          <a href="#insights" className="nav-link">Insights</a>
        </nav>

        <div className="nav-right">
          <button className="theme-btn" onClick={toggleTheme} aria-label="Toggle theme">
            <span className="theme-btn-track">
              <span className={`theme-btn-thumb ${theme}`}>
                {theme === 'light' ? '☀' : '☽'}
              </span>
            </span>
          </button>
          <div className="nav-avatar">B</div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
