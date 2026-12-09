import { useId, useRef, useState } from 'react';
import { Button } from '../../common/Button/Button';
import { submitForm } from '../../../lib/submitForm';
import './PageKit.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s()-]{7,18}$/;

function validateField(f, value) {
  const empty = value === undefined || value === null || value === '' || value === false;
  if (f.required && empty) return f.type === 'checkbox' ? 'Please tick this box to continue.' : 'This field is required.';
  if (empty) return '';
  if (f.type === 'email' && !EMAIL_RE.test(value)) return 'Enter a valid email address.';
  if (f.type === 'tel' && !PHONE_RE.test(value)) return 'Enter a valid phone number.';
  if (f.type === 'url' && !/^https?:\/\/.+\..+/i.test(value)) return 'Enter a full link starting with https://';
  if (f.maxLength && String(value).length > f.maxLength) return `Keep this under ${f.maxLength} characters.`;
  if (f.type === 'file' && value instanceof File) {
    if (f.accept && !value.name.toLowerCase().endsWith(f.accept)) return `Upload a ${f.accept.replace('.', '').toUpperCase()} file.`;
    if (f.maxMb && value.size > f.maxMb * 1024 * 1024) return `File is too large (max ${f.maxMb} MB).`;
  }
  return '';
}

function Field({ field, value, error, onChange }) {
  const id = useId();
  const errId = `${id}-err`;
  const common = {
    id,
    name: field.name,
    required: field.required,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': error ? errId : undefined,
  };

  if (field.type === 'checkbox') {
    return (
      <div className="tanvox-pg-field" data-invalid={error ? 'true' : undefined}>
        <label className="tanvox-pg-check" htmlFor={id}>
          <input {...common} type="checkbox" checked={!!value} onChange={(e) => onChange(field.name, e.target.checked)} />
          <span>{field.label}</span>
        </label>
        {error && <span id={errId} className="tanvox-pg-error" role="alert">{error}</span>}
      </div>
    );
  }

  let control;
  if (field.type === 'select') {
    control = (
      <select {...common} value={value ?? ''} onChange={(e) => onChange(field.name, e.target.value)}>
        <option value="">{field.placeholder || 'Select...'}</option>
        {field.options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    );
  } else if (field.type === 'textarea') {
    control = (
      <textarea {...common} maxLength={field.maxLength} placeholder={field.placeholder} value={value ?? ''} onChange={(e) => onChange(field.name, e.target.value)} />
    );
  } else if (field.type === 'file') {
    control = (
      <input {...common} type="file" accept={field.accept} onChange={(e) => onChange(field.name, e.target.files?.[0] || null)} />
    );
  } else {
    control = (
      <input {...common} type={field.type || 'text'} placeholder={field.placeholder} autoComplete={field.autoComplete} value={value ?? ''} onChange={(e) => onChange(field.name, e.target.value)} />
    );
  }

  return (
    <div className="tanvox-pg-field" data-invalid={error ? 'true' : undefined}>
      <label htmlFor={id}>
        {field.label}
        {field.required && <i aria-hidden="true"> *</i>}
      </label>
      {control}
      {field.help && !error && <span className="tanvox-pg-help">{field.help}</span>}
      {error && <span id={errId} className="tanvox-pg-error" role="alert">{error}</span>}
    </div>
  );
}

/**
 * steps: [{ title, fields: [{ name, label, type, required, options, ... }] }]
 * Fields with `half: true` are paired two per row.
 */
export function FormKit({ kind, steps, submitLabel = 'Send message', success, initial = {}, onSuccess }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [stepIdx, setStepIdx] = useState(0);
  const [status, setStatus] = useState('idle'); // idle | sending | done | failed
  const hpRef = useRef(null);
  const multi = steps.length > 1;
  const step = steps[stepIdx];

  const setValue = (name, v) => {
    setValues((p) => ({ ...p, [name]: v }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  const validateStep = (s) => {
    const next = {};
    s.fields.forEach((f) => {
      const msg = validateField(f, values[f.name]);
      if (msg) next[f.name] = msg;
    });
    setErrors((p) => ({ ...p, ...next }));
    if (Object.keys(next).length) {
      const first = s.fields.find((f) => next[f.name]);
      requestAnimationFrame(() => document.querySelector(`[name="${first.name}"]`)?.focus());
    }
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(step)) return;
    if (multi && stepIdx < steps.length - 1) {
      setStepIdx(stepIdx + 1);
      return;
    }
    if (hpRef.current?.value) return; // honeypot: silently drop bots
    setStatus('sending');
    try {
      await submitForm(kind, values);
      setStatus('done');
      onSuccess?.(values);
    } catch {
      setStatus('failed');
    }
  };

  if (status === 'done') {
    const name = values.name || values.fullName || '';
    return (
      <div className="tanvox-pg-success" role="status">
        <h3>{success?.title?.replace('{name}', name.split(' ')[0] || 'there') || 'Thank you.'}</h3>
        <p>{success?.text || 'We have received your submission and will be in touch.'}</p>
      </div>
    );
  }

  const rows = [];
  for (let i = 0; i < step.fields.length; i += 1) {
    const f = step.fields[i];
    const nxt = step.fields[i + 1];
    if (f.half && nxt?.half) {
      rows.push([f, nxt]);
      i += 1;
    } else rows.push([f]);
  }

  return (
    <form className="tanvox-pg-form" onSubmit={onSubmit} noValidate>
      {multi && (
        <>
          <div className="tanvox-pg-progress" aria-hidden="true">
            {steps.map((s, i) => (
              <i key={s.title} className={i <= stepIdx ? 'is-done' : ''} />
            ))}
          </div>
          <div className="tanvox-pg-step-label">
            STEP {stepIdx + 1} OF {steps.length} · {step.title.toUpperCase()}
          </div>
        </>
      )}

      {rows.map((row) => (
        <div key={row.map((f) => f.name).join('-')} className={row.length === 2 ? 'tanvox-pg-form-row' : undefined}>
          {row.map((f) => (
            <Field key={f.name} field={f} value={values[f.name]} error={errors[f.name]} onChange={setValue} />
          ))}
        </div>
      ))}

      <div className="tanvox-pg-hp" aria-hidden="true">
        <label>
          Leave this field empty
          <input ref={hpRef} type="text" name="website_url" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === 'failed' && (
        <div className="tanvox-pg-submit-error" role="alert">
          Something went wrong sending this. Please try again or email us directly.
        </div>
      )}

      <div className="tanvox-pg-form-nav">
        {multi && stepIdx > 0 && (
          <Button variant="ghost" magnetic={false} onClick={() => setStepIdx(stepIdx - 1)}>
            Back
          </Button>
        )}
        <Button type="submit" variant="primary" arrow disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : multi && stepIdx < steps.length - 1 ? 'Next' : submitLabel}
        </Button>
      </div>
    </form>
  );
}
