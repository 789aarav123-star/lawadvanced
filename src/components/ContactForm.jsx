'use client';

import { useState } from 'react';

const CASE_TYPES = [
  'Civil Rights Litigation',
  'Consumer Advocacy Litigation',
  'Corporate Litigation',
  'Criminal Defence Litigation',
  "Landlord & Tenant Litigation",
  'Legal Consulting',
  'Power of Attorney',
  'Property Damage Litigation',
  'Property Dispute Litigation',
  'Small Business Litigation',
  'Other',
];

export default function ContactForm() {
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    case_type: '',
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const validate = () => {
    const errs = {};
    if (!form.full_name.trim()) errs.full_name = 'Full name is required';
    if (!form.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Please enter a valid email';
    }
    if (!form.case_type) errs.case_type = 'Please select a case type';
    if (!form.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: '', message: '' });

    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }

      setFeedback({ type: 'success', message: "Thank you! We've received your inquiry and will be in touch shortly." });
      setForm({ full_name: '', email: '', phone: '', case_type: '', message: '', honeypot: '' });
      setStatus('success');
      setTimeout(() => setStatus('idle'), 4000);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Something went wrong. Please try again or call us at 984-9087251.' });
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="contact__form" noValidate>
      <div style={{ position: 'absolute', left: '-9999px', opacity: 0 }} aria-hidden="true">
        <label htmlFor="honeypot">Leave this empty</label>
        <input id="honeypot" name="honeypot" type="text" value={form.honeypot} onChange={handleChange} tabIndex={-1} autoComplete="off" />
      </div>

      <div className="contact__form-row">
        <div className="contact__form-group">
          <label htmlFor="full_name" className="contact__label">Full Name <span style={{ color: 'var(--color-secondary)' }}>*</span></label>
          <input type="text" id="full_name" name="full_name" value={form.full_name} onChange={handleChange} className={`contact__input ${errors.full_name ? 'contact__input--error' : ''}`} placeholder="Your full name" required />
          {errors.full_name && <span className="contact__error-text">{errors.full_name}</span>}
        </div>
        <div className="contact__form-group">
          <label htmlFor="email" className="contact__label">Email Address <span style={{ color: 'var(--color-secondary)' }}>*</span></label>
          <input type="email" id="email" name="email" value={form.email} onChange={handleChange} className={`contact__input ${errors.email ? 'contact__input--error' : ''}`} placeholder="your@email.com" required />
          {errors.email && <span className="contact__error-text">{errors.email}</span>}
        </div>
      </div>

      <div className="contact__form-group">
        <label htmlFor="phone" className="contact__label">Phone Number</label>
        <input type="tel" id="phone" name="phone" value={form.phone} onChange={handleChange} className="contact__input" placeholder="984-9087251" />
      </div>

      <div className="contact__form-group">
        <label htmlFor="case_type" className="contact__label">Case Type <span style={{ color: 'var(--color-secondary)' }}>*</span></label>
        <select id="case_type" name="case_type" value={form.case_type} onChange={handleChange} className={`contact__input contact__select ${errors.case_type ? 'contact__input--error' : ''}`} required>
          <option value="">Select a case type...</option>
          {CASE_TYPES.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
        {errors.case_type && <span className="contact__error-text">{errors.case_type}</span>}
      </div>

      <div className="contact__form-group">
        <label htmlFor="message" className="contact__label">Describe Your Case <span style={{ color: 'var(--color-secondary)' }}>*</span></label>
        <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} className={`contact__input contact__textarea ${errors.message ? 'contact__input--error' : ''}`} placeholder="Briefly describe your legal matter so we can prepare before contacting you..." required />
        {errors.message && <span className="contact__error-text">{errors.message}</span>}
      </div>

      {feedback.message && (
        <div className={`form-feedback form-feedback--${feedback.type}`} role="alert">
          <i className={`fas ${feedback.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`} />
          <span>{feedback.message}</span>
        </div>
      )}

      <button type="submit" className="btn btn--primary btn--lg contact__submit" disabled={status === 'loading'}>
        {status === 'loading' ? (
          <><span className="spinner" /> Sending...</>
        ) : (
          <><i className="fas fa-paper-plane" /> Send Your Case Details</>
        )}
      </button>
    </form>
  );
}
