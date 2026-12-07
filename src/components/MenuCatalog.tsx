import React from 'react';
import { Coffee, MessageCircle, Plus, Search, UtensilsCrossed } from 'lucide-react';
import { usePavilion } from '../context/PavilionContext';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/cafeData';
import { getCopy } from '../data/translations';
import { buildWhatsAppQuickUrl } from '../utils/whatsapp';

export const MenuCatalog: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const {
    language,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    addToCart,
    navigateTo,
  } = usePavilion();
  const t = getCopy(language);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    if (!matchesCat) return false;
    if (!normalizedQuery) return true;
    return (
      item.name.en.toLowerCase().includes(normalizedQuery) ||
      item.name.ur.toLowerCase().includes(normalizedQuery) ||
      item.description.en.toLowerCase().includes(normalizedQuery) ||
      item.description.ur.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery)
    );
  });

  const displayItems = compact ? filteredItems.slice(0, 9) : filteredItems;

  return (
    <section id="full-menu-section" className="bg-[#F4EFEA] py-14 sm:py-18 border-t border-[#3B140A]/8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#9D3311]">
              {language === 'ur' ? 'مکمل فہرست اور قیمتیں' : 'Lunch, Dinner & Specialty Brews'}
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-[#3B140A]">
              {language === 'ur' ? 'دی پویلین کیفے مینیو' : 'The Pavilion Menu'}
            </h2>
          </div>

          {/* Search input inside menu */}
          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9D3311]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.hero.searchPlaceholder}
              className="w-full rounded-full border border-[#3B140A]/15 bg-white py-2.5 pe-4 ps-10 text-sm text-[#3B140A] placeholder:text-[#8C6A5D] focus:border-[#9D3311] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="no-scrollbar mt-7 flex items-center gap-2 overflow-x-auto pb-2">
          {MENU_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#3B140A] text-[#F4EFEA] shadow-sm'
                    : 'bg-white/80 text-[#5C3A2E] ring-1 ring-[#3B140A]/12 hover:bg-white hover:text-[#3B140A]'
                }`}
              >
                {cat.label[language]}
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        {displayItems.length === 0 ? (
          <div className="mt-10 rounded-3xl bg-white/80 p-10 text-center ring-1 ring-[#3B140A]/10">
            <p className="font-display text-lg font-bold text-[#3B140A]">
              {language === 'ur' ? 'کوئی آئٹم نہیں ملا' : 'No dishes match your search'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-4 rounded-full bg-[#9D3311] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              {language === 'ur' ? 'فلٹر صاف کریں' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayItems.map((item) => {
              const catMeta = MENU_CATEGORIES.find((c) => c.id === item.category);
              const isDrink = item.category === 'coffee-shakes' || item.category === 'tea-desserts';

              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-3xl bg-white p-5 shadow-sm ring-1 ring-[#3B140A]/8 transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    {item.image ? (
                      <div className="mb-4 overflow-hidden rounded-2xl bg-[#EFECE6]">
                        <img
                          src={item.image}
                          alt={item.name[language]}
                          referrerPolicy="no-referrer"
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="mb-4 flex items-center justify-between rounded-2xl bg-[#EFECE6]/80 px-4 py-3.5">
                        <span className="text-xs font-semibold text-[#9D3311]">
                          {catMeta?.label[language]}
                        </span>
                        {isDrink ? (
                          <Coffee className="h-4 w-4 text-[#5C3A2E]" />
                        ) : (
                          <UtensilsCrossed className="h-4 w-4 text-[#5C3A2E]" />
                        )}
                      </div>
                    )}

                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-bold leading-snug text-[#3B140A]">
                        {item.name[language]}
                      </h3>
                      <span className="shrink-0 font-display text-base font-extrabold text-[#9D3311] tabular-nums">
                        Rs. {item.pricePkr.toLocaleString()}
                      </span>
                    </div>

                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#5C3A2E]">
                      {item.description[language]}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#3B140A]/8 pt-4">
                    <span className="text-xs text-[#8C6A5D] tabular-nums">
                      {item.prepMinutes} min prep
                    </span>

                    <div className="flex items-center gap-2">
                      <a
                        href={buildWhatsAppQuickUrl(
                          `Assalam o Alaikum, I would like to order 1x ${item.name.en} (Rs. ${item.pricePkr}) from The Pavilion Cafe.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#3B140A]/15 text-[#3B140A] transition hover:bg-[#1E7E34] hover:border-[#1E7E34] hover:text-white"
                        title="Order directly on WhatsApp"
                        aria-label={`Order ${item.name.en} on WhatsApp`}
                      >
                        <MessageCircle className="h-4 w-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => addToCart(item)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#3B140A] px-4 py-2 text-xs font-semibold text-[#F4EFEA] transition hover:bg-[#9D3311] cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>{language === 'ur' ? 'شامل کریں' : 'Add to Bag'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {compact && filteredItems.length > 9 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => navigateTo('menu')}
              className="rounded-full bg-[#9D3311] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#7E280C] cursor-pointer"
            >
              {t.featured.viewAll} ({MENU_ITEMS.length})
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
