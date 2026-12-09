import balaji from '../assets/customer-balaji.png'
import bilagi from '../assets/customer-bilagi.png'
import globe from '../assets/customer-globe.png'
import kpr from '../assets/customer-kpr.png'
import renuka from '../assets/customer-renuka.png'
import { customers } from '../data/content.js'
import { Lines, Reveal } from '../components/Fx.jsx'

const LOGOS = { renuka, globe, bilagi, balaji, kpr }

export default function Customers() {
  return (
    <section className="sec customers" id="customers" aria-labelledby="customers-title">
      <div className="wrap">
        <header className="sec-head">
            <p className="eyebrow">Our customers</p>
            <Lines
              id="customers-title"
              className="h2"
              lines={[
                <>
                  Companies we <em>serve.</em>
                </>,
              ]}
            />
        </header>
        <ul className="cust-grid">
          {customers.map((c, i) => (
            <Reveal as="li" key={c.key} className="cust" delay={i * 0.07} y={20}>
              <span className="cust-logo">
                <img src={LOGOS[c.key]} alt={`${c.name} logo`} loading="lazy" decoding="async" />
              </span>
              <span className="cust-name">{c.name}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
