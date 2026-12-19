import { useState } from 'react'
import ProjectDetails from '../components/projects/ProjectDetails.tsx'
import ProjectCard from '../components/projects/ProjectCard.tsx'
import Section from '../components/layout/Section.tsx'
import { portfolioProjects } from '../data/portfolio-projects.ts'
import { projectCategories, type PortfolioProject, type ProjectCategory } from '../types/portfolio-project.ts'
import '../styles/selected-work.css'

const filters = ['All', ...projectCategories] as const

export default function SelectedWork() {
  const [selected, setSelected] = useState<PortfolioProject | null>(null)
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | 'All'>('All')
  const projects = activeFilter === 'All'
    ? portfolioProjects
    : portfolioProjects.filter((project) => project.category === activeFilter)

  return (
    <Section id="work" labelledBy="work-title">
      <div className="selected-work__heading">
        <p className="selected-work__label">02 &mdash; Selected work</p>
        <h2 id="work-title">Selected productions.</h2>
        <p className="selected-work__intro">
          A selection of projects spanning film, music, documentary and live performance.
        </p>
      </div>
      <div className="selected-work__filters" role="group" aria-label="Filter projects by category">
        {filters.map((filter) => (
          <button
            key={filter}
            className="selected-work__filter"
            type="button"
            aria-pressed={filter === activeFilter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <p className="selected-work__status" role="status">
        {projects.length === 0
          ? 'No projects match this filter.'
          : `${projects.length} ${projects.length === 1 ? 'project' : 'projects'}`}
      </p>
      <div className="selected-work__grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onSelect={setSelected} />
        ))}
      </div>
      {selected && <ProjectDetails project={selected} onDismiss={() => setSelected(null)} />}
    </Section>
  )
}
