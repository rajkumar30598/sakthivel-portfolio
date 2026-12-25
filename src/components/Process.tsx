import { stages } from '../data/content'
import StageArt from './StageArt'
import SwipeRow from './SwipeRow'

export default function Process() {
  return (
    <section id="process">
      <div className="w">
        <h2>How I work</h2>
        <p className="lead">Five stages, and what the owner has in hand at the end of each.</p>
        <SwipeRow className="steps" label="project stages">
          {stages.map((s, i) => (
            <li key={s.name}>
              <StageArt stage={i} />
              <h3>{s.name}</h3>
              <p>{s.text}</p>
              <div className="get">
                <b>You get</b>
                <ul>{s.get.map((g) => <li key={g}>{g}</li>)}</ul>
              </div>
            </li>
          ))}
        </SwipeRow>
      </div>
    </section>
  )
}
