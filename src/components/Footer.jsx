import logo from '../assets/logo-emblem.png'
import { company } from '../data/content.js'
import { NAV } from '../data/nav.js'
import Icon from './Icon.jsx'
import Socials from './Socials.jsx'

const tel = (p) => `tel:${p.replace(/\s/g, '')}`

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-top">
          <p className="foot-tag">
            Building People… <em>Empowering Businesses.</em>
          </p>
          <a className="btn btn-saffron" href="#contact">
            Hire talent <Icon name="arrow" />
          </a>
        </div>

        <div className="foot-grid">
          <div className="foot-brand">
            <img src={logo} alt="SMN Pheonix Talent Sourcing LLP logo" width="84" height="84" />
            <b>SMN Pheonix Talent</b>
            <span>Sourcing LLP</span>
            <Socials />
          </div>
          <div>
            <h4>Explore</h4>
            {NAV.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <h4>Talk to us</h4>
            {company.phones.map((p) => (
              <a key={p} href={tel(p)}>
                {p}
              </a>
            ))}
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </div>
          <div>
            <h4>Offices</h4>
            {company.offices.map((o) => (
              <a key={o.key} href="#contact">
                {o.name} · {o.city}
              </a>
            ))}
          </div>
        </div>

        <div className="foot-legal">
          <span>
            © {new Date().getFullYear()} {company.name} · LLP No. {company.llp} · GST {company.gst}
          </span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
      <div className="foot-word" aria-hidden="true">
        SMN Pheonix
      </div>
    </footer>
  )
}
