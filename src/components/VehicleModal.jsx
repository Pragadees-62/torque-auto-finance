import Modal from './Modal';
import Icon from './Icon';
import { calcEmi, formatINR, formatShortINR } from '../utils';

export default function VehicleModal({ vehicle, onClose, onApply, onCalculate }) {
  if (!vehicle) return null;
  const loan = vehicle.price - vehicle.downPayment;
  const emi = calcEmi(loan, vehicle.rate, vehicle.tenure);
  return (
    <Modal open={!!vehicle} onClose={onClose} label={`${vehicle.name} details`} wide>
      <div className="vmodal">
        <div className="vmodal__media">
          <img src={vehicle.image.replace('w=1000', 'w=1400')} alt={vehicle.name} />
        </div>
        <div className="vmodal__body">
          <span className="eyebrow">{vehicle.tag}</span>
          <h3 className="vmodal__title">{vehicle.name}</h3>
          <p className="vmodal__price">{formatShortINR(vehicle.price)} <span>ex-showroom (indicative)</span></p>

          <dl className="vmodal__specs">
            {Object.entries(vehicle.specs).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <div className="vmodal__finance glass">
            <div><span>Down Payment</span><strong>{formatINR(vehicle.downPayment)}</strong></div>
            <div><span>Loan Amount</span><strong>{formatINR(loan)}</strong></div>
            <div><span>Interest</span><strong>{vehicle.rate}% p.a.</strong></div>
            <div><span>Tenure</span><strong>{vehicle.tenure} months</strong></div>
            <div className="vmodal__emi"><span>Monthly EMI</span><strong className="accent-text">{formatINR(emi)}</strong></div>
          </div>

          <div className="vmodal__actions">
            <button type="button" className="btn btn--primary" onClick={() => onApply(vehicle)}>
              <span className="btn__label">Apply for Finance</span>
              <span className="btn__icon"><Icon name="arrow" size={16} stroke={2.2} /></span>
            </button>
            <button type="button" className="btn btn--outline" onClick={() => onCalculate(vehicle)}>
              <span className="btn__label">Customise EMI</span>
              <span className="btn__icon"><Icon name="calc" size={16} /></span>
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
