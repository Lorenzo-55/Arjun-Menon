import Section from '../components/layout/Section.tsx'
import { softwareAndEquipment } from '../data/software-and-equipment.ts'
import '../styles/software-and-equipment.css'

export default function SoftwareAndEquipment() {
  return (
    <Section id="tools" labelledBy="tools-title">
      <div className="tools">
        <div>
          <p className="tools__label">06 &mdash; Tools &amp; Technology</p>
          <h2 id="tools-title">The tools behind the work.</h2>
        </div>
        <div>
          {softwareAndEquipment.map(({ category, tools }) => (
            <div className="tools__group" key={category}>
              <h3>{category}</h3>
              <ul>
                {tools.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
