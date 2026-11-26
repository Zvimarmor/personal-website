import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

const SITE = 'https://zvimarmor.com'

const Layout = ({ children, className = '', footerCta = true, noindex = false }) => {
  const { pathname } = useLocation()
  // Each page is its own canonical URL (React 19 hoists these tags into <head>).
  const canonical = SITE + (pathname.replace(/\/+$/, '') || '/')

  // Start each page at the top.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className={`app ${className}`} style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={canonical} />}
      <Navbar />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer showCta={footerCta} />
    </div>
  )
}

export default Layout
