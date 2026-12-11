import Container from './Container.tsx'

const navigationLinks = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#career', label: 'Career' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#gallery', label: 'Gallery' },
]

export default function Header() {
  return (
    <header className="site-header">
      <Container>
        <div className="site-header__inner">
          <a className="site-header__wordmark" href="#main-content" aria-label="AM. (Arjun Menon)">
            AM<span>.</span>
          </a>
          <nav aria-label="Primary">
            <ul className="site-header__links">
              {navigationLinks.map(({ href, label }) => (
                <li key={href}>
                  <a className="site-header__link" href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  )
}
