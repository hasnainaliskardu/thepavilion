import React, { useEffect, useState } from 'react';
import { Bell, Lock, RotateCcw, ShieldCheck, Trash2, WifiOff } from 'lucide-react';
import { usePavilion } from '../context/PavilionContext';
import { getCopy } from '../data/translations';

export const ProfileVaultPage: React.FC = () => {
  const {
    language,
    profile,
    saveProfile,
    clearVault,
    orders,
    bookings,
    reorderPastOrder,
    offlineQueue,
    isOnline,
    enablePushNotifications,
    pushPermission,
  } = usePavilion();
  const t = getCopy(language);

  const [fullName, setFullName] = useState(profile.fullName);
  const [phone, setPhone] = useState(profile.phone);
  const [defaultAddress, setDefaultAddress] = useState(profile.defaultAddress);
  const [savedWalletPhone, setSavedWalletPhone] = useState(profile.savedWalletPhone);
  const [spicePreference, setSpicePreference] = useState(profile.spicePreference);
  const [seatingPreference, setSeatingPreference] = useState(profile.seatingPreference);

  useEffect(() => {
    setFullName(profile.fullName);
    setPhone(profile.phone);
    setDefaultAddress(profile.defaultAddress);
    setSavedWalletPhone(profile.savedWalletPhone);
    setSpicePreference(profile.spicePreference);
    setSeatingPreference(profile.seatingPreference);
  }, [profile]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveProfile({
      fullName,
      phone,
      defaultAddress,
      savedWalletPhone,
      spicePreference,
      seatingPreference,
    });
  };

  return (
    <section className="min-h-[75vh] bg-[#F4EFEA] pavilion-dot-pattern py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E7E34]">
              <Lock className="h-3.5 w-3.5" />
              <span>AES-256-GCM End-to-End Encrypted · {profile.encryptionFingerprint}</span>
            </p>
            <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold text-[#3B140A]">
              {t.profile.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#5C3A2E]">{t.profile.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={clearVault}
            className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#9D3311]/30 bg-white px-4 py-2 text-xs font-semibold text-[#9D3311] hover:bg-[#9D3311] hover:text-white transition cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>{language === 'ur' ? 'مقامی والٹ صاف کریں' : 'Wipe Local Vault'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Profile Preferences Form */}
          <form
            onSubmit={handleSave}
            className="lg:col-span-6 space-y-4 rounded-[2rem] bg-white p-6 sm:p-8 shadow-sm ring-1 ring-[#3B140A]/10"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-[#3B140A]">
                {language === 'ur' ? 'ذاتی معلومات اور ترجیحات' : 'Saved Guest Details'}
              </h2>
              <ShieldCheck className="h-5 w-5 text-[#1E7E34]" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5C3A2E] mb-1">
                {language === 'ur' ? 'مکمل نام' : 'Full Name'}
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Hamza Tariq"
                className="w-full rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-3.5 py-2.5 text-sm focus:border-[#9D3311] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[#5C3A2E] mb-1">
                  {language === 'ur' ? 'فون نمبر' : 'Phone / WhatsApp'}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="03XX-XXXXXXX"
                  dir="ltr"
                  className="w-full rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-3.5 py-2.5 text-sm focus:border-[#9D3311] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5C3A2E] mb-1">
                  {language === 'ur' ? 'محفوظ والٹ نمبر' : 'JazzCash / Easypaisa'}
                </label>
                <input
                  type="tel"
                  value={savedWalletPhone}
                  onChange={(e) => setSavedWalletPhone(e.target.value)}
                  placeholder="03XX-XXXXXXX"
                  dir="ltr"
                  className="w-full rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-3.5 py-2.5 text-sm focus:border-[#9D3311] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5C3A2E] mb-1">
                {language === 'ur' ? 'ڈیفالٹ ڈیلیوری پتہ' : 'Default Delivery Address'}
              </label>
              <input
                type="text"
                value={defaultAddress}
                onChange={(e) => setDefaultAddress(e.target.value)}
                className="w-full rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-3.5 py-2.5 text-sm focus:border-[#9D3311] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[#5C3A2E] mb-1">
                  {language === 'ur' ? 'مرچ مصالحہ کی ترجیح' : 'Spice Level'}
                </label>
                <select
                  value={spicePreference}
                  onChange={(e) =>
                    setSpicePreference(e.target.value as 'mild' | 'medium' | 'fiery')
                  }
                  className="w-full rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-3.5 py-2.5 text-sm focus:border-[#9D3311] focus:outline-none"
                >
                  <option value="mild">Mild</option>
                  <option value="medium">Medium Classic</option>
                  <option value="fiery">Fiery Spice</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5C3A2E] mb-1">
                  {language === 'ur' ? 'پسندیدہ نشست' : 'Preferred Seating'}
                </label>
                <select
                  value={seatingPreference}
                  onChange={(e) =>
                    setSeatingPreference(
                      e.target.value as 'outdoor' | 'family_indoor' | 'private_lounge'
                    )
                  }
                  className="w-full rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-3.5 py-2.5 text-sm focus:border-[#9D3311] focus:outline-none"
                >
                  <option value="outdoor">Outdoor Garden</option>
                  <option value="family_indoor">Family Indoor Lounge</option>
                  <option value="private_lounge">Private Celebration Table</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                className="rounded-full bg-[#9D3311] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#7E280C] transition cursor-pointer"
              >
                {t.profile.saveBtn}
              </button>
              <button
                type="button"
                onClick={enablePushNotifications}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#3B140A]/20 px-4 py-2 text-xs font-semibold text-[#3B140A] hover:bg-[#EFECE6] cursor-pointer"
              >
                <Bell className="h-3.5 w-3.5 text-[#9D3311]" />
                <span>{pushPermission === 'granted' ? 'Alerts Enabled' : 'Enable Push'}</span>
              </button>
            </div>
          </form>

          {/* Encrypted History & Offline Sync Queue */}
          <div className="lg:col-span-6 space-y-6">
            {/* Offline Sync Status */}
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-[#3B140A]/10">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-[#3B140A]">
                  {language === 'ur' ? 'آف لائن ڈیٹا سنک' : 'Offline Synchronization'}
                </h2>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                    isOnline ? 'text-[#1E7E34]' : 'text-[#B45309]'
                  }`}
                >
                  {!isOnline && <WifiOff className="h-3.5 w-3.5" />}
                  {isOnline ? 'Connected & Synced' : `Offline (${offlineQueue.length} queued)`}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[#5C3A2E]">
                {offlineQueue.length === 0
                  ? language === 'ur'
                    ? 'تمام آرڈرز اور بکنگز مکمل طور پر محفوظ اور سنک ہیں۔'
                    : 'All encrypted orders, reservations, and reviews are synchronized.'
                  : `${offlineQueue.length} item(s) waiting for connection to sync automatically.`}
              </p>
            </div>

            {/* Order History with 1-click Reorder */}
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-[#3B140A]/10">
              <h2 className="font-display text-lg font-bold text-[#3B140A]">
                {language === 'ur' ? 'آرڈر ہسٹری' : 'Encrypted Order History'}
              </h2>
              {orders.length === 0 ? (
                <p className="mt-3 text-xs text-[#5C3A2E]">
                  {language === 'ur' ? 'ابھی تک کوئی آرڈر محفوظ نہیں۔' : 'No saved orders yet.'}
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {orders.slice(0, 4).map((o) => (
                    <div
                      key={o.id}
                      className="flex items-center justify-between gap-3 rounded-2xl bg-[#F4EFEA]/70 p-3.5"
                    >
                      <div>
                        <p className="text-xs font-bold text-[#3B140A] tabular-nums">
                          #{o.id} · Rs. {o.totalPkr.toLocaleString()}
                        </p>
                        <p className="text-xs text-[#5C3A2E] line-clamp-1">
                          {o.items.map((i) => `${i.quantity}x ${i.item.name[language]}`).join(', ')}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => reorderPastOrder(o)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#3B140A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#9D3311] shrink-0 cursor-pointer"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>{language === 'ur' ? 'دوبارہ آرڈر' : 'Reorder'}</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Saved Bookings */}
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-[#3B140A]/10">
              <h2 className="font-display text-lg font-bold text-[#3B140A]">
                {language === 'ur' ? 'ٹیبل ریزرویشن ہسٹری' : 'Saved Table Reservations'}
              </h2>
              {bookings.length === 0 ? (
                <p className="mt-3 text-xs text-[#5C3A2E]">
                  {language === 'ur' ? 'ابھی تک کوئی ٹیبل بکنگ نہیں۔' : 'No reservations recorded yet.'}
                </p>
              ) : (
                <div className="mt-4 space-y-2.5">
                  {bookings.slice(0, 3).map((b) => (
                    <div
                      key={b.id}
                      className="flex items-center justify-between rounded-2xl bg-[#F4EFEA]/70 px-3.5 py-2.5 text-xs"
                    >
                      <span className="font-bold text-[#3B140A] tabular-nums">
                        #{b.id} · {b.date} ({b.timeSlot})
                      </span>
                      <span className="font-semibold text-[#9D3311]">{b.guests} guests</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
