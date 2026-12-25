import { renderToStaticMarkup } from 'react-dom/server'
import HospitalScene, { SceneDefs } from '../components/HospitalScene'
import Logo from '../components/Logo'
import { contact, facts, jobs, projects, services, stages, stats } from '../data/content'

/** Joins list items into one sentence, keeping abbreviations such as MEP in capitals. */
const sentence = (items: string[]) => items.map((t, i) => (i && /^[A-Z][a-z ]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t)).join(', ') + '.'

/** One A4 page. `npm run profile` turns it into the PDF that the site offers for download. */
function Profile() {
  return (
    <>
      <SceneDefs />
      <header>
        <div>
          <Logo />
          <h1>Sakthivel Vellaidurai</h1>
          <p>Hospitals, managed from first drawing to handover.</p>
        </div>
        <HospitalScene name="towers" label="a hospital under construction" />
      </header>
      <ul className="stats">{stats.map((s) => <li key={s.value}><b>{s.value}</b>{s.label}</li>)}</ul>
      <main>
        <h2>Services</h2>
        <ul className="serv">{services.map((s) => <li key={s.title}><h3>{s.title}</h3>{s.text}</li>)}</ul>
        <h2>Hospital projects</h2>
        <ul className="proj">
          {projects.map((p) => (
            <li key={p.name}>
              <HospitalScene name={p.scene} label={p.name} />
              <div><h3>{p.name}</h3><b>{p.beds} beds</b><span>{p.area}</span><span>{p.value}</span><span>{p.dates}</span><em>{p.tag}</em></div>
            </li>
          ))}
        </ul>
        <h2>How a project runs</h2>
        <ol className="steps">{stages.map((s) => <li key={s.name}><h3>{s.name}</h3>{sentence(s.get)}</li>)}</ol>
        <div className="cols">
          <section>
            <h2>Experience</h2>
            <ul>{jobs.map((j) => <li key={j.years}><b>{j.years}</b><span>{j.role}<br /><i>{j.company}</i></span></li>)}</ul>
          </section>
          <section>
            <h2>Qualifications</h2>
            {facts.slice(0, 2).map((f) => <p key={f.title}>{f.items.map((i) => <span key={i}>{i}</span>)}</p>)}
          </section>
        </div>
      </main>
      <footer>
        <b>Planning a hospital?</b>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <a href={contact.linkedin}>{contact.linkedin.replace('https://www.', '')}</a>
        <small>Building pictures are illustrations.</small>
      </footer>
    </>
  )
}

export const render = () => renderToStaticMarkup(<Profile />)
