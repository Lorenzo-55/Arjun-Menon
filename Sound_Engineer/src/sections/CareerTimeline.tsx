import Section from '../components/layout/Section.tsx'
import { professionalExperience } from '../data/professional-experience.ts'
import '../styles/career-timeline.css'

export default function CareerTimeline() {
  return (
    <Section id="career" labelledBy="career-title">
      <p className="career-label">03 &mdash; Professional journey</p>
      <h2 id="career-title">Two decades in the industry.</h2>
      <ol className="career-timeline">
        {professionalExperience.map((position) => (
          <li className="career-position" key={position.dates}>
            <p className="career-position__dates">{position.dates}</p>
            <div>
              <h3>{position.role}</h3>
              <p className="career-position__employer">
                {position.employer} &mdash; {position.location}
              </p>
              <p>{position.description}</p>
              <ul>
                {position.responsibilities.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
