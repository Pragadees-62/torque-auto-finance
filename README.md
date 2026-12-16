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

## Cinematic video and scroll scenes

- The hero plays `public/media/hero-drive.mp4`, a 15-second looping drive video (set in `HERO_VIDEO` in
  `src/data/siteData.js`). To use your own clip:
  `ffmpeg -i myclip.mp4 -t 15 -an -vf scale=1280:-2 -c:v libx264 -crf 26 -movflags +faststart public/media/hero-drive.mp4`
- The "Built around your budget" scene is an image sequence in `public/media/reveal/`, drawn on a canvas
  frame-by-frame as you scroll (`src/hooks/useFrameSequence.js`). The two-wheeler band plays `public/media/bike-loop.mp4`.
- All footage is free Mixkit stock (see `public/media/CREDITS.txt`).
