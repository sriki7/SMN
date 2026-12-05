import { useEffect, useRef, useState } from 'react'
import { services } from '../data/content.js'
import { Lines } from '../components/Fx.jsx'
import Illo from '../components/Illustrations.jsx'

const ART = [
  ['permanent', 'paper'],
  ['contract', 'navy'],
  ['outsourcing', 'steel'],
  ['consulting', 'paper'],
  ['training', 'navy'],
]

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
              'Five ways we',
              <>
                <em>build</em> your workforce.
              </>,
            ]}
          />
          <p className="sec-lede">End-to-end workforce solutions for SMEs and large industrial corporations across India.</p>
        </header>

        <div className="svc-grid">
          <div className="svc-stage" aria-hidden="true">
            {ART.map(([name, tone], i) => (
              <div key={name} className={`svc-art tone-${tone} ${i === active ? 'on' : ''}`}>
                <Illo name={name} />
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
                <div className={`svc-art-m tone-${ART[i][1]}`} aria-hidden="true">
                  <Illo name={ART[i][0]} />
                </div>
                <span className="svc-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
