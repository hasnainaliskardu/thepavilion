import React, { useRef } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { usePavilion } from '../context/PavilionContext';
import { MENU_ITEMS } from '../data/cafeData';
import { getCopy } from '../data/translations';
import { playCarouselTick } from '../utils/soundEffects';

export const FeaturedCarousel: React.FC = () => {
  const { language, addToCart, navigateTo } = usePavilion();
  const t = getCopy(language);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const carouselItems = MENU_ITEMS.filter((m) => m.image);
  const todayIdx = new Date().getDay();
  const todaySpecial =
    MENU_ITEMS.find((m) => m.dailySpecialDay === todayIdx) || MENU_ITEMS[0];

  const scrollByCard = (dir: -1 | 1) => {
    playCarouselTick();
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: dir * 340 * (language === 'ur' ? -1 : 1),
      behavior: 'smooth',
    });
  };

  return (
    <section className="bg-[#F4EFEA] pavilion-dot-pattern py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Inspiration-faithful 2-column intro header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xs text-sm leading-relaxed text-[#5C3A2E]">
            {t.featured.subtitle}
          </p>
          <div className="md:text-end">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#4A1C0E]">
              {t.featured.title}
            </h2>
            <div className="mt-3 flex items-center gap-2 md:justify-end">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#3B140A]/20 bg-white text-[#3B140A] transition hover:bg-[#3B140A] hover:text-white cursor-pointer"
                aria-label="Previous items"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#3B140A]/20 bg-white text-[#3B140A] transition hover:bg-[#3B140A] hover:text-white cursor-pointer"
                aria-label="Next items"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Elevated Signature Carousel matching inspiration card framing */}
        <div
          ref={trackRef}
          className="no-scrollbar mt-10 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory"
        >
          {carouselItems.map((item, idx) => {
            const isCenterHighlight = idx === 1;
            return (
              <article
                key={item.id}
                className={`group relative w-[290px] sm:w-[330px] shrink-0 snap-start rounded-[1.75rem] bg-white p-4 shadow-md ring-1 ring-[#3B140A]/8 transition-transform duration-200 hover:-translate-y-1 ${
                  isCenterHighlight ? 'md:scale-[1.03]' : ''
                }`}
              >
                <div className="relative overflow-hidden rounded-[1.25rem] bg-[#EFECE6]">
                  <img
                    src={item.image}
                    alt={item.name[language]}
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                  />

                  {/* Price Tag matching Coffeelo inspiration */}
                  <span className="absolute start-3 top-3 rounded-lg bg-[#9D3311] px-2.5 py-1 text-xs font-bold text-white shadow-sm tabular-nums">
                    Rs. {item.pricePkr.toLocaleString()}
                  </span>

                  {/* Circular Quick-Add '+' Button */}
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="absolute end-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#3B140A] text-white shadow-md transition hover:bg-[#9D3311] active:scale-95 cursor-pointer"
                    aria-label={`Add ${item.name.en} to bag`}
                  >
                    <Plus className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-extrabold leading-snug text-[#3B140A]">
                      {item.name[language]}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5C3A2E]">
                      {item.description[language]}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Today's Daily Menu Spotlight */}
        <div className="mt-10 flex flex-col gap-4 rounded-3xl bg-[#EFECE6] p-6 sm:flex-row sm:items-center sm:justify-between ring-1 ring-[#3B140A]/10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#9D3311] text-white">
              <CalendarDays className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#9D3311]">
                {t.featured.dailyBannerTitle}
              </p>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#3B140A]">
                {todaySpecial.name[language]} —{' '}
                <span className="tabular-nums text-[#9D3311]">
                  Rs. {todaySpecial.pricePkr.toLocaleString()}
                </span>
              </h3>
              <p className="mt-0.5 text-xs sm:text-sm text-[#5C3A2E]">
                {todaySpecial.description[language]}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => addToCart(todaySpecial)}
              className="rounded-full bg-[#9D3311] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#7E280C] cursor-pointer whitespace-nowrap shrink-0"
            >
              {language === 'ur' ? 'آرڈر میں شامل کریں' : 'Add Special'}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('daily')}
              className="rounded-full border border-[#3B140A]/25 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#3B140A] transition hover:bg-[#3B140A] hover:text-white cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.featured.dailyBannerAction}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
