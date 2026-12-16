import { useMemo, useState } from 'react';
import SectionHeading from './SectionHeading';
import VehicleCard from './VehicleCard';
import useReveal from '../hooks/useReveal';
import { VEHICLES } from '../data/siteData';

const FILTERS = [
  { id: 'all', label: 'All Vehicles' },
  { id: 'car', label: 'Cars' },
  { id: 'bike', label: 'Motorcycles' },
];

export default function Vehicles({ onDetails, onApply }) {
  const [filter, setFilter] = useState('all');
  const list = useMemo(
    () => (filter === 'all' ? VEHICLES : VEHICLES.filter((v) => v.type === filter)),
    [filter]
  );
  useReveal([filter]);

  return (
    <section id="vehicles" className="section vehicles">
      <div className="container">
        <div className="vehicles__head">
          <SectionHeading
            eyebrow="Popular Choices"
            title={<>Vehicles We <span className="accent-text">Finance</span></>}
            text="Popular cars and bikes our customers finance. Prices are indicative ex-showroom figures — tune the EMI to your budget in the calculator."
          />
          <div className="filter" role="tablist" aria-label="Filter vehicles" data-reveal>
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                className={`filter__btn ${filter === f.id ? 'is-active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
                <span>{f.id === 'all' ? VEHICLES.length : VEHICLES.filter((v) => v.type === f.id).length}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="vehicles__grid" key={filter}>
          {list.map((v, i) => (
            <VehicleCard key={v.id} vehicle={v} index={i} onDetails={onDetails} onApply={onApply} />
          ))}
        </div>
      </div>
    </section>
  );
}
