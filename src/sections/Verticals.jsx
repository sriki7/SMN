import { verticals } from '../data/content.js'
import { Lines, Reveal } from '../components/Fx.jsx'
import Icon from '../components/Icon.jsx'

const ICONS = ['heart', 'chip', 'factory', 'flag', 'grad', 'globe']

export default function Verticals() {
  return (
    <section className="sec sec-navy verticals" id="verticals" aria-labelledby="verticals-title">
      <div className="wrap">
        <header className="sec-head sec-head-split">
          <div>
            <p className="eyebrow">Practice areas</p>
            <Lines
              id="verticals-title"
              className="h2"
              lines={[
                <>
                  Where we <em>lead.</em>
                </>,
              ]}
            />
          </div>
          <p className="sec-lede">
            Dedicated practice areas in healthcare, IT, manufacturing, government projects, campus and international recruitment.
          </p>
        </header>
        <div className="vgrid">
          {verticals.map((v, i) => (
            <Reveal key={v.title} className="vcell" delay={(i % 3) * 0.08}>
              <div className="vcell-top">
                <Icon name={ICONS[i]} strokeWidth={1.6} />
                <span>{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
              <em>{v.em}</em>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
