import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Link2, Send, MapPin, CheckCircle, XCircle } from 'lucide-react';

// ─── EmailJS Setup ────────────────────────────────────────────────────────────
// 1. Sign up FREE at https://www.emailjs.com
// 2. Create an Email Service and note the Service ID
// 3. Create an Email Template with variables: {{from_name}}, {{from_email}}, {{message}}
// 4. Go to Account → API Keys and copy your Public Key
// Replace the three placeholder strings below with your real values:
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
// ─────────────────────────────────────────────────────────────────────────────

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null); // { type: 'success' | 'error', msg: string }

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const showToast = (type, msg) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: form.name, from_email: form.email, message: form.message },
        EMAILJS_PUBLIC_KEY,
      );
      showToast('success', 'Message sent successfully! I will get back to you soon.');
      setForm({ name: '', email: '', message: '' });
    } catch {
      showToast('error', 'Failed to send message. Please try emailing me directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-grid">
          {/* Info */}
          <div className="contact-info">
            <h3>Let's collaborate on your next project</h3>
            <p>
              Whether you have a question, an opportunity, or just want to say hi —
              I will get back to you as soon as possible.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <div className="icon-wrapper"><Mail size={20} /></div>
                <div className="item-text">
                  <h4>Email</h4>
                  <a href="mailto:kathirvelrajmohan9498@gmail.com">kathirvelrajmohan9498@gmail.com</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="icon-wrapper"><Link2 size={20} /></div>
                <div className="item-text">
                  <h4>LinkedIn</h4>
                  <a href="https://www.linkedin.com/in/kathirvelrajmohan/" target="_blank" rel="noopener noreferrer">inkedin.com/in/kathirvelrajmohan/</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="icon-wrapper"><MapPin size={20} /></div>
                <div className="item-text">
                  <h4>Location</h4>
                  <span>Chennai, Tamil Nadu, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-container">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name" name="name" type="text"
                  value={form.name} onChange={handleChange}
                  required placeholder="Your Name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email" name="email" type="email"
                  value={form.email} onChange={handleChange}
                  required placeholder="your@email.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message" name="message" rows="5"
                  value={form.message} onChange={handleChange}
                  required placeholder="How can I help you?"
                />
              </div>
              <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
                {loading ? 'Sending…' : <><Send size={18} /> Send Message</>}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Toast Popup */}
      {toast && (
        <div className={`toast-popup toast-${toast.type}`}>
          {toast.type === 'success'
            ? <CheckCircle size={20} className="toast-icon" />
            : <XCircle size={20} className="toast-icon" />}
          <span>{toast.msg}</span>
        </div>
      )}
    </section>
  );
};

export default Contact;
