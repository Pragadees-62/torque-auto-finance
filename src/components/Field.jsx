export default function Field({ label, name, error, as = 'input', children, className = '', ...rest }) {
  const Tag = as;
  const id = `f-${name}-${rest.idSuffix || ''}`;
  delete rest.idSuffix;
  return (
    <div className={`field ${error ? 'field--error' : ''} ${className}`}>
      <label htmlFor={id}>{label}</label>
      <Tag id={id} name={name} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} {...rest}>
        {children}
      </Tag>
      {error && <span className="field__error" id={`${id}-err`}>{error}</span>}
    </div>
  );
}
