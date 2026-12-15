import { COMPANY } from '../data/siteData';
import { scrollToId } from '../utils';

export default function Logo({ onClick }) {
  return (
    <a
      href="#home"
      className="logo"
      aria-label={`${COMPANY.name} ${COMPANY.suffix} — home`}
      onClick={(e) => {
        e.preventDefault();
        scrollToId('home');
        onClick?.();
      }}
    >
      <svg className="logo__mark" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M10 46 L28 14 H54 L47 26 H37 L25 46 Z" fill="#FF5A1F" />
        <path d="M33 33 H47 L40 46 H26 Z" fill="currentColor" />
      </svg>
      <span className="logo__text">
        <strong>{COMPANY.name.toUpperCase()}</strong>
        <small>{COMPANY.suffix}</small>
      </span>
    </a>
  );
}
