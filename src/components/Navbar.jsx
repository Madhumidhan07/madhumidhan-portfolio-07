import { useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navigationItems } from '../data/navigation'

function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Primary navigation">
        <a className="name-lockup" href="#home" aria-label="Madhumidhan.L portfolio home" onClick={closeMenu}>
          <span>Madhumidhan.L</span>
        </a>

        <div id="primary-navigation" className={`nav-links ${menuOpen ? 'nav-links--open' : ''}`}>
          {navigationItems.map((item) => (
            <a key={item.label} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <a
            className="icon-link"
            href="https://github.com/Madhumidhan07"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <span className="social-mark" aria-hidden="true">GH</span>
          </a>
          <a
            className="icon-link"
            href="https://www.linkedin.com/in/madhumidhan07/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <span className="social-mark" aria-hidden="true">in</span>
          </a>
          <button
            className="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <Moon size={18} strokeWidth={1.8} /> : <Sun size={18} strokeWidth={1.8} />}
          </button>
          <button
            className="mobile-menu-toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={20} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
