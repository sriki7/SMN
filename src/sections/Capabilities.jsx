import { spectrum, techStack } from '../data/content.js'
import { Lines, Reveal } from '../components/Fx.jsx'
import Icon from '../components/Icon.jsx'

const TECH_ICONS = ['users', 'chip', 'monitor', 'clock', 'chart', 'globe']

export default function Capabilities() {
  return (
    <section className="sec capabilities" id="capabilities" aria-labelledby="cap-title">
      <div className="wrap cap-grid">
        <div className="cap-spectrum">
          <p className="eyebrow">Beyond staffing</p>
          <Lines
            id="cap-title"
            className="h2"
            lines={[
              'The full',
              <>
                <em>spectrum</em> of HR.
              </>,
            ]}
          />
          <ol className="spec-list">
            {spectrum.map((s, i) => (
              <Reveal as="li" key={s} delay={i * 0.04} y={16}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {s}
              </Reveal>
            ))}
          </ol>
        </div>
        <div className="cap-tech">
          <p className="eyebrow">Technology from day one</p>
          <div className="tech-grid">
            {techStack.map((t, i) => (
              <Reveal key={t.title} className="tech" delay={(i % 2) * 0.08}>
                <span className="tech-ic">
                  <Icon name={TECH_ICONS[i]} />
                </span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
