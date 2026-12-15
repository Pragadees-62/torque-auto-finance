import Icon from './Icon';

export default function Toast({ toast }) {
  return (
    <div className={`toast ${toast ? 'is-shown' : ''} ${toast?.type === 'error' ? 'toast--error' : ''}`} role="status" aria-live="polite">
      {toast && (
        <>
          <Icon name={toast.type === 'error' ? 'close' : 'check'} size={18} stroke={2.4} />
          <span>{toast.message}</span>
        </>
      )}
    </div>
  );
}
