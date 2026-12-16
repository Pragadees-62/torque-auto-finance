# Torque Auto Finance — website

Premium dark automotive showroom + vehicle finance site, built with React 18 and Vite.

## Run it

```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Structure

```
src/
  App.jsx                 page assembly, modal + toast state
  data/siteData.js        company details, vehicles, services, stats, testimonials  <- edit content here
  utils.js                EMI formula, ₹ formatting, smooth scroll
  validation.js           form validation; leads saved to localStorage ("torque-leads")
  hooks/                  useReveal (scroll animations), useCountUp, useScrollSpy
  components/             Navbar, Hero, About, Vehicles, VehicleCard, VehicleModal,
                          Services, EmiCalculator, RangeField, WhyUs, Testimonials,
                          Contact, ApplyModal, Footer, Modal, Field, Button, Icon, Logo, Toast
  styles/global.css       design tokens (colours, fonts) and all styles
```

## Notes

- EMI = P·r·(1+r)^n / ((1+r)^n − 1), with r = annual rate / 12 / 100.
- Forms validate, show a reference number and store the lead in the browser's localStorage.
  To receive enquiries for real, send the data from `saveLead()` in `src/validation.js` to your
  backend, email service or CRM.
- Company name, phone, WhatsApp number and address are sample values in `src/data/siteData.js`.
- Vehicle photos load from Unsplash. Prices and specs are indicative sample data.

## Cinematic scroll scenes

- The hero (showroom fly-through) and the "Built around your budget" scene are image sequences in
  `public/media/showroom/` and `public/media/reveal/`, drawn on a canvas frame-by-frame as you scroll
  (`src/hooks/useFrameSequence.js`). The two-wheeler band plays `public/media/bike-loop.mp4`.
- The footage is free Mixkit stock (see `public/media/CREDITS.txt`). To use your own showroom video:
  `ffmpeg -i shop.mp4 -vf "fps=96/DURATION,scale=1280:-2" -c:v libwebp -quality 62 public/media/showroom/%03d.webp`
  then set `count` in `SEQUENCES` in `src/data/siteData.js` to the number of frames.
