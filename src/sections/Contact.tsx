import { useState, type FormEvent } from 'react'
import Code from '../components/Code'
import { contactKey, links } from '../data/content'
import './Contact.css'

type Status = 'idle' | 'sending' | 'sent' | 'failed'

// Web3Forms delivers the message, so my address never appears in the site.
async function deliver(form: { name: string; email: string; message: string; botcheck: boolean }) {
  if (!contactKey) throw new Error('VITE_WEB3FORMS_KEY is missing. See .env.example')
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: contactKey,
      subject: `Portfolio message from ${form.name}`,
      from_name: form.name,
      replyto: form.email,
      ...form,
    }),
    signal: AbortSignal.timeout(15000),
  })
  const result: { success?: boolean; message?: string } = await response.json()
  if (!response.ok || !result.success) throw new Error(result.message ?? 'The message was not accepted')
}

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return
    const botcheck = new FormData(e.currentTarget).has('botcheck')
    setStatus('sending')
    try {
      await deliver({ name: name.trim(), email: email.trim(), message: message.trim(), botcheck })
      setStatus('sent')
      setMessage('')
    } catch (error) {
      console.error(error)
      setStatus('failed')
    }
  }

  // Clears the last result as soon as someone starts writing again.
  const edit = (set: (value: string) => void) => (value: string) => {
    set(value)
    if (status !== 'sending') setStatus('idle')
  }
  const editName = edit(setName)
  const editEmail = edit(setEmail)
  const editMessage = edit(setMessage)

  const request = `send({
  to: "louay",
  from: ${JSON.stringify(email || 'your email')},
  message: ${JSON.stringify(message || 'your message')},
})`

  return (
    <section id="contact" className="section contact">
      <h2>Let's build something</h2>
      <div className="contact-grid">
        <div>
          <p>Have a role, a project or a question? Send me a message and I'll reply to your email.</p>
          <div className="contact-actions">
            <a className="button" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="button" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>

        <form className="request" onSubmit={submit}>
          <div className="request-fields">
            <label>
              Name
              <input id="contact-name" name="name" value={name} onChange={(e) => editName(e.target.value)} autoComplete="name" maxLength={80} required pattern=".*\S.*" title="Enter your name" />
            </label>
            <label>
              Your email
              <input name="email" type="email" value={email} onChange={(e) => editEmail(e.target.value)} autoComplete="email" maxLength={120} required />
            </label>
            <label>
              Message
              <textarea name="message" rows={4} value={message} onChange={(e) => editMessage(e.target.value)} maxLength={3000} required />
            </label>
            {/* People never see this box. Bots tick it, and their message is dropped. */}
            <input className="request-trap" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          </div>
          <pre aria-hidden="true"><Code text={request} /></pre>
          <button className="button button-solid" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending' : 'Send message'}
          </button>
          <p className="request-status" role="status">
            {status === 'sent' && `Message sent. I'll reply to ${email.trim()}.`}
            {status === 'failed' && (
              <>Your message didn't send, and your text is still here. Try again, or reach me on <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>.</>
            )}
          </p>
        </form>
      </div>
      <a className="contact-top" href="#home">Back to the runway</a>
    </section>
  )
}
