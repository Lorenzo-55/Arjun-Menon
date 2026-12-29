import { useLayoutEffect, useRef } from 'react'
import type { PortfolioProject } from '../../types/portfolio-project.ts'
import AudioPlayer from './AudioPlayer.tsx'
import '../../styles/project-details.css'

interface ProjectDetailsProps {
  project: PortfolioProject
  onDismiss: () => void
}

export default function ProjectDetails({ project, onDismiss }: ProjectDetailsProps) {
  const dialog = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])

  return (
    <dialog
      ref={dialog}
      className="project-details"
      aria-labelledby="project-details-title"
      onCancel={onDismiss}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss()
      }}
    >
      <div className="project-details__panel">
        <header>
          <p>{project.category} &middot; {project.year}</p>
          <button type="button" onClick={onDismiss}>Close &times;</button>
        </header>
        {project.image && (
          <img src={project.image.src} alt={project.image.alt} width={1200} height={800} />
        )}
        <div className="project-details__body">
          <h2 id="project-details-title">{project.title}</h2>
          <p>{project.productionType} &middot; {project.productionCompany}</p>
          <h3>{project.role}</h3>
          <p>{project.description}</p>
          <div className="project-details__columns">
            <div>
              <h3>Technical responsibilities</h3>
              <ul>
                {project.responsibilities.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div>
              <h3>Equipment and software</h3>
              <ul>
                {project.equipmentAndSoftware.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
          {project.audio && <AudioPlayer key={project.audio.src} {...project.audio} />}
        </div>
      </div>
    </dialog>
  )
}
