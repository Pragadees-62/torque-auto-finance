import SectionHeading from './SectionHeading';
import Icon from './Icon';
import { SERVICES } from '../data/siteData';

export default function Services({ onApply }) {
  return (
    <section id="services" className="section services">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Finance Services"
          title={<>Finance for <span className="accent-text">every</span> kind of ride</>}
          text="Whether it is your first scooter or a weekend supercar, we structure a loan that fits — and handle the lender for you."
        />
        <div className="services__grid">
          {SERVICES.map((s, i) => (
            <article className="scard" key={s.title} data-reveal style={{ '--d': `${(i % 3) * 0.08}s` }}>
              <span className="scard__num">0{i + 1}</span>
              <span className="scard__icon"><Icon name={s.icon} size={26} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>
                {s.points.map((p) => (
                  <li key={p}><Icon name="check" size={14} stroke={2.4} /> {p}</li>
                ))}
              </ul>
              <button type="button" className="scard__link" onClick={() => onApply()}>
                Get started <Icon name="arrowUpRight" size={16} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
