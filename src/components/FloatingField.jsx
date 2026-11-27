import './FloatingField.css';

export default function FloatingField({
  label,
  htmlFor,
  error = false,
  readOnly = false,
  focused = false,
  className = '',
  children,
}) {
  const classes = [
    'floating-field',
    error ? 'has-error' : '',
    readOnly ? 'is-readonly' : '',
    focused ? 'is-focused' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      <label htmlFor={htmlFor} className="floating-label">
        {label}
      </label>
      {children}
    </div>
  );
}

