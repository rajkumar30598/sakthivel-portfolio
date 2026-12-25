import { jobs } from '../data/content'

export default function Experience() {
  return (
    <section id="experience" className="raised">
      <div className="w">
        <h2>From site supervisor to project manager</h2>
        <ol className="jobs">
          {jobs.map((j) => (
            <li key={j.years}>
              <span className="yr">{j.years}</span>
              <div>
                <h3>{j.role}</h3>
                <span className="mute">{j.company}</span>
                <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
