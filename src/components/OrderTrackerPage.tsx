import React from 'react';
import { Bell, Check, Clock, MessageCircle, PackageCheck, RefreshCw, Truck, Utensils } from 'lucide-react';
import { usePavilion } from '../context/PavilionContext';
import { getCopy } from '../data/translations';
import { OrderStage } from '../types';
import { buildWhatsAppOrderUrl } from '../utils/whatsapp';

const STAGES: { key: OrderStage; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'received', icon: Check },
  { key: 'preparing', icon: Utensils },
  { key: 'packing', icon: PackageCheck },
  { key: 'out_for_delivery', icon: Truck },
  { key: 'delivered', icon: Clock },
];

export const OrderTrackerPage: React.FC = () => {
  const {
    language,
    orders,
    activeOrder,
    advanceOrderStage,
    enablePushNotifications,
    pushPermission,
    navigateTo,
  } = usePavilion();
  const t = getCopy(language);

  return (
    <section className="min-h-[75vh] bg-[#F4EFEA] pavilion-dot-pattern py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#9D3311]">
              {language === 'ur' ? 'کچن سے دسترخوان تک' : 'CBG Sports Complex Kitchen Feed'}
            </p>
            <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold text-[#3B140A]">
              {t.tracker.title}
            </h1>
            <p className="mt-2 text-sm text-[#5C3A2E]">{t.tracker.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={enablePushNotifications}
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#3B140A]/20 bg-white px-4 py-2 text-xs font-semibold text-[#3B140A] hover:bg-[#3B140A] hover:text-white transition cursor-pointer"
          >
            <Bell className="h-4 w-4 text-[#9D3311]" />
            <span>
              {pushPermission === 'granted'
                ? language === 'ur'
                  ? 'لائیو الرٹس فعال ہیں'
                  : 'Push Notifications Active'
                : language === 'ur'
                ? 'لائیو پش الرٹس آن کریں'
                : 'Enable Live Push Alerts'}
            </span>
          </button>
        </div>

        {!activeOrder ? (
          <div className="mt-10 rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-[#3B140A]/10">
            <h2 className="font-display text-2xl font-bold text-[#3B140A]">
              {language === 'ur' ? 'ابھی کوئی فعال آرڈر نہیں' : 'No Active Orders Yet'}
            </h2>
            <p className="mt-2 text-sm text-[#5C3A2E]">
              {language === 'ur'
                ? 'مینیو سے اپنا آرڈر منتخب کریں تاکہ آپ اسے براہِ راست ٹریک کر سکیں۔'
                : 'Place an order from our menu to track kitchen preparation and delivery live.'}
            </p>
            <button
              type="button"
              onClick={() => navigateTo('menu')}
              className="mt-6 rounded-full bg-[#9D3311] px-6 py-3 text-sm font-semibold text-white hover:bg-[#7E280C] transition cursor-pointer"
            >
              {language === 'ur' ? 'مینیو دیکھیں' : 'Browse Menu'}
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-8">
            {/* Active Order Card */}
            <div className="rounded-[2rem] bg-white p-6 sm:p-8 shadow-sm ring-1 ring-[#3B140A]/10">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#3B140A]/10 pb-5">
                <div>
                  <span className="text-xs font-semibold text-[#9D3311] tabular-nums">
                    Order #{activeOrder.id} · {activeOrder.orderType.toUpperCase()}
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-[#3B140A]">
                    {t.tracker.stages[activeOrder.stage]}
                  </h2>
                </div>

                <div className="text-end">
                  <p className="text-xs text-[#5C3A2E]">
                    {language === 'ur' ? 'تخمینی وقت' : 'Estimated Arrival'}
                  </p>
                  <p className="font-display text-2xl font-extrabold text-[#9D3311] tabular-nums">
                    {activeOrder.stage === 'delivered'
                      ? language === 'ur'
                        ? 'مکمل'
                        : 'Completed'
                      : `${activeOrder.estimatedMinutes} mins`}
                  </p>
                </div>
              </div>

              {/* 5-Step Progress Timeline */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-5">
                {STAGES.map((stageObj, idx) => {
                  const activeIdx = STAGES.findIndex((s) => s.key === activeOrder.stage);
                  const done = idx <= activeIdx;
                  const current = idx === activeIdx;
                  const Icon = stageObj.icon;

                  return (
                    <div
                      key={stageObj.key}
                      className={`rounded-2xl p-4 transition ${
                        current
                          ? 'bg-[#9D3311] text-white shadow-md'
                          : done
                          ? 'bg-[#EFECE6] text-[#3B140A]'
                          : 'bg-[#F4EFEA]/60 text-[#8C6A5D]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <p className="mt-3 text-xs font-bold leading-snug">
                        {t.tracker.stages[stageObj.key]}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Interactive Demo / Live Controls + WhatsApp Support */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#3B140A]/10 pt-5">
                <div className="text-xs sm:text-sm text-[#5C3A2E]">
                  <span>{activeOrder.customerName}</span>
                  <span className="mx-2">·</span>
                  <span className="font-semibold text-[#3B140A] tabular-nums">
                    Rs. {activeOrder.totalPkr.toLocaleString()} ({activeOrder.paymentMethod.toUpperCase()})
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {activeOrder.stage !== 'delivered' && (
                    <button
                      type="button"
                      onClick={() => advanceOrderStage(activeOrder.id)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#3B140A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9D3311] transition cursor-pointer"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      <span>{t.tracker.advanceDemo}</span>
                    </button>
                  )}
                  <a
                    href={buildWhatsAppOrderUrl(activeOrder)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1E7E34] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp Receipt</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Order History Summary */}
            {orders.length > 1 && (
              <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-[#3B140A]/10">
                <h3 className="font-display text-lg font-bold text-[#3B140A]">
                  {language === 'ur' ? 'پچھلے آرڈرز' : 'Recent Orders'}
                </h3>
                <div className="mt-4 divide-y divide-[#3B140A]/10">
                  {orders.slice(1).map((o) => (
                    <div key={o.id} className="flex items-center justify-between py-3 text-sm">
                      <div>
                        <span className="font-bold text-[#3B140A] tabular-nums">#{o.id}</span>
                        <span className="mx-2 text-[#8C6A5D]">·</span>
                        <span className="text-[#5C3A2E]">
                          {o.items.map((i) => `${i.quantity}x ${i.item.name[language]}`).join(', ')}
                        </span>
                      </div>
                      <span className="font-bold text-[#9D3311] tabular-nums">
                        Rs. {o.totalPkr.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
