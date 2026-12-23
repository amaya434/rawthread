import { ArrowUpRight } from 'lucide-react';

/**
 * Reusable premium template card designed for real published templates.
 * Only rendered when the owner publishes templates through the admin dashboard.
 */
export function TemplateCard({ template, onSelect }) {
  const formattedPrice =
    typeof template.price === 'number'
      ? new Intl.NumberFormat(undefined, {
          style: 'currency',
          currency: template.currency || 'USD',
          maximumFractionDigits: template.price % 1 === 0 ? 0 : 2,
        }).format(template.price)
      : null;

  return (
    <article className="group flex flex-col">
      <button
        type="button"
        onClick={() => onSelect?.(template)}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-hairline bg-cream text-left transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-paper"
      >
        {template.previewImageUrl ? (
          <img
            src={template.previewImageUrl}
            alt={template.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-cream text-xs uppercase tracking-[0.2em] text-muted">
            Preview
          </div>
        )}

        {template.customisable && (
          <span className="absolute top-3.5 left-3.5 rounded-full border border-hairline bg-ivory/90 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-charcoal backdrop-blur-sm">
            Customisable
          </span>
        )}
      </button>

      <div className="mt-4 flex items-start justify-between gap-4 px-0.5">
        <div className="min-w-0">
          <h3 className="truncate font-display text-xl leading-snug text-ink">
            {template.title}
          </h3>
          {template.categorySlug && (
            <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-stone">
              {template.categorySlug.replace('-', ' ')}
            </p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1.5 pt-0.5">
          {formattedPrice && (
            <span className="text-sm font-normal text-ink">{formattedPrice}</span>
          )}
          <ArrowUpRight className="h-4 w-4 text-stone transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
        </div>
      </div>
    </article>
  );
}
