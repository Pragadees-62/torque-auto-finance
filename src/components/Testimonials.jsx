import { useCallback, useEffect, useRef, useState } from 'react';
import SectionHeading from './SectionHeading';
import Icon from './Icon';
import { TESTIMONIALS } from '../data/siteData';

function Stars({ rating }) {
  return (
    <div className="stars" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Icon key={n} name="star" size={16} filled={n <= rating} className={n <= rating ? 'is-on' : ''} stroke={1.5} />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const scrollTo = useCallback((i) => {
    const track = trackRef.current;
    if (!track) return;
    const cards = track.children;
    const n = (i + cards.length) % cards.length;
    track.scrollTo({ left: cards[n].offsetLeft - track.offsetLeft, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const onScroll = () => {
      const cards = [...track.children];
      const left = track.scrollLeft;
      let best = 0;
      cards.forEach((c, i) => {
        if (Math.abs(c.offsetLeft - track.offsetLeft - left) < Math.abs(cards[best].offsetLeft - track.offsetLeft - left)) best = i;
      });
      setIndex(best);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    const t = setInterval(() => {
      const track = trackRef.current;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
      scrollTo(atEnd ? 0 : index + 1);
    }, 5500);
    return () => clearInterval(t);
  }, [index, paused, scrollTo]);

  return (
    <section id="testimonials" className="section testimonials section--light">
      <svg className="wave wave--top" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h1440v38c-240 44-480 52-720 22S240 18 0 52z" /></svg>
      <div className="container">
        <div className="testimonials__head">
          <SectionHeading
            eyebrow="Customer Stories"
            title={<>Riders &amp; drivers who <span className="accent-text">trust</span> us</>}
          />
          <div className="testimonials__summary" data-reveal>
            <strong>4.9</strong>
            <div>
              <Stars rating={5} />
              <span>from 2,300+ Google reviews</span>
            </div>
          </div>
        </div>

        <div
          className="tslider"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="tslider__track" ref={trackRef}>
            {TESTIMONIALS.map((t, i) => (
              <figure className="tcard" key={t.name} data-reveal style={{ '--d': `${Math.min(i, 3) * 0.08}s` }}>
                <Icon name="quote" size={32} className="tcard__quote" filled stroke={0} />
                <Stars rating={t.rating} />
                <blockquote>“{t.text}”</blockquote>
                <figcaption>
                  <span className="tcard__avatar">{t.name.split(' ').map((p) => p[0]).join('')}</span>
                  <span>
                    <strong>{t.name}</strong>
                    <small>{t.role}</small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="tslider__controls">
            <div className="tslider__dots">
              {TESTIMONIALS.map((t, i) => (
                <button key={t.name} type="button" className={i === index ? 'is-active' : ''} aria-label={`Show review ${i + 1}`} onClick={() => scrollTo(i)} />
              ))}
            </div>
            <div className="tslider__arrows">
              <button type="button" aria-label="Previous review" onClick={() => scrollTo(index - 1)}>
                <Icon name="arrow" size={18} className="flip" />
              </button>
              <button type="button" aria-label="Next review" onClick={() => scrollTo(index + 1)}>
                <Icon name="arrow" size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
      <svg className="wave wave--bottom" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h1440v38c-240 44-480 52-720 22S240 18 0 52z" /></svg>
    </section>
  );
}
