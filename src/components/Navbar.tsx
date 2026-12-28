import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SHOP_INFO } from '../data/catalog';
import { ViewName } from '../types/store';

const NAV_ITEMS: { id: ViewName; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'machines', label: 'Machines' },
  { id: 'track', label: 'Track' },
  { id: 'location', label: 'Location' },
  { id: 'admin', label: 'Admin' },
];

export const Navbar: React.FC = () => {
  const { view, setView, cartCount, setIsCartOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: ViewName) => {
    setView(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="cmyk-bar h-[3px] w-full" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Minimalist AH Star CMYK Logo + Decorated Brand Lockup */}
        <button
          onClick={() => handleNav('home')}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group py-1"
          aria-label="Al-Haram Printers Home"
        >
          <span className="w-11 h-11 rounded-xl overflow-hidden bg-slate-100 shrink-0 shadow-sm ring-1 ring-slate-200/90 group-hover:ring-sky-500 transition-all duration-200">
            <img
              src={SHOP_INFO.brandBadgeImage}
              alt="Al-Haram Printers CMYK Printing Press"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110"
            />
          </span>
          <span className="flex flex-col items-start leading-none">
            <span className="relative inline-flex items-baseline gap-1.5 text-[1.28rem] sm:text-[1.42rem] leading-none pb-1">
              <span className="font-hero-serif italic font-extrabold text-ink-gradient pr-0.5">
                Al-Haram
              </span>
              <span className="font-display font-extrabold tracking-tight text-slate-950">
                Printers
              </span>
              <svg
                viewBox="0 0 180 7"
                fill="none"
                aria-hidden="true"
                className="absolute left-0 right-0 -bottom-[1px] w-full h-[6px]"
              >
                <defs>
                  <linearGradient id="navBrandCurve" x1="0" y1="0" x2="180" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#0284c7" />
                    <stop offset="52%" stopColor="#db2777" />
                    <stop offset="100%" stopColor="#d97706" />
                  </linearGradient>
                </defs>
                <path
                  d="M2 5.5C52 1.5 128 1.2 178 4.8"
                  stroke="url(#navBrandCurve)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="mt-1 text-[9.5px] font-bold tracking-[0.16em] uppercase text-slate-500">
              Digital Flex · Faisalabad
            </span>
          </span>
        </button>

        {/* Zone 2: 6 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'text-slate-950 font-semibold' : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-sky-600"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-slate-900 hover:bg-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="tabular-nums">Bag ({cartCount})</span>
          </button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  view === item.id ? 'bg-slate-100 text-slate-950 font-semibold' : 'text-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('reviews')}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                view === 'reviews' ? 'bg-slate-100 text-slate-950 font-semibold' : 'text-slate-700'
              }`}
            >
              Customer Reviews
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
