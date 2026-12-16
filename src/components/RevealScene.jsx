import { useRef } from 'react';
import useFrameSequence, { stage } from '../hooks/useFrameSequence';
import { SEQUENCES, REVEAL_CALLOUTS } from '../data/siteData';

/* Second pinned scene: camera sweeps around a car while finance "spec" callouts light up. */
export default function RevealScene() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const p = useFrameSequence({ ...SEQUENCES.reveal, sectionRef, canvasRef });
  const title = stage(p, -1, 0.06, 0.08);
  const outro = stage(p, 0.93, 2, 0.05);

  return (
    <section className="reveal" ref={sectionRef} aria-label="Finance features">
      <div className="reveal__sticky">
        <canvas ref={canvasRef} className="reveal__canvas" aria-hidden="true" />
        <div className="reveal__shade" />

        <div className="reveal__title" style={{ opacity: title, transform: `scale(${0.96 + title * 0.04})` }}>
          <span className="eyebrow">Engineered for your wallet</span>
          <h2>Built around <span className="accent-text">your budget.</span></h2>
        </div>

        {REVEAL_CALLOUTS.map((c, i) => {
          const v = stage(p, c.at, c.at + 0.12, 0.05);
          const right = c.x > 50;
          return (
            <div
              key={c.title}
              className={`callout ${right ? 'callout--right' : ''}`}
              style={{ left: `${c.x}%`, top: `${c.y}%`, opacity: v, '--v': v }}
              aria-hidden={v === 0}
            >
              <span className="callout__dot" />
              <span className="callout__line" />
              <div className="callout__box glass">
                <small>0{i + 1}</small>
                <strong>{c.title}</strong>
                <span>{c.text}</span>
              </div>
            </div>
          );
        })}

        <div className="reveal__outro" style={{ opacity: outro, transform: `translateY(${(1 - outro) * 30}px)` }}>
          <h3>All of it. <span className="accent-text">One simple EMI.</span></h3>
        </div>

        <div className="reveal__steps" aria-hidden="true">
          {REVEAL_CALLOUTS.map((c) => (
            <span key={c.title} className={p >= c.at ? 'is-on' : ''} />
          ))}
        </div>
      </div>
    </section>
  );
}
