import React, { useState } from 'react';
import { CONTACT_ENDPOINT, LINKS, PERSON } from '../constants';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const Contact: React.FC = () => {
  const [status, setStatus] = useState<Status>('idle');

  const send = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { name, email, subject, message, _honey } = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus('sending');
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, subject, message, _honey, _subject: `Portfolio: ${subject}` }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      // FormSubmit answers 200 with success "false" when it did not deliver the message.
      if (!response.ok || String(result.success) !== 'true') throw new Error(result.message);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="wrap contact-grid">
        <div>
          <h2>Contact me</h2>
          <p>Write to me about research, a role or anything you are building with AI. Your message goes to my inbox.</p>
          <p className="contact-links">
            <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
            {LINKS.map((link) => <a key={link.url} href={link.url}>{link.label}</a>)}
          </p>
        </div>

        <form onSubmit={send}>
          <div className="pair">
            <label>Your name<input id="name" name="name" autoComplete="name" required maxLength={100} /></label>
            <label>Your email<input id="email" name="email" type="email" autoComplete="email" required maxLength={200} /></label>
          </div>
          <label>Subject<input id="subject" name="subject" required maxLength={150} /></label>
          <label>Message<textarea id="message" name="message" rows={6} required maxLength={5000} /></label>
          <input className="trap" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="button" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p className="form-note">Messages are delivered by FormSubmit.</p>
          <p className="status" role="status">
            {status === 'sent' && 'Your message is sent. Thank you, I’ll reply by email.'}
            {status === 'failed' && (
              <>Your message wasn’t sent. Try again, or email me at <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>.</>
            )}
          </p>
        </form>
      </div>
      <p className="wrap foot">{PERSON.fullName}, {PERSON.location}</p>
    </section>
  );
};

export default Contact;
