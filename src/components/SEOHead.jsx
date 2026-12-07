import { useEffect } from 'react';
import { getAuthorById } from '../content/authors';

/**
 * SEOHead — Sets document title, meta tags, and JSON-LD structured data.
 * Uses React 19's native document metadata support for title,
 * and manual DOM manipulation for meta/script tags (required for OG/Twitter/JSON-LD).
 * 
 * CMS-READY: Accepts all SEO fields as props.
 */
export default function SEOHead({
  title,
  description,
  canonicalUrl,
  ogImage,
  ogType = 'website',
  article = null, // Pass article data for Article schema
  breadcrumbs = null, // Pass breadcrumb items for BreadcrumbList schema
}) {
  useEffect(() => {
    // Set document title
    document.title = title || 'Astron Labs Blog';

    // Helper to set/create meta tags
    const setMeta = (attr, key, value) => {
      if (!value) return;
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    // Basic meta
    setMeta('name', 'description', description);
    setMeta('name', 'robots', 'index, follow');

    // Canonical
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl || window.location.href);

    // Open Graph
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:url', canonicalUrl || window.location.href);
    setMeta('property', 'og:site_name', 'Astron Labs Blog');
    if (ogImage) {
      const imgUrl = ogImage.startsWith('http') ? ogImage : `https://blog.astronlabs.com${ogImage}`;
      setMeta('property', 'og:image', imgUrl);
    }

    // Twitter Card
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    if (ogImage) {
      const imgUrl = ogImage.startsWith('http') ? ogImage : `https://blog.astronlabs.com${ogImage}`;
      setMeta('name', 'twitter:image', imgUrl);
    }

    // JSON-LD Structured Data
    const schemas = [];

    // Article schema
    if (article) {
      const author = getAuthorById(article.author);
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.excerpt,
        image: article.featuredImage?.src
          ? (article.featuredImage.src.startsWith('http')
            ? article.featuredImage.src
            : `https://blog.astronlabs.com${article.featuredImage.src}`)
          : undefined,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt || article.publishedAt,
        author: {
          '@type': author?.website ? 'Organization' : 'Person',
          name: author?.name || 'Astron Labs',
          ...(author?.website ? { url: author.website } : {}),
        },
        publisher: {
          '@type': 'Organization',
          name: 'Astron Labs',
          url: 'https://astronlabs.com',
          logo: {
            '@type': 'ImageObject',
            url: 'https://blog.astronlabs.com/astron-labs-logo.png',
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl || window.location.href,
        },
      });

      // FAQ schema
      if (article.faqs && article.faqs.length > 0) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: article.faqs.map(faq => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        });
      }
    }

    // Breadcrumb schema
    if (breadcrumbs && breadcrumbs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: item.url || undefined,
        })),
      });
    }

    // Insert/update JSON-LD scripts
    // Remove previous blog JSON-LD
    document.querySelectorAll('script[data-blog-jsonld]').forEach(el => el.remove());

    schemas.forEach((schema, i) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-blog-jsonld', `schema-${i}`);
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    // Cleanup on unmount
    return () => {
      document.querySelectorAll('script[data-blog-jsonld]').forEach(el => el.remove());
    };
  }, [title, description, canonicalUrl, ogImage, ogType, article, breadcrumbs]);

  return null;
}
