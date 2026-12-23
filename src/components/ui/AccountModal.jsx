import { useEffect } from 'react';
import { User, X, Sparkles } from 'lucide-react';
import { Button } from './Button';

export function AccountModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-ink/25 p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Account"
      onClick={onClose}
    >
      <div
        className="paper-grain relative w-full max-w-md rounded-[1.75rem] border border-hairline bg-ivory p-8 text-center shadow-paper-lg sm:p-10"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-charcoal transition-colors hover:border-ink hover:text-ink"
          aria-label="Close account dialog"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>

        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-hairline bg-cream text-stone">
          <User className="h-5 w-5" strokeWidth={1.35} />
        </div>

        <span className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-stone">
          RAWTHREAD Account
        </span>
        <h2 className="mt-2 font-display text-3xl text-ink">
          Opening soon.
        </h2>
        <p className="mt-3 text-sm font-light leading-[1.75] text-charcoal">
          Customer accounts, saved designs, and the owner publishing dashboard are planned for the next phase of RAWTHREAD.
        </p>

        <div className="mt-6 rounded-2xl border border-hairline bg-alabaster px-5 py-4 text-left">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" strokeWidth={1.5} />
            <p className="text-xs font-light leading-[1.65] text-charcoal">
              Join our newsletter on the homepage to receive early word when accounts and our debut digital greeting collection go live.
            </p>
          </div>
        </div>

        <div className="mt-7 flex items-center justify-center gap-3">
          <Button variant="primary" size="sm" href="#newsletter" onClick={onClose}>
            Join the List
          </Button>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
