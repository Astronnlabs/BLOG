import React, { useState, useEffect } from 'react';
import { List } from 'lucide-react';

/**
 * Generates ToC from article content blocks (h2/h3 headings).
 * Highlights the current section on scroll.
 */
export default function TableOfContents({ content }) {
  const [activeId, setActiveId] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  // Extract headings from content
  const headings = content
    .filter(block => block.type === 'heading' && (block.level === 2 || block.level === 3))
    .map(block => ({
      id: block.id,
      text: block.text,
      level: block.level,
    }));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-100px 0px -60% 0px',
        threshold: 0,
      }
    );

    headings.forEach(h => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  const handleClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Desktop: Sticky sidebar TOC */}
      <div className="hidden xl:block">
        <div className="sticky top-28">
          <h4 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <List className="w-3.5 h-3.5" />
            Table of Contents
          </h4>
          <nav aria-label="Table of Contents" className="space-y-0.5">
            {headings.map((h) => (
              <button
                key={h.id}
                onClick={() => handleClick(h.id)}
                className={`toc-link block w-full text-left text-sm py-1.5 cursor-pointer transition-all ${
                  h.level === 3 ? 'pl-6' : 'pl-3'
                } ${
                  activeId === h.id
                    ? 'active font-semibold'
                    : 'text-gray-500 dark:text-gray-400 hover:text-[#8B5CF6]'
                }`}
              >
                {h.text}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile: Collapsible TOC */}
      <div className="xl:hidden mb-6">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between px-4 py-3 glass-card rounded-xl text-sm font-semibold text-gray-700 dark:text-gray-300 cursor-pointer"
          aria-expanded={isOpen}
          aria-controls="toc-mobile"
        >
          <span className="flex items-center gap-2">
            <List className="w-4 h-4 text-[#8B5CF6]" />
            Table of Contents
          </span>
          <svg
            className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {isOpen && (
          <nav
            id="toc-mobile"
            className="mt-2 glass-card rounded-xl p-4 space-y-1"
            aria-label="Table of Contents"
          >
            {headings.map((h) => (
              <button
                key={h.id}
                onClick={() => handleClick(h.id)}
                className={`block w-full text-left text-sm py-1.5 cursor-pointer transition-colors ${
                  h.level === 3 ? 'pl-5 text-gray-500 dark:text-gray-400' : 'pl-2 font-medium text-gray-700 dark:text-gray-300'
                } hover:text-[#8B5CF6] dark:hover:text-[#A78BFA]`}
              >
                {h.text}
              </button>
            ))}
          </nav>
        )}
      </div>
    </>
  );
}
