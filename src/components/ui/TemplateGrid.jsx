import { TemplateCard } from './TemplateCard';
import { EmptyCatalogState } from './EmptyCatalogState';

function TemplateCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[4/5] w-full rounded-2xl border border-hairline bg-cream" />
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="h-5 w-2/3 rounded-full bg-cream" />
        <div className="h-4 w-12 rounded-full bg-cream" />
      </div>
      <div className="mt-2 h-3 w-1/3 rounded-full bg-cream/80" />
    </div>
  );
}

export function TemplateGrid({
  templates = [],
  isLoading = false,
  emptyStateProps = {},
  onSelectTemplate,
  columns = 'default',
}) {
  if (isLoading) {
    return (
      <div
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        aria-busy="true"
        aria-label="Loading templates"
      >
        {Array.from({ length: 4 }).map((_, index) => (
          <TemplateCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (!templates.length) {
    return <EmptyCatalogState {...emptyStateProps} />;
  }

  const gridClass =
    columns === 'three'
      ? 'grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3'
      : 'grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';

  return (
    <div className={gridClass}>
      {templates.map((template) => (
        <TemplateCard
          key={template.id}
          template={template}
          onSelect={onSelectTemplate}
        />
      ))}
    </div>
  );
}
