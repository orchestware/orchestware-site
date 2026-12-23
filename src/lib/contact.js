import siteConfig from '@/config/siteConfig';

/**
 * Contact-form helpers: validation and submission to the Google Apps Script
 * web app that appends each enquiry to a Google Sheet.
 *
 * Why application/x-www-form-urlencoded?
 * A POST with a URLSearchParams body is a CORS "simple request": the browser
 * sends it without an OPTIONS preflight, which Apps Script cannot answer.
 * Apps Script replies with a redirect to script.googleusercontent.com whose
 * response carries `Access-Control-Allow-Origin: *`, so the page can read
 * the JSON `{ ok: true }` and show a real confirmation, not a guess.
 */

// Pragmatic email check: something@something.tld, no spaces.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const LIMITS = { name: 120, email: 254, company: 200, message: 5000 };

/**
 * Validate the form values.
 * @returns {{ field: string, message: string } | null} first problem, or null.
 */
export function validateEnquiry(values) {
  const name = (values.name || '').trim();
  const email = (values.email || '').trim();
  const message = (values.message || '').trim();

  if (!name) return { field: 'name', message: 'Please enter your name.' };
  if (name.length > LIMITS.name)
    return { field: 'name', message: 'Please shorten your name.' };
  if (!email)
    return { field: 'email', message: 'Please enter your business email.' };
  if (!EMAIL_RE.test(email) || email.length > LIMITS.email)
    return { field: 'email', message: 'Please enter a valid email address.' };
  if (!message)
    return {
      field: 'message',
      message: 'Please tell us about your business and what you’d like to improve.',
    };
  if (message.length > LIMITS.message)
    return { field: 'message', message: 'Please shorten your message.' };
  return null;
}

/**
 * Send an enquiry. Resolves to true when the script confirmed it was stored.
 * Throws on network failure, timeout or a rejected submission.
 */
export async function submitEnquiry(values, { timeoutMs = 20000 } = {}) {
  const body = new URLSearchParams({
    name: (values.name || '').trim(),
    email: (values.email || '').trim(),
    company: (values.company || '').trim(),
    service: values.service || '',
    message: (values.message || '').trim(),
    submittedAt: new Date().toISOString(),
    page: typeof window !== 'undefined' ? window.location.href : '',
    hp: values.hp || '', // honeypot: real visitors leave this empty
  });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(siteConfig.contactFormEndpoint, {
      method: 'POST',
      body,
      signal: controller.signal,
    });
    const data = await res.json();
    // Accept either response style: { ok: true } or { success: true }.
    if (!data || (data.ok !== true && data.success !== true)) {
      throw new Error((data && data.message) || 'Submission rejected');
    }
    return true;
  } finally {
    clearTimeout(timer);
  }
}

export const isFormConfigured = () => Boolean(siteConfig.contactFormEndpoint);
