import { useEffect, useState } from 'react';

/* Intro screen: a rev-line draws itself while the showroom footage loads. */
export default function Loader({ progress }) {
  const [done, setDone] = useState(false);
  const [minTimePassed, setMinTimePassed] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setMinTimePassed(true), 1500);
    const t2 = setTimeout(() => setDone(true), 6000); // never block the visitor for long
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    if (minTimePassed && progress >= 0.25) setDone(true);
  }, [minTimePassed, progress]);

  useEffect(() => {
    document.body.classList.toggle('is-loading', !done);
  }, [done]);

  const pct = Math.min(100, Math.round((progress / 0.25) * 100));
  return (
    <div className={`loader ${done ? 'loader--done' : ''}`} aria-hidden={done} role="status">
      <svg className="loader__line" viewBox="0 0 400 80" aria-hidden="true">
        <path d="M0 50 H120 L138 50 L150 18 L166 70 L182 8 L198 62 L210 50 H260 Q300 50 320 30 T400 26" />
      </svg>
      <div className="loader__brand">
        <strong>TORQUE</strong>
        <span>Auto Finance</span>
      </div>
      <div className="loader__pct">{pct}%</div>
    </div>
  );
}
