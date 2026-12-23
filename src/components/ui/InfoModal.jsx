import { useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

const CONTENT = {
  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    body: [
      'RAWTHREAD values your privacy and collects only the information you voluntarily choose to share—such as your email address when subscribing for collection updates.',
      'This preview storefront currently stores no payment information and uses no third-party advertising trackers. Full privacy documentation will be published prior to enabling customer accounts and purchases.',
    ],
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms and Conditions',
    body: [
      'All digital greeting designs, customisable templates, copy, and visual artwork presented on RAWTHREAD belong to the brand and are protected for personal use upon purchase once the catalogue launches.',
      'Redistribution, resale, or commercial republication of published templates is not permitted without written permission. Complete licensing and refund terms will accompany the launch of our checkout experience.',
    ],
  },
};

export function InfoModal({ type, onClose }) {
  useEffect(() => {
    if (!type) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [type, onClose]);

  if (!type || !CONTENT[type]) return null;

  const { eyebrow, title, body } = CONTENT[type];

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-ink/25 p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-[1.75rem] border border-hairline bg-ivory p-8 shadow-paper-lg sm:p-10"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-charcoal transition-colors hover:border-ink hover:text-ink"
          aria-label={`Close ${title}`}
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>

        <span className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-stone">
          {eyebrow}
        </span>
        <h2 className="mt-2 font-display text-3xl text-ink">{title}</h2>

        <div className="mt-5 space-y-4 text-sm font-light leading-[1.8] text-charcoal">
          {body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <Button variant="secondary" size="sm" onClick={onClose}>
            Understood
          </Button>
        </div>
      </div>
    </div>
  );
}
