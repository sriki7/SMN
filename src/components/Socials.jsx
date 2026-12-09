import { company } from '../data/content.js'
import Icon from './Icon.jsx'

/** Row of round social-media buttons. Links open in a new tab. */
export default function Socials({ className = '' }) {
  return (
    <ul className={`socials ${className}`}>
      {company.socials.map((s) => (
        <li key={s.key}>
          <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`SMN Pheonix on ${s.label}`} title={s.label}>
            <Icon name={s.key} strokeWidth={1.7} />
          </a>
        </li>
      ))}
    </ul>
  )
}
