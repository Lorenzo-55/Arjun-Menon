import ProjectCard from '../components/projects/ProjectCard.tsx'
import Section from '../components/layout/Section.tsx'
import { portfolioProjects } from '../data/portfolio-projects.ts'
import '../styles/selected-work.css'

export default function SelectedWork() {
  return (
    <Section id="work" labelledBy="work-title">
      <div className="selected-work__heading">
        <p className="selected-work__label">02 &mdash; Selected work</p>
        <h2 id="work-title">Selected productions.</h2>
        <p className="selected-work__intro">
          A selection of projects spanning film, music, documentary and live performance.
        </p>
      </div>
      <div className="selected-work__grid">
        {portfolioProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}
