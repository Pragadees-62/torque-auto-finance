import { useCallback, useEffect, useState } from 'react';
import Icon from './Icon';
import { VEHICLES, SHOWCASE_WORDS } from '../data/siteData';
import { calcEmi, formatINR, formatShortINR } from '../utils';

/* Dark-red stage with a glass card, rotating headline word and vehicles that blur-slide in. */
export default function Showcase({ onApply, onDetails }) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const v = VEHICLES[index];
  const emi = calcEmi(v.price - v.downPayment, v.rate, v.tenure);
  const word = SHOWCASE_WORDS[index % SHOWCASE_WORDS.length];

  const go = useCallback((n) => {
    setIndex((i) => {
      const next = (n + VEHICLES.length) % VEHICLES.length;
      setDir(next > i || (i === VEHICLES.length - 1 && next === 0) ? 1 : -1);
      return next;
    });
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    const t = setTimeout(() => go(index + 1), 5000);
    return () => clearTimeout(t);
  }, [index, paused, go]);

  return (
    <section
      id="showcase"
      className="showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="showcase__glow" aria-hidden="true" />
      <div className="showcase__bigword" aria-hidden="true" key={`bw-${word}`}>{word}</div>

      <div className="container showcase__grid">
        <div className="showcase__card glass" data-reveal>
          <span className="showcase__ready">Ready to</span>
          <h2 className="showcase__word" key={word}>
            <span className="accent-text">{word}</span>
          </h2>
          <p className="showcase__name">{v.name}</p>
          <p className="showcase__text">
            {v.tag} · {Object.values(v.specs)[1]}. Finance it with just {formatINR(v.downPayment)} down.
          </p>
          <div className="showcase__stats">
            <div><span>Price</span><strong>{formatShortINR(v.price)}</strong></div>
            <div><span>EMI</span><strong className="accent-text">{formatINR(emi)}</strong></div>
            <div><span>Rate</span><strong>{v.rate}%</strong></div>
          </div>
          <div className="showcase__ctas">
            <button type="button" className="btn btn--primary" onClick={() => onApply(v)}>
              <span className="btn__label">Apply for Finance</span>
              <span className="btn__icon"><Icon name="arrow" size={16} stroke={2.2} /></span>
            </button>
            <button type="button" className="btn btn--outline" onClick={() => onDetails(v)}>
              <span className="btn__label">View Details</span>
            </button>
          </div>
        </div>

        <div className="showcase__stage">
          <div className={`showcase__vehicle ${dir > 0 ? 'from-right' : 'from-left'}`} key={v.id}>
            <img src={v.image.replace('w=1000', 'w=1400')} alt={v.name} />
          </div>
          <div className="showcase__floor" aria-hidden="true" />
          <div className="showcase__arrows">
            <button type="button" aria-label="Previous vehicle" onClick={() => go(index - 1)}>
              <Icon name="arrow" size={18} className="flip" />
            </button>
            <span>{String(index + 1).padStart(2, '0')} / {String(VEHICLES.length).padStart(2, '0')}</span>
            <button type="button" aria-label="Next vehicle" onClick={() => go(index + 1)}>
              <Icon name="arrow" size={18} />
            </button>
          </div>
        </div>

        <ul className="showcase__list" aria-label="Choose a vehicle">
          {VEHICLES.map((item, i) => (
            <li key={item.id}>
              <button type="button" className={i === index ? 'is-active' : ''} onClick={() => go(i)}>
                <img src={item.image.replace('w=1000', 'w=200')} alt="" loading="lazy" />
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.type === 'car' ? 'Car' : 'Motorcycle'} · {formatShortINR(item.price)}</small>
                </span>
                {i === index && <i className="showcase__timer" style={{ animationPlayState: paused ? 'paused' : 'running' }} />}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
