import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import SEOHead from '../components/SEOHead';

export default function NotFoundPage() {
  return (
    <>
      <SEOHead
        title="Page Not Found — Astron Labs Blog"
        description="The page you're looking for doesn't exist."
      />

      <section className="min-h-[70vh] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-md"
        >
          <div className="text-8xl font-extrabold font-['Outfit'] gradient-text mb-4">404</div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-['Outfit'] mb-3">
            Page Not Found
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
            The article or page you're looking for doesn't exist or may have been moved.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/blog"
              className="px-6 py-3 text-sm font-bold btn-primary-glossy rounded-full flex items-center gap-2"
            >
              <Home className="w-4 h-4" />
              Browse Articles
            </Link>
            <button
              onClick={() => window.history.back()}
              className="px-6 py-3 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-[#8B5CF6] dark:hover:text-[#A78BFA] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>
          </div>
        </motion.div>
      </section>
    </>
  );
}
