import { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { NAV_LINKS } from '../../data/navigation';
import { CATEGORIES } from '../../data/categories';
import { Logo } from '../ui/Logo';

export function MobileMenu({ isOpen, onClose, onSelectCategory }) {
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
      className="animate-fade-in fixed inset-0 z-50 flex bg-ink/25 backdrop-blur-sm lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xs flex-col justify-between border-r border-hairline bg-ivory p-7 shadow-paper-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between border-b border-hairline pb-5">
            <Logo onClick={onClose} />
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-charcoal transition-colors hover:border-ink hover:text-ink"
              aria-label="Close navigation menu"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <nav className="mt-8 flex flex-col gap-5" aria-label="Mobile menu links">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="flex items-center justify-between font-display text-2xl text-ink transition-opacity hover:opacity-70"
              >
                {link.label}
                <ArrowRight className="h-4 w-4 text-stone" strokeWidth={1.3} />
              </a>
            ))}
          </nav>

          <div className="mt-10 border-t border-hairline pt-7">
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.24em] text-stone">
              Occasions
            </p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    onSelectCategory(category.slug);
                    onClose();
                  }}
                  className="rounded-full border border-hairline bg-alabaster px-3.5 py-1.5 text-xs text-charcoal transition-colors hover:border-ink hover:text-ink"
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="pt-6 font-display text-sm italic text-stone">
          Every Moment Deserves a Memory.
        </p>
      </div>
    </div>
  );
}
