import type { CSSProperties } from 'react'
import type { Project } from '../projects'

export function ProjectArtwork({ project, large = false }: { project: Project; large?: boolean }) {
  const [accent, deep, paper] = project.palette
  const theme = { '--art-accent': accent, '--art-deep': deep, '--art-paper': paper } as CSSProperties

  return (
    <div className={`project-art art-${project.slug}${large ? ' art-large' : ''}`} style={theme} aria-hidden="true">
      {project.image && <img src={project.image} alt="" width="887" height="887" loading={large ? 'eager' : 'lazy'} />}
      {project.slug === 'workflow-intelligence' ? (
        <div className="art-flow"><strong>{project.title}</strong><div><span>Intake</span><span>Extract</span><span>Review</span><span>Route</span></div><small>Exceptions return to review</small></div>
      ) : (
        <>
          <div className="art-sheet"><small>{project.title}</small><strong>{project.headline}</strong><span />
            {project.slug === 'nexora' && <div className="art-interface"><b>Review queue</b><i>Action items</i><i>Source notes</i><i>Awaiting approval</i></div>}
          </div>
          {(project.slug === 'momentum' || project.slug === 'elevate') && <div className="art-phone"><small>{project.title}</small><strong>{project.headline}</strong><span>{project.slug === 'momentum' ? 'Plan your day' : 'Find your rhythm'}</span></div>}
          {project.slug === 'forma' && <div className="art-card">Forma<span>Architecture & interiors</span></div>}
        </>
      )}
    </div>
  )
}
