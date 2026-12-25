import { questions } from '../data/content'

/** Only questions with an answer are shown. */
export default function Questions() {
  return (
    <section id="questions" className="raised">
      <div className="w ask">
        <div>
          <h2>Common questions</h2>
          <p className="lead">What hospital owners usually want to know first.</p>
        </div>
        <div className="qa">
          {questions.filter((q) => q.a).map((q, i) => (
            <details key={q.q} name="qa" open={i === 0}>
              <summary>{q.q}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></summary>
              <p>{q.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
