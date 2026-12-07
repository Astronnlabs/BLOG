import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Sun, Moon } from 'lucide-react';
import { useTheme } from './ThemeContext';
import { searchArticles } from '../content/articles/index';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setSearchOpen(false);
    setSearchQuery('');
  }, [location.pathname]);

  // Keyboard shortcut
  useEffect(() => {
    const handleKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setSearchQuery('');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleSearch = (val) => {
    setSearchQuery(val);
    if (val.trim()) {
      setSearchResults(searchArticles(val).slice(0, 5));
    } else {
      setSearchResults([]);
    }
  };

  const handleResultClick = (slug) => {
    setSearchOpen(false);
    setSearchQuery('');
    navigate(`/blog/${slug}`);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/85 dark:bg-[#0F1117]/90 backdrop-blur-xl border-b border-black/[0.04] dark:border-white/[0.06] shadow-[0_1px_3px_rgba(0,0,0,0.04)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <nav className="flex items-center justify-between h-16 sm:h-[72px]" aria-label="Main navigation">
            {/* Left: Logo + Blog wordmark */}
            <Link to="/blog" className="flex items-center gap-3 group" aria-label="Astron Labs Blog Home">
              <img
                src={isDark ? "/astron-labs-logo-white.png" : "/astron-labs-logo.png"}
                alt="Astron Labs"
                className="h-[30px] sm:h-[34px] object-contain"
              />
              <span className="hidden sm:block h-5 w-px bg-gray-200 dark:bg-gray-700" />
              <span className="hidden sm:block text-[13px] font-semibold tracking-wide text-gray-500 dark:text-gray-400 uppercase">
                Insights
              </span>
            </Link>

            {/* Right: Search + Theme */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 rounded-full text-gray-400 dark:text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/[0.06] transition-all duration-200 cursor-pointer"
                aria-label="Search articles"
              >
                <Search className="w-[18px] h-[18px]" />
              </button>

              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-full text-gray-400 dark:text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/[0.06] transition-all duration-200 cursor-pointer"
                aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[60] bg-black/40 dark:bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[15vh]"
            onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
          >
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-lg mx-4 bg-white dark:bg-[#1C2128] rounded-2xl shadow-2xl dark:shadow-[0_25px_60px_rgba(0,0,0,0.6)] border border-gray-200/50 dark:border-white/10 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Search Input */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 dark:border-white/[0.06]">
                <Search className="w-5 h-5 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search articles..."
                  className="flex-1 text-[15px] bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 outline-none"
                />
                <kbd className="hidden sm:flex items-center gap-0.5 px-2 py-0.5 text-[10px] font-medium text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-white/[0.06] rounded border border-gray-200 dark:border-white/10">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              {searchResults.length > 0 && (
                <div className="p-2 max-h-[300px] overflow-y-auto">
                  {searchResults.map((article) => (
                    <button
                      key={article.slug}
                      onClick={() => handleResultClick(article.slug)}
                      className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-colors cursor-pointer group"
                    >
                      <div className="text-sm font-semibold text-gray-800 dark:text-gray-200 group-hover:text-[#8B5CF6] dark:group-hover:text-[#A78BFA] transition-colors line-clamp-1">
                        {article.title}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1 mt-0.5">
                        {article.excerpt}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* Empty state */}
              {searchQuery && searchResults.length === 0 && (
                <div className="px-5 py-8 text-center text-sm text-gray-400 dark:text-gray-500">
                  No articles found for "{searchQuery}"
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
