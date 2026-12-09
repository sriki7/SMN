import { useEffect } from 'react'
import Lenis from 'lenis'
import { MotionConfig } from 'framer-motion'
import phoenix from './assets/logo-phoenix.png'
import { setLenis } from './lib/smooth.js'
import { ScrollProgress } from './components/Fx.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Ticker from './components/Ticker.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Customers from './sections/Customers.jsx'
import Services from './sections/Services.jsx'
import Industries from './sections/Industries.jsx'
import Verticals from './sections/Verticals.jsx'
import Capabilities from './sections/Capabilities.jsx'
import Process from './sections/Process.jsx'
import Asha from './sections/Asha.jsx'
import Contact from './sections/Contact.jsx'

const TICKER = [
  'Permanent Staffing',
  'Contract Staffing',
  'Outsourcing',
  'HR Consulting',
  'Training & Development',
  'Security Services',
  'Payroll & Compliance',
  'Executive Search',
  'Campus Recruitment',
  'Background Verification',
]

export default function App() {
  /* inertial smooth scrolling + smooth in-page anchors */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 })
    setLenis(lenis)
    let raf = 0
    const loop = (t) => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const target = document.querySelector(a.getAttribute('href'))
      if (!target) return
      e.preventDefault()
      lenis.scrollTo(target, { offset: 0, duration: 1.3, force: true })
    }
    document.addEventListener('click', onClick)
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('click', onClick)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <Header />
      <main id="main">
        <Hero />
        <Ticker items={TICKER} mark={phoenix} />
        <About />
        <Customers />
        <Services />
        <Industries />
        <Verticals />
        <Capabilities />
        <Process />
        <Asha />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
