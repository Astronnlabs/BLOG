import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function ArticleCTA() {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="my-16"
    >
      <div className="relative rounded-[32px] p-8 sm:p-12 lg:p-16 overflow-hidden text-center bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] via-[#D946EF] to-[#EC4899] shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
        {/* Ambient lighting */}
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-purple-900/30 rounded-full blur-3xl pointer-events-none" />

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold mb-5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>READY TO GROW YOUR BUSINESS?</span>
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit'] mb-4 leading-tight">
          Ready to build a stronger digital<br className="hidden sm:block" /> presence for your business?
        </h2>

        <p className="text-sm sm:text-base text-purple-100 max-w-xl mx-auto leading-relaxed mb-8">
          Whether you need a premium website, AI-powered automation, or a complete digital strategy —
          Astron Labs is your trusted technology partner.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 relative z-10">
          <a
            href="mailto:astronnlabs@gmail.com?subject=Inquiry%20from%20Astron%20Labs%20Blog"
            className="px-7 py-3.5 text-sm font-bold text-purple-950 bg-white hover:bg-purple-50 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
            id="article-cta-primary"
            data-analytics="cta-click"
          >
            <span>Talk to Astron Labs</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="tel:6290808997"
            className="px-7 py-3.5 text-sm font-bold text-white bg-purple-950/40 hover:bg-purple-950/60 backdrop-blur-md border border-white/30 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
            id="article-cta-secondary"
            data-analytics="cta-click"
          >
            <span>Call Us</span>
          </a>

        </div>
      </div>
    </motion.section>
  );
}
