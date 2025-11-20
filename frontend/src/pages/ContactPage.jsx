import React, { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setError('Please fill in all fields.')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address.')
      return
    }

    console.log('Form submitted:', formData)
    setSubmitted(true)
    setError('')

    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className="container page-container">
      {/* Page Header */}
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Reach out with any questions or feedback.</p>
      </div>

      {/* Contact Grid */}
      <div className="contact-grid">
        {/* Left Column - Quick Info */}
        <div className="contact-left">
          {/* Quick Contact Cards */}
          <div className="quick-contact-cards">
            <div className="quick-contact-card">
              <div className="card-icon">📧</div>
              <h3>Email</h3>
              <a href="mailto:hello@waterwise.org">hello@waterwise.org</a>
            </div>

            <div className="quick-contact-card">
              <div className="card-icon">📱</div>
              <h3>Phone</h3>
              <a href="tel:+1234567890">+1 (234) 567-890</a>
            </div>

            <div className="quick-contact-card">
              <div className="card-icon">📍</div>
              <h3>Address</h3>
              <p>Water Conservation Hub<br />123 Green Street<br />Earth 🌍</p>
            </div>

            <div className="quick-contact-card">
              <div className="card-icon">🕐</div>
              <h3>Hours</h3>
              <p>Mon-Fri: 9AM - 6PM<br />Sat: 10AM - 4PM<br />Sun: Closed</p>
            </div>
          </div>

          {/* Social Media */}
          <div className="social-section">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" title="Twitter">𝕏</a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook">f</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" title="Instagram">📷</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" title="LinkedIn">in</a>
            </div>
          </div>
        </div>

        {/* Right Column - Contact Form */}
        <div className="contact-right">
          <div className="form-card">
            <h2>Send us a Message</h2>

            {submitted ? (
              <div className="success-message">
                <div className="success-icon">✅</div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                {error && <div className="error-alert">{error}</div>}

                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Feature Request, Bug Report, etc."
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us more..."
                    rows="6"
                    required
                  />
                </div>

                <button type="submit" className="btn-send">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          <details className="faq-card">
            <summary>How do I create an account?</summary>
            <p>You can sign up using your email or Google account on the login page. It only takes a few seconds!</p>
          </details>

          <details className="faq-card">
            <summary>Is my data safe?</summary>
            <p>Yes, we use Firebase security and encrypt all sensitive information with industry-standard protocols.</p>
          </details>

          <details className="faq-card">
            <summary>Can I delete my account?</summary>
            <p>Yes, you can request account deletion by contacting our support team at hello@waterwise.org</p>
          </details>

          <details className="faq-card">
            <summary>How often is content updated?</summary>
            <p>We add new tips and quiz questions regularly. Follow us on social media for the latest updates!</p>
          </details>

          <details className="faq-card">
            <summary>Can I share my certificate?</summary>
            <p>Absolutely! Download your certificate and share it with friends on social media to inspire others.</p>
          </details>

          <details className="faq-card">
            <summary>Is Water Wise free?</summary>
            <p>Yes, Water Wise is completely free! Our mission is to make water conservation education accessible to everyone.</p>
          </details>
        </div>
      </section>
    </div>
  )
}

