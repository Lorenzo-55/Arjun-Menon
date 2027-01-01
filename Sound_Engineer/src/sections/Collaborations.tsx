import Section from '../components/layout/Section.tsx'
import { collaborations } from '../data/collaborations.ts'
import '../styles/collaborations.css'

export default function Collaborations() {
  return (
    <Section id="collaborations" labelledBy="collaborations-title">
      <p className="collaborations-label">04 &mdash; Collaborations</p>
      <h2 id="collaborations-title">Professional associations.</h2>
      <ul className="collaborations-grid">
        {collaborations.map(({ id, name, descriptor }) => (
          <li key={id} aria-label={name + ' ' + descriptor}>
            <span className={`wordmark wordmark--${id}`}>{name}</span>
            <span className="wordmark-descriptor">{descriptor}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
