import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { usePavilion } from '../context/PavilionContext';
import { getCopy } from '../data/translations';
import { ActivePage } from '../types';
import { PavilionLogo } from './PavilionLogo';

export const Header: React.FC = () => {
  const { language, activePage, navigateTo, cartCount, setIsCartOpen } = usePavilion();
  const t = getCopy(language);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { page: ActivePage; label: string }[] = [
    { page: 'home', label: t.nav.home },
    { page: 'menu', label: t.nav.menu },
    { page: 'daily', label: t.nav.daily },
    { page: 'booking', label: t.nav.booking },
    { page: 'track', label: t.nav.track },
  ];

  const handleNav = (page: ActivePage) => {
    navigateTo(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#3B140A]/10 bg-[#F4EFEA]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand mark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9D3311] rounded-lg"
        >
          <PavilionLogo variant="dark" className="h-10 w-10 sm:h-11 sm:w-11" />
          <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#3B140A] whitespace-nowrap shrink-0">
            {t.brandName}
          </span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C3A2E]">
          {navItems.map((item) => {
            const isActive = activePage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.page)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'font-bold text-[#9D3311]'
                    : 'hover:text-[#3B140A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#9D3311]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile drawer trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#9D3311] px-4 py-2 text-xs sm:text-sm font-semibold text-[#F4EFEA] shadow-sm transition hover:bg-[#7E280C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>{language === 'ur' ? 'آرڈر بیگ' : 'Order'}</span>
            <span className="tabular-nums font-bold">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3B140A]/15 text-[#3B140A] hover:bg-[#3B140A]/5 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#3B140A]/10 bg-[#F4EFEA] px-4 py-3">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.page)}
                className={`rounded-xl px-3.5 py-2.5 text-start text-sm font-semibold transition cursor-pointer ${
                  activePage === item.page
                    ? 'bg-[#9D3311] text-[#F4EFEA]'
                    : 'bg-white/70 text-[#3B140A] hover:bg-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav('reviews')}
              className={`rounded-xl px-3.5 py-2.5 text-start text-sm font-semibold transition cursor-pointer ${
                activePage === 'reviews'
                  ? 'bg-[#9D3311] text-[#F4EFEA]'
                  : 'bg-white/70 text-[#3B140A] hover:bg-white'
              }`}
            >
              {t.nav.reviews}
            </button>
            <button
              type="button"
              onClick={() => handleNav('profile')}
              className={`rounded-xl px-3.5 py-2.5 text-start text-sm font-semibold transition cursor-pointer ${
                activePage === 'profile'
                  ? 'bg-[#9D3311] text-[#F4EFEA]'
                  : 'bg-white/70 text-[#3B140A] hover:bg-white'
              }`}
            >
              {t.nav.profile}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
