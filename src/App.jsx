import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

import { ThemeProvider } from './components/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

import BlogHomePage from './pages/BlogHomePage';
import BlogArticlePage from './pages/BlogArticlePage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-[#0F1117] text-[#111827] dark:text-[#E6EDF3] flex flex-col font-sans selection:bg-[#D946EF]/20 selection:text-[#8B5CF6]">
        <ScrollToTop />
        <Navbar />

        <main className="flex-1">
          <Routes>
            {/* Redirect root to /blog */}
            <Route path="/" element={<Navigate to="/blog" replace />} />

            {/* Blog listing */}
            <Route path="/blog" element={<BlogHomePage />} />

            {/* Dynamic article page */}
            <Route path="/blog/:slug" element={<BlogArticlePage />} />

            {/* 404 */}
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}
