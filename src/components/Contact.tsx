import { useEffect, useState } from 'react'
import { contact } from '../data/content'
import { HospitalStreet } from './HospitalScene'
import ProfileLink from './ProfileLink'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const id = setTimeout(() => setCopied(false), 2500)
    return () => clearTimeout(id)
  }, [copied])

  const copy = () => { navigator.clipboard?.writeText(contact.email).then(() => setCopied(true), () => {}) }

  return (
    <section id="contact">
      <div className="w">
        <h2>Planning a hospital?</h2>
        <p className="lead">Email Sakthivel the location, the number of beds and the stage you have reached.</p>
        <div className="cta">
          <a className="pill on" href={`mailto:${contact.email}?subject=Hospital%20project%20enquiry`}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v13H3zM3 7l9 7 9-7" /></svg>{contact.email}
          </a>
          <button className="pill" type="button" onClick={copy}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={copied ? 'M5 13l5 5 9-11' : 'M9 9h11v11H9zM15 9V4H4v11h5'} /></svg>
            <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
          </button>
          <a className="pill" href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <ProfileLink />
        </div>
      </div>
      <HospitalStreet />
    </section>
  )
}
