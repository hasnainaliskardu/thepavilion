import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, MessageCircle, Users } from 'lucide-react';
import { usePavilion } from '../context/PavilionContext';
import { CAFE_INFO } from '../data/cafeData';
import { getCopy } from '../data/translations';
import { TableBooking } from '../types';
import { buildWhatsAppBookingUrl } from '../utils/whatsapp';

const TIME_SLOTS = [
  '4:30 PM',
  '5:30 PM',
  '6:30 PM',
  '7:30 PM',
  '8:30 PM',
  '9:30 PM',
  '10:30 PM',
  '11:30 PM',
  '12:15 AM',
];

export const TableBookingSection: React.FC<{ fullPage?: boolean }> = ({ fullPage = false }) => {
  const { language, profile, createBooking, bookings } = usePavilion();
  const t = getCopy(language);

  const [guestName, setGuestName] = useState(profile.fullName || '');
  const [phone, setPhone] = useState(profile.phone || '');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState('8:30 PM');
  const [guests, setGuests] = useState(4);
  const [seatingZone, setSeatingZone] = useState<'outdoor' | 'family_indoor' | 'private_lounge'>(
    profile.seatingPreference || 'outdoor'
  );
  const [occasion, setOccasion] = useState('');
  const [latestBooking, setLatestBooking] = useState<TableBooking | null>(null);

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !phone.trim()) return;
    const created = await createBooking({
      guestName: guestName.trim(),
      phone: phone.trim(),
      date,
      timeSlot,
      guests,
      seatingZone,
      occasion: occasion.trim() || undefined,
    });
    setLatestBooking(created);
  };

  return (
    <section id="booking-section" className="bg-[#F4EFEA] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Bottom Inspiration Signature CTA Banner ("Find Your Signature Table & Cup") */}
        {!fullPage && (
          <div className="mb-14 grid grid-cols-1 items-center gap-8 rounded-[2.5rem] bg-[#EFECE6] p-6 sm:p-10 lg:grid-cols-12 ring-1 ring-[#3B140A]/10">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.03] text-[#4A1C0E]">
                {t.bottomCta.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#5C3A2E] max-w-md">
                {language === 'ur'
                  ? 'فیملی ڈنر، سالگرہ یا شام کی کافی کے لیے سی بی جی اسپورٹس کمپلیکس میں آؤٹ ڈور یا فیملی ٹیبل ریزرو کریں۔'
                  : 'Reserve our lantern-lit outdoor terrace or cozy family lounge at CBG Sports Complex, Phase II Cantt, Gujranwala.'}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#reserve-form"
                  className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-[#9D3311] text-center font-display text-sm font-extrabold text-white shadow-lg transition hover:scale-105"
                >
                  {t.bottomCta.cta}
                </a>
                <a
                  href={`https://wa.me/${CAFE_INFO.whatsappDigits}?text=${encodeURIComponent(
                    'Assalam o Alaikum, I would like to book a table / place an order at The Pavilion Cafe.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#3B140A] px-5 py-3 text-xs sm:text-sm font-semibold text-[#F4EFEA] transition hover:bg-[#1E7E34]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.bottomCta.whatsappCta}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] shadow-lg ring-1 ring-[#3B140A]/10">
                <img
                  src={CAFE_INFO.outdoorImage}
                  alt="Outdoor twilight garden seating at The Pavilion Cafe"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            </div>
          </div>
        )}

        {/* Interactive Table Reservation Form */}
        <div
          id="reserve-form"
          className="grid grid-cols-1 gap-8 rounded-[2.25rem] bg-white p-6 sm:p-10 shadow-sm ring-1 ring-[#3B140A]/10 lg:grid-cols-12"
        >
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold text-[#9D3311]">
              {language === 'ur' ? 'روزانہ 4:30 PM – 1:00 AM' : 'Open Daily 4:30 PM – 1:00 AM'}
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[#3B140A]">
              {t.booking.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#5C3A2E]">{t.booking.subtitle}</p>

            <div className="space-y-3 rounded-2xl bg-[#F4EFEA] p-4 text-xs sm:text-sm text-[#3B140A]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9D3311]" />
                <span>{language === 'ur' ? CAFE_INFO.addressUr : CAFE_INFO.addressEn}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#9D3311]" />
                <span>{language === 'ur' ? CAFE_INFO.timingUr : CAFE_INFO.timingEn}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Users className="h-4 w-4 shrink-0 text-[#9D3311]" />
                <span>
                  {language === 'ur'
                    ? 'آؤٹ ڈور لان اور فیملی لاؤنج دستیاب'
                    : 'Outdoor Garden · Family Lounge · Private Events'}
                </span>
              </div>
            </div>

            {bookings.length > 0 && (
              <div className="border-t border-[#3B140A]/10 pt-4">
                <p className="text-xs font-semibold text-[#5C3A2E]">
                  {language === 'ur' ? 'آپ کی حالیہ بکنگز' : 'Your Saved Reservations'}
                </p>
                <div className="mt-2 space-y-2">
                  {bookings.slice(0, 2).map((b) => (
                    <div
                      key={b.id}
                      className="flex items-center justify-between rounded-xl bg-[#EFECE6]/70 px-3 py-2 text-xs"
                    >
                      <span className="font-bold text-[#3B140A] tabular-nums">
                        #{b.id} · {b.date} · {b.timeSlot}
                      </span>
                      <span className="font-semibold text-[#9D3311]">{b.guests} guests</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleBook} className="lg:col-span-7 space-y-5">
            {/* Seating Zone Selector */}
            <div>
              <label className="block text-xs font-semibold text-[#5C3A2E] mb-2">
                {language === 'ur' ? 'بیٹھنے کی جگہ منتخب کریں' : 'Select Seating Zone'}
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {(['outdoor', 'family_indoor', 'private_lounge'] as const).map((zone) => (
                  <button
                    key={zone}
                    type="button"
                    onClick={() => setSeatingZone(zone)}
                    className={`rounded-xl px-3.5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                      seatingZone === zone
                        ? 'bg-[#3B140A] text-[#F4EFEA]'
                        : 'bg-[#F4EFEA] text-[#3B140A] hover:bg-[#EFECE6]'
                    }`}
                  >
                    {t.booking.zones[zone]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[#5C3A2E] mb-1.5">
                  {t.booking.guestName}
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Ali Raza"
                  className="w-full rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-4 py-2.5 text-sm text-[#3B140A] focus:border-[#9D3311] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C3A2E] mb-1.5">
                  {t.booking.phone}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="03XX-XXXXXXX"
                  dir="ltr"
                  className="w-full rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-4 py-2.5 text-sm text-[#3B140A] focus:border-[#9D3311] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-[#5C3A2E] mb-1.5">
                  <Calendar className="inline h-3.5 w-3.5 me-1" />
                  {t.booking.date}
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-3 py-2.5 text-sm text-[#3B140A] focus:border-[#9D3311] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C3A2E] mb-1.5">
                  {t.booking.timeSlot}
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-3 py-2.5 text-sm text-[#3B140A] focus:border-[#9D3311] focus:outline-none"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C3A2E] mb-1.5">
                  {t.booking.guests}
                </label>
                <input
                  type="number"
                  min={1}
                  max={24}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value) || 2)}
                  className="w-full rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-4 py-2.5 text-sm text-[#3B140A] tabular-nums focus:border-[#9D3311] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5C3A2E] mb-1.5">
                {t.booking.occasion}
              </label>
              <input
                type="text"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                placeholder={
                  language === 'ur'
                    ? 'مثلاً سالگرہ کی سجاوٹ یا فیملی ٹیبل'
                    : 'e.g., Birthday dinner, quiet corner table'
                }
                className="w-full rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-4 py-2.5 text-sm text-[#3B140A] focus:border-[#9D3311] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                className="rounded-full bg-[#9D3311] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#7E280C] cursor-pointer"
              >
                {t.booking.submit}
              </button>
              {latestBooking && (
                <a
                  href={buildWhatsAppBookingUrl(latestBooking)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1E7E34] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.booking.whatsappConfirm}</span>
                </a>
              )}
            </div>

            {latestBooking && (
              <div className="flex items-start gap-2.5 rounded-2xl bg-[#EFECE6] p-4 text-xs sm:text-sm text-[#3B140A]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1E7E34]" />
                <div>
                  <p className="font-bold">
                    {language === 'ur'
                      ? `ریزرویشن #${latestBooking.id} محفوظ ہو گئی`
                      : `Reservation #${latestBooking.id} Confirmed`}
                  </p>
                  <p className="text-[#5C3A2E]">
                    {latestBooking.date} · {latestBooking.timeSlot} · {latestBooking.guests} guests
                  </p>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
