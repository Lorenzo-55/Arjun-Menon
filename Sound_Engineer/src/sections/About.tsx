import Section from '../components/layout/Section.tsx'
import '../styles/about.css'

export default function About() {
  return (
    <Section id="about" labelledBy="about-title">
      <div className="about">
        <div className="about__heading">
          <p className="about__label">01 &mdash; About</p>
          <h2 id="about-title">A career built around sound.</h2>
        </div>
        <div className="about__bio">
          <p>
            Sound has been at the centre of my professional life for over two decades. My
            career has taken me through recording studios, film production environments
            and some of the most demanding live performance settings.
          </p>
          <p>
            Based in Mumbai, I specialise in sound engineering, mixing, mastering and audio
            post-production. My work combines technical precision with an understanding of
            the emotional role sound plays in storytelling.
          </p>
          <p>
            Throughout my career, I have collaborated with filmmakers, musicians, producers
            and creative teams across India and internationally. Every production presents a
            different set of technical and creative challenges, and I approach each with the
            same attention to detail and respect for the material.
          </p>
        </div>
      </div>
    </Section>
  )
}
