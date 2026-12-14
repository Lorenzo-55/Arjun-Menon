import type { PortfolioProject } from '../../types/portfolio-project.ts'
import '../../styles/project-card.css'

interface ProjectCardProps {
  project: PortfolioProject
  onSelect: (project: PortfolioProject) => void
}

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const titleId = `project-${project.id}-title`

  return (
    <button
      type="button"
      className="project-card"
      aria-labelledby={titleId}
      aria-describedby={`${titleId}-meta ${titleId}-role`}
      onClick={() => onSelect(project)}
    >
      <span className="project-card__cover">
        {project.image && (
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
          />
        )}
      </span>
      <span className="project-card__meta" id={`${titleId}-meta`}>
        {project.category} &middot; <time dateTime={String(project.year)}>{project.year}</time>
      </span>
      <span className="project-card__title" id={titleId}>{project.title}</span>
      <span className="project-card__role" id={`${titleId}-role`}>{project.role}</span>
    </button>
  )
}
