import useCountUp from '../hooks/useCountUp';

export default function Counter({ value, suffix = '', label }) {
  const [ref, current] = useCountUp(value);
  return (
    <div className="counter" ref={ref}>
      <span className="counter__value">
        {current.toLocaleString('en-IN')}
        <em>{suffix}</em>
      </span>
      <span className="counter__label">{label}</span>
    </div>
  );
}
