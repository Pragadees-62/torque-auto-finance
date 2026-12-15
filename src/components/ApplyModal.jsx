import { useEffect, useState } from 'react';
import Modal from './Modal';
import Field from './Field';
import Icon, { BrandIcon } from './Icon';
import { VEHICLES, COMPANY } from '../data/siteData';
import { validate, saveLead } from '../validation';
import { calcEmi, formatINR } from '../utils';

const empty = { name: '', phone: '', email: '', vehicle: '', employment: 'Salaried', income: '', tenure: '60', consent: true };

export default function ApplyModal({ open, vehicle, plan, onClose }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (open) {
      setValues({ ...empty, vehicle: vehicle ? vehicle.name : '', tenure: String(plan?.months ?? vehicle?.tenure ?? 60) });
      setErrors({});
      setDone(null);
    }
  }, [open, vehicle, plan]);

  const set = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }));
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate(values, { name: 'name', phone: 'phone', email: 'email', vehicle: 'required', income: 'required' });
    if (!values.consent) errs.consent = 'Please allow us to contact you';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSending(true);
    setTimeout(() => {
      setDone(saveLead('finance-application', values));
      setSending(false);
    }, 700);
  };

  const waText = encodeURIComponent(
    `Hi Torque, I just applied for finance (ref ${done}). Name: ${values.name}, Vehicle: ${values.vehicle || 'not decided'}, Tenure: ${values.tenure} months.`
  );

  return (
    <Modal open={open} onClose={onClose} label="Apply for vehicle finance">
      {done ? (
        <div className="apply-success">
          <span className="apply-success__icon"><Icon name="check" size={34} stroke={2.4} /></span>
          <h3>Application received</h3>
          <p>
            Thank you, {values.name.split(' ')[0]}. Your reference number is <strong>{done}</strong>. A finance advisor
            will call you on <strong>{values.phone}</strong> within 30 minutes during business hours.
          </p>
          <div className="apply-success__actions">
            <a className="btn btn--whatsapp" href={`https://wa.me/${COMPANY.whatsapp}?text=${waText}`} target="_blank" rel="noreferrer">
              <BrandIcon name="whatsapp" /> <span className="btn__label">Continue on WhatsApp</span>
            </a>
            <button type="button" className="btn btn--outline" onClick={onClose}><span className="btn__label">Done</span></button>
          </div>
        </div>
      ) : (
        <form className="apply-form" onSubmit={submit} noValidate>
          <span className="eyebrow">Finance Application</span>
          <h3 className="apply-form__title">Apply in under 2 minutes</h3>
          <p className="apply-form__sub">No impact on your credit score. Indicative offer shared on call.</p>
          {plan && (
            <div className="apply-plan">
              <span>Your plan</span>
              <strong>{formatINR(plan.price - plan.down)} loan · {plan.rate}% · {plan.months} mo</strong>
              <em>{formatINR(calcEmi(plan.price - plan.down, plan.rate, plan.months))}/mo</em>
            </div>
          )}

          <div className="form-grid">
            <Field label="Full name" name="name" idSuffix="apply" value={values.name} onChange={set} error={errors.name} placeholder="e.g. Arjun Kumar" autoComplete="name" />
            <Field label="Mobile number" name="phone" idSuffix="apply" type="tel" value={values.phone} onChange={set} error={errors.phone} placeholder="98765 43210" autoComplete="tel" />
            <Field label="Email" name="email" idSuffix="apply" type="email" value={values.email} onChange={set} error={errors.email} placeholder="you@email.com" autoComplete="email" className="span-2" />
            <Field as="select" label="Vehicle" name="vehicle" idSuffix="apply" value={values.vehicle} onChange={set} error={errors.vehicle} className="span-2">
              <option value="">Select a vehicle</option>
              <optgroup label="Cars">
                {VEHICLES.filter((v) => v.type === 'car').map((v) => <option key={v.id}>{v.name}</option>)}
              </optgroup>
              <optgroup label="Motorcycles">
                {VEHICLES.filter((v) => v.type === 'bike').map((v) => <option key={v.id}>{v.name}</option>)}
              </optgroup>
              <optgroup label="Other">
                <option>Other new car</option>
                <option>Other used car</option>
                <option>Other two-wheeler</option>
              </optgroup>
            </Field>
            <Field as="select" label="Employment" name="employment" idSuffix="apply" value={values.employment} onChange={set}>
              <option>Salaried</option>
              <option>Self-employed</option>
              <option>Business owner</option>
              <option>Professional (Doctor/CA)</option>
            </Field>
            <Field as="select" label="Monthly income" name="income" idSuffix="apply" value={values.income} onChange={set} error={errors.income}>
              <option value="">Select range</option>
              <option>Below ₹25,000</option>
              <option>₹25,000 – ₹50,000</option>
              <option>₹50,000 – ₹1,00,000</option>
              <option>₹1,00,000 – ₹3,00,000</option>
              <option>Above ₹3,00,000</option>
            </Field>
            <Field as="select" label="Preferred tenure" name="tenure" idSuffix="apply" value={values.tenure} onChange={set} className="span-2">
              {[...new Set([12, 24, 36, 48, 60, 72, 84, Number(values.tenure)])].sort((a, b) => a - b).map((m) => (
                <option key={m} value={m}>{m} months{m % 12 === 0 ? ` (${m / 12} yr)` : ''}</option>
              ))}
            </Field>
          </div>

          <label className={`check ${errors.consent ? 'check--error' : ''}`}>
            <input type="checkbox" name="consent" checked={values.consent} onChange={set} />
            <span>I agree to be contacted by Torque Auto Finance by call, SMS or WhatsApp about my application.</span>
          </label>

          <button type="submit" className="btn btn--primary btn--block" disabled={sending}>
            <span className="btn__label">{sending ? 'Submitting…' : 'Submit Application'}</span>
            <span className="btn__icon"><Icon name="arrow" size={16} stroke={2.2} /></span>
          </button>
        </form>
      )}
    </Modal>
  );
}
