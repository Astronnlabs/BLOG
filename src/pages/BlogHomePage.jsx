import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Calendar } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import BlogCard from '../components/BlogCard';
import { getPublishedArticles, getFeaturedArticles } from '../content/articles/index';
import { getCategoryById } from '../content/categories';
import { Link } from 'react-router-dom';

export default function BlogHomePage() {
  const allArticles = getPublishedArticles();
  const featuredArticles = getFeaturedArticles();
  const featured = featuredArticles[0] || allArticles[0];
  const latestArticles = allArticles.filter(a => a.slug !== featured?.slug);

  const featuredCategory = featured ? getCategoryById(featured.category) : null;

  return (
    <>
      <SEOHead
        title="Astron Labs Blog — Insights on AI, Business Growth & Digital Strategy"
        description="Expert insights on AI, digital marketing, business growth, and technology from the Astron Labs team. Practical guides for modern businesses in India."
        canonicalUrl="https://blog.astronlabs.com/blog"
        ogImage="/astron-labs-logo.png"
      />

      {/* ─── Hero ─── */}
      <section className="pt-32 sm:pt-36 pb-4">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-semibold tracking-widest uppercase text-[#8B5CF6] dark:text-[#A78BFA] mb-3">
              Astron Labs
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold font-['Outfit'] tracking-tight text-gray-900 dark:text-white leading-[1.1]">
              Insights
            </h1>
            <p className="mt-4 text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-xl leading-relaxed">
              Practical guides on technology, growth, and digital strategy for modern Indian businesses.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── Divider ─── */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 pb-2">
        <div className="h-px bg-gray-200 dark:bg-white/[0.06]" />
      </div>

      {/* ─── Featured Article ─── */}
      {featured && (
        <section className="py-8 sm:py-12">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Link
                to={`/blog/${featured.slug}`}
                className="group block"
                id="featured-article"
              >
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  {/* Image */}
                  <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl aspect-[16/10] bg-gray-100 dark:bg-gray-800">
                    <img
                      src={featured.featuredImage.src}
                      alt={featured.featuredImage.alt}
                      width={featured.featuredImage.width}
                      height={featured.featuredImage.height}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      loading="eager"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-center">
                    {featuredCategory && (
                      <span className={`inline-block self-start px-3 py-1 text-[11px] font-semibold tracking-wide uppercase rounded-full mb-4 ${featuredCategory.bgColor} ${featuredCategory.textColor}`}>
                        {featuredCategory.label}
                      </span>
                    )}

                    <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold font-['Outfit'] text-gray-900 dark:text-white leading-snug group-hover:text-[#8B5CF6] dark:group-hover:text-[#A78BFA] transition-colors duration-300">
                      {featured.title}
                    </h2>

                    <p className="mt-3 text-[15px] text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3">
                      {featured.excerpt}
                    </p>

                    <div className="flex items-center gap-4 mt-5 text-xs text-gray-400 dark:text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(featured.publishedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {featured.readingTime}
                      </span>
                    </div>

                    <div className="mt-6">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#8B5CF6] dark:text-[#A78BFA] group-hover:gap-3 transition-all duration-300">
                        Read article
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* ─── Latest Articles ─── */}
      {latestArticles.length > 0 && (
        <section className="py-8 sm:py-12 pb-20 sm:pb-28">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="flex items-center gap-4 mb-10">
                <h2 className="text-xs font-semibold tracking-widest uppercase text-gray-400 dark:text-gray-500 whitespace-nowrap">
                  Latest
                </h2>
                <div className="h-px flex-1 bg-gray-200 dark:bg-white/[0.06]" />
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
                {latestArticles.map((article, index) => (
                  <motion.div
                    key={article.slug}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
                  >
                    <ArticleCard article={article} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ─── Empty state (if only 1 article) ─── */}
      {allArticles.length <= 1 && (
        <section className="pb-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="text-center py-12 rounded-2xl border border-dashed border-gray-200 dark:border-white/10">
              <p className="text-sm text-gray-400 dark:text-gray-500">
                More articles coming soon.
              </p>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

/* ─── Minimal Article Card ─── */
function ArticleCard({ article }) {
  const category = getCategoryById(article.category);

  return (
    <Link
      to={`/blog/${article.slug}`}
      className="group block"
      id={`article-card-${article.slug}`}
    >
      {/* Image */}
      <div className="relative overflow-hidden rounded-xl aspect-[16/10] bg-gray-100 dark:bg-gray-800 mb-4">
        <img
          src={article.featuredImage.src}
          alt={article.featuredImage.alt}
          width={article.featuredImage.width}
          height={article.featuredImage.height}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>

      {/* Meta */}
      <div className="flex items-center gap-3 mb-2.5">
        {category && (
          <span className={`text-[11px] font-semibold tracking-wide uppercase ${category.textColor}`}>
            {category.label}
          </span>
        )}
        <span className="text-[11px] text-gray-300 dark:text-gray-600">·</span>
        <span className="text-[11px] text-gray-400 dark:text-gray-500">
          {article.readingTime}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold font-['Outfit'] text-gray-900 dark:text-white leading-snug group-hover:text-[#8B5CF6] dark:group-hover:text-[#A78BFA] transition-colors duration-300 line-clamp-2">
        {article.title}
      </h3>

      {/* Excerpt */}
      <p className="mt-2 text-[13px] text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">
        {article.excerpt}
      </p>
    </Link>
  );
}
