/**
 * Blog Category Definitions
 * ─────────────────────────────────────────
 * CMS-READY: Replace this export with an API call when connecting to a CMS.
 * Each category has visual tokens for consistent UI rendering.
 */

export const CATEGORIES = [
  {
    id: 'business-growth',
    label: 'Business Growth',
    slug: 'business-growth',
    description: 'Strategies and insights to grow your business in the digital age.',
    textColor: 'text-emerald-600 dark:text-emerald-400',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/40',
    borderColor: 'border-emerald-200 dark:border-emerald-800',
  },
  {
    id: 'digital-marketing',
    label: 'Digital Marketing',
    slug: 'digital-marketing',
    description: 'Proven digital marketing techniques for modern businesses.',
    textColor: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-50 dark:bg-blue-950/40',
    borderColor: 'border-blue-200 dark:border-blue-800',
  },
  {
    id: 'seo',
    label: 'SEO',
    slug: 'seo',
    description: 'Search engine optimization guides and best practices.',
    textColor: 'text-orange-600 dark:text-orange-400',
    bgColor: 'bg-orange-50 dark:bg-orange-950/40',
    borderColor: 'border-orange-200 dark:border-orange-800',
  },
  {
    id: 'ai-automation',
    label: 'AI & Automation',
    slug: 'ai-automation',
    description: 'How artificial intelligence and automation transform operations.',
    textColor: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-50 dark:bg-purple-950/40',
    borderColor: 'border-purple-200 dark:border-purple-800',
  },
  {
    id: 'web-development',
    label: 'Web Development',
    slug: 'web-development',
    description: 'Building modern, high-performance web applications.',
    textColor: 'text-cyan-600 dark:text-cyan-400',
    bgColor: 'bg-cyan-50 dark:bg-cyan-950/40',
    borderColor: 'border-cyan-200 dark:border-cyan-800',
  },
  {
    id: 'restaurant-technology',
    label: 'Restaurant Technology',
    slug: 'restaurant-technology',
    description: 'Technology solutions for the modern restaurant industry.',
    textColor: 'text-rose-600 dark:text-rose-400',
    bgColor: 'bg-rose-50 dark:bg-rose-950/40',
    borderColor: 'border-rose-200 dark:border-rose-800',
  },
  {
    id: 'business-software',
    label: 'Business Software',
    slug: 'business-software',
    description: 'Enterprise software and SaaS solutions for businesses.',
    textColor: 'text-slate-600 dark:text-slate-400',
    bgColor: 'bg-slate-100 dark:bg-slate-900/40',
    borderColor: 'border-slate-200 dark:border-slate-700',
  },
];

export function getCategoryById(id) {
  return CATEGORIES.find(c => c.id === id);
}

export function getCategoryBySlug(slug) {
  return CATEGORIES.find(c => c.slug === slug);
}
