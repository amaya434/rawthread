import { useEffect } from 'react';
import { ShoppingBag, X, ArrowRight } from 'lucide-react';
import { Button } from './Button';

export function BagDrawer({ isOpen, onClose }) {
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
      className="animate-fade-in fixed inset-0 z-50 flex justify-end bg-ink/25 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
    >
      <aside
        className="animate-slide-in-right flex h-full w-full max-w-md flex-col justify-between border-l border-hairline bg-ivory p-7 shadow-paper-lg sm:p-9"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-hairline pb-5">
          <div>
            <h2 className="font-display text-2xl text-ink">Shopping Bag</h2>
            <p className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-stone">
              0 items
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-charcoal transition-colors hover:border-ink hover:text-ink"
            aria-label="Close shopping bag"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Honest empty bag state */}
        <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-hairline bg-cream text-stone">
            <ShoppingBag className="h-6 w-6" strokeWidth={1.25} />
          </div>
          <h3 className="font-display text-2xl text-ink">Your bag is currently empty.</h3>
          <p className="mt-2.5 max-w-xs text-sm font-light leading-[1.7] text-charcoal">
            Once our first curated collection is published, selected digital greeting templates will appear here ready for checkout.
          </p>
          <Button
            variant="secondary"
            size="sm"
            href="#categories"
            onClick={onClose}
            className="mt-7"
          >
            Explore Occasions
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </Button>
        </div>

        {/* Footer note */}
        <div className="border-t border-hairline pt-5 text-center">
          <p className="text-[11px] font-light tracking-[0.04em] text-muted">
            Checkout and payments will open with our first template release.
          </p>
        </div>
      </aside>
    </div>
  );
}
