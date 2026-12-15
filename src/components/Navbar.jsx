import { useEffect, useState } from 'react';
import Logo from './Logo';
import Icon from './Icon';
import Button from './Button';
import { NAV_LINKS, COMPANY } from '../data/siteData';
import useScrollSpy from '../hooks/useScrollSpy';
import { scrollToId } from '../utils';

const IDS = NAV_LINKS.map((l) => l.id);

export default function Navbar({ onApply }) {
  const { active, scrolled } = useScrollSpy(IDS);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const onResize = () => window.innerWidth > 1080 && setOpen(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${open ? 'navbar--open' : ''}`}>
      <div className="container navbar__inner">
        <Logo onClick={() => setOpen(false)} />

        <nav className="navbar__links" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`navbar__link ${active === l.id ? 'is-active' : ''}`}
              onClick={(e) => go(e, l.id)}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a className="navbar__phone" href={COMPANY.phoneHref}>
            <Icon name="phone" size={16} />
            <span>{COMPANY.phone}</span>
          </a>
          <Button size="sm" onClick={() => onApply()} className="navbar__cta">
            Apply for Finance
          </Button>
          <button
            type="button"
            className="navbar__toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>

      <div className="mobile-menu" aria-hidden={!open}>
        <nav className="mobile-menu__links">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              tabIndex={open ? 0 : -1}
              style={{ transitionDelay: open ? `${80 + i * 45}ms` : '0ms' }}
              className={active === l.id ? 'is-active' : ''}
              onClick={(e) => go(e, l.id)}
            >
              <span className="mobile-menu__index">0{i + 1}</span>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu__footer">
          <Button
            tabIndex={open ? 0 : -1}
            onClick={() => {
              setOpen(false);
              onApply();
            }}
          >
            Apply for Finance
          </Button>
          <a href={COMPANY.phoneHref} tabIndex={open ? 0 : -1} className="mobile-menu__phone">
            <Icon name="phone" size={16} /> {COMPANY.phone}
          </a>
        </div>
      </div>
    </header>
  );
}
