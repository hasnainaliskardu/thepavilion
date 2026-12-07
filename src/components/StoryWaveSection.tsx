import React from 'react';
import { usePavilion } from '../context/PavilionContext';
import { CAFE_INFO } from '../data/cafeData';
import { getCopy } from '../data/translations';

export const StoryWaveSection: React.FC = () => {
  const { language } = usePavilion();
  const t = getCopy(language);

  return (
    <section className="relative my-4">
      {/* Top organic wave divider */}
      <div className="w-full overflow-hidden leading-none text-[#9D3311]">
        <svg viewBox="0 0 1440 90" className="block h-12 sm:h-20 w-full" preserveAspectRatio="none">
          <path
            d="M0,45 C240,95 480,0 760,42 C1040,84 1240,15 1440,48 L1440,90 L0,90 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Main Burnt Terracotta Brand Story Band */}
      <div className="bg-[#9D3311] px-4 py-12 sm:px-6 lg:px-8 lg:py-16 text-[#F4EFEA]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Hand-Held Signature Latte Cutout Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative max-w-xs sm:max-w-sm">
              <div className="overflow-hidden rounded-[2rem] shadow-2xl ring-2 ring-[#F4EFEA]/20">
                <img
                  src={CAFE_INFO.storyImage}
                  alt="Handcrafted iced espresso at The Pavilion Cafe"
                  referrerPolicy="no-referrer"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              {/* Subtle geometric dot cluster matching inspiration */}
              <div
                aria-hidden="true"
                className="pointer-events-none -mt-6 ms-6 grid w-24 grid-cols-6 gap-2 opacity-35"
              >
                {Array.from({ length: 18 }).map((_, i) => (
                  <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#F4EFEA]" />
                ))}
              </div>
            </div>
          </div>

          {/* Right Brand Story Content */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-white">
              {t.story.title}
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-[#F9EBE4]">
              {t.story.body}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 max-w-xl">
              {t.story.highlights.map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl bg-[#7E280C]/65 px-4 py-3.5 ring-1 ring-[#F4EFEA]/15"
                >
                  <span className="block text-xs font-semibold text-[#F4C4AE] tabular-nums">
                    0{index + 1}.
                  </span>
                  <span className="mt-0.5 block text-sm font-bold text-white">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom organic wave divider */}
      <div className="w-full overflow-hidden leading-none text-[#9D3311]">
        <svg viewBox="0 0 1440 90" className="block h-12 sm:h-20 w-full" preserveAspectRatio="none">
          <path
            d="M0,0 L1440,0 L1440,42 C1180,92 920,12 640,48 C360,84 180,22 0,52 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
};
