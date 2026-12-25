import { useState } from 'react'
import Code from '../components/Code'
import { email, links } from '../data/content'
import './Contact.css'

export default function Contact() {
  const [copied, setCopied] = useState<'no' | 'yes' | 'failed'>('no')
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied('yes')
    } catch {
      setCopied('failed')
    }
    setTimeout(() => setCopied('no'), 2500)
  }

  const request = `// This opens in your own email app
send({
  to: "louay",
  from: ${JSON.stringify(name || 'your name')},
  message: ${JSON.stringify(message || 'your message')},
})`
  const mail = `mailto:${email}?subject=${encodeURIComponent(name ? `Hello from ${name}` : 'Hello')}&body=${encodeURIComponent(message)}`

  return (
    <section id="contact" className="section contact">
      <h2>Let's build something</h2>
      <div className="contact-grid">
        <div>
          <p>Have a role, a project or a question? Email is the fastest way to reach me.</p>
          <a className="contact-email" href={`mailto:${email}`}>{email}</a>
          <div className="contact-actions">
            <button className="button" type="button" onClick={copy}>
              {copied === 'yes' ? 'Email copied' : copied === 'failed' ? 'Select the email above to copy it' : 'Copy email'}
            </button>
            <a className="button" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="button" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>

        <div className="request">
          <div className="request-fields">
            <label>
              Name
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={80} />
            </label>
            <label>
              Message
              <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} maxLength={1200} />
            </label>
          </div>
          <pre aria-hidden="true"><Code text={request} /></pre>
          <a className="button button-solid" href={mail}>Open in email</a>
        </div>
      </div>
      <a className="contact-top" href="#home">Back to the runway</a>
    </section>
  )
}
