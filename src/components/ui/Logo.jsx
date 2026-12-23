export function Logo({ className = '', onClick, href = '#home' }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center gap-2.5 text-ink focus:outline-none focus-visible:ring-1 focus-visible:ring-ink/40 ${className}`}
      aria-label="RAWTHREAD — Home"
    >
      {/* Minimalist continuous-thread monogram mark */}
      <svg
        viewBox="0 0 28 28"
        className="h-5 w-5 shrink-0 text-ink transition-transform duration-500 ease-out group-hover:rotate-6"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="23" height="23" rx="6" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.35" />
        <path
          d="M8.5 19.5C8.5 12.5 13 8.5 19.5 8.5M10 19.5L18.5 11"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="19.5" cy="8.5" r="1.5" fill="#C7A491" />
      </svg>
      <span className="font-display text-[1.45rem] font-medium tracking-[0.16em] uppercase leading-none sm:text-[1.55rem]">
        RAWTHREAD
      </span>
    </a>
  );
}
