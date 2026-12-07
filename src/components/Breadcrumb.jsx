import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 flex-wrap">
      <Link
        to="/blog"
        className="flex items-center gap-1 hover:text-[#8B5CF6] dark:hover:text-[#A78BFA] transition-colors"
      >
        <Home className="w-3.5 h-3.5" />
        <span>Blog</span>
      </Link>

      {items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400 dark:text-gray-600 flex-shrink-0" />
          {item.href ? (
            <Link
              to={item.href}
              className="hover:text-[#8B5CF6] dark:hover:text-[#A78BFA] transition-colors truncate max-w-[200px] sm:max-w-none"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-gray-800 dark:text-gray-200 font-medium truncate max-w-[200px] sm:max-w-none">
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
