import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import { getCategoryById } from '../content/categories';

export default function BlogCard({ article, variant = 'default' }) {
  const category = getCategoryById(article.category);

  if (variant === 'featured') {
    return (
      <Link
        to={`/blog/${article.slug}`}
        className="blog-card group block glass-card glass-card-hover rounded-3xl overflow-hidden"
        id={`blog-card-${article.slug}`}
      >
        <div className="grid md:grid-cols-2 gap-0">
          {/* Image */}
          <div className="relative h-64 md:h-full overflow-hidden">
            <img
              src={article.featuredImage.src}
              alt={article.featuredImage.alt}
              width={article.featuredImage.width}
              height={article.featuredImage.height}
              className="blog-card-image w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-black/5" />
            {category && (
              <span className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold rounded-full ${category.bgColor} ${category.textColor} border ${category.borderColor} backdrop-blur-sm`}>
                {category.label}
              </span>
            )}
          </div>

          {/* Content */}
          <div className="p-6 md:p-8 lg:p-10 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center gap-1 px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full gradient-bg text-white">
                Featured
              </span>
            </div>

            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white font-['Outfit'] mb-3 group-hover:text-[#8B5CF6] dark:group-hover:text-[#A78BFA] transition-colors leading-tight">
              {article.title}
            </h2>

            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 line-clamp-3">
              {article.excerpt}
            </p>

            <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-500 mb-5">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {new Date(article.publishedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {article.readingTime}
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8B5CF6] dark:text-[#A78BFA] group-hover:gap-2.5 transition-all">
              Read Article
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  // Default card
  return (
    <Link
      to={`/blog/${article.slug}`}
      className="blog-card group glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col h-full"
      id={`blog-card-${article.slug}`}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={article.featuredImage.src}
          alt={article.featuredImage.alt}
          width={article.featuredImage.width}
          height={article.featuredImage.height}
          className="blog-card-image w-full h-full object-cover"
          loading="lazy"
        />
        {category && (
          <span className={`absolute top-3 left-3 px-2.5 py-0.5 text-[10px] font-bold rounded-full ${category.bgColor} ${category.textColor} border ${category.borderColor} backdrop-blur-sm`}>
            {category.label}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white font-['Outfit'] mb-2 group-hover:text-[#8B5CF6] dark:group-hover:text-[#A78BFA] transition-colors leading-snug line-clamp-2">
          {article.title}
        </h3>

        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 line-clamp-2 flex-1">
          {article.excerpt}
        </p>

        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-500">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {new Date(article.publishedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {article.readingTime}
          </span>
        </div>
      </div>
    </Link>
  );
}
