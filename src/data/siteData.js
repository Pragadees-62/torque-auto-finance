const img = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const IMAGES = {
  hero: img('1492144534655-ae79c964c9d7', 2000),
  about: img('1558981806-ec527fa84c39', 1400),
  aboutSecondary: img('1617814076367-b759c7d7e738', 900),
  cta: img('1603584173870-7f23fdae1b7a', 2000),
  ctaBuy: img('1503376780353-7e6692767b70', 1200),
  ctaExchange: img('1449426468159-d96dbf08f19f', 1200),
};

export const COMPANY = {
  name: 'Torque',
  suffix: 'Auto Finance',
  phone: '+91 81240 00343',
  phoneHref: 'tel:+918124000343',
  whatsapp: '918124000343',
  email: 'pragadees250t@gmail.com',
  address: ['Sukkangel Patti Street', 'Cumbum, Theni, Tamil Nadu 625516'],
  hours: 'Mon – Sat: 9:30 AM – 8:00 PM · Sun: 10 AM – 2 PM',
  mapsHref: 'https://maps.google.com/?q=Sukkangel+Patti+Street,+Cumbum,+Tamil+Nadu+625516',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'vehicles', label: 'Our Vehicles' },
  { id: 'services', label: 'Finance Services' },
  { id: 'emi', label: 'EMI Calculator' },
  { id: 'contact', label: 'Contact Us' },
];

/* rate = indicative annual interest %, tenure = months used for the card's EMI */
export const VEHICLES = [
  {
    id: 'bmw-m4',
    type: 'car',
    name: 'BMW M4 Competition',
    tag: 'Performance Coupe',
    image: img('1580273916550-e323be2ae537', 1000),
    price: 15300000,
    downPayment: 3060000,
    rate: 8.75,
    tenure: 60,
    specs: { Engine: '3.0L Twin-Turbo I6', Power: '510 hp', '0–100 km/h': '3.9 s', Fuel: 'Petrol', Transmission: '8-speed Auto' },
  },
  {
    id: 'mustang-gt',
    type: 'car',
    name: 'Ford Mustang GT',
    tag: 'Muscle Icon',
    image: img('1611016186353-9af58c69a533', 1000),
    price: 7500000,
    downPayment: 1500000,
    rate: 8.99,
    tenure: 60,
    specs: { Engine: '5.0L V8', Power: '450 hp', '0–100 km/h': '4.3 s', Fuel: 'Petrol', Transmission: '10-speed Auto' },
  },
  {
    id: 'porsche-911',
    type: 'car',
    name: 'Porsche 911 Carrera',
    tag: 'Sports Classic',
    image: img('1580274455191-1c62238fa333', 1000),
    price: 18600000,
    downPayment: 3720000,
    rate: 8.5,
    tenure: 60,
    specs: { Engine: '3.0L Twin-Turbo Flat-6', Power: '385 hp', '0–100 km/h': '4.2 s', Fuel: 'Petrol', Transmission: '8-speed PDK' },
  },
  {
    id: 'audi-rs5',
    type: 'car',
    name: 'Audi RS 5 Sportback',
    tag: 'Grand Tourer',
    image: img('1606664515524-ed2f786a0bd6', 1000),
    price: 11300000,
    downPayment: 2260000,
    rate: 8.75,
    tenure: 60,
    specs: { Engine: '2.9L Twin-Turbo V6', Power: '450 hp', '0–100 km/h': '3.9 s', Fuel: 'Petrol', Transmission: '8-speed Tiptronic' },
  },
  {
    id: 'ducati-supersport',
    type: 'bike',
    name: 'Ducati SuperSport 950',
    tag: 'Sport Tourer',
    image: img('1568772585407-9361f9bf3a87', 1000),
    price: 1550000,
    downPayment: 310000,
    rate: 10.5,
    tenure: 36,
    specs: { Engine: '937cc L-Twin', Power: '110 hp', Torque: '93 Nm', Fuel: 'Petrol', Transmission: '6-speed' },
  },
  {
    id: 'ktm-rc390',
    type: 'bike',
    name: 'KTM RC 390',
    tag: 'Track Ready',
    image: img('1609630875171-b1321377ee65', 1000),
    price: 320000,
    downPayment: 48000,
    rate: 10.99,
    tenure: 36,
    specs: { Engine: '399cc Single', Power: '43.5 hp', Torque: '37 Nm', Fuel: 'Petrol', Transmission: '6-speed' },
  },
  {
    id: 're-classic',
    type: 'bike',
    name: 'Royal Enfield Classic 350',
    tag: 'Timeless Cruiser',
    image: img('1622185135505-2d795003994a', 1000),
    price: 220000,
    downPayment: 25000,
    rate: 9.99,
    tenure: 36,
    specs: { Engine: '349cc Single', Power: '20.2 hp', Torque: '27 Nm', Fuel: 'Petrol', Transmission: '5-speed' },
  },
  {
    id: 'kawasaki-z900',
    type: 'bike',
    name: 'Kawasaki Z900',
    tag: 'Streetfighter',
    image: img('1591637333184-19aa84b3e01f', 1000),
    price: 930000,
    downPayment: 140000,
    rate: 10.5,
    tenure: 36,
    specs: { Engine: '948cc Inline-4', Power: '123 hp', Torque: '98.6 Nm', Fuel: 'Petrol', Transmission: '6-speed' },
  },
];

