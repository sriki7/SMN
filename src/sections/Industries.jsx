import { useEffect, useRef } from 'react'
import { Lines } from '../components/Fx.jsx'
import Illo from '../components/Illustrations.jsx'
import Icon from '../components/Icon.jsx'

/* Copy from the company profile; each card gets its own illustration (no repeats). */
const INDUSTRIES = [
  { t: 'Healthcare & Life Sciences', d: 'Hospitals, diagnostics, pharma', ic: 'heart', art: 'health', tone: 'sand' },
  { t: 'Technology & IT', d: 'IT, ITES, AI, cloud, cybersecurity', ic: 'chip', art: 'tech', tone: 'navy' },
  { t: 'Industrial & Manufacturing', d: 'Automobile, aerospace, FMCG', ic: 'factory', art: 'industry', tone: 'saffron' },
  { t: 'Infrastructure & Logistics', d: 'Construction, warehousing, e-commerce', ic: 'truck', art: 'infra', tone: 'steel' },
  { t: 'Financial Services', d: 'Banking, insurance, NBFCs', ic: 'bank', art: 'finance', tone: 'paper' },
  { t: 'Public Sector & Social', d: 'Government projects, NGOs, education', ic: 'flag', art: 'public', tone: 'ember' },
  { t: 'Consumer & Retail', d: 'Retail, hospitality, customer service', ic: 'cart', art: 'retail', tone: 'navy' },
]
const PRACTICES = [
  { t: 'PAN-India Hiring', d: 'Recruitment & placement nationwide', ic: 'map', art: 'panindia', tone: 'ember' },
  { t: 'Campus Recruitment', d: 'Engineering, MBA, ITI, diploma, nursing', ic: 'grad', art: 'campus', tone: 'paper' },
  { t: 'Executive Search', d: 'CXO & leadership hiring', ic: 'search', art: 'executive', tone: 'navy' },
  { t: 'Bulk Recruitment', d: 'Blue collar to senior management, at volume', ic: 'users', art: 'bulk', tone: 'saffron' },
  { t: 'Background Verification', d: 'Police, employment & education checks', ic: 'check', art: 'bgv', tone: 'steel' },
  { t: 'Payroll & Compliance', d: 'PF · ESI · PT · CLRA · POSH', ic: 'shield', art: 'payroll', tone: 'sand' },
  { t: 'International Recruitment', d: 'Middle East, Africa, Singapore, Malaysia', ic: 'globe', art: 'global', tone: 'navy' },
]

function Tile({ x, i, hidden }) {
  return (
    <article className={`tile tone-${x.tone}`} aria-hidden={hidden || undefined}>
      <div className="tile-art">
        <Illo name={x.art} />
      </div>
      <div className="tile-meta">
        <div className="tile-top">
          <span>{String(i + 1).padStart(2, '0')}</span>
          <Icon name={x.ic} strokeWidth={1.7} />
        </div>
        <h3>{x.t}</h3>
        <p>{x.d}</p>
      </div>
    </article>
  )
}

function Row({ data, rowRef, label }) {
  return (
    <div className="mrow" ref={rowRef} role="list" aria-label={label}>
      {data.map((x, i) => (
        <div role="listitem" key={x.t}>
          <Tile x={x} i={i} />
        </div>
      ))}
      {data.map((x, i) => (
        <div key={`dup-${x.t}`} aria-hidden="true">
          <Tile x={x} i={i} hidden />
        </div>
      ))}
    </div>
  )
}

export default function Industries() {
  const sec = useRef(null)
  const r1 = useRef(null)
  const r2 = useRef(null)

  /* rows drift continuously and also respond to scroll; paused when off-screen */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let visible = false
    let last = performance.now()
    let drift = 0
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) {
        last = performance.now()
        raf = requestAnimationFrame(loop)
      } else cancelAnimationFrame(raf)
    })
    function loop(t) {
      drift += (t - last) * 0.022
      last = t
      const top = sec.current.getBoundingClientRect().top
      const off = drift + (window.innerHeight - top) * 0.25
      for (const [row, dir] of [
        [r1.current, -1],
        [r2.current, 1],
      ]) {
        const half = row.scrollWidth / 2
        const x = ((off % half) + half) % half
        row.style.transform = `translate3d(${dir < 0 ? -x : x - half}px,0,0)`
      }
      if (visible) raf = requestAnimationFrame(loop)
    }
    io.observe(sec.current)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="sec industries" id="industries" ref={sec} aria-labelledby="industries-title">
      <div className="wrap">
        <header className="sec-head sec-head-split">
          <div>
            <p className="eyebrow">Industries &amp; practices</p>
            <Lines
              id="industries-title"
              className="h2"
              lines={[
                'Seven industries.',
                <>
                  One trusted <em>partner.</em>
                </>,
              ]}
            />
          </div>
          <p className="sec-lede">
            From hospitals and plants to banks, campuses and government projects — we source, screen and deploy people for every sector we
            serve.
          </p>
        </header>
      </div>
      <div className="marquee">
        <Row data={INDUSTRIES} rowRef={r1} label="Industries we serve" />
        <Row data={PRACTICES} rowRef={r2} label="Hiring practices" />
      </div>
    </section>
  )
}
