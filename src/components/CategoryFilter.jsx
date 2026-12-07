import React from 'react';
import { CATEGORIES } from '../content/categories';

export default function CategoryFilter({ activeCategory, onCategoryChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter articles by category">
      <button
        role="tab"
        aria-selected={!activeCategory}
        onClick={() => onCategoryChange(null)}
        className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-300 cursor-pointer ${
          !activeCategory
            ? 'btn-primary-glossy'
            : 'bg-white dark:bg-[#1C2128] text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/10 hover:border-[#8B5CF6] hover:text-[#8B5CF6] dark:hover:text-[#A78BFA]'
        }`}
      >
        All Articles
      </button>

      {CATEGORIES.map((cat) => (
        <button
          key={cat.id}
          role="tab"
          aria-selected={activeCategory === cat.id}
          onClick={() => onCategoryChange(cat.id)}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-300 cursor-pointer ${
            activeCategory === cat.id
              ? `${cat.bgColor} ${cat.textColor} border ${cat.borderColor}`
              : 'bg-white dark:bg-[#1C2128] text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/10 hover:border-[#8B5CF6] hover:text-[#8B5CF6] dark:hover:text-[#A78BFA]'
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
