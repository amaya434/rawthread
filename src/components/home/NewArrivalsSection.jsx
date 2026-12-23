import { Clock } from 'lucide-react';
import { getNewArrivals, TEMPLATES } from '../../data/templates';
import { SectionHeading } from '../ui/SectionHeading';
import { TemplateCard } from '../ui/TemplateCard';

export function NewArrivalsSection({ isLoading = false }) {
  const newArrivals = getNewArrivals(TEMPLATES);

  return (
    <section
      id="new-arrivals"
      className="border-t border-hairline/70 bg-ivory py-22 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Just Published"
            title="New Arrivals"
            description="A dedicated home for our latest seasonal drops and freshly published greeting editions."
          />
          <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-alabaster px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-stone">
            <Clock className="h-3.5 w-3.5" strokeWidth={1.4} />
            Updated on Publish
          </span>
        </div>

        <div className="mt-12">
          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[4/5] rounded-2xl bg-cream" />
                  <div className="mt-3 h-4 w-2/3 rounded-full bg-cream" />
                </div>
              ))}
            </div>
          ) : newArrivals.length > 0 ? (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {newArrivals.map((template) => (
                <TemplateCard key={template.id} template={template} />
              ))}
            </div>
          ) : (
            <div className="paper-grain flex flex-col items-start justify-between gap-6 rounded-[1.5rem] border border-dashed border-hairline-strong bg-alabaster/70 px-7 py-10 sm:flex-row sm:items-center sm:px-10 sm:py-12">
              <div className="max-w-xl">
                <p className="text-[10.5px] font-medium uppercase tracking-[0.24em] text-stone">
                  Awaiting First Release
                </p>
                <h3 className="mt-2 font-display text-[1.75rem] leading-snug text-ink sm:text-2xl">
                  Freshly published designs will appear here automatically.
                </h3>
                <p className="mt-2 text-sm font-light leading-[1.7] text-charcoal">
                  As each new template is released from the RAWTHREAD studio, this showcase updates chronologically—always showcasing only authentic, owner-created work.
                </p>
              </div>
              <a
                href="#newsletter"
                className="shrink-0 border-b border-ink/40 pb-1 text-[12px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink"
              >
                Get Release Notes
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
