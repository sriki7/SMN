import hrNetwork from '../assets/hr-network.webp'
import team from '../assets/team.webp'
import { company, aboutText } from '../data/content.js'
import { Lines, Reveal, ScrollText } from '../components/Fx.jsx'
import Figure from '../components/Figure.jsx'
import Icon from '../components/Icon.jsx'

const tel = (p) => `tel:${p.replace(/\s/g, '')}`

export default function About() {
  return (
    <section className="sec about" id="about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div className="about-visual">
          <Reveal className="about-photo" y={40}>
            <img src={team} alt="Young professionals smiling at their laptops in an office" loading="lazy" decoding="async" />
          </Reveal>
          <Reveal className="about-inset-wrap" delay={0.15} y={40}>
            <Figure className="about-inset" who="man" crop="bust" tone="steel" shape="circle" shapeTone="sand" alt="SMN Pheonix consultant" />
          </Reveal>
        </div>

        <div className="about-copy">
          <p className="eyebrow">About SMN Pheonix</p>
          <Lines
            id="about-title"
            className="h2"
            lines={[
              'We don’t just supply',
              <>
                manpower — we <em>partner.</em>
              </>,
            ]}
          />
          <ScrollText className="about-big" text={aboutText} />
          <Reveal className="about-actions">
            <a className="btn btn-ink" href={tel(company.phones[0])}>
              <Icon name="phone" /> Call {company.phones[0]}
            </a>
            <a className="btn btn-line" href={`mailto:${company.email}`}>
              <Icon name="mail" /> Email us
            </a>
          </Reveal>
          <Reveal as="dl" className="leaders">
            {company.leadership.map((l) => (
              <div key={l.name}>
                <dt>{l.name}</dt>
                <dd>{l.role}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      <div className="wrap">
        <Reveal as="aside" className="tieup" aria-label="Strategic tie-ups">
          <div className="tieup-copy">
            <p className="eyebrow">Strategic tie-ups</p>
            <p className="tieup-text">{company.partnersText}</p>
          </div>
          <div className="tieup-img">
            <img src={hrNetwork} alt="A hand holding a digital human-resources network" loading="lazy" decoding="async" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
