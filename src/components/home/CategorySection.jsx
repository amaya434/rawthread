import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { CategoryArtwork } from '../../assets/CategoryArtwork';
import { SectionHeading } from '../ui/SectionHeading';

export function CategorySection({ selectedCategory, onSelectCategory }) {
  return (
    <section
      id="categories"
      className="border-t border-hairline/70 bg-ivory py-22 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Occasions"
          title="Explore by Occasion"
          description="Discover curated spaces for every celebration, quiet milestone, and note worth keeping."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:mt-16 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-7">
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.slug;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.slug)}
                className={`group flex flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/30 focus-visible:ring-offset-4 focus-visible:ring-offset-ivory rounded-2xl`}
              >
                {/* Archival framed image card */}
                <div
                  className={`paper-grain relative aspect-[4/5] w-full overflow-hidden rounded-2xl border p-3 transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:shadow-paper ${
                    isSelected
                      ? 'border-ink ring-1 ring-ink/15 shadow-paper'
                      : 'border-hairline shadow-xs'
                  }`}
                  style={{ backgroundColor: category.matBg }}
                >
                  <div
                    className="relative h-full w-full overflow-hidden rounded-xl transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    style={{ backgroundColor: category.paperBg }}
                  >
                    <div className="sunlight-wash pointer-events-none absolute inset-0 z-10" />
                    {category.imageUrl ? (
                      <img
                        src={category.imageUrl}
                        alt={category.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <CategoryArtwork
                        artworkKey={category.artworkKey}
                        accent={category.accent}
                        ink={category.ink}
                      />
                    )}
                  </div>
                </div>

                {/* Label & subtle metadata */}
                <div className="mt-3.5 flex items-baseline justify-between gap-2 px-1">
                  <div>
                    <h3 className="font-display text-[1.35rem] leading-tight text-ink sm:text-[1.45rem]">
                      {category.name}
                    </h3>
                    <p className="mt-0.5 text-[11.5px] font-light tracking-[0.04em] text-stone">
                      {category.caption}
                    </p>
                  </div>
                  <ArrowUpRight
                    className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                      isSelected
                        ? 'text-ink'
                        : 'text-muted opacity-0 -translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-hover:text-ink'
                    }`}
                    strokeWidth={1.4}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
