import Section from '../components/layout/Section.tsx'
import portraitSmall from '../assets/portraits/arjun-menon-400.webp'
import portraitMedium from '../assets/portraits/arjun-menon-720.webp'
import portrait from '../assets/portraits/arjun-menon-1120.webp'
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
        <img
          className="hero__portrait"
          src={portrait}
          srcSet={`${portraitSmall} 400w, ${portraitMedium} 720w, ${portrait} 1120w`}
          sizes="(min-width: 1440px) 38rem, (min-width: 768px) 46vw, min(30rem, calc(100vw - 2rem))"
          width={1120}
          height={1400}
          alt="Arjun Menon seated beside a mixing console in a recording studio"
          fetchPriority="high"
        />
      </div>
    </Section>
  )
}
