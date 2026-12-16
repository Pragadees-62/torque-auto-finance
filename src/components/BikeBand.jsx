import { useEffect, useRef } from 'react';
import Icon from './Icon';

/* Full-bleed looping two-wheeler footage with an offer; video only plays while on screen. */
export default function BikeBand({ onApply }) {
  const videoRef = useRef(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.15 });
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <section className="bikeband" aria-label="Two-wheeler finance offer">
      <video
        ref={videoRef}
        className="bikeband__video"
        src="/media/bike-loop.mp4"
        poster="/media/bike-loop-poster.jpg"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      />
      <div className="bikeband__shade" />
      <div className="container bikeband__content" data-reveal>
        <span className="eyebrow">Two-Wheeler Finance</span>
        <h2>Two wheels.<br /><span className="accent-text">Zero waiting.</span></h2>
        <p>Commuter or superbike — ride out from <strong>₹9,999 down</strong> with same-day approval.</p>
        <button type="button" className="btn btn--primary btn--lg" onClick={() => onApply()}>
          <span className="btn__label">Get Bike Finance</span>
          <span className="btn__icon"><Icon name="arrow" size={16} stroke={2.2} /></span>
        </button>
      </div>
    </section>
  );
}
