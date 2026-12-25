import { useState } from 'react'
import { projects, type Project } from '../data/content'
import HospitalScene, { SceneDefs } from './HospitalScene'
import ProjectDialog from './ProjectDialog'
import SwipeRow from './SwipeRow'

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null)
  return (
    <section id="projects">
      <div className="w">
        <h2>Four hospitals, 834 beds</h2>
        <p className="lead">The Tamil Nadu projects are with Shanmugam Associates as PMC. Al Suwaiq was with Al Tasnim Enterprises.</p>
        <SceneDefs />
        <SwipeRow className="proj" label="hospital projects">
          {projects.map((p) => (
            <li key={p.name}>
              <HospitalScene name={p.scene} label={p.name} />
              <span className="tag">{p.tag}</span>
              <div className="info">
                <h3>{p.name}</h3>
                <dl>
                  <div><dt>Beds</dt><dd>{p.beds}</dd></div>
                  <div><dt>Value</dt><dd>{p.value}</dd></div>
                </dl>
                <p className="meta">{p.area}<br />{p.dates}</p>
                <button className="more" type="button" aria-haspopup="dialog" onClick={() => setOpen(p)}>View details<span className="sr"> of {p.name}</span> →</button>
              </div>
            </li>
          ))}
        </SwipeRow>
        <p className="note">Pictures are illustrations, not the actual buildings.</p>
      </div>
      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </section>
  )
}
