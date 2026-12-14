'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';

const celebrationTypes = ['Baby Welcome Home', 'Baby Shower', 'Gender Reveal', 'Full Month', '100 Days', 'First Birthday', 'Birthday', 'Baby Milestone', 'Wedding', 'Proposal', 'Corporate', 'Other'];

function track(event: string) {
  const dataLayer = (window as Window & { dataLayer?: Array<Record<string, unknown>> }).dataLayer;
  dataLayer?.push({ event, source: 'alvernia', campaign: 'alvernia_ladies_card' });
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.('event', event, { source: 'alvernia', campaign: 'alvernia_ladies_card' });
}

export default function AlverniaForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const [deliveryNotice, setDeliveryNotice] = useState('');
  const started = useRef(false);

  useEffect(() => {
    track('alvernia_page_view');
    const ctas = document.querySelectorAll('[data-alvernia-guide-cta]');
    const onClick = () => track('alvernia_guide_cta_click');
    ctas.forEach((cta) => cta.addEventListener('click', onClick));
    return () => ctas.forEach((cta) => cta.removeEventListener('click', onClick));
  }, []);

  function onStart() { if (!started.current) { started.current = true; track('alvernia_form_started'); } }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setState('sending'); setError('');
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch('/api/alvernia-leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error ?? 'We could not send your guide. Please try again.');
      track('alvernia_lead_submitted');
      if (result.emailStatus === 'sent') track('alvernia_guide_email_sent');
      else setDeliveryNotice("Your details are saved. If the email doesn't arrive, our team will follow up with you.");
      setState('success'); form.reset();
    } catch (submissionError) { setError(submissionError instanceof Error ? submissionError.message : 'We could not send your guide. Please try again.'); setState('error'); }
  }

  if (state === 'success') return <div className="alv-success" role="status">
    <span className="alv-success-icon" aria-hidden>🎉</span>
    <h3>Your Celebration Guide is on its way!</h3>
    <p>Check your inbox in a few minutes.</p>
    {deliveryNotice && <p className="alv-notice">{deliveryNotice}</p>}
    <p className="alv-success-note">Remember: as an Alvernia Ladies Card member you get <b>15% OFF</b> any package, plus complimentary extras.</p>
    <a className="alv-btn" href="#packages">See member prices <span aria-hidden>→</span></a>
  </div>;

  return <form className="alv-form" onSubmit={submit} onFocus={onStart}>
    <div className="alv-form-heading"><span aria-hidden>🎁</span><div><h3>Send me the guide</h3><p>Free for Alvernia Ladies Card members</p></div></div>
    <label>Full name<input name="name" autoComplete="name" required maxLength={100} /></label>
    <label>Email<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
    <label>WhatsApp number<input type="tel" name="whatsapp_number" autoComplete="tel" placeholder="e.g. 9123 4567" required maxLength={25} /></label>
    <div className="alv-form-grid">
      <label>Celebration month <span className="alv-optional">optional</span><input type="month" name="celebration_month" /></label>
      <label>Celebration type <span className="alv-optional">optional</span><select name="celebration_type" defaultValue=""><option value="">Choose one</option>{celebrationTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
    </div>
    {state === 'error' && <p className="alv-form-error" role="alert">{error}</p>}
    <button className="alv-btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending your guide…' : 'Email me the FREE guide'} <span aria-hidden>→</span></button>
    <small>We&apos;ll email your guide and may follow up about your celebration.</small>
  </form>;
}
