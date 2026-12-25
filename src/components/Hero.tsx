import { stats } from '../data/content'
import HospitalCanvas from './HospitalCanvas'

export default function Hero() {
  return (
    <div className="hero">
      <div className="top w">
        <div>
          <span className="badge">Hospital project consultancy</span>
          <h1>Sakthivel<br />Vellaidurai</h1>
          <p className="sub">Hospitals, managed from first drawing to handover.</p>
          <p className="lead">Civil engineer and project manager for hospital owners, developers and healthcare groups, with project experience in India and Oman.</p>
          <div className="cta">
            <a className="pill on" href="#contact">Discuss a project →</a>
            <a className="pill" href="#projects">See the hospitals</a>
          </div>
        </div>
        <HospitalCanvas />
      </div>
      <div className="stats w">
        {stats.map((s) => <div key={s.value}><b>{s.value}</b><span className="long">{s.label}</span><span className="short">{s.short}</span></div>)}
      </div>
    </div>
  )
}
