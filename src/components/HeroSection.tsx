import React, { useState } from 'react';
import { Bell, CalendarCheck, Globe, QrCode, Search, ShieldCheck, Star, Volume2, VolumeX } from 'lucide-react';
import { usePavilion } from '../context/PavilionContext';
import { CAFE_INFO } from '../data/cafeData';
import { getCopy } from '../data/translations';
import { isSoundEnabled, playMenuClick, setSoundEnabled } from '../utils/soundEffects';
import { AnimatedCoffeeVisual } from './AnimatedCoffeeVisual';
import { PWAInstallButton } from './PWAInstallButton';

export const HeroSection: React.FC = () => {
  const {
    language,
    setLanguage,
    navigateTo,
    searchQuery,
    setSearchQuery,
    enablePushNotifications,
    pushPermission,
    setIsQrModalOpen,
  } = usePavilion();
  const t = getCopy(language);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());

  const toggleSound = () => {
    const next = !soundOn;
    setSoundEnabled(next);
    setSoundOn(next);
    if (next) playMenuClick();
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playMenuClick();
    navigateTo('menu', 'full-menu-section');
  };

  return (
    <section className="relative overflow-hidden bg-[#F4EFEA] pavilion-dot-pattern pb-14 pt-6 sm:pt-8">
      {/* Subtle curved warm ribbon matching the inspiration aesthetic */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-36 h-[420px] w-full opacity-55"
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M-40 90 C 260 65, 320 340, 690 365 C 1020 385, 1180 220, 1490 155"
          stroke="#E5C9B6"
          strokeWidth="12"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Workspace Utility Toolbar below header: Language EN/UR, Reviews, Profile Vault, Sound, QR & PWA */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#3B140A]/10 pb-4">
          <p className="text-xs sm:text-sm font-medium text-[#5C3A2E]">
            {t.hero.kicker}
            <span className="mx-2 text-[#9D3311]" aria-hidden="true">·</span>
            <span className="tabular-nums font-semibold text-[#3B140A]">
              {language === 'ur' ? CAFE_INFO.timingUr : CAFE_INFO.timingEn}
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {/* Language Switcher EN / اردو */}
            <div
              className="inline-flex items-center rounded-full border border-[#3B140A]/15 bg-white/80 p-0.5"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => {
                  playMenuClick();
                  setLanguage('en');
                }}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#3B140A] text-[#F4EFEA]'
                    : 'text-[#5C3A2E] hover:text-[#3B140A]'
                }`}
              >
                <Globe className="h-3 w-3" />
                <span>EN</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playMenuClick();
                  setLanguage('ur');
                }}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                  language === 'ur'
                    ? 'bg-[#3B140A] text-[#F4EFEA]'
                    : 'text-[#5C3A2E] hover:text-[#3B140A]'
                }`}
              >
                اردو
              </button>
            </div>

            <button
              type="button"
              onClick={toggleSound}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#3B140A]/15 bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#3B140A] transition hover:bg-white cursor-pointer whitespace-nowrap shrink-0"
              title="Toggle menu sound effects"
            >
              {soundOn ? (
                <Volume2 className="h-3.5 w-3.5 text-[#9D3311]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-[#8C6A5D]" />
              )}
              <span>{soundOn ? (language === 'ur' ? 'ساؤنڈ آن' : 'Sound On') : 'Muted'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playMenuClick();
                setIsQrModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#3B140A]/15 bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#3B140A] transition hover:bg-white cursor-pointer whitespace-nowrap shrink-0"
            >
              <QrCode className="h-3.5 w-3.5 text-[#9D3311]" />
              <span>{language === 'ur' ? 'مینیو QR پرنٹ' : 'Menu QR'}</span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('reviews')}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#3B140A]/15 bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#3B140A] transition hover:bg-white cursor-pointer whitespace-nowrap shrink-0"
            >
              <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" />
              <span className="tabular-nums">{CAFE_INFO.rating}</span>
              <span className="text-[#5C3A2E]">({CAFE_INFO.reviewCount})</span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('profile')}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#3B140A]/15 bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#3B140A] transition hover:bg-white cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#9D3311]" />
              <span>{t.nav.profile}</span>
            </button>

            <button
              type="button"
              onClick={enablePushNotifications}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#3B140A]/15 bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#3B140A] transition hover:bg-white cursor-pointer whitespace-nowrap shrink-0"
              title="Enable order status alerts"
            >
              <Bell className="h-3.5 w-3.5 text-[#9D3311]" />
              <span>
                {pushPermission === 'granted'
                  ? language === 'ur'
                    ? 'الرٹس آن'
                    : 'Alerts On'
                  : language === 'ur'
                  ? 'الرٹس'
                  : 'Order Alerts'}
              </span>
            </button>

            <PWAInstallButton />
          </div>
        </div>

        {/* Bold Stacked Display Headline matching inspiration */}
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="font-display text-[clamp(2.5rem,6.5vw,5.25rem)] font-extrabold leading-[0.98] tracking-tight text-[#4A1C0E]">
            <span className="block text-[0.52em] font-bold tracking-normal text-[#3B140A] mb-2">
              {t.hero.titleLine1}
            </span>
            <span>{t.hero.titleLine2}</span>{' '}
            <span className="text-[#9D3311]">{t.hero.titleLine3}</span>
          </h1>
        </div>

        {/* Inspiration-faithful Asymmetric Split: Left Tasting/Venue Note + Scroll-Animated GIF-Style Coffee Cup + Scalloped Order Stamp */}
        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Editorial Venue & Tasting Note */}
          <div className="order-2 lg:order-1 lg:col-span-4 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#3B140A]">
              {t.hero.noteHeading}
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#5C3A2E]">
              {t.hero.noteBody}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#5C3A2E]">
              <span>{language === 'ur' ? 'آؤٹ ڈور سٹنگ' : 'Outdoor Seating'}</span>
              <span aria-hidden="true">·</span>
              <span>{language === 'ur' ? 'فیملی فرینڈلی' : 'Family Friendly'}</span>
              <span aria-hidden="true">·</span>
              <span>{language === 'ur' ? 'ڈیلیوری دستیاب' : 'Cantt Delivery'}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigateTo('booking')}
                className="inline-flex items-center gap-2 rounded-full border border-[#3B140A]/25 bg-white/85 px-5 py-2.5 text-sm font-semibold text-[#3B140A] transition hover:bg-[#3B140A] hover:text-[#F4EFEA] cursor-pointer whitespace-nowrap shrink-0"
              >
                <CalendarCheck className="h-4 w-4 text-[#9D3311]" />
                <span>{t.hero.bookCta}</span>
              </button>
              <button
                type="button"
                onClick={() => navigateTo('daily')}
                className="text-sm font-semibold text-[#9D3311] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                {t.featured.dailyBannerAction}
              </button>
            </div>
          </div>

          {/* Centerpiece Scroll-Animated GIF-Style Splash Beverage with Scalloped "Order now" Stamp */}
          <div className="order-1 lg:order-2 lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[360px]">
              <AnimatedCoffeeVisual
                src={CAFE_INFO.heroImage}
                alt="Animated Signature Iced Caramel Latte at The Pavilion Cafe"
                variant="hero"
              />

              {/* Signature Burnt-Terracotta Scalloped "Order now" Stamp */}
              <button
                type="button"
                onClick={() => navigateTo('menu', 'full-menu-section')}
                className="group absolute -bottom-5 -start-4 sm:-start-8 z-10 flex h-28 w-28 items-center justify-center rounded-full bg-[#9D3311] text-center text-white shadow-xl transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                style={{
                  boxShadow: '0 14px 30px rgba(157, 51, 17, 0.35)',
                }}
              >
                <span className="pointer-events-none absolute inset-1.5 rounded-full border-2 border-dashed border-[#F4EFEA]/55" />
                <span className="font-display px-2 text-base font-extrabold leading-tight tracking-tight">
                  {t.hero.orderCta}
                </span>
              </button>
            </div>
          </div>

          {/* Right Quick Info Card (Clean Editorial, no pill spam) */}
          <div className="order-3 lg:col-span-3 space-y-4 lg:ps-4">
            <div className="rounded-3xl bg-white/80 p-5 shadow-sm ring-1 ring-[#3B140A]/10">
              <p className="text-xs font-semibold text-[#9D3311]">
                {language === 'ur' ? 'فون اور واٹس ایپ' : 'Direct Line & WhatsApp'}
              </p>
              <a
                href={`https://wa.me/${CAFE_INFO.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 block font-display text-lg font-bold text-[#3B140A] hover:text-[#9D3311] tabular-nums"
                dir="ltr"
              >
                {CAFE_INFO.whatsappDisplay}
              </a>
              <a
                href={CAFE_INFO.phoneHref}
                className="mt-0.5 block text-sm font-medium text-[#5C3A2E] hover:text-[#3B140A] tabular-nums"
                dir="ltr"
              >
                {CAFE_INFO.phoneDisplay}
              </a>
              <div className="mt-4 border-t border-[#3B140A]/10 pt-3">
                <p className="text-xs leading-relaxed text-[#5C3A2E]">
                  {language === 'ur' ? CAFE_INFO.addressUr : CAFE_INFO.addressEn}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* User-friendly Quick Search Bar */}
        <form
          onSubmit={handleSearchSubmit}
          className="mx-auto mt-12 max-w-2xl"
        >
          <div className="flex items-center gap-2 rounded-full bg-white p-1.5 shadow-md ring-1 ring-[#3B140A]/12 focus-within:ring-2 focus-within:ring-[#9D3311]">
            <Search className="ms-3.5 h-5 w-5 shrink-0 text-[#9D3311]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.hero.searchPlaceholder}
              className="w-full bg-transparent px-2 py-2 text-sm text-[#3B140A] placeholder:text-[#8C6A5D] focus:outline-none"
              aria-label={t.hero.searchPlaceholder}
            />
            <button
              type="submit"
              className="rounded-full bg-[#3B140A] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F4EFEA] transition hover:bg-[#9D3311] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {language === 'ur' ? 'تلاش کریں' : 'Search Menu'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
