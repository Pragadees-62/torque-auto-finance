import Logo from './Logo';
import Icon, { BrandIcon } from './Icon';
import { COMPANY, NAV_LINKS, SERVICES } from '../data/siteData';
import { scrollToId } from '../utils';

const SOCIAL = [
  { name: 'instagram', href: 'https://instagram.com' },
  { name: 'facebook', href: 'https://facebook.com' },
  { name: 'youtube', href: 'https://youtube.com' },
  { name: 'x', href: 'https://x.com' },
  { name: 'whatsapp', href: `https://wa.me/${COMPANY.whatsapp}` },
];

export default function Footer({ onApply }) {
  const go = (e, id) => {
    e.preventDefault();
    scrollToId(id);
  };
  return (
    <footer className="footer">
      <div className="footer__band">
        <svg className="footer__wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0h1440v38c-240 44-480 52-720 22S240 18 0 52z" />
        </svg>
        <div className="container footer__cta">
          <h2>Ready to ride? <span>Get approved today.</span></h2>
          <button type="button" className="btn btn--dark btn--lg" onClick={() => onApply()}>
            <span className="btn__label">Apply for Finance</span>
            <span className="btn__icon"><Icon name="arrow" size={16} stroke={2.2} /></span>
          </button>
        </div>
        <svg className="footer__wave footer__wave--bottom" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0h1440v38c-240 44-480 52-720 22S240 18 0 52z" />
        </svg>
      </div>
      <div className="container">

        <div className="footer__grid">
          <div className="footer__brand">
            <Logo />
            <p>Car and two-wheeler finance in Cumbum, Theni. New or used, from any dealer — choose your ride, pick your EMI, drive home.</p>
            <div className="footer__social">
              {SOCIAL.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}>
                  <BrandIcon name={s.name} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.id}><a href={`#${l.id}`} onClick={(e) => go(e, l.id)}>{l.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Finance Services</h4>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.title}><a href="#services" onClick={(e) => go(e, 'services')}>{s.title}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul className="footer__contact">
              <li><Icon name="pin" size={16} /> <span>{COMPANY.address[0]}, {COMPANY.address[1]}</span></li>
              <li><Icon name="phone" size={16} /> <a href={COMPANY.phoneHref}>{COMPANY.phone}</a></li>
              <li><Icon name="mail" size={16} /> <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
              <li><Icon name="clock" size={16} /> <span>{COMPANY.hours}</span></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Torque Auto Finance Pvt. Ltd. All rights reserved.</span>
          <span>Loans are subject to lender approval. Rates and EMIs shown are indicative.</span>
        </div>
      </div>
    </footer>
  );
}
