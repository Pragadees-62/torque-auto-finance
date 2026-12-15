import { useEffect } from 'react';

/* Adds .is-visible to every [data-reveal] element as it scrolls into view. */
export default function useReveal(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.add('is-visible');
            io.unobserve(el);
            // drop the stagger delay once revealed so hover effects respond instantly
            const delay = parseFloat(getComputedStyle(el).getPropertyValue('--d')) || 0;
            setTimeout(() => el.style.setProperty('--d', '0s'), 1000 + delay * 1000);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
