import Icon from './Icon';
import Counter from './Counter';
import Button from './Button';
import { IMAGES, STATS } from '../data/siteData';
import { scrollToId } from '../utils';

const PILLARS = [
  { icon: 'car', title: 'Easy Vehicle Financing', text: 'Choose your car or bike from any dealer — we arrange the loan in one visit to our shop.' },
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
              Your local partner for <span className="accent-text">vehicle finance.</span>
            </h2>
            <p className="section-text">
              Torque Auto Finance is a vehicle finance shop in Cumbum, Theni. Whether you are buying a new bike, a
              family car or a used vehicle from any dealer or private seller, we arrange the loan for you — explaining
              every number, handling the paperwork and getting you on the road quickly.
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
