import { useEffect, useRef, useState } from 'react'
import Container from './Container.tsx'

const navigationLinks = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#career', label: 'Career' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#gallery', label: 'Gallery' },
]

const desktopNavigationQuery = '(min-width: 768px)'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia(desktopNavigationQuery).matches)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const desktop = window.matchMedia(desktopNavigationQuery)

    function handleBreakpointChange(event: MediaQueryListEvent) {
      setIsDesktop(event.matches)
      if (event.matches) setMenuOpen(false)
    }

    desktop.addEventListener('change', handleBreakpointChange)
    return () => desktop.removeEventListener('change', handleBreakpointChange)
  }, [])

  function closeMenu() {
    setMenuOpen(false)
    menuButton.current?.focus()
  }

  return (
    <header
      className="site-header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false)
      }}
      onKeyDown={(event) => {
        if (menuOpen && event.key === 'Escape') {
          event.preventDefault()
          closeMenu()
        }
      }}
    >
      <Container>
        <div className="site-header__inner">
          <a
            className="site-header__wordmark"
            href="#main-content"
            aria-label="AM. (Arjun Menon)"
            onClick={() => setMenuOpen(false)}
          >
            AM<span>.</span>
          </a>
          <button
            ref={menuButton}
            className="site-header__toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span aria-hidden="true" />
          </button>
          <nav
            id="primary-navigation"
            className="site-header__nav"
            aria-label="Primary"
            inert={!isDesktop && !menuOpen}
          >
            <ul className="site-header__links">
              {navigationLinks.map(({ href, label }) => (
                <li key={href}>
                  <a
                    className="site-header__link"
                    href={href}
                    onClick={() => {
                      if (menuOpen) closeMenu()
                    }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  )
}
