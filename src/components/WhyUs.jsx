import SectionHeading from './SectionHeading';
import Icon from './Icon';
import Button from './Button';
import { WHY_US, IMAGES } from '../data/siteData';

export default function WhyUs({ onApply }) {
  return (
    <section id="why" className="section why">
      <div className="container why__grid">
        <div className="why__intro">
          <SectionHeading
            eyebrow="Why Choose Us"
            title={<>Finance that moves at <span className="accent-text">your</span> speed</>}
            text="We are a showroom first and a finance desk second — which means we care about getting you on the road, not about selling you a loan."
          />
          <div className="why__cta" data-reveal>
            <div className="why__cta-media img-zoom">
              <img src={IMAGES.cta} alt="Grey Audi R8 on an open road at sunset" loading="lazy" />
            </div>
            <div className="why__cta-body">
              <strong>Pre-approved in 30 minutes</strong>
              <span>Check eligibility without affecting your credit score.</span>
              <Button size="sm" onClick={() => onApply()}>Check Eligibility</Button>
            </div>
          </div>
        </div>

        <ol className="why__list">
          {WHY_US.map((w, i) => (
            <li className="why__item" key={w.title} data-reveal style={{ '--d': `${i * 0.07}s` }}>
              <span className="why__icon"><Icon name={w.icon} size={22} /></span>
              <div>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
              <span className="why__num">0{i + 1}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
