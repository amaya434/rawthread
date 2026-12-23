export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className = '',
}) {
  const alignment =
    align === 'left'
      ? 'text-left items-start'
      : 'text-center items-center mx-auto max-w-2xl';

  return (
    <div className={`flex flex-col gap-3 ${alignment} ${className}`}>
      {eyebrow && (
        <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-stone">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-[2.25rem] leading-[1.12] tracking-[-0.01em] text-ink sm:text-[2.75rem] lg:text-[3.1rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-1 max-w-xl text-[15px] font-light leading-[1.7] text-charcoal sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
