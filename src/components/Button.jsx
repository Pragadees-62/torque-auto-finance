import Icon from './Icon';

/* Reusable button: renders <a> when href is given, otherwise <button>. */
export default function Button({ variant = 'primary', size, icon = 'arrow', href, children, className = '', ...rest }) {
  const cls = `btn btn--${variant} ${size ? `btn--${size}` : ''} ${className}`;
  const content = (
    <>
      <span className="btn__label">{children}</span>
      {icon && (
        <span className="btn__icon">
          <Icon name={icon} size={16} stroke={2.2} />
        </span>
      )}
    </>
  );
  if (href) {
    return (
      <a className={cls} href={href} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  );
}
