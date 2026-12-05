import { motion } from 'framer-motion'
import { processSteps } from '../data/content.js'
import { EASE } from '../lib/motion.js'
import { Lines, Reveal } from '../components/Fx.jsx'

export default function Process() {
  return (
    <section className="sec sec-sand process" id="process" aria-labelledby="process-title">
      <div className="wrap">
        <header className="sec-head">
          <p className="eyebrow">How we work</p>
          <Lines
            id="process-title"
            className="h2"
            lines={[
              'From brief to',
              <>
                <em>payroll,</em> end to end.
              </>,
            ]}
          />
        </header>
        <div className="steps-wrap">
          <motion.span
            className="steps-line"
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '0px 0px -15% 0px' }}
            transition={{ duration: 1.6, ease: EASE }}
          />
          <ol className="steps">
            {processSteps.map((s, i) => (
              <Reveal as="li" key={s.title} className="step" delay={0.2 + i * 0.15}>
                <span className="step-n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
