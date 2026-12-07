import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, ArrowUpRight, Sparkles } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubscribed(true);
  };

  return (
    <footer className="relative z-10 bg-[#0D1117] border-t border-white/5">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#8B5CF6]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-14">

          {/* Col 1: Brand & Newsletter */}
          <div className="lg:col-span-5 space-y-6">
            <Link to="/blog" className="inline-block">
              <img
                src="/astron-labs-logo-white.png"
                alt="Astron Labs"
                className="h-[44px] object-contain"
              />
            </Link>

            <p className="text-sm text-gray-400 leading-relaxed max-w-md">
              Astron Labs Blog is your knowledge hub for AI, digital marketing, business growth,
              and technology insights — written for modern businesses in India.
            </p>

            <div className="space-y-2 text-xs font-semibold text-gray-400 pt-1">
              <div className="flex items-center gap-2">
                <span className="text-[#A78BFA] font-bold">Email:</span>
                <a href="mailto:astronnlabs@gmail.com" className="hover:text-white transition-colors">astronnlabs@gmail.com</a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-pink-400 font-bold">Hotline:</span>
                <a href="tel:6290808997" className="hover:text-white transition-colors">+91 62908 08997</a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-indigo-400 font-bold">Location:</span>
                <span>Kolkata, India</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="pt-2">
              <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-3">
                Subscribe to Insights
              </h4>
              {subscribed ? (
                <div className="p-3 bg-emerald-900/40 border border-emerald-700/50 text-emerald-400 text-xs font-bold rounded-2xl flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>Subscribed! Welcome to Astron Intelligence.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your work email..."
                    className="flex-1 px-4 py-2.5 text-xs bg-white/5 border border-white/10 text-gray-200 placeholder-gray-500 rounded-full focus:outline-none focus:border-[#8B5CF6] focus:bg-white/8 transition-colors"
                    aria-label="Email for newsletter subscription"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 btn-primary-glossy text-xs font-bold rounded-full cursor-pointer flex items-center gap-1"
                  >
                    <span>Join</span>
                    <Send className="w-3 h-3" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Col 2: Blog Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider font-['Outfit']">
              Categories
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold text-gray-400">
              <li><Link to="/blog?category=business-growth" className="hover:text-white transition-colors">Business Growth</Link></li>
              <li><Link to="/blog?category=digital-marketing" className="hover:text-white transition-colors">Digital Marketing</Link></li>
              <li><Link to="/blog?category=seo" className="hover:text-white transition-colors">SEO</Link></li>
              <li><Link to="/blog?category=ai-automation" className="hover:text-white transition-colors">AI & Automation</Link></li>
              <li><Link to="/blog?category=web-development" className="hover:text-white transition-colors">Web Development</Link></li>
              <li><Link to="/blog?category=restaurant-technology" className="hover:text-white transition-colors">Restaurant Technology</Link></li>
            </ul>
          </div>

          {/* Col 3: Company & Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider font-['Outfit']">
              Astron Labs
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold text-gray-400">
              <li>
                <a href="mailto:astronnlabs@gmail.com" className="hover:text-white transition-colors flex items-center gap-1">
                  <span>Email Us</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="tel:6290808997" className="hover:text-white transition-colors flex items-center gap-1">
                  <span>Call Us</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
            </ul>

            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider font-['Outfit'] pt-4">
              Connect
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-1">
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-1">
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: CTA */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider font-['Outfit']">
              Work With Us
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Need AI-powered solutions, premium websites, or business automation?
            </p>
            <a
              href="mailto:astronnlabs@gmail.com?subject=Inquiry%20from%20Astron%20Labs%20Blog"
              className="inline-block w-full py-2.5 text-xs text-center font-bold btn-primary-glossy rounded-xl cursor-pointer"
            >
              Talk to Astron Labs
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-gray-500">
          <div>
            © {new Date().getFullYear()} Astron Labs. All rights reserved. Precision in Every Astra.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
