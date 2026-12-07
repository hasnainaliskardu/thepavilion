import React from 'react';
import { usePavilion } from '../context/PavilionContext';
import { CAFE_INFO } from '../data/cafeData';
import { getCopy } from '../data/translations';
import { PavilionLogo } from './PavilionLogo';

export const Footer: React.FC = () => {
  const { language, navigateTo } = usePavilion();
  const t = getCopy(language);

  return (
    <footer className="relative bg-[#2C0E05] text-[#E7C6B6] pb-20 sm:pb-12 pt-8 overflow-hidden">
      {/* Top Organic Espresso Wave */}
      <div className="pointer-events-none absolute inset-x-0 -top-10 h-12 overflow-hidden leading-none text-[#2C0E05]">
        <svg viewBox="0 0 1440 60" className="block h-full w-full" preserveAspectRatio="none">
          <path
            d="M0,30 C320,65 560,0 920,35 C1180,58 1320,18 1440,30 L1440,60 L0,60 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Giant Burnt-Cocoa Wordmark matching Coffeelo footer inspiration */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#F4EFEA]/10 pb-8">
          <p
            className="font-display text-[clamp(2.75rem,9vw,7.25rem)] font-extrabold leading-[0.9] tracking-tight text-[#6D2812] select-none"
            dir="ltr"
          >
            {CAFE_INFO.shortBrand}
          </p>
          <PavilionLogo variant="light" className="h-20 w-20 sm:h-24 sm:w-24 shrink-0" />
        </div>

        {/* Clean Multi-Column Footer Content */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12 text-xs sm:text-sm">
          <div className="md:col-span-3 space-y-2.5">
            <p className="font-semibold text-white">{language === 'ur' ? 'صفحات' : 'Explore'}</p>
            <ul className="space-y-1.5">
              <li>
                <button type="button" onClick={() => navigateTo('home')} className="hover:text-white cursor-pointer">
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('menu')} className="hover:text-white cursor-pointer">
                  {t.nav.menu}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('daily')} className="hover:text-white cursor-pointer">
                  {t.nav.daily}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('reviews')} className="hover:text-white cursor-pointer">
                  {t.nav.reviews}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="font-semibold text-white">
              {language === 'ur' ? 'ریزرویشن اور پتہ' : 'Reservations & Visit'}
            </p>
            <p className="leading-relaxed text-[#D7B2A1]">
              {language === 'ur' ? CAFE_INFO.addressUr : CAFE_INFO.addressEn}
            </p>
            <p className="font-semibold text-white tabular-nums">
              {language === 'ur' ? CAFE_INFO.timingUr : CAFE_INFO.timingEn}
            </p>
            <p className="tabular-nums" dir="ltr">
              WhatsApp: {CAFE_INFO.whatsappDisplay} · Landline: {CAFE_INFO.phoneDisplay}
            </p>
          </div>

          {/* Signature Bean-Shaped Oval Social Links matching Inspiration Footer */}
          <div className="md:col-span-5 flex flex-col justify-between gap-6">
            <p className="text-xs text-[#B68D7B] md:text-end">
              © {new Date().getFullYear()} {CAFE_INFO.name} · Gujranwala Cantt. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 md:justify-end">
              <a
                href={CAFE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#8E4931]/55 bg-[#3D160A] px-5 text-xs font-semibold text-[#F4EFEA] -rotate-3 transition hover:bg-[#9D3311] hover:rotate-0"
              >
                Facebook
              </a>
              <a
                href={`https://wa.me/${CAFE_INFO.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#8E4931]/55 bg-[#3D160A] px-5 text-xs font-semibold text-[#F4EFEA] rotate-2 transition hover:bg-[#9D3311] hover:rotate-0"
              >
                WhatsApp
              </a>
              <a
                href={CAFE_INFO.phoneHref}
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#8E4931]/55 bg-[#3D160A] px-5 text-xs font-semibold text-[#F4EFEA] -rotate-2 transition hover:bg-[#9D3311] hover:rotate-0"
              >
                Call Cantt
              </a>
              <button
                type="button"
                onClick={() => navigateTo('booking')}
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#8E4931]/55 bg-[#3D160A] px-5 text-xs font-semibold text-[#F4EFEA] rotate-3 transition hover:bg-[#9D3311] hover:rotate-0 cursor-pointer"
              >
                Book Table
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
