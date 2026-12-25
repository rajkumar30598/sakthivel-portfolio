import { contact } from '../data/content'

export default function ProfileLink() {
  return (
    <a className="pill" href={`./${contact.profile}`} download>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10.500l5 5 5-5M5 20h14" /></svg>Download profile (PDF)
    </a>
  )
}
