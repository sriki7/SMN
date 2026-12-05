import { motion } from 'framer-motion'
import consultant from '../assets/consultant.webp'
import logoWhite from '../assets/logo-mark-white.png'
import { company, services, verticals, industries } from '../data/content.js'
import { EASE } from '../lib/motion.js'
import { Lines, Counter, Magnet } from '../components/Fx.jsx'
import Badge from '../components/Badge.jsx'
import Icon from '../components/Icon.jsx'

const rise = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE, delay },
})

export default function Hero() {
  /* every number here is counted from the content file — nothing invented */
  const facts = [
    [services.length, 'Core services'],
    [verticals.length, 'Practice verticals'],
    [industries.length, 'Industries served'],
    [company.offices.length, 'Offices in Karnataka'],
  ]

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <motion.p className="eyebrow" {...rise(0.15)}>
            HR &amp; workforce partner · Kalaburagi · Bengaluru
          </motion.p>
          <Lines
            as="h1"
            id="hero-title"
            className="hero-title"
            onMount
            delay={0.25}
            lines={[
              'Building the',
              <>
                <em>people</em> behind
              </>,
              'bold & growing',
              'businesses.',
            ]}
          />
          <motion.p className="hero-lede" {...rise(0.75)}>
            {company.subTagline} — from one CXO hire to a thousand deployed workers.
          </motion.p>
          <motion.div className="hero-ctas" {...rise(0.9)}>
            <Magnet>
              <a className="btn btn-ember" href="#contact">
                Hire talent <Icon name="arrow" />
              </a>
            </Magnet>
            <a className="link-arrow" href="#asha">
              <span>Talk to Asha, our hiring guide</span> <Icon name="arrow" />
            </a>
          </motion.div>
        </div>

        <div className="hero-visual">
          <span className="hv-outline" aria-hidden="true" />
          <motion.div
            className="hv-frame"
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 1.25, ease: EASE, delay: 0.3 }}
          >
            <motion.span
              className="hv-sun"
              aria-hidden="true"
              initial={{ y: '70%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 2, ease: EASE, delay: 0.6 }}
            />
            <motion.img
              className="hv-person"
              src={consultant}
              alt="SMN Phoenix hiring consultant holding a folder"
              width="434"
              height="1238"
              fetchPriority="high"
              style={{ x: '-51%' }}
              initial={{ y: 48, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.55 }}
            />
          </motion.div>
          <motion.div
            className="hv-badge-wrap"
            initial={{ scale: 0.6, opacity: 0, rotate: -40 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 1.1 }}
          >
            <Badge className="hv-badge" logo={logoWhite} text="SMN PHOENIX · TALENT SOURCING LLP · BUILDING PEOPLE · " />
          </motion.div>
          <motion.p className="hv-note" {...rise(1.3)}>
            <span className="dot" aria-hidden="true" />
            Open for staffing mandates — permanent, contract &amp; RPO
          </motion.p>
        </div>
      </div>

      <div className="wrap">
        <dl className="hero-facts">
          {facts.map(([n, label]) => (
            <div className="fact" key={label}>
              <dt>{label}</dt>
              <dd>
                <Counter to={n} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
