// Decorative tropical plants: real photographic cutouts (see public/images/plants/CREDITS.md).
import './Plants.css'

const SRC = {
  monsteraA: '/images/plants/monstera-a.webp',
  monsteraB: '/images/plants/monstera-b.webp',
  palm: '/images/plants/palm-frond.webp',
  pothos: '/images/plants/pothos-vine.webp',
}

const Plant = ({ src, className = '', eager = false }) => (
  <img
    src={SRC[src]}
    alt=""
    aria-hidden="true"
    draggable="false"
    className={`plant ${className}`}
    loading={eager ? 'eager' : 'lazy'}
    decoding="async"
  />
)

/* Home hero: a lush cluster on the right, spilling below the band */
export const HeroPlants = () => (
  <div className="hero-plants" aria-hidden="true">
    <Plant src="palm" className="hp-palm sway sway--alt" eager />
    <Plant src="monsteraA" className="hp-monstera-back sway sway--alt" eager />
    <Plant src="pothos" className="hp-pothos sway sway--slow" eager />
    <Plant src="monsteraB" className="hp-monstera-front sway" eager />
  </div>
)

/* Page headers (Projects, Writing, 404): a leaf peeking in + a hanging pothos */
export const HeaderPlants = () => (
  <div className="header-plants" aria-hidden="true">
    <Plant src="monsteraB" className="hdp-monstera sway" eager />
    <Plant src="pothos" className="hdp-pothos sway sway--slow" eager />
  </div>
)

/* A single leaf peeking in from the page edge, between sections */
export const EdgePlant = ({ side = 'left', src = 'palm', className = '' }) => (
  <div className={`edge-plant edge-plant--${side} ${className}`} aria-hidden="true">
    <Plant src={src} className="sway sway--alt" />
  </div>
)

/* Footer: leaves growing up from the bottom corner */
export const FooterPlants = () => (
  <div className="footer-plants" aria-hidden="true">
    <Plant src="palm" className="fp-palm sway sway--alt" />
    <Plant src="monsteraA" className="fp-monstera sway" />
  </div>
)
