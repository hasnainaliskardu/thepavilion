import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { usePavilion } from '../context/PavilionContext';
import { CAFE_INFO } from '../data/cafeData';
import { getCopy } from '../data/translations';

export const ReviewsShowcase: React.FC<{ showForm?: boolean }> = ({ showForm = true }) => {
  const { language, reviews, addReview } = usePavilion();
  const t = getCopy(language);

  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [dishTag, setDishTag] = useState('Iced Caramel Macchiato');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const topFour = reviews.slice(0, 4);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    await addReview(author || 'Pavilion Guest', rating, comment, dishTag);
    setAuthor('');
    setComment('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section className="bg-[#F4EFEA] py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Inspiration-faithful Soft Rose-Taupe Rounded Showcase */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[#E6D6D3] px-5 py-12 sm:px-10 sm:py-16 shadow-sm">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#4A1C0E]">
              {t.reviewsSection.title}
            </h2>
            <p className="mt-2 text-xs sm:text-sm font-semibold text-[#6E3E2E] tabular-nums">
              {t.reviewsSection.ratingLine}
            </p>
          </div>

          {/* Central Image flanked by Floating Editorial Review Cards on Desktop */}
          <div className="relative mt-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left Floating Review Pair */}
            <div className="space-y-5 lg:col-span-4">
              {topFour.slice(0, 2).map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl bg-white/85 p-4 shadow-sm backdrop-blur-sm ring-1 ring-[#3B140A]/8"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#9D3311] px-2.5 py-0.5 text-xs font-bold text-white">
                      {rev.author}
                    </span>
                    <div className="flex items-center gap-0.5 text-[#D97706]">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#3B140A]">
                    "{rev.comment[language]}"
                  </p>
                </div>
              ))}
            </div>

            {/* Centerpiece Beverage Visual */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-56 sm:w-64 overflow-hidden rounded-[2rem] bg-[#EFECE6] shadow-xl ring-2 ring-white/70">
                <img
                  src={CAFE_INFO.heroImage}
                  alt="Guest favorite iced coffee at The Pavilion Cafe"
                  referrerPolicy="no-referrer"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            </div>

            {/* Right Floating Review Pair */}
            <div className="space-y-5 lg:col-span-4">
              {topFour.slice(2, 4).map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl bg-white/85 p-4 shadow-sm backdrop-blur-sm ring-1 ring-[#3B140A]/8"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#9D3311] px-2.5 py-0.5 text-xs font-bold text-white">
                      {rev.author}
                    </span>
                    <div className="flex items-center gap-0.5 text-[#D97706]">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#3B140A]">
                    "{rev.comment[language]}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dedicated Customer Feedback Submission Form */}
        {showForm && (
          <div className="mt-10 rounded-3xl bg-white p-6 sm:p-8 shadow-sm ring-1 ring-[#3B140A]/10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h3 className="font-display text-2xl font-extrabold text-[#3B140A]">
                  {t.reviewsSection.writeHeading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C3A2E]">
                  {language === 'ur'
                    ? 'آپ کی قیمتی رائے ہمیں گوجرانوالہ کینٹ میں بہترین سروس برقرار رکھنے میں مدد دیتی ہے۔'
                    : 'Your feedback helps us maintain Gujranwala Cantt’s warmest dining and coffee experience.'}
                </p>

                <div className="mt-5 flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((starVal) => (
                    <button
                      key={starVal}
                      type="button"
                      onClick={() => setRating(starVal)}
                      className="rounded-lg p-1.5 transition hover:scale-110 cursor-pointer"
                      aria-label={`Rate ${starVal} stars`}
                    >
                      <Star
                        className={`h-6 w-6 ${
                          starVal <= rating
                            ? 'fill-[#D97706] text-[#D97706]'
                            : 'text-[#D6C7BF]'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ms-2 text-sm font-bold text-[#3B140A] tabular-nums">
                    {rating}.0 / 5.0
                  </span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder={t.reviewsSection.nameLabel}
                    className="rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-4 py-2.5 text-sm text-[#3B140A] focus:border-[#9D3311] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={dishTag}
                    onChange={(e) => setDishTag(e.target.value)}
                    placeholder={t.reviewsSection.dishLabel}
                    className="rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-4 py-2.5 text-sm text-[#3B140A] focus:border-[#9D3311] focus:outline-none"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={t.reviewsSection.commentLabel}
                  className="w-full rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-4 py-2.5 text-sm text-[#3B140A] focus:border-[#9D3311] focus:outline-none"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="rounded-full bg-[#9D3311] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7E280C] cursor-pointer"
                  >
                    {t.reviewsSection.submitBtn}
                  </button>
                  {submitted && (
                    <span className="text-xs font-semibold text-[#1E7E34]">
                      {language === 'ur' ? 'ریویو کامیابی سے شامل ہو گیا!' : 'Review published!'}
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
