const ITEMS = [
  'EMI from ₹1,999/month',
  'Approval in 24 hours',
  'Zero hidden charges',
  'New & used cars',
  'Two-wheeler finance from ₹9,999 down',
  'Old vehicle exchange',
  'Doorstep documentation',
];

/* Endless offer strip (duplicated list scrolls by 50%). */
export default function Ticker({ variant = '' }) {
  const row = ITEMS.map((t) => (
    <li key={t}>
      <span className="ticker__star">✦</span> {t}
    </li>
  ));
  return (
    <div className={`ticker ${variant}`} aria-label="Current offers">
      <ul className="ticker__track">
        {row}
        {ITEMS.map((t) => (
          <li key={`${t}-2`} aria-hidden="true">
            <span className="ticker__star">✦</span> {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
