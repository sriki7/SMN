import { useEffect, useState } from 'react'
import logoNavy from '../assets/logo-mark-navy.png'
import logoWhite from '../assets/logo-mark-white.png'
import { company } from '../data/content.js'
import { NAV } from '../data/nav.js'
import { getLenis } from '../lib/smooth.js'
import Icon from './Icon.jsx'

const tel = (p) => `tel:${p.replace(/\s/g, '')}`

export default function Header() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  /* hide on scroll down, reveal on scroll up */
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 8)
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 320)
        last = y
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* freeze page scroll while the menu is open; close on Escape */
  useEffect(() => {
    const lenis = getLenis()
    if (open) lenis?.stop()
    else lenis?.start()
    document.documentElement.classList.toggle('menu-open', open)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const cls = ['hdr', scrolled && 'scrolled', hidden && !open && 'hidden', open && 'menu-on'].filter(Boolean).join(' ')

  return (
    <>
      <header className={cls}>
        <div className="wrap hdr-in">
          <a className="brand" href="#top" aria-label="SMN Phoenix — back to top" onClick={() => setOpen(false)}>
            <img className="brand-dark" src={logoNavy} alt="" width="40" height="32" />
            <img className="brand-light" src={logoWhite} alt="" width="40" height="32" />
            <span>
              <b>SMN Phoenix</b>
              <small>Talent Sourcing LLP</small>
            </span>
          </a>
          <nav className="nav" aria-label="Primary">
            {NAV.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <div className="hdr-cta">
            <a className="btn btn-ember btn-sm" href="#contact">
              Hire talent <Icon name="arrow" />
            </a>
            <button
              type="button"
              className="burger"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <i />
              <i />
            </button>
          </div>
        </div>
      </header>

      <div id="site-menu" className={`menu ${open ? 'open' : ''}`} data-lenis-prevent inert={!open}>
        <nav aria-label="Mobile">
          {NAV.map(([href, label], i) => (
            <a key={href} href={href} style={{ '--i': i }} onClick={() => setOpen(false)}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              {label}
            </a>
          ))}
        </nav>
        <div className="menu-foot">
          {company.phones.map((p) => (
            <a key={p} href={tel(p)}>
              {p}
            </a>
          ))}
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </div>
      </div>
    </>
  )
}
