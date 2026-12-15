export const formatINR = (n) =>
  '₹' + Math.round(Math.max(0, n || 0)).toLocaleString('en-IN');

/* ₹1.53 Cr / ₹9.3 L style short format for prices */
export const formatShortINR = (n) => {
  if (n >= 1e7) return `₹${+(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${+(n / 1e5).toFixed(2)} L`;
  return formatINR(n);
};

export const calcEmi = (principal, annualRate, months) => {
  if (principal <= 0 || months <= 0) return 0;
  const r = annualRate / 12 / 100;
  if (r === 0) return principal / months;
  const f = Math.pow(1 + r, months);
  return (principal * r * f) / (f - 1);
};

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - (id === 'home' ? 0 : 72);
  window.scrollTo({ top, behavior: 'smooth' });
};
