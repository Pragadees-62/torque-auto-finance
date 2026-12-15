import Button from './Button';
import Icon from './Icon';
import { IMAGES } from '../data/siteData';
import { scrollToId } from '../utils';

export default function Hero({ onApply }) {
  return (
    <section id="home" className="hero">
      <div className="hero__media">
        <img src={IMAGES.hero} alt="Dark sports car in a low-lit garage" fetchpriority="high" />
      </div>
      <div className="hero__overlay" />

      <div className="container hero__content">
        <span className="hero__badge anim-in" style={{ '--d': '0.1s' }}>
          <span className="pulse-dot" /> Rates from 8.5% p.a. · Approval in 24 hrs
        </span>
        <h1 className="hero__title">
          <span className="anim-in" style={{ '--d': '0.2s' }}>Your Dream Vehicle.</span>
          <span className="anim-in accent-text" style={{ '--d': '0.35s' }}>Our Easy Finance.</span>
        </h1>
        <p className="hero__text anim-in" style={{ '--d': '0.5s' }}>
          From superbikes to luxury sedans — choose your ride from our showroom and drive it home on an EMI
          built around you. Low down payments, transparent rates, zero runaround.
        </p>
        <div className="hero__ctas anim-in" style={{ '--d': '0.65s' }}>
          <Button size="lg" onClick={() => scrollToId('vehicles')}>Explore Vehicles</Button>
          <Button size="lg" variant="ghost" icon="arrowUpRight" onClick={() => onApply()}>
            Apply for Finance
          </Button>
        </div>

        <ul className="hero__highlights anim-in" style={{ '--d': '0.8s' }}>
          <li><Icon name="bolt" size={18} /> 30-min in-principle approval</li>
          <li><Icon name="shield" size={18} /> No hidden charges</li>
          <li><Icon name="doc" size={18} /> Doorstep documentation</li>
        </ul>
      </div>

      <button type="button" className="hero__scroll" onClick={() => scrollToId('about')} aria-label="Scroll to About section">
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </button>
    </section>
  );
}