export const SERVICES = [
  { icon: 'spark', title: 'New Vehicle Finance', text: 'Up to 90% on-road funding for brand-new cars and bikes, bought from any dealer or showroom.', points: ['Up to 90% funding', 'Tenure up to 7 years'] },
  { icon: 'refresh', title: 'Used Vehicle Finance', text: 'Certified pre-owned vehicles financed on fair valuation — inspected, verified and ready to drive.', points: ['Free valuation', 'Up to 80% funding'] },
  { icon: 'bike', title: 'Two-Wheeler Finance', text: 'Commuters to superbikes. Low down payment, same-day approval and paperwork-light process.', points: ['From ₹9,999 down', 'Same-day approval'] },
  { icon: 'car', title: 'Four-Wheeler Finance', text: 'Hatchbacks, SUVs and luxury sedans with competitive rates for salaried and self-employed buyers.', points: ['Rates from 8.5% p.a.', 'Salaried & business'] },
  { icon: 'sliders', title: 'Flexible EMI Plans', text: 'Step-up, balloon and standard EMI structures that match your cash flow — not the other way round.', points: ['Step-up & balloon', 'Part-prepay anytime'] },
  { icon: 'bolt', title: 'Quick Loan Assistance', text: 'A dedicated advisor handles documents, lender comparison and disbursal so you just collect the keys.', points: ['Doorstep pickup', '24-hr sanction'] },
];

export const WHY_US = [
  { icon: 'bolt', title: 'Quick Approval', text: 'In-principle approval in under 30 minutes, final sanction within 24 hours.' },
  { icon: 'sliders', title: 'Flexible Repayment', text: 'Choose tenure from 12 to 84 months and switch plans as your income grows.' },
  { icon: 'eye', title: 'Transparent Rates', text: 'Every fee shown upfront. No hidden charges, no surprise processing costs.' },
  { icon: 'doc', title: 'Easy Documentation', text: 'KYC, income proof and address proof — that is it. We collect from your doorstep.' },
  { icon: 'headset', title: 'Customer Support', text: 'A named relationship manager on call and WhatsApp for the life of your loan.' },
];

export const STATS = [
  { value: 12500, suffix: '+', label: 'Vehicles Financed' },
  { value: 24, suffix: ' hrs', label: 'Average Sanction Time' },
  { value: 18, suffix: '+', label: 'Partner Banks & NBFCs' },
  { value: 98, suffix: '%', label: 'Customer Satisfaction' },
];

export const TESTIMONIALS = [
  { name: 'Arjun Raghavan', role: 'Bought a BMW 3 Series', rating: 5, text: 'I expected weeks of paperwork. Torque had my loan sanctioned the next morning and the rate beat my own bank by almost a full percent.' },
  { name: 'Priya Subramanian', role: 'Financed a KTM RC 390', rating: 5, text: 'First bike, first loan — they explained every number on the EMI sheet. Zero pressure, and the WhatsApp updates were brilliant.' },
  { name: 'Mohammed Irfan', role: 'Used SUV finance', rating: 5, text: 'Their valuation on a pre-owned Fortuner was fair and transparent. Documents were picked up from my office. Very professional team.' },
  { name: 'Karthik Venkatesh', role: 'Royal Enfield Classic 350', rating: 4, text: 'Low down payment and a step-up EMI that suits my salary cycle. Delivery happened the same week I applied.' },
  { name: 'Divya Menon', role: 'Ford Mustang GT', rating: 5, text: 'Premium car, premium service. My relationship manager compared five lenders for me and negotiated the processing fee away.' },
];

/* Scroll-scrubbed footage (see public/media/CREDITS.txt). Swap for your own showroom frames later. */
export const HERO_VIDEO = { src: '/media/hero-drive.mp4', poster: '/media/hero-drive-poster.jpg', duration: 15 };

export const SEQUENCES = {
  reveal: { path: '/media/reveal', count: 80 },
};

export const SHOWCASE_WORDS = ['Ride', 'Drive', 'Own', 'Dominate'];

/* Callouts on the "built around your budget" scroll scene. x/y are % of the screen. */
export const REVEAL_CALLOUTS = [
  { at: 0.12, x: 14, y: 26, title: 'Low Down Payment', text: 'Start with as little as 10% of the on-road price.' },
  { at: 0.3, x: 70, y: 22, title: 'Rates from 8.5% p.a.', text: 'Compared across 18+ banks & NBFCs for you.' },
  { at: 0.48, x: 12, y: 64, title: 'Up to 84 Months', text: 'Stretch the tenure, shrink the EMI.' },
  { at: 0.64, x: 68, y: 66, title: 'Insurance & RTO', text: 'Registration and insurance bundled in one loan.' },
  { at: 0.8, x: 40, y: 14, title: '24-Hour Sanction', text: 'Apply today, collect the keys tomorrow.' },
];
