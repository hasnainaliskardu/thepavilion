import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { usePavilion } from '../context/PavilionContext';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { language } = usePavilion();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-2 rounded-full border border-[#3B140A]/20 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#3B140A] transition hover:bg-[#3B140A] hover:text-[#F4EFEA] whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="h-3.5 w-3.5" />
        <span>{language === 'ur' ? 'ایپ انسٹال کریں' : 'Install App'}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-2 rounded-full border border-[#3B140A]/20 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#3B140A] transition hover:bg-[#3B140A] hover:text-[#F4EFEA] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Smartphone className="h-3.5 w-3.5" />
          <span>{language === 'ur' ? 'آئی فون پر انسٹال' : 'Install on iOS'}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-[#F4EFEA] p-6 text-[#3B140A] shadow-2xl border border-[#3B140A]/10">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold">
                  {language === 'ur' ? 'ہوم اسکرین پر شامل کریں' : 'Install on iPhone / iPad'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="rounded-full p-1.5 hover:bg-[#3B140A]/10 cursor-pointer"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#5C3A2E]">
                {language === 'ur'
                  ? '1. سفاری میں شیئر بٹن دبائیں۔ 2. "Add to Home Screen" منتخب کریں۔'
                  : '1. Tap the Share button in Safari toolbar. 2. Scroll down and tap Add to Home Screen.'}
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-full bg-[#9D3311] py-2.5 text-sm font-semibold text-[#F4EFEA] hover:bg-[#7E280C] transition cursor-pointer"
              >
                {language === 'ur' ? 'سمجھ گیا' : 'Got it'}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
