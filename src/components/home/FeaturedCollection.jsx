import { CATEGORIES } from '../../data/categories';
import {
  filterTemplatesByCategory,
  getFeaturedTemplates,
  TEMPLATES,
} from '../../data/templates';
import { SectionHeading } from '../ui/SectionHeading';
import { TemplateGrid } from '../ui/TemplateGrid';

export function FeaturedCollection({
  selectedCategory,
  onSelectCategory,
  isLoading = false,
}) {
  const activeCategory = CATEGORIES.find((cat) => cat.slug === selectedCategory);
  const templates =
    selectedCategory && selectedCategory !== 'all'
      ? filterTemplatesByCategory(TEMPLATES, selectedCategory)
      : getFeaturedTemplates(TEMPLATES);

  return (
    <section
      id="explore"
      className="border-t border-hairline/70 bg-cream/40 py-22 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Featured Collection"
          title="Curated for You"
          description="Every template is designed, reviewed, and published directly by the RAWTHREAD studio. New editions will appear here upon release."
        />

        {/* Functional category filter bar */}
        <div
          className="mt-10 flex items-center justify-start gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0"
          role="tablist"
          aria-label="Filter collection by occasion"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => onSelectCategory('all', { scroll: false })}
            className={`shrink-0 rounded-full px-4 py-2 text-[12px] tracking-[0.05em] transition-all duration-200 ${
              selectedCategory === 'all'
                ? 'bg-ink text-ivory shadow-xs'
                : 'border border-hairline bg-alabaster text-charcoal hover:border-ink/40 hover:text-ink'
            }`}
          >
            All Occasions
          </button>
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category.slug;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(category.slug, { scroll: false })}
                className={`shrink-0 rounded-full px-4 py-2 text-[12px] tracking-[0.05em] transition-all duration-200 ${
                  active
                    ? 'bg-ink text-ivory shadow-xs'
                    : 'border border-hairline bg-alabaster text-charcoal hover:border-ink/40 hover:text-ink'
                }`}
              >
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Responsive template grid with honest empty state */}
        <div className="mt-12">
          <TemplateGrid
            templates={templates}
            isLoading={isLoading}
            emptyStateProps={{
              eyebrow: 'Debut Collection Soon',
              title: 'Our first curated templates are on the way.',
              description:
                'We never fill our shelves with placeholders. Each digital greeting and creative template will be personally uploaded and published here once ready.',
              activeCategoryName: activeCategory?.name ?? null,
              onClearCategory: () => onSelectCategory('all', { scroll: false }),
            }}
          />
        </div>
      </div>
    </section>
  );
}
