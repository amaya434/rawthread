import { useEffect, useRef, useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { searchTemplates } from '../../data/templates';

export function SearchOverlay({ isOpen, onClose, onSelectCategory }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 60);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
      clearTimeout(focusTimer);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim();
  const matchingTemplates = trimmed ? searchTemplates(undefined, trimmed) : [];
  const matchingCategories = trimmed
    ? CATEGORIES.filter((cat) =>
        cat.name.toLowerCase().includes(trimmed.toLowerCase()) ||
        cat.caption.toLowerCase().includes(trimmed.toLowerCase())
      )
    : CATEGORIES;

  const handleCategoryClick = (slug) => {
    onSelectCategory(slug);
    setQuery('');
    onClose();
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex flex-col bg-ink/25 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search RAWTHREAD"
      onClick={onClose}
    >
      <div
        className="w-full border-b border-hairline bg-ivory px-6 pt-8 pb-10 shadow-paper sm:px-10 sm:pt-10 sm:pb-12"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center justify-between">
            <span className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-stone">
              Search the Atelier
            </span>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-charcoal transition-colors hover:border-ink hover:text-ink"
              aria-label="Close search"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* Search input */}
          <div className="relative mt-6 border-b border-ink/25 pb-3 transition-colors focus-within:border-ink">
            <Search
              className="pointer-events-none absolute top-1/2 left-0 h-5 w-5 -translate-y-1/2 text-stone"
              strokeWidth={1.4}
            />
            <input
              ref={inputRef}
              type="text"
              role="searchbox"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search occasions or digital greeting designs..."
              className="w-full bg-transparent pl-9 pr-14 font-display text-2xl text-ink placeholder:text-muted/80 focus:outline-none sm:text-3xl"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute top-1/2 right-0 -translate-y-1/2 text-xs uppercase tracking-[0.16em] text-stone hover:text-ink"
              >
                Clear
              </button>
            )}
          </div>

          {/* Results area */}
          <div className="mt-8 space-y-6">
            {trimmed && (
              <div>
                <p className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-stone">
                  Templates ({matchingTemplates.length})
                </p>
                {matchingTemplates.length === 0 ? (
                  <p className="mt-3 text-sm font-light text-charcoal">
                    No published templates match “{trimmed}” yet. Our debut collection is being prepared and will appear here as soon as it is published.
                  </p>
                ) : null}
              </div>
            )}

            <div>
              <p className="mb-3.5 text-[10.5px] font-medium uppercase tracking-[0.22em] text-stone">
                {trimmed ? `Matching Occasions (${matchingCategories.length})` : 'Explore by Occasion'}
              </p>
              {matchingCategories.length > 0 ? (
                <div className="flex flex-wrap gap-2.5">
                  {matchingCategories.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleCategoryClick(category.slug)}
                      className="group inline-flex items-center gap-2 rounded-full border border-hairline bg-alabaster px-4 py-2 text-[13px] text-charcoal transition-all hover:border-ink hover:bg-cream hover:text-ink"
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: category.accent }}
                      />
                      {category.name}
                      <ArrowRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-sm font-light text-stone">
                  No occasions match “{trimmed}”.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
