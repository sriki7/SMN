import { company } from '../data/content.js'
import { Lines, Reveal } from '../components/Fx.jsx'
import Icon from '../components/Icon.jsx'
import Socials from '../components/Socials.jsx'

const tel = (p) => `tel:${p.replace(/\s/g, '')}`
const mapsLink = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
const mapsEmbed = (q) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`

export default function Contact() {
  return (
    <section className="sec contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <header className="contact-head">
          <p className="eyebrow">Contact</p>
          <Lines
            id="contact-title"
            className="h2 h2-xl"
            lines={[
              'Let’s build your team,',
              <>
                <em>together.</em>
              </>,
            ]}
          />
        </header>

        <Reveal className="contact-lines">
          <div>
            <span className="label">Call</span>
            {company.phones.map((p) => (
              <a key={p} className="big-link" href={tel(p)}>
                {p}
              </a>
            ))}
          </div>
          <div>
            <span className="label">Email</span>
            <a className="big-link" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </div>
          <div>
            <span className="label">Leadership</span>
            {company.leadership.map((l) => (
              <p key={l.name} className="leader-line">
                {l.name}
                <small>{l.role}</small>
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal className="contact-social">
          <span className="label">Follow us</span>
          <Socials />
        </Reveal>

        <div className={`offices offices-${company.offices.length}`}>
          {company.offices.map((o, i) => (
            <Reveal as="article" key={o.key} className="office" delay={i * 0.1}>
              <div className="office-map">
                <iframe
                  src={mapsEmbed(o.mapsQuery)}
                  title={`${o.name} location on Google Maps`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <em>{o.tag ? `${o.tag} · ${o.city}` : o.city}</em>
              <h3>{o.name}</h3>
              <p>{o.address}</p>
              <a className="link-arrow" href={o.mapsUrl ?? mapsLink(o.mapsQuery)} target="_blank" rel="noreferrer">
                <span>Open in Google Maps</span> <Icon name="arrow" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
