import { useEffect, useRef, useState } from 'react';

/*
 * Scroll-scrubbed image sequence (the "camera moves as you scroll" effect).
 * - sectionRef: the tall section; its scroll progress (0..1) picks the frame.
 * - canvasRef:  a sticky full-screen canvas the frame is drawn into (object-fit: cover).
 * Frames load progressively; the nearest loaded frame is shown until the exact one arrives.
 */
export default function useFrameSequence({ path, count, sectionRef, canvasRef, eager = false, onLoadProgress }) {
  const [progress, setProgress] = useState(0);
  const images = useRef([]);
  const current = useRef(-1);
  const progressRef = useRef(0);
  const started = useRef(false);
  const loadCb = useRef(onLoadProgress);
  loadCb.current = onLoadProgress;

  const src = (i) => `${path}/${String(i + 1).padStart(3, '0')}.webp`;

  // draw frame i (or the closest loaded one) with cover-fit
  const draw = (i) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let img = images.current[i];
    if (!img?.complete || !img.naturalWidth) {
      for (let d = 1; d < count; d++) {
        const a = images.current[i - d];
        const b = images.current[i + d];
        if (a?.complete && a.naturalWidth) { img = a; break; }
        if (b?.complete && b.naturalWidth) { img = b; break; }
      }
    }
    if (!img?.naturalWidth) return;
    const ctx = canvas.getContext('2d');
    const { width: cw, height: ch } = canvas;
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const w = img.naturalWidth * scale;
    const h = img.naturalHeight * scale;
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
  };

  // load all frames; first frame first, then the rest spread out so scrubbing works early
  const load = () => {
    if (started.current) return;
    started.current = true;
    let loaded = 0;
    const order = [0];
    for (let step = 8; step >= 1; step = Math.floor(step / 2)) {
      for (let i = 0; i < count; i += step) if (!order.includes(i)) order.push(i);
    }
    order.forEach((i, n) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = img.onerror = () => {
        loaded += 1;
        loadCb.current?.(loaded / count);
        const target = Math.round(progressRef.current * (count - 1));
        if (i === target || current.current === -1 || Math.abs(i - target) < Math.abs(current.current - target)) {
          current.current = -1;
          requestAnimationFrame(() => draw(target));
        }
      };
      // stagger requests slightly so the first frames win the network race
      setTimeout(() => { img.src = src(i); }, n < 12 ? 0 : 20 + n * 6);
      images.current[i] = img;
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return undefined;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      draw(Math.max(current.current, 0));
    };

    let ticking = false;
    const update = () => {
      ticking = false;
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      progressRef.current = p;
      setProgress(p);
      const i = Math.round(p * (count - 1));
      if (i !== current.current) {
        current.current = i;
        draw(i);
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    let io;
    if (eager) load();
    else {
      io = new IntersectionObserver(([e]) => e.isIntersecting && (load(), io.disconnect()), { rootMargin: '150% 0px' });
      io.observe(section);
    }

    resize();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize);
    return () => {
      io?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, count]);

  return progress;
}

/* 0..1 visibility of a caption that lives between `from` and `to` of overall progress, with soft edges. */
export function stage(p, from, to, fade = 0.06) {
  if (p < from - fade || p > to + fade) return 0;
  if (p < from) return (p - (from - fade)) / fade;
  if (p > to) return 1 - (p - to) / fade;
  return 1;
}
