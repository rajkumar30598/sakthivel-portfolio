import { facts } from '../data/content'
import ProfileLink from './ProfileLink'

export default function About() {
  return (
    <section id="about">
      <div className="w about">
        <div className="who">
          <img src="./photo.jpg" width={328} height={328} loading="lazy" decoding="async" alt="Sakthivel Vellaidurai" />
          <ProfileLink />
        </div>
        <div>
          <h2>An engineer who came up through quality</h2>
          <p className="lead">Sakthivel spent seven years in Oman inspecting and then leading quality before moving to hospital project management in Tamil Nadu. Based in Sirugamani, Trichy.</p>
          <dl className="facts">
            {facts.map((f) => (
              <div key={f.title}><dt>{f.title}</dt>{f.items.map((i) => <dd key={i}>{i}</dd>)}</div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
