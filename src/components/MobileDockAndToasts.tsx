import React from 'react';
import { CalendarDays, Home, MapPin, ShieldCheck, UtensilsCrossed, WifiOff, X } from 'lucide-react';
import { usePavilion } from '../context/PavilionContext';
import { getCopy } from '../data/translations';
import { ActivePage } from '../types';

export const MobileDockAndToasts: React.FC = () => {
  const {
    language,
    activePage,
    navigateTo,
    isOnline,
    toasts,
    dismissToast,
  } = usePavilion();
  const t = getCopy(language);

  const tabs: { page: ActivePage; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { page: 'home', label: t.nav.home, icon: Home },
    { page: 'menu', label: t.nav.menu, icon: UtensilsCrossed },
    { page: 'daily', label: t.nav.daily, icon: CalendarDays },
    { page: 'track', label: t.nav.track, icon: MapPin },
    { page: 'profile', label: t.nav.profile, icon: ShieldCheck },
  ];

  return (
    <>
      {/* Offline Banner */}
      {!isOnline && (
        <div className="fixed bottom-16 start-4 sm:bottom-4 z-50 flex items-center gap-2 rounded-full bg-[#B45309] px-4 py-2 text-xs font-semibold text-white shadow-lg">
          <WifiOff className="h-3.5 w-3.5 shrink-0" />
          <span>{t.offline.banner}</span>
        </div>
      )}

      {/* Live Push Notification Toast Stack */}
      {toasts.length > 0 && (
        <div className="fixed top-20 end-4 z-50 flex w-72 sm:w-80 flex-col gap-2">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className="flex items-start justify-between gap-2 rounded-2xl bg-[#2C0E05] p-3.5 text-[#F4EFEA] shadow-xl ring-1 ring-white/15"
            >
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#F6B89A]">{toast.title}</p>
                <p className="mt-0.5 text-xs text-[#F4EFEA]/90">{toast.body}</p>
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="rounded-full p-1 text-[#D7B2A1] hover:text-white cursor-pointer"
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Compact Mobile Bottom Thumb Navigation (<= 56px height to honor 15% mobile sticky cap) */}
      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[#3B140A]/12 bg-[#F4EFEA]/95 backdrop-blur-md"
      >
        <div className="grid grid-cols-5 h-14">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activePage === tab.page;
            return (
              <button
                key={tab.page}
                type="button"
                onClick={() => navigateTo(tab.page)}
                className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition cursor-pointer ${
                  active ? 'text-[#9D3311]' : 'text-[#5C3A2E]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="truncate max-w-[60px]">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
