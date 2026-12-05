import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { EASE } from '../lib/motion.js'

/** Fade-and-rise when the element scrolls into view (once). */
export function Reveal({ as = 'div', delay = 0, y = 28, className = '', children, ...rest }) {
  const M = motion[as] || motion.div
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

/** Masked line-by-line heading reveal. Each entry in `lines` is one visual line. */
export function Lines({ as = 'h2', lines, className = '', delay = 0, stagger = 0.09, onMount = false, ...rest }) {
  const M = motion[as] || motion.h2
  const trigger = onMount
    ? { initial: 'hide', animate: 'show' }
    : { initial: 'hide', whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }
  return (
    <M className={`lines ${className}`} {...trigger} {...rest}>
      {lines.map((line, i) => (
        <span className="ln" key={i}>
          <motion.span
            className="ln-in"
            variants={{
              hide: { y: '110%' },
              show: { y: '0%', transition: { duration: 1.05, ease: EASE, delay: delay + i * stagger } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </M>
  )
}

/** Counts up to `to` the first time it is seen; renders two digits ("05"). */
export function Counter({ to, duration = 1.4 }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(to)
      return
    }
    let raf = 0
    const t0 = performance.now()
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / (duration * 1000))
      setValue(Math.round((1 - (1 - p) ** 3) * to))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, to, duration])
  return (
    <span ref={ref} aria-label={String(to)}>
      {String(value).padStart(2, '0')}
    </span>
  )
}

/** Magnetic hover for primary CTAs (fine pointers only). */
export function Magnet({ padding = 90, strength = 4, children }) {
  const ref = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    let active = false
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const inside =
        e.clientX > r.left - padding && e.clientX < r.right + padding && e.clientY > r.top - padding && e.clientY < r.bottom + padding
      if (inside) {
        active = true
        el.style.transition = 'transform .3s ease-out'
        el.style.transform = `translate3d(${(e.clientX - (r.left + r.width / 2)) / strength}px, ${(e.clientY - (r.top + r.height / 2)) / strength}px, 0)`
      } else if (active) {
        active = false
        el.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)'
        el.style.transform = 'translate3d(0,0,0)'
      }
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [padding, strength])
  return (
    <span ref={ref} className="magnet">
      {children}
    </span>
  )
}

function Word({ word, i, n, progress }) {
  const start = i / n
  const opacity = useTransform(progress, [start, Math.min(1, start + 2.5 / n)], [0.16, 1])
  return (
    <motion.span style={{ opacity }} className="sw">
      {word}{' '}
    </motion.span>
  )
}

/** Paragraph whose words ink in as you scroll past it. */
export function ScrollText({ text, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Word key={i} word={w} i={i} n={words.length} progress={scrollYProgress} />
        ))}
      </span>
    </p>
  )
}

/** 2px ember reading-progress line pinned to the top edge. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return <motion.div className="progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
}
