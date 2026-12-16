import Icon from './Icon';
import { IMAGES } from '../data/siteData';
import { scrollToId } from '../utils';

/* Two big image cards: buy with finance / exchange your old vehicle. */
export default function CtaPair({ onApply }) {
  const cards = [
    {
      title: 'Looking for a vehicle?',
      text: 'Tell us the car or bike you want — from any dealer — and get a finance quote the same day.',
      cta: 'See Example EMIs',
      img: IMAGES.ctaBuy,
      action: () => scrollToId('vehicles'),
    },
    {
      title: 'Exchange your old vehicle',
      text: 'Get a fair valuation on your current car or bike and use it as your down payment.',
      cta: 'Get a Valuation',
      img: IMAGES.ctaExchange,
      action: () => onApply(null),
      dark: true,
    },
  ];
  return (
    <section className="ctapair">
      <div className="container ctapair__grid">
        {cards.map((c, i) => (
          <article key={c.title} className={`ctacard img-zoom ${c.dark ? 'ctacard--accent' : ''}`} data-reveal style={{ '--d': `${i * 0.1}s` }}>
            <img src={c.img} alt="" loading="lazy" />
            <div className="ctacard__body">
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <button type="button" className="btn btn--sm btn--ghost" onClick={c.action}>
                <span className="btn__label">{c.cta}</span>
                <span className="btn__icon"><Icon name="arrowUpRight" size={14} stroke={2.2} /></span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
