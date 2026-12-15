import Icon from './Icon';
import Counter from './Counter';
import Button from './Button';
import { IMAGES, STATS } from '../data/siteData';
import { scrollToId } from '../utils';

const PILLARS = [
  { icon: 'car', title: 'Easy Vehicle Financing', text: 'Pick a car or bike from our floor and we arrange the loan in the same visit.' },
  { icon: 'sliders', title: 'Flexible EMI Options', text: 'Tenures from 12 to 84 months, with step-up and balloon structures.' },
  { icon: 'doc', title: 'Simple Application', text: 'Three documents, one form, one advisor. Approval often within the hour.' },
  { icon: 'headset', title: 'Customer-First Service', text: 'We compare 18+ lenders and work for you — not for the bank.' },
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <div className="about__visual" data-reveal>
          <div className="about__img about__img--main img-zoom">
            <img src={IMAGES.about} alt="Rider on a cruiser motorcycle on an open road" loading="lazy" />
          </div>
          <div className="about__img about__img--small img-zoom">
            <img src={IMAGES.aboutSecondary} alt="Black Mercedes-AMG coupe by a harbour" loading="lazy" />
          </div>
          <div className="about__badge glass">
            <strong>15+</strong>
            <span>Years putting<br />India on wheels</span>
          </div>
        </div>

        <div className="about__content">
          <div data-reveal>
            <span className="eyebrow">About Torque</span>
            <h2 className="section-title">
              A showroom that <span className="accent-text">finances</span> the drive.
            </h2>
            <p className="section-text">
              Torque Auto Finance began in 2010 as a single two-wheeler counter in Chennai. Today we pair a curated
              showroom of new and certified pre-owned cars and motorcycles with in-house financing — so choosing your
              vehicle and funding it happen in one place, with one team.
            </p>
          </div>

          <div className="pillars">
            {PILLARS.map((p, i) => (
              <div className="pillar" key={p.title} data-reveal style={{ '--d': `${i * 0.08}s` }}>
                <span className="pillar__icon"><Icon name={p.icon} size={22} /></span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div data-reveal>
            <Button variant="outline" onClick={() => scrollToId('services')}>Our Finance Services</Button>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="stats glass" data-reveal>
          {STATS.map((s) => (
            <Counter key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
