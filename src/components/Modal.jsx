import { useEffect, useRef } from 'react';
import Icon from './Icon';

export default function Modal({ open, onClose, children, label, wide = false }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.activeElement;
    document.body.classList.add('no-scroll');
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const t = setTimeout(() => panelRef.current?.focus(), 30);
    return () => {
      clearTimeout(t);
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
      prev?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={label} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal__panel ${wide ? 'modal__panel--wide' : ''}`} ref={panelRef} tabIndex={-1}>
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          <Icon name="close" size={20} />
        </button>
        {children}
      </div>
    </div>
  );
}
