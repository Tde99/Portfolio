'use client'

import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setStatus('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (result.success) {
        setStatus('Message sent successfully! Thank you!')
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus(result.message || 'Failed to send message.')
      }
    } catch (error) {
      setStatus('Error sending message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="circuit-connector">
        <span className="circuit-line left"></span>
        <span className="circuit-line right"></span>
        <span className="circuit-core"></span>
        <span className="circuit-dot"></span>
      </div>

      <section id="contact" className="section cyber-card contact-section">
        <div className="contact-info">
          <div className="section-title">✉ Contact Me</div>
          <p>Have an internship, cybersecurity project or collaboration opportunity? Send me a message.</p>
          <p>📧 tde961@gmail.com</p>
          <p>📍 Istanbul, Turkey</p>
          <p>🔗 github.com/Tde99</p>
        </div>
        <form id="contactForm" className="contact-form" onSubmit={handleSubmit}>
          <div className="input-row">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button className="btn primary" type="submit" disabled={loading}>
            {loading ? 'Sending...' : 'Send Message'}
          </button>
          <p id="formStatus">{status}</p>
        </form>
      </section>
    </>
  )
}