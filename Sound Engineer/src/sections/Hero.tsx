import Section from '../components/layout/Section.tsx'
import '../styles/hero.css'

export default function Hero() {
  return (
    <Section labelledBy="site-title">
      <div className="hero">
        <div className="hero__copy">
          <p className="hero__eyebrow">Sound Engineer &middot; India</p>
          <h1 id="site-title">Arjun Menon</h1>
          <p className="hero__role">Senior Sound Engineer &amp; Audio Specialist</p>
          <p className="hero__intro">
            Over two decades of shaping sound across cinema, music and live performance.
          </p>
          <p className="hero__meta">Mumbai, India &middot; Working since 2003</p>
        </div>
        <div className="hero__portrait" aria-hidden="true" />
      </div>
    </Section>
  )
}
