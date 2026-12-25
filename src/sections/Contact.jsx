import { useState } from 'react'
import { Check, Copy, Mail, Send } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { contactDetails } from '../data/contact'
import '../styles/contact.css'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function Contact() {
  const [form, setForm] = useState(initialForm)
  const [feedback, setFeedback] = useState(null)
  const [copyStatus, setCopyStatus] = useState('')

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactDetails.email)
      setCopyStatus('Email copied')
    } catch {
      setCopyStatus('Copy unavailable')
    }
  }

  const submitForm = (event) => {
    event.preventDefault()

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const missingField = Object.entries(form).find(([, value]) => !value.trim())

    if (missingField) {
      setFeedback({ type: 'error', text: 'Please complete every field before continuing.' })
      return
    }

    if (!emailPattern.test(form.email.trim())) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' })
      return
    }

    const subject = encodeURIComponent(form.subject.trim())
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    )

    window.location.href = `mailto:${contactDetails.email}?subject=${subject}&body=${body}`
    setFeedback({
      type: 'success',
      text: 'Your email draft is prepared. Your email app may open; nothing has been sent automatically.',
    })
  }

  return (
    <section className="portfolio-section contact-section" id="contact">
      <div className="section-shell">
        <SectionHeading
          eyebrow="08 / Contact"
          title="Let's Connect"
          description="Open to collaboration, internships and opportunities to contribute, learn and build thoughtfully."
        />

        <div className="contact-layout">
          <aside className="contact-details" aria-label="Direct contact details">
            <p className="contact-introduction">
              For project discussions, internship opportunities or a professional introduction, reach out directly.
            </p>

            <div className="contact-links">
              <a className="contact-link" href={`mailto:${contactDetails.email}`}>
                <span className="contact-link-icon"><Mail size={18} strokeWidth={1.7} /></span>
                <span>
                  <small>Email</small>
                  <strong>{contactDetails.email}</strong>
                </span>
              </a>

              <a className="contact-link" href={contactDetails.linkedin} target="_blank" rel="noreferrer">
                <span className="contact-link-icon contact-brand-mark" aria-hidden="true">in</span>
                <span>
                  <small>LinkedIn</small>
                  <strong>linkedin.com/in/madhumidhan07</strong>
                </span>
              </a>

              <a className="contact-link" href={contactDetails.github} target="_blank" rel="noreferrer">
                <span className="contact-link-icon contact-brand-mark" aria-hidden="true">GH</span>
                <span>
                  <small>GitHub</small>
                  <strong>github.com/Madhumidhan07</strong>
                </span>
              </a>
            </div>

            <button className="copy-email-button" type="button" onClick={copyEmail}>
              {copyStatus === 'Email copied' ? <Check size={16} /> : <Copy size={16} />}
              {copyStatus || 'Copy email address'}
            </button>
          </aside>

          <form className="contact-form" onSubmit={submitForm} noValidate>
            <div className="form-row">
              <label htmlFor="contact-name">Full Name</label>
              <input id="contact-name" name="name" value={form.name} onChange={updateField} autoComplete="name" />
            </div>
            <div className="form-row">
              <label htmlFor="contact-email">Email Address</label>
              <input id="contact-email" name="email" type="email" value={form.email} onChange={updateField} autoComplete="email" />
            </div>
            <div className="form-row">
              <label htmlFor="contact-subject">Subject</label>
              <input id="contact-subject" name="subject" value={form.subject} onChange={updateField} />
            </div>
            <div className="form-row">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" rows="6" value={form.message} onChange={updateField} />
            </div>

            {feedback && (
              <p className={`form-feedback form-feedback--${feedback.type}`} role="status">
                {feedback.text}
              </p>
            )}

            <button className="contact-submit" type="submit">
              Prepare email <Send size={16} strokeWidth={1.8} />
            </button>
            <p className="form-disclaimer">This form prepares an email draft in your default email app. It does not send or store messages.</p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
