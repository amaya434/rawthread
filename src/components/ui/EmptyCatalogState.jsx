import { Feather, ArrowRight, RotateCcw } from 'lucide-react';
import { Button } from './Button';

export function EmptyCatalogState({
  eyebrow = 'Collection Preparing',
  title = 'New designs are being thoughtfully crafted.',
  description = 'Every template on RAWTHREAD is personally designed and published by our studio. The first curated collection will appear here soon.',
  activeCategoryName = null,
  onClearCategory,
  showNotifyButton = true,
  compact = false,
}) {
  return (
    <div
      className={`paper-grain relative overflow-hidden rounded-[1.75rem] border border-hairline bg-alabaster text-center shadow-sm ${
        compact ? 'px-6 py-12 sm:px-10 sm:py-14' : 'px-6 py-16 sm:px-12 sm:py-22'
      }`}
    >
      {/* Subtle architectural arch hairline backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-40 w-80 -translate-x-1/2 rounded-b-full bg-cream/70"
      />

      <div className="relative mx-auto flex max-w-lg flex-col items-center">
        {/* Refined arched emblem */}
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-hairline-strong bg-ivory text-stone shadow-xs">
          <Feather className="h-5 w-5" strokeWidth={1.35} />
        </div>

        <span className="mb-2.5 text-[10.5px] font-medium uppercase tracking-[0.26em] text-stone">
          {activeCategoryName ? `${activeCategoryName} · ${eyebrow}` : eyebrow}
        </span>

        <h3 className="font-display text-[1.9rem] leading-[1.18] text-ink sm:text-[2.25rem]">
          {activeCategoryName
            ? `No published ${activeCategoryName.toLowerCase()} designs yet.`
            : title}
        </h3>

        <p className="mt-3 max-w-md text-[14.5px] font-light leading-[1.75] text-charcoal">
          {activeCategoryName
            ? `We haven’t published templates in the ${activeCategoryName} occasion yet. Browse another category or subscribe below to hear when new releases arrive.`
            : description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {activeCategoryName && onClearCategory && (
            <Button variant="secondary" size="sm" onClick={onClearCategory}>
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.6} />
              View All Occasions
            </Button>
          )}
          {showNotifyButton && (
            <Button variant={activeCategoryName ? 'primary' : 'secondary'} size="sm" href="#newsletter">
              Notify Me at Launch
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
