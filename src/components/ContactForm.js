'use client';

import { useRef, useState } from 'react';
import siteConfig, { prototypeMailto } from '@/config/siteConfig';
import { isFormConfigured, LIMITS, submitEnquiry, validateEnquiry } from '@/lib/contact';

/**
 * Contact section: enquiry form (stored in Google Sheets through Google Apps
 * Script) and the privacy policy disclosure.
 *
 * - Native `required` / `type=email` validation, as in the original, plus a
 *   JavaScript check on submit (trimmed values, stricter email pattern).
 * - Loading state, success and error messages in the same #msg status line.
 * - Double-submit protection: the button is disabled and a ref guard blocks
 *   repeated submits while a request is in flight.
 */
const SERVICES = [
  'AI workflow automation',
  'Business intelligence and insights',
  'Web application',
  'Mobile application',
  'Existing software enhancement',
  'E-commerce integration',
  'Free prototype',
  'Other AI solution / custom AI requirement',
  'Not sure yet',
];

const MESSAGES = {
  notConnected: 'The form is not connected yet. Please email us instead.',
  sending: 'Sending…',
  success: 'Enquiry received. Thank you.',
  error: 'We couldn’t confirm your enquiry. Please email us instead.',
};

export default function ContactForm() {
  const formRef = useRef(null);
  const inFlight = useRef(false);
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const [invalid, setInvalid] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (inFlight.current) return; // ignore repeated clicks
    const form = formRef.current;
    const values = Object.fromEntries(new FormData(form).entries());

    const problem = validateEnquiry(values);
    if (problem) {
      setInvalid(problem.field);
      setStatus(problem.message);
      form.elements[problem.field]?.focus();
      return;
    }
    setInvalid(null);

    if (!isFormConfigured()) {
      setStatus(MESSAGES.notConnected);
      return;
    }

    inFlight.current = true;
    setSending(true);
    setStatus(MESSAGES.sending);
    try {
      await submitEnquiry(values);
      form.reset();
      setStatus(MESSAGES.success);
    } catch {
      setStatus(MESSAGES.error);
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  };

  // Clear the invalid marker as soon as the visitor edits that field.
  const onInput = (e) => {
    if (invalid && e.target.name === invalid) setInvalid(null);
  };

  return (
    <section id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Let’s Understand What Your Business Needs.</h2>
      <p>
        Whether you’re planning a new product, improving an existing platform or
        looking to automate repetitive operations, tell us what you’re trying to
        achieve. We’ll start with the problem, not a predetermined technology.
      </p>
      <p className="ask">
        Want to see it first? <a href={prototypeMailto}>Email us your requirement</a>{' '}
        and get a free hosted prototype link.
      </p>
      <form
        id="f"
        ref={formRef}
        onSubmit={onSubmit}
        onInput={onInput}
        aria-busy={sending}
        aria-describedby="form-note"
      >
        {/* Honeypot for bots: hidden from people and assistive technology. */}
        <input name="hp" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <label>
          Your name
          <input
            name="name"
            required
            autoComplete="name"
            maxLength={LIMITS.name}
            aria-invalid={invalid === 'name' || undefined}
          />
        </label>
        <label>
          Business email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={LIMITS.email}
            aria-invalid={invalid === 'email' || undefined}
          />
        </label>
        <label>
          Company / website (optional)
          <input name="company" autoComplete="organization" maxLength={LIMITS.company} />
        </label>
        <label>
          What do you need?
          <select name="service" defaultValue={SERVICES[0]}>
            {SERVICES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Tell us about your business and what you’d like to improve
          <textarea
            name="message"
            rows={4}
            required
            maxLength={LIMITS.message}
            aria-invalid={invalid === 'message' || undefined}
          />
        </label>
        <p id="form-note" style={{ fontSize: 13 }}>
          Your information will be used only to evaluate and respond to your
          enquiry. We won’t share it for unrelated marketing purposes.
        </p>
        <button className="btn" type="submit" disabled={sending}>
          Send Project Enquiry
        </button>
        <p id="msg" role="status">
          {status}
        </p>
      </form>
      <details id="privacy">
        <summary>Privacy policy</summary>
        <p>
          We collect the name, email, company and message you submit, process
          them through trusted third-party cloud service providers, and use them
          only to evaluate and answer your enquiry. To see or delete your
          details, email {siteConfig.contactEmail}.
        </p>
      </details>
    </section>
  );
}
