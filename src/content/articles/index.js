/**
 * Article Registry
 * ─────────────────────────────────────────
 * All published articles are imported and exported here.
 * 
 * PUBLISHING WORKFLOW:
 * 1. Create a new article file in this directory
 * 2. Import it below
 * 3. Add it to the `articles` array
 * 4. The article will automatically appear on /blog and be accessible at /blog/:slug
 * 
 * CMS-READY: This registry can later be replaced with an API call
 * to fetch articles from a database/CMS.
 */

import restaurantDirectCustomers from './how-restaurants-in-india-can-get-more-direct-customers-online';
import websiteCostIndia from './website-cost-in-india-2026';

// Add new article imports here:
// import googleBusinessProfile from './google-business-profile-for-restaurants-india';

const articles = [
  restaurantDirectCustomers,
  websiteCostIndia,
  // Add new articles here:
  // googleBusinessProfile,
];

// Only return published articles, sorted by date (newest first)
export function getPublishedArticles() {
  return articles
    .filter(a => a.status === 'published')
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
}

export function getArticleBySlug(slug) {
  return articles.find(a => a.slug === slug && a.status === 'published');
}

export function getFeaturedArticles() {
  return getPublishedArticles().filter(a => a.featured);
}

export function getArticlesByCategory(categoryId) {
  return getPublishedArticles().filter(a => a.category === categoryId);
}

export function getArticlesByTag(tag) {
  return getPublishedArticles().filter(a => a.tags?.includes(tag));
}

export function searchArticles(query) {
  const q = query.toLowerCase().trim();
  if (!q) return getPublishedArticles();
  
  return getPublishedArticles().filter(article => {
    const searchableText = [
      article.title,
      article.excerpt,
      article.category,
      ...(article.tags || []),
    ].join(' ').toLowerCase();
    
    return q.split(' ').every(word => searchableText.includes(word));
  });
}

export function getRelatedArticles(currentSlug, limit = 3) {
  const current = getArticleBySlug(currentSlug);
  if (!current) return [];

  // First try explicit related articles
  const explicit = (current.relatedArticles || [])
    .map(slug => getArticleBySlug(slug))
    .filter(Boolean);

  if (explicit.length >= limit) return explicit.slice(0, limit);

  // Fill remaining with same-category articles
  const sameCategory = getPublishedArticles()
    .filter(a => a.slug !== currentSlug && a.category === current.category && !explicit.find(e => e.slug === a.slug));

  return [...explicit, ...sameCategory].slice(0, limit);
}

export function getAdjacentArticles(currentSlug) {
  const all = getPublishedArticles();
  const idx = all.findIndex(a => a.slug === currentSlug);
  return {
    previous: idx < all.length - 1 ? all[idx + 1] : null,
    next: idx > 0 ? all[idx - 1] : null,
  };
}

export default articles;
