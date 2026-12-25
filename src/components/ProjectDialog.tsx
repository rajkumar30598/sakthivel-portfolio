import { useEffect, useRef } from 'react'
import type { Project } from '../data/content'
import HospitalScene from './HospitalScene'

/** Pop-up with the full project story. Esc, the close button or a click outside closes it. */
export default function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (project && !ref.current!.open) ref.current!.showModal()
  }, [project])

  return (
    <dialog ref={ref} className="detail" aria-labelledby="detail-title" onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
      {project && (
        <div className="sheet">
          <button className="close" type="button" aria-label="Close" onClick={() => ref.current!.close()}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
          <HospitalScene name={project.scene} label={project.name} />
          <div className="story">
            <span className="tag">{project.tag}</span>
            <h2 id="detail-title">{project.name}</h2>
            <p className="lead">{project.summary}</p>
            <dl>
              {[['Beds', project.beds], ['Built-up area', project.area], ['Project value', project.value], ['Dates', project.dates], ['Client', project.client], ...project.more].map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <h3>{project.role}</h3>
            <ul>{project.duties.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
        </div>
      )}
    </dialog>
  )
}
