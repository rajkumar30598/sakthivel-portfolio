import { services } from '../data/content'
import ServiceArt from './ServiceArt'
import SwipeRow from './SwipeRow'

export default function Services() {
  return (
    <section id="services" className="raised">
      <div className="w">
        <h2>What a hospital owner can hand over</h2>
        <p className="lead">Take the full project, or bring in support for the stage you are at.</p>
        <SwipeRow className="serv" label="services">
          {services.map((s) => (
            <li key={s.title}>
              <ServiceArt name={s.art} />
              <div><h3>{s.title}</h3><p>{s.text}</p></div>
            </li>
          ))}
        </SwipeRow>
      </div>
    </section>
  )
}
