import React from 'react';
import { CalendarDays, MessageCircle, Plus, Sparkles } from 'lucide-react';
import { usePavilion } from '../context/PavilionContext';
import { MENU_ITEMS } from '../data/cafeData';
import { buildWhatsAppQuickUrl } from '../utils/whatsapp';

const DAYS = [
  { day: 0, en: 'Sunday Family Brunch & Grill', ur: 'اتوار فیملی برنچ اور گرل' },
  { day: 1, en: 'Monday Smash Burger Evening', ur: 'پیر اسمیش برگر اسپیشل' },
  { day: 2, en: 'Tuesday Crispy Zinger Night', ur: 'منگل کرسپی زنگر نائٹ' },
  { day: 3, en: 'Wednesday Belgian Shake & Waffle', ur: 'بدھ بیلجین شیک اسپیشل' },
  { day: 4, en: 'Thursday Honey BBQ Wings Feast', ur: 'جمعرات ہنی بی بی کیو ونگز' },
  { day: 5, en: 'Friday Shahi Saffron Biryani', ur: 'جمعہ شاہی زعفرانی بریانی' },
  { day: 6, en: 'Saturday Cantt Platter & Chai', ur: 'ہفتہ کینٹ پلیٹر اور کڑک چائے' },
];

export const DailyMenuPage: React.FC = () => {
  const { language, addToCart, navigateTo } = usePavilion();
  const today = new Date().getDay();

  return (
    <section className="min-h-[75vh] bg-[#F4EFEA] pavilion-dot-pattern py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#9D3311]">
              {language === 'ur' ? 'روزانہ شام 4:30 سے رات 1:00 تک' : 'Served Daily 4:30 PM – 1:00 AM'}
            </p>
            <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold text-[#3B140A]">
              {language === 'ur' ? 'آج کا ڈیلی اسپیشل مینیو' : 'Daily Chef Menu'}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-[#5C3A2E]">
              {language === 'ur'
                ? 'ہفتے کے ہر دن کے لیے ہمارے شیف کی خصوصی ڈشز اور لنچ و ڈنر اسپیشل۔'
                : 'Freshly curated rotating lunch and dinner chef specials prepared daily at The Pavilion Cafe.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigateTo('menu')}
            className="self-start rounded-full border border-[#3B140A]/25 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#3B140A] hover:bg-[#3B140A] hover:text-white transition cursor-pointer"
          >
            {language === 'ur' ? 'مکمل مینیو دیکھیں' : 'Browse Full Menu'}
          </button>
        </div>

        {/* 7-day rotating showcase */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DAYS.map((d) => {
            const special =
              MENU_ITEMS.find((m) => m.dailySpecialDay === d.day) || MENU_ITEMS[d.day % MENU_ITEMS.length];
            const isToday = d.day === today;

            return (
              <article
                key={d.day}
                className={`flex flex-col justify-between rounded-3xl p-6 transition ${
                  isToday
                    ? 'bg-[#9D3311] text-white shadow-xl ring-2 ring-[#3B140A]/15'
                    : 'bg-white text-[#3B140A] shadow-sm ring-1 ring-[#3B140A]/10'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className={isToday ? 'text-[#F9D5C4]' : 'text-[#9D3311]'}>
                      <CalendarDays className="inline h-3.5 w-3.5 me-1.5" />
                      {d[language]}
                    </span>
                    {isToday && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold text-white">
                        <Sparkles className="h-3 w-3" />
                        {language === 'ur' ? 'آج کا خاص' : 'Today'}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 font-display text-xl font-extrabold">
                    {special.name[language]}
                  </h2>
                  <p className={`mt-2 text-sm leading-relaxed ${isToday ? 'text-[#FBECE5]' : 'text-[#5C3A2E]'}`}>
                    {special.description[language]}
                  </p>
                </div>

                <div
                  className={`mt-6 flex items-center justify-between border-t pt-4 ${
                    isToday ? 'border-white/20' : 'border-[#3B140A]/10'
                  }`}
                >
                  <span className="font-display text-lg font-extrabold tabular-nums">
                    Rs. {special.pricePkr.toLocaleString()}
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={buildWhatsAppQuickUrl(
                        `Assalam o Alaikum, I'd like to order Today's Daily Special: ${special.name.en} (Rs. ${special.pricePkr}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition ${
                        isToday
                          ? 'border-white/30 text-white hover:bg-white hover:text-[#9D3311]'
                          : 'border-[#3B140A]/20 text-[#3B140A] hover:bg-[#1E7E34] hover:text-white'
                      }`}
                      aria-label="Order via WhatsApp"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => addToCart(special)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                        isToday
                          ? 'bg-white text-[#9D3311] hover:bg-[#F4EFEA]'
                          : 'bg-[#3B140A] text-white hover:bg-[#9D3311]'
                      }`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{language === 'ur' ? 'آرڈر کریں' : 'Add to Bag'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
