import { useEffect, useRef, useState } from 'react'
import securityTeam from '../assets/security-team.webp'
import { services } from '../data/content.js'
import { Lines } from '../components/Fx.jsx'
import Illo from '../components/Illustrations.jsx'

/* one visual per service, in the same order as the content file */
const ART = [
  { illo: 'permanent', tone: 'paper' },
  { illo: 'contract', tone: 'navy' },
  { illo: 'outsourcing', tone: 'steel' },
  { illo: 'consulting', tone: 'paper' },
  { illo: 'training', tone: 'navy' },
  { photo: securityTeam, tone: 'navy' },
]
const COUNT_WORD = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten']

function Art({ art }) {
  if (art.photo)
    return (
      <span className="svc-photo">
        <img src={art.photo} alt="" loading="lazy" decoding="async" />
      </span>
    )
  return <Illo name={art.illo} />
}

export default function Services() {
  const [active, setActive] = useState(0)
  const items = useRef([])

  /* the item crossing the middle band of the viewport becomes active */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.i))
        }),
      { rootMargin: '-45% 0px -45% 0px' },
    )
    items.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section className="sec sec-sand services" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <header className="sec-head">
          <p className="eyebrow">What we do</p>
          <Lines
            id="services-title"
            className="h2"
            lines={[
              `${COUNT_WORD[services.length] ?? services.length} ways we`,
              <>
                <em>build</em> your workforce.
              </>,
            ]}
          />
          <p className="sec-lede">End-to-end workforce solutions for SMEs and large industrial corporations across India.</p>
        </header>

        <div className="svc-grid">
          <div className="svc-stage" aria-hidden="true">
            {ART.map((art, i) => (
              <div key={i} className={`svc-art tone-${art.tone} ${art.photo ? 'has-photo' : ''} ${i === active ? 'on' : ''}`}>
                <Art art={art} />
              </div>
            ))}
            <span className="svc-count">
              {String(active + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
            </span>
          </div>

          <ol className="svc-list">
            {services.map((s, i) => (
              <li
                key={s.num}
                data-i={i}
                ref={(el) => (items.current[i] = el)}
                className={`svc-item ${i === active ? 'on' : ''}`}
              >
                <div className={`svc-art-m tone-${ART[i].tone} ${ART[i].photo ? 'has-photo' : ''}`} aria-hidden="true">
                  <Art art={ART[i]} />
                </div>
                <span className="svc-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {s.points && (
                  <ul className="svc-points">
                    {s.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                )}
                {s.note && <p className="svc-note">{s.note}</p>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
