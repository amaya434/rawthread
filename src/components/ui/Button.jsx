export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  type = 'button',
  className = '',
  onClick,
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-full font-sans font-normal tracking-[0.04em] transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/30 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50';

  const variants = {
    primary:
      'bg-ink text-ivory hover:bg-charcoal shadow-sm hover:shadow-md',
    secondary:
      'border border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-cream',
    soft:
      'border border-hairline bg-alabaster text-ink hover:border-ink/30 hover:bg-cream',
    ghost:
      'text-charcoal hover:text-ink underline-offset-4 hover:underline',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-7 py-3 text-[13px]',
    lg: 'px-8 py-3.5 text-sm',
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
}
