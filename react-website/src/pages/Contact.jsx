import { useState } from 'react'
import Layout from '../components/Layout'
import Icon from '../components/Icon'
import { HeaderPlants } from '../components/Plants'
import './Contact.css'

const EMAIL = 'zvimarmor@gmail.com'

const channels = [
  { href: `mailto:${EMAIL}`, icon: 'mail', label: 'Email', value: EMAIL },
  { href: 'https://www.linkedin.com/in/zvimarmor', icon: 'linkedin', label: 'LinkedIn', value: 'in/zvimarmor' },
  { href: 'https://github.com/zvimarmor', icon: 'github', label: 'GitHub', value: '@zvimarmor' },
  { href: 'https://www.facebook.com/zvimarmor', icon: 'facebook', label: 'Facebook', value: 'zvimarmor' },
]

const Contact = () => {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus('sent')
      form.reset()
    } catch (err) {
      console.error('Contact form error:', err)
      setStatus('error')
    }
  }

  return (
    <Layout footerCta={false}>
      <div className="container">
        <header className="page-header">
          <HeaderPlants />
          <p className="eyebrow">Contact</p>
          <h1 className="page-title">Let&rsquo;s talk</h1>
          <p className="page-lede">
            I&rsquo;m always happy to talk about AI, neuroscience, philosophy, or a project you&rsquo;re building. The
            fastest way to reach me is email.
          </p>
        </header>

        <div className="contact-grid">
          <ul className="channel-list">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  className="channel"
                  {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="channel-icon">
                    <Icon name={c.icon} size={18} />
                  </span>
                  <span className="channel-text">
                    <span className="channel-label">{c.label}</span>
                    <span className="channel-value">{c.value}</span>
                  </span>
                  <Icon name="arrowUpRight" size={16} className="channel-arrow" />
                </a>
              </li>
            ))}
          </ul>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h2 className="contact-form-title">Or leave a message</h2>
            <input type="hidden" name="_subject" value="New message from zvimarmor.com" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="text" name="_honey" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            <label className="field">
              <span>Name</span>
              <input type="text" name="name" autoComplete="name" required />
            </label>
            <label className="field">
              <span>Email</span>
              <input type="email" name="email" autoComplete="email" required />
            </label>
            <label className="field">
              <span>Message</span>
              <textarea name="message" rows="5" required />
            </label>

            <button type="submit" className="btn btn--primary contact-submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
              {status !== 'sending' && <Icon name="arrowRight" size={16} />}
            </button>

            <p className="form-status" role="status" aria-live="polite">
              {status === 'sent' && <span className="ok">Message sent. I&rsquo;ll get back to you soon.</span>}
              {status === 'error' && (
                <span className="err">
                  Something went wrong. Please email me directly at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                </span>
              )}
            </p>
          </form>
        </div>
      </div>
    </Layout>
  )
}

export default Contact
