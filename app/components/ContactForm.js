'use client';

import { useState } from 'react';

export default function ContactForm({ idPrefix = 'contact', className = '' }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', website: '', message: '' });
  const [status, setStatus] = useState('idle');

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setStatus((current) => current === 'error' ? 'idle' : current);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setStatus(response.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="shared-contact-success" role="status">
        <h3 className="serif">Thanks — your message has been sent.</h3>
        <p>We’ll reply within one working day.</p>
      </div>
    );
  }

  return (
    <form className={`shared-contact-form ${className}`} onSubmit={handleSubmit}>
      <div className="shared-contact-field">
        <label htmlFor={`${idPrefix}-name`}>Name</label>
        <input id={`${idPrefix}-name`} name="name" autoComplete="name" required value={form.name} onChange={(event) => updateField('name', event.target.value)} />
      </div>
      <div className="shared-contact-field">
        <label htmlFor={`${idPrefix}-email`}>Email</label>
        <input id={`${idPrefix}-email`} name="email" type="email" autoComplete="email" required value={form.email} onChange={(event) => updateField('email', event.target.value)} />
      </div>
      <div className="shared-contact-field">
        <label htmlFor={`${idPrefix}-phone`}>Phone <span>(optional)</span></label>
        <input id={`${idPrefix}-phone`} name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={(event) => updateField('phone', event.target.value)} />
      </div>
      <div className="shared-contact-field">
        <label htmlFor={`${idPrefix}-website`}>Current website <span>(optional)</span></label>
        <input id={`${idPrefix}-website`} name="website" type="url" autoComplete="url" placeholder="https://example.com" value={form.website} onChange={(event) => updateField('website', event.target.value)} />
      </div>
      <div className="shared-contact-field">
        <label htmlFor={`${idPrefix}-message`}>Message</label>
        <textarea id={`${idPrefix}-message`} name="message" rows="4" required value={form.message} onChange={(event) => updateField('message', event.target.value)} />
      </div>
      {status === 'error' && <p className="shared-contact-error" role="alert">We couldn’t send your message. Please email <a href="mailto:hello@salaro.com">hello@salaro.com</a>.</p>}
      <p className="shared-contact-privacy">By sending this form, you agree to our <a href="/privacy">Privacy Policy</a>.</p>
      <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'} <span aria-hidden="true">→</span></button>
    </form>
  );
}
