/**
 * Published template catalogue for RAWTHREAD.
 *
 * Intentionally EMPTY in Phase 1.
 * No sample, placeholder, or mock products are included because every design
 * will be personally created, uploaded, and published by the owner through
 * the upcoming admin dashboard.
 *
 * Expected template record shape (once backend/admin is connected):
 * {
 *   id: string,
 *   slug: string,
 *   title: string,
 *   categorySlug: string,       // matches CATEGORIES[].slug
 *   description: string,
 *   price: number,
 *   currency: string,           // e.g. 'INR' or 'USD'
 *   previewImageUrl: string,
 *   customisable: boolean,
 *   formats: string[],          // e.g. ['Digital Download', 'Customisable Link']
 *   status: 'draft' | 'published',
 *   featured: boolean,
 *   isNewArrival: boolean,
 *   publishedAt: string,        // ISO timestamp
 * }
 */
export const TEMPLATES = [];

export function getPublishedTemplates(templates = TEMPLATES) {
  return templates.filter((item) => item?.status === 'published');
}

export function getFeaturedTemplates(templates = TEMPLATES) {
  return getPublishedTemplates(templates).filter((item) => item.featured);
}

export function getNewArrivals(templates = TEMPLATES) {
  return [...getPublishedTemplates(templates)]
    .filter((item) => item.isNewArrival)
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
}

export function filterTemplatesByCategory(templates = TEMPLATES, categorySlug = 'all') {
  const published = getPublishedTemplates(templates);
  if (!categorySlug || categorySlug === 'all') return published;
  return published.filter((item) => item.categorySlug === categorySlug);
}

export function searchTemplates(templates = TEMPLATES, query = '') {
  const normalised = query.trim().toLowerCase();
  if (!normalised) return [];
  return getPublishedTemplates(templates).filter(
    (item) =>
      item.title?.toLowerCase().includes(normalised) ||
      item.description?.toLowerCase().includes(normalised) ||
      item.categorySlug?.toLowerCase().includes(normalised)
  );
}
