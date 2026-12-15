import { useEffect, useMemo, useState } from 'react';
import SectionHeading from './SectionHeading';
import RangeField from './RangeField';
import Icon from './Icon';
import { calcEmi, formatINR, formatShortINR } from '../utils';

const PRESETS = [
  { label: 'Two-Wheeler', price: 250000, down: 30000, rate: 10.5, months: 36 },
  { label: 'Family Car', price: 1200000, down: 240000, rate: 9.25, months: 60 },
  { label: 'Luxury Car', price: 8000000, down: 1600000, rate: 8.75, months: 60 },
];

export default function EmiCalculator({ preset, onApply }) {
  const [price, setPrice] = useState(1200000);
  const [down, setDown] = useState(240000);
  const [rate, setRate] = useState(9.25);
  const [months, setMonths] = useState(60);
  const [source, setSource] = useState('Family Car');

  useEffect(() => {
    if (!preset) return;
    setPrice(preset.price);
    setDown(preset.downPayment);
    setRate(preset.rate);
    setMonths(preset.tenure);
    setSource(preset.name);
  }, [preset]);

  // keep down payment valid when price drops below it
  useEffect(() => {
    if (down > price) setDown(price);
  }, [price, down]);

  const result = useMemo(() => {
    const loan = Math.max(0, price - down);
    const emi = calcEmi(loan, rate, months);
    const total = emi * months;
    return { loan, emi, total, interest: Math.max(0, total - loan) };
  }, [price, down, rate, months]);

  const principalShare = result.total > 0 ? result.loan / result.total : 1;
  const R = 70;
  const C = 2 * Math.PI * R;

  const applyPreset = (p) => {
    setPrice(p.price);
    setDown(p.down);
    setRate(p.rate);
    setMonths(p.months);
    setSource(p.label);
  };

  const touch = (fn) => (v) => {
    fn(v);
    setSource('Custom');
  };

  return (
    <section id="emi" className="section emi">
      <div className="emi__glow" aria-hidden="true" />
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="EMI Calculator"
          title={<>Know your EMI <span className="accent-text">before</span> you ride</>}
          text="Move the sliders or type exact values — your monthly instalment, interest and total cost update instantly."
        />

        <div className="emi__card glass" data-reveal>
          <div className="emi__inputs">
            <div className="emi__presets" role="group" aria-label="Quick presets">
              {PRESETS.map((p) => (
                <button key={p.label} type="button" className={`chip ${source === p.label ? 'is-active' : ''}`} onClick={() => applyPreset(p)}>
                  {p.label}
                </button>
              ))}
              {!PRESETS.some((p) => p.label === source) && <span className="chip is-active chip--static">{source}</span>}
            </div>

            <RangeField id="emi-price" label="Vehicle price" prefix="₹" value={price} min={50000} max={30000000} step={10000} onChange={touch(setPrice)} grouped format={formatShortINR} />
            <RangeField id="emi-down" label="Down payment" prefix="₹" value={Math.min(down, price)} min={0} max={price} step={5000} onChange={touch(setDown)} grouped format={formatShortINR} />
            <RangeField id="emi-rate" label="Interest rate (p.a.)" suffix="%" value={rate} min={5} max={20} step={0.05} onChange={touch(setRate)} format={(v) => `${v}%`} />
            <RangeField id="emi-months" label="Loan duration" suffix="months" value={months} min={6} max={84} step={1} onChange={touch(setMonths)} format={(v) => `${v} mo`} />
          </div>

          <div className="emi__results">
            <div className="emi__donut">
              <svg viewBox="0 0 180 180" aria-hidden="true">
                <circle cx="90" cy="90" r={R} className="donut-track" />
                <circle
                  cx="90" cy="90" r={R}
                  className="donut-principal"
                  strokeDasharray={`${C * principalShare} ${C}`}
                  transform="rotate(-90 90 90)"
                />
              </svg>
              <div className="emi__donut-center">
                <span>Monthly EMI</span>
                <strong>{formatINR(result.emi)}</strong>
                <small>for {months} months</small>
              </div>
            </div>

            <div className="emi__legend">
              <span><i className="dot dot--principal" /> Principal {Math.round(principalShare * 100)}%</span>
              <span><i className="dot dot--interest" /> Interest {100 - Math.round(principalShare * 100)}%</span>
            </div>

            <dl className="emi__breakdown">
              <div><dt>Loan amount</dt><dd>{formatINR(result.loan)}</dd></div>
              <div><dt>Monthly EMI</dt><dd className="accent-text">{formatINR(result.emi)}</dd></div>
              <div><dt>Total interest</dt><dd>{formatINR(result.interest)}</dd></div>
              <div className="emi__total"><dt>Total repayment</dt><dd>{formatINR(result.total)}</dd></div>
            </dl>

            <button
              type="button"
              className="btn btn--primary btn--block"
              onClick={() => onApply(null, { price, down, rate, months })}
              disabled={result.loan <= 0}
            >
              <span className="btn__label">Apply with this plan</span>
              <span className="btn__icon"><Icon name="arrow" size={16} stroke={2.2} /></span>
            </button>
            <p className="emi__note">Indicative figures. Final rate depends on credit profile and lender.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
