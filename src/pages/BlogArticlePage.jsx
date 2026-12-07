import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, RefreshCw, ArrowLeft, ArrowRight, ChevronUp, Share2 } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumb from '../components/Breadcrumb';
import TableOfContents from '../components/TableOfContents';
import ArticleRenderer from '../components/ArticleRenderer';
import ArticleCTA from '../components/ArticleCTA';
import RelatedArticles from '../components/RelatedArticles';
import { getArticleBySlug, getRelatedArticles, getAdjacentArticles } from '../content/articles/index';
import { getCategoryById } from '../content/categories';
import { getAuthorById } from '../content/authors';

export default function BlogArticlePage() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);
  const [readingProgress, setReadingProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setReadingProgress(Math.min(progress, 100));
      setShowScrollTop(scrollTop > 500);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!article) {
    return <Navigate to="/404" replace />;
  }

  const category = getCategoryById(article.category);
  const author = getAuthorById(article.author);
  const relatedArticles = getRelatedArticles(article.slug, 3);
  const { previous, next } = getAdjacentArticles(article.slug);

  const breadcrumbItems = [
    ...(category ? [{ label: category.label, href: `/blog?category=${category.id}` }] : []),
    { label: article.title },
  ];

  const breadcrumbSchema = [
    { name: 'Blog', url: 'https://blog.astronlabs.com/blog' },
    ...(category ? [{ name: category.label, url: `https://blog.astronlabs.com/blog?category=${category.id}` }] : []),
    { name: article.title },
  ];

  const handleShare = async () => {
    const shareData = {
      title: article.title,
      text: article.excerpt,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
      }
    } catch {}
  };

  return (
    <>
      <SEOHead
        title={article.seo.title}
        description={article.seo.description}
        canonicalUrl={article.seo.canonicalUrl}
        ogImage={article.seo.ogImage}
        ogType="article"
        article={article}
        breadcrumbs={breadcrumbSchema}
      />

      {/* Reading Progress Bar */}
      <div className="reading-progress" style={{ width: `${readingProgress}%` }} aria-hidden="true" />

      {/* Article Header */}
      <section className="pt-28 sm:pt-32 pb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Breadcrumb */}
            <div className="mb-6">
              <Breadcrumb items={breadcrumbItems} />
            </div>

            {/* Category */}
            {category && (
              <Link
                to={`/blog?category=${category.id}`}
                className={`inline-flex px-3 py-1 text-xs font-bold rounded-full ${category.bgColor} ${category.textColor} border ${category.borderColor} hover:opacity-80 transition-opacity mb-4`}
              >
                {category.label}
              </Link>
            )}

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-gray-900 dark:text-white font-['Outfit'] leading-tight mb-4">
              {article.title}
            </h1>

            {/* Deck / Introduction */}
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              {article.excerpt}
            </p>

            {/* Meta Bar */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-gray-500 dark:text-gray-400 pb-6 border-b border-gray-200 dark:border-gray-700">
              {/* Author */}
              {author && (
                <div className="flex items-center gap-2">
                  <img
                    src={author.avatar}
                    alt={author.name}
                    className="w-8 h-8 rounded-full object-contain bg-gray-100 dark:bg-gray-800 p-0.5"
                  />
                  <div>
                    <div className="text-xs font-bold text-gray-800 dark:text-gray-200">{author.name}</div>
                    <div className="text-[10px] text-gray-500">{author.role}</div>
                  </div>
                </div>
              )}

              <span className="hidden sm:block w-px h-6 bg-gray-200 dark:bg-gray-700" />

              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {new Date(article.publishedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>

              {article.updatedAt !== article.publishedAt && (
                <span className="flex items-center gap-1.5 text-xs">
                  <RefreshCw className="w-3 h-3" />
                  Updated {new Date(article.updatedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                </span>
              )}

              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {article.readingTime}
              </span>

              {/* Share */}
              <button
                onClick={handleShare}
                className="ml-auto flex items-center gap-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-[#8B5CF6] dark:hover:text-[#A78BFA] transition-colors cursor-pointer"
                aria-label="Share article"
              >
                <Share2 className="w-3.5 h-3.5" />
                Share
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="pb-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img
              src={article.featuredImage.src}
              alt={article.featuredImage.alt}
              width={article.featuredImage.width}
              height={article.featuredImage.height}
              className="w-full rounded-2xl sm:rounded-3xl shadow-lg object-cover max-h-[500px]"
              loading="eager"
            />
          </motion.div>
        </div>
      </section>

      {/* Article Body */}
      <section className="pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex gap-12">
            {/* TOC Sidebar */}
            <aside className="hidden xl:block w-64 flex-shrink-0">
              <TableOfContents content={article.content} />
            </aside>

            {/* Main Content */}
            <article className="flex-1 max-w-3xl">
              {/* Mobile TOC */}
              <div className="xl:hidden">
                <TableOfContents content={article.content} />
              </div>

              <ArticleRenderer content={article.content} />

              {/* FAQ Section */}
              {article.faqs && article.faqs.length > 0 && (
                <div className="mt-12">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white font-['Outfit'] mb-6" id="faqs">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-4">
                    {article.faqs.map((faq, index) => (
                      <details
                        key={index}
                        className="group glass-card rounded-xl overflow-hidden"
                      >
                        <summary className="flex items-center justify-between px-5 py-4 cursor-pointer text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-[#8B5CF6] dark:hover:text-[#A78BFA] transition-colors list-none">
                          <span className="pr-4">{faq.question}</span>
                          <svg
                            className="w-4 h-4 flex-shrink-0 transition-transform group-open:rotate-180 text-gray-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </summary>
                        <div className="px-5 pb-4 text-sm text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-100 dark:border-gray-700 pt-3">
                          {faq.answer}
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              )}

              {/* Tags */}
              {article.tags && article.tags.length > 0 && (
                <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              <ArticleCTA />

              {/* Related Articles */}
              <RelatedArticles articles={relatedArticles} />

              {/* Previous / Next Navigation */}
              {(previous || next) && (
                <div className="grid sm:grid-cols-2 gap-4 mt-12 mb-8">
                  {previous ? (
                    <Link
                      to={`/blog/${previous.slug}`}
                      className="glass-card glass-card-hover rounded-xl p-5 flex items-start gap-3 group"
                    >
                      <ArrowLeft className="w-4 h-4 mt-1 text-gray-400 group-hover:text-[#8B5CF6] transition-colors flex-shrink-0" />
                      <div>
                        <div className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Previous</div>
                        <div className="text-sm font-semibold text-gray-800 dark:text-gray-200 group-hover:text-[#8B5CF6] dark:group-hover:text-[#A78BFA] transition-colors line-clamp-2">
                          {previous.title}
                        </div>
                      </div>
                    </Link>
                  ) : <div />}

                  {next && (
                    <Link
                      to={`/blog/${next.slug}`}
                      className="glass-card glass-card-hover rounded-xl p-5 flex items-start gap-3 group text-right sm:justify-end"
                    >
                      <div>
                        <div className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Next</div>
                        <div className="text-sm font-semibold text-gray-800 dark:text-gray-200 group-hover:text-[#8B5CF6] dark:group-hover:text-[#A78BFA] transition-colors line-clamp-2">
                          {next.title}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 mt-1 text-gray-400 group-hover:text-[#8B5CF6] transition-colors flex-shrink-0" />
                    </Link>
                  )}
                </div>
              )}

              {/* Back to Blog */}
              <div className="text-center mt-8 mb-4">
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 dark:text-gray-400 hover:text-[#8B5CF6] dark:hover:text-[#A78BFA] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to all articles
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Scroll to top button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 p-3 btn-primary-glossy rounded-full shadow-lg cursor-pointer"
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}
    </>
  );
}
