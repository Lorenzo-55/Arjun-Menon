import type { PortfolioProject } from '../../types/portfolio-project.ts'
import '../../styles/project-card.css'

interface ProjectCardProps {
  project: PortfolioProject
  onSelect?: (project: PortfolioProject) => void
}

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const titleId = `project-${project.id}-title`
  const Card = onSelect ? 'button' : 'article'
  const Title = onSelect ? 'span' : 'h3'
  const buttonProps = onSelect ? {
    type: 'button' as const,
    'aria-describedby': `${titleId}-meta ${titleId}-role`,
    onClick: () => onSelect(project),
  } : {}

  return (
    <Card className="project-card" aria-labelledby={titleId} {...buttonProps}>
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
      <Title className="project-card__title" id={titleId}>{project.title}</Title>
      <span className="project-card__role" id={`${titleId}-role`}>{project.role}</span>
    </Card>
  )
}
