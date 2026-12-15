import Icon from './Icon';
import { calcEmi, formatINR, formatShortINR } from '../utils';

export default function VehicleCard({ vehicle, onDetails, onApply, index = 0 }) {
  const emi = calcEmi(vehicle.price - vehicle.downPayment, vehicle.rate, vehicle.tenure);
  return (
    <article className="vcard" data-reveal style={{ '--d': `${(index % 4) * 0.08}s` }}>
      <div className="vcard__media img-zoom">
        <img src={vehicle.image} alt={vehicle.name} loading="lazy" />
        <span className="vcard__type">
          <Icon name={vehicle.type === 'car' ? 'car' : 'bike'} size={14} />
          {vehicle.type === 'car' ? 'Car' : 'Motorcycle'}
        </span>
        <span className="vcard__rate">{vehicle.rate}% p.a.</span>
      </div>
      <div className="vcard__body">
        <span className="vcard__tag">{vehicle.tag}</span>
        <h3 className="vcard__name">{vehicle.name}</h3>
        <div className="vcard__price">
          <span>Ex-showroom</span>
          <strong>{formatShortINR(vehicle.price)}</strong>
        </div>
        <dl className="vcard__finance">
          <div>
            <dt>Down Payment</dt>
            <dd>{formatINR(vehicle.downPayment)}</dd>
          </div>
          <div>
            <dt>Monthly EMI</dt>
            <dd className="accent-text">{formatINR(emi)}<small>/mo</small></dd>
          </div>
        </dl>
        <div className="vcard__actions">
          <button type="button" className="btn btn--outline btn--sm" onClick={() => onDetails(vehicle)}>
            View Details
          </button>
          <button type="button" className="btn btn--primary btn--sm" onClick={() => onApply(vehicle)}>
            Apply for Finance
          </button>
        </div>
      </div>
    </article>
  );
}
