export const validators = {
  name: (v) => (v.trim().length < 2 ? 'Please enter your full name' : ''),
  phone: (v) => (/^(\+91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '')) ? '' : 'Enter a valid 10-digit mobile number'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email address'),
  required: (v) => (String(v).trim() ? '' : 'This field is required'),
};

export function validate(values, rules) {
  const errors = {};
  Object.entries(rules).forEach(([field, rule]) => {
    const msg = validators[rule](values[field] ?? '');
    if (msg) errors[field] = msg;
  });
  return errors;
}

export function saveLead(kind, data) {
  try {
    const key = 'torque-leads';
    const leads = JSON.parse(localStorage.getItem(key) || '[]');
    const ref = `TQ${Date.now().toString().slice(-7)}`;
    leads.push({ kind, ref, at: new Date().toISOString(), ...data });
    localStorage.setItem(key, JSON.stringify(leads));
    return ref;
  } catch {
    return `TQ${Date.now().toString().slice(-7)}`;
  }
}
