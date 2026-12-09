/**
 * Form submission helper.
 *
 * Set VITE_FORM_ENDPOINT (e.g. in .env) to the URL that receives form posts
 * (your API, Formspree, a serverless function...). Until it is set the form
 * only simulates a successful send, so nothing is delivered anywhere.
 */
const ENDPOINT = import.meta.env?.VITE_FORM_ENDPOINT;

export async function submitForm(kind, values) {
  if (!ENDPOINT) {
    if (import.meta.env?.DEV) {
      // eslint-disable-next-line no-console
      console.info('[form:%s] VITE_FORM_ENDPOINT not set, simulated submit', kind, values);
    }
    await new Promise((r) => setTimeout(r, 600));
    return { ok: true, simulated: true };
  }

  const hasFile = Object.values(values).some((v) => typeof File !== 'undefined' && v instanceof File);
  let res;
  if (hasFile) {
    const body = new FormData();
    body.append('form', kind);
    Object.entries(values).forEach(([k, v]) => body.append(k, v ?? ''));
    res = await fetch(ENDPOINT, { method: 'POST', body });
  } else {
    res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ form: kind, ...values }),
    });
  }
  if (!res.ok) throw new Error(`Submit failed (${res.status})`);
  return { ok: true };
}
