import Section from '../components/layout/Section.tsx'
import { technicalExpertise } from '../data/technical-expertise.ts'
import '../styles/technical-expertise.css'

export default function TechnicalExpertise() {
  return (
    <Section id="expertise" labelledBy="expertise-title">
      <p className="expertise-label">05 &mdash; Expertise</p>
      <h2 id="expertise-title">Technical disciplines.</h2>
      <div className="expertise-grid">
        {technicalExpertise.map(({ title, capabilities }) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul>
              {capabilities.map((capability) => <li key={capability}>{capability}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
