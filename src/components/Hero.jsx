import { useEffect, useRef, useState } from 'react';
import Button from './Button';
import Ticker from './Ticker';
import { HERO_VIDEO } from '../data/siteData';
import { scrollToId } from '../utils';

/* Full-screen hero with a 15-second looping drive video behind the headline. */
export default function Hero({ onApply, onLoadProgress }) {
  const videoRef = useRef(null);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const ready = () => onLoadProgress?.(1);
    if (video.readyState >= 3) ready();
    video.addEventListener('canplay', ready);
    video.addEventListener('error', ready);
    video.play().catch(() => {});

    // pause when scrolled away to save battery, resume when back
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.05 });
    io.observe(video);
    return () => {
      io.disconnect();
      video.removeEventListener('canplay', ready);
      video.removeEventListener('error', ready);
    };
  }, [onLoadProgress]);

  return (
    <section id="home" className="hero">
      <video
        ref={videoRef}
        className="hero__video"
        src={HERO_VIDEO.src}
        poster={HERO_VIDEO.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        aria-hidden="true"
      />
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
          From superbikes to luxury sedans — pick your ride from any dealer and drive it home on an EMI built
          around you. Low down payments, transparent rates, zero runaround.
        </p>
        <div className="hero__ctas anim-in" style={{ '--d': '0.65s' }}>
          <Button size="lg" onClick={() => scrollToId('showcase')}>Explore Vehicles</Button>
          <Button size="lg" variant="ghost" icon="arrowUpRight" onClick={() => onApply()}>
            Apply for Finance
          </Button>
        </div>
      </div>

      <div className="hero__timeline" aria-hidden="true">
        <span style={{ transform: `scaleX(${time / HERO_VIDEO.duration})` }} />
      </div>

      <button type="button" className="hero__scroll" onClick={() => scrollToId('showcase')} aria-label="Scroll to vehicles">
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </button>

      <Ticker />
    </section>
  );
}
