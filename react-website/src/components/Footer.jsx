import { Link } from 'react-router-dom'
import Icon from './Icon'
import { FooterPlants } from './Plants'
import './Footer.css'

const socials = [
  { href: 'https://github.com/zvimarmor', icon: 'github', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/zvimarmor', icon: 'linkedin', label: 'LinkedIn' },
  { href: 'mailto:zvimarmor@gmail.com', icon: 'mail', label: 'Email' },
]

const Footer = ({ showCta = true }) => (
  <footer className="footer">
    {showCta && <FooterPlants />}
    <div className="container">
      {showCta && (
      <div className="footer-cta">
        <h2 className="footer-title">
          Have an idea, a question,
          <br />
          <em>or just want to talk?</em>
        </h2>
        <Link to="/contact" className="btn btn--primary">
          Get in touch <Icon name="arrowRight" size={16} />
        </Link>
      </div>
      )}

      <div className="footer-bottom">
        <p className="footer-copy">
          © {new Date().getFullYear()} Zvi Marmor
          <span className="footer-credit">
            Pothos photo by Ddra5202,{' '}
            <a href="https://commons.wikimedia.org/wiki/File:Epipremnum_Aureum_(Devil%27s_Ivy)_cutting.png" target="_blank" rel="noopener noreferrer">
              CC BY-SA 4.0
            </a>
          </span>
        </p>
        <div className="footer-links">
          {socials.map(({ href, icon, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              title={label}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <Icon name={icon} size={18} />
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
)

export default Footer
