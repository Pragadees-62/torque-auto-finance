import { useRef } from 'react';
import Button from './Button';
import Ticker from './Ticker';
import useFrameSequence, { stage } from '../hooks/useFrameSequence';
import { SEQUENCES } from '../data/siteData';
import { scrollToId } from '../utils';

/* Pinned hero: the showroom footage plays forward/backward as the visitor scrolls. */
export default function Hero({ onApply, onLoadProgress }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const p = useFrameSequence({ ...SEQUENCES.showroom, sectionRef, canvasRef, eager: true, onLoadProgress });

  const s1 = stage(p, -1, 0.22);
  const s2 = stage(p, 0.36, 0.58);
  const s3 = stage(p, 0.72, 2);
  const lift = (v) => ({ opacity: v, transform: `translateY(${(1 - v) * 40}px)`, visibility: v > 0.01 ? 'visible' : 'hidden' });

  return (
    <section id="home" className="hero" ref={sectionRef}>
      <div className="hero__sticky">
        <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />
        <div className="hero__overlay" style={{ '--p': p }} />

        <div className="container hero__stage">
          {/* Stage 1 — headline */}
          <div className="hero__content" style={lift(s1)}>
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
              <Button size="lg" onClick={() => scrollToId('showcase')}>Explore Vehicles</Button>
              <Button size="lg" variant="ghost" icon="arrowUpRight" onClick={() => onApply()}>
                Apply for Finance
              </Button>
            </div>
          </div>

          {/* Stage 2 — into the showroom */}
          <div className="hero__caption hero__caption--right" style={lift(s2)} aria-hidden={s2 === 0}>
            <span className="eyebrow">Step inside</span>
            <h2>Built for<br /><span className="accent-text">every road.</span></h2>
            <p>Hand-picked cars and superbikes, inspected and ready to finance the same day.</p>
          </div>

          {/* Stage 3 — finance promise */}
          <div className="hero__caption hero__caption--stats" style={lift(s3)} aria-hidden={s3 === 0}>
            <h2>Drive home from <span className="accent-text">₹1,999/mo.</span></h2>
            <ul>
              <li><strong>10%</strong><span>Down payment</span></li>
              <li><strong>24 hrs</strong><span>Loan sanction</span></li>
              <li><strong>84 mo</strong><span>Max tenure</span></li>
            </ul>
            <Button onClick={() => scrollToId('showcase')} icon="chevronDown">See the lineup</Button>
          </div>
        </div>

        <div className="hero__progress" aria-hidden="true">
          <span style={{ transform: `scaleY(${p})` }} />
        </div>

        <button
          type="button"
          className="hero__scroll"
          style={{ opacity: 1 - Math.min(1, p * 6) }}
          onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })}
          aria-label="Scroll to play the showroom tour"
        >
          <span>Scroll</span>
          <span className="hero__scroll-line" />
        </button>

        <Ticker />
      </div>
    </section>
  );
}

