import { useState } from 'react'
import { sendContactAPI } from '../store'

export default function Contact() {
  const [form, setForm]       = useState({ name:'', email:'', subject:'', message:'' })
  const [loading, setLoading] = useState(false)
  const [sent, setSent]       = useState(false)
  const [error, setError]     = useState('')

  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async e => {
    e.preventDefault()
    setError('')
    if (!form.name || !form.email || !form.subject || !form.message) {
      return setError('All fields are required.')
    }
    setLoading(true)
    try {
      await sendContactAPI(form)
      setSent(true)
      setForm({ name:'', email:'', subject:'', message:'' })
    } catch {
      setError('Failed to send message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact">
      <span className="section-label">&#x25CB; Let's talk</span>
      <h2 className="section-title">Get in touch</h2>
      <p className="section-desc">Available for senior software engineering roles, freelance projects, and consulting. Let's connect!</p>

      <div className="contact-grid">
        <div className="contact-info">
          <div className="contact-item">
            <div className="contact-icon ci-purple">&#x2709;</div>
            <div>
              <div className="contact-label">Primary Email</div>
              <div className="contact-val">asadoraclebd7@gmail.com</div>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon ci-purple" style={{ background:'rgba(26,158,117,0.1)', color:'var(--green)' }}>&#x2709;</div>
            <div>
              <div className="contact-label">Secondary Email</div>
              <div className="contact-val">asadpointer@gmail.com</div>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon ci-green">&#x260F;</div>
            <div>
              <div className="contact-label">Mobile (WhatsApp)</div>
              <div className="contact-val">(+88) 01404866793</div>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon ci-blue">in</div>
            <div>
              <div className="contact-label">LinkedIn</div>
              <div className="contact-val">linkedin.com/in/md-asadul-islam-asad</div>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon ci-amber">&#x1F4CD;</div>
            <div>
              <div className="contact-label">Location</div>
              <div className="contact-val">Dhamrai, Dhaka, Bangladesh</div>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon" style={{ background:'rgba(90,79,207,0.1)', color:'var(--accent)', width:'38px', height:'38px', borderRadius:'var(--radius-sm)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>&#x1F310;</div>
            <div>
              <div className="contact-label">Languages</div>
              <div className="contact-val">Bengali, English, Indonesian, Japanese</div>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          {sent && (
            <div style={{ background:'var(--green-bg)', color:'var(--green)', border:'1px solid rgba(26,158,117,0.2)', borderRadius:'var(--radius-sm)', padding:'12px 16px', marginBottom:'12px', fontSize:'13px' }}>
              ✓ Message sent! I'll get back to you soon.
            </div>
          )}
          {error && (
            <div style={{ background:'rgba(192,64,64,0.08)', color:'var(--red)', border:'1px solid rgba(192,64,64,0.2)', borderRadius:'var(--radius-sm)', padding:'12px 16px', marginBottom:'12px', fontSize:'13px' }}>
              {error}
            </div>
          )}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Your name</label>
              <input className="form-control" type="text" name="name" placeholder="John Smith" value={form.name} onChange={onChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Email address</label>
              <input className="form-control" type="email" name="email" placeholder="john@example.com" value={form.email} onChange={onChange} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Subject</label>
            <input className="form-control" type="text" name="subject" placeholder="Job opportunity / Project inquiry" value={form.subject} onChange={onChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea className="form-control" name="message" rows="5" placeholder="Tell me about the opportunity or project..." value={form.message} onChange={onChange} />
          </div>
          <button className="form-submit" type="submit" disabled={loading}>
            {loading ? 'Sending...' : '→ Send message'}
          </button>
        </form>
      </div>
    </section>
  )
}
