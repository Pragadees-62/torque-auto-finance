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
