// Site mark: a cream "Z" on a Chile Rojo tile, with a leaf sprouting out of the corner.
// Keep in sync with public/favicon.svg.
const Logo = ({ size = 32, className = '' }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <rect y="9" width="55" height="55" rx="15" fill="#AE431E" />
    <path fill="#FFF6EA" d="M14 23h27v7L24 44h17v7H14v-7l17-14H14z" />
    <path className="logo-leaf" fill="#8A8635" d="M41 22c-.5-11 7.5-19.5 22-21 .2 13.5-8.5 21.5-22 21z" />
    <path fill="none" stroke="#FBF5EC" strokeWidth="1.6" strokeLinecap="round" opacity=".7" d="M43 20 59 5" />
  </svg>
)

export default Logo
