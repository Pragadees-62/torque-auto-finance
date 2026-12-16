import { useState } from 'react';
import SectionHeading from './SectionHeading';
import Field from './Field';
import Icon, { BrandIcon } from './Icon';
import { COMPANY, VEHICLES } from '../data/siteData';
import { validate, saveLead } from '../validation';

const empty = { name: '', phone: '', email: '', preference: '', message: '' };

export default function Contact({ notify }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(null);

  const set = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }));
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate(values, { name: 'name', phone: 'phone', email: 'email', preference: 'required' });
    setErrors(errs);
    if (Object.keys(errs).length) {
      notify('Please fix the highlighted fields', 'error');
      return;
    }
    setSending(true);
    setTimeout(() => {
      const ref = saveLead('contact', values);
      setSending(false);
      setSent({ ref, name: values.name });
      setValues(empty);
      notify(`Thanks! We will call you shortly (ref ${ref})`);
    }, 700);
  };

  const waHref = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent('Hi Torque, I would like to know more about vehicle finance.')}`;

  return (
    <section id="contact" className="section contact">
      <div className="container contact__grid">
        <div className="contact__info">
          <SectionHeading
            eyebrow="Contact Us"
            title={<>Visit our shop or <span className="accent-text">talk to us</span></>}
            text="Check your loan eligibility, get a used-vehicle valuation, or just ask about EMIs. Call, WhatsApp or drop in at our shop in Cumbum."
          />

          <ul className="contact__list" data-reveal>
            <li>
              <span className="contact__icon"><Icon name="pin" /></span>
              <div>
                <small>Our Shop</small>
                <a href={COMPANY.mapsHref} target="_blank" rel="noreferrer">{COMPANY.address[0]}<br />{COMPANY.address[1]}</a>
              </div>
            </li>
            <li>
              <span className="contact__icon"><Icon name="phone" /></span>
              <div>
                <small>Call us</small>
                <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
              </div>
            </li>
            <li>
              <span className="contact__icon"><Icon name="mail" /></span>
              <div>
                <small>Email</small>
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </div>
            </li>
            <li>
              <span className="contact__icon"><Icon name="clock" /></span>
              <div>
                <small>Hours</small>
                <span>{COMPANY.hours}</span>
              </div>
            </li>
          </ul>

          <a className="btn btn--whatsapp" href={waHref} target="_blank" rel="noreferrer" data-reveal>
            <BrandIcon name="whatsapp" size={20} />
            <span className="btn__label">Chat on WhatsApp</span>
          </a>
        </div>

        <form className="contact__form glass" onSubmit={submit} noValidate data-reveal>
          <h3>Request a call back</h3>
          <p>Tell us what you are looking for and we will prepare a finance quote.</p>
          {sent && (
            <div className="form-success" role="status">
              <Icon name="check" size={18} stroke={2.4} />
              <span>Thank you, {sent.name.split(' ')[0]} — request <strong>{sent.ref}</strong> received. We will be in touch soon.</span>
            </div>
          )}
          <div className="form-grid">
            <Field label="Name" name="name" idSuffix="contact" value={values.name} onChange={set} error={errors.name} placeholder="Your full name" autoComplete="name" />
            <Field label="Phone number" name="phone" idSuffix="contact" type="tel" value={values.phone} onChange={set} error={errors.phone} placeholder="98765 43210" autoComplete="tel" />
            <Field label="Email" name="email" idSuffix="contact" type="email" value={values.email} onChange={set} error={errors.email} placeholder="you@email.com" autoComplete="email" />
            <Field as="select" label="Vehicle preference" name="preference" idSuffix="contact" value={values.preference} onChange={set} error={errors.preference}>
              <option value="">Choose one</option>
              <option>New car</option>
              <option>Used car</option>
              <option>New motorcycle / scooter</option>
              <option>Used motorcycle / scooter</option>
              {VEHICLES.map((v) => <option key={v.id}>{v.name}</option>)}
            </Field>
            <Field as="textarea" rows={4} label="Message" name="message" idSuffix="contact" value={values.message} onChange={set} placeholder="Budget, preferred EMI, trade-in details…" className="span-2" />
          </div>
          <button type="submit" className="btn btn--primary btn--block" disabled={sending}>
            <span className="btn__label">{sending ? 'Sending…' : 'Submit Enquiry'}</span>
            <span className="btn__icon"><Icon name="arrow" size={16} stroke={2.2} /></span>
          </button>
        </form>
      </div>
    </section>
  );
}
