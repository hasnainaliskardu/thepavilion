import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download, Printer, QrCode, X } from 'lucide-react';
import { usePavilion } from '../context/PavilionContext';
import { CAFE_INFO } from '../data/cafeData';
import { playMenuClick } from '../utils/soundEffects';
import { PavilionLogo } from './PavilionLogo';

interface MenuQRModalProps {
  open: boolean;
  onClose: () => void;
}

export const MenuQRModal: React.FC<MenuQRModalProps> = ({ open, onClose }) => {
  const { language } = usePavilion();
  const [targetType, setTargetType] = useState<'menu' | 'daily' | 'table'>('menu');
  const [tableNumber, setTableNumber] = useState('01');
  const [baseUrl, setBaseUrl] = useState(() =>
    typeof window !== 'undefined' ? window.location.origin : 'https://thepavilioncafe.vercel.app'
  );
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const computedUrl =
    targetType === 'daily'
      ? `${baseUrl.replace(/\/$/, '')}/?view=daily`
      : targetType === 'table'
      ? `${baseUrl.replace(/\/$/, '')}/?view=menu&table=${tableNumber}`
      : `${baseUrl.replace(/\/$/, '')}/?view=menu`;

  useEffect(() => {
    if (!open) return;
    let active = true;
    QRCode.toDataURL(computedUrl, {
      width: 520,
      margin: 2,
      color: {
        dark: '#2C0E05',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [computedUrl, open]);

  if (!open) return null;

  const handleDownloadPoster = async () => {
    playMenuClick();
    if (!qrDataUrl) return;
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 1220;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Warm ivory poster canvas
    ctx.fillStyle = '#F4EFEA';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Top terracotta band
    ctx.fillStyle = '#9D3311';
    ctx.fillRect(0, 0, canvas.width, 190);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 54px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('THE PAVILION CAFE', 450, 95);

    ctx.font = '26px sans-serif';
    ctx.fillStyle = '#F9D5C4';
    ctx.fillText('Phase II Cantt, Gujranwala · 4:30 PM – 1:00 AM', 450, 148);

    // Title
    ctx.fillStyle = '#3B140A';
    ctx.font = 'bold 42px Georgia, serif';
    const heading =
      targetType === 'table'
        ? `Table ${tableNumber} — Scan for Live Menu`
        : targetType === 'daily'
        ? "Scan for Today's Daily Menu"
        : 'Scan to View Digital Menu & Order';
    ctx.fillText(heading, 450, 285);

    // Draw QR inside clean white card
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(190, 340, 520, 520);
    ctx.strokeStyle = '#3B140A';
    ctx.lineWidth = 4;
    ctx.strokeRect(190, 340, 520, 520);

    const qrImg = new Image();
    qrImg.src = qrDataUrl;
    await new Promise<void>((resolve) => {
      qrImg.onload = () => resolve();
      qrImg.onerror = () => resolve();
    });
    ctx.drawImage(qrImg, 215, 365, 470, 470);

    // Footer details
    ctx.fillStyle = '#5C3A2E';
    ctx.font = '24px sans-serif';
    ctx.fillText('Burgers · Shahi Biryani · Loaded Fries · Shakes & Coffee', 450, 945);

    ctx.fillStyle = '#9D3311';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText(`WhatsApp Orders: ${CAFE_INFO.whatsappDisplay}`, 450, 1020);

    ctx.fillStyle = '#3B140A';
    ctx.font = '22px sans-serif';
    ctx.fillText('CBG Sports Complex, opposite Muhammadi Masjid, DOHS Phase 2', 450, 1085);

    const link = document.createElement('a');
    link.download = `pavilion-cafe-menu-qr-${targetType === 'table' ? `table-${tableNumber}` : targetType}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handlePrint = () => {
    playMenuClick();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs print:static print:bg-white print:p-0">
      <div className="w-full max-w-2xl overflow-hidden rounded-[2rem] bg-[#F4EFEA] text-[#3B140A] shadow-2xl ring-1 ring-[#3B140A]/15 print:shadow-none print:ring-0">
        {/* Modal Header (hidden when printing) */}
        <div className="flex items-center justify-between border-b border-[#3B140A]/10 bg-white px-6 py-4 print:hidden">
          <div className="flex items-center gap-2.5">
            <QrCode className="h-5 w-5 text-[#9D3311]" />
            <h2 className="font-display text-lg sm:text-xl font-extrabold">
              {language === 'ur' ? 'پرنٹ ایبل مینیو QR کوڈ' : 'Printable Cafe Menu QR Studio'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              playMenuClick();
              onClose();
            }}
            className="rounded-full p-2 hover:bg-[#3B140A]/10 cursor-pointer"
            aria-label="Close QR studio"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-12 print:block">
          {/* Configuration Controls (hidden on print) */}
          <div className="space-y-4 md:col-span-6 print:hidden">
            <div>
              <label className="block text-xs font-semibold text-[#5C3A2E] mb-2">
                {language === 'ur' ? 'QR لنک منتخب کریں' : 'QR Destination'}
              </label>
              <div className="grid grid-cols-1 gap-2">
                {(
                  [
                    { id: 'menu', label: language === 'ur' ? 'مکمل ڈیجیٹل مینیو' : 'Full Cafe Menu' },
                    { id: 'daily', label: language === 'ur' ? 'آج کا ڈیلی اسپیشل' : "Today's Daily Menu" },
                    { id: 'table', label: language === 'ur' ? 'ٹیبل اسٹینڈی QR' : 'Table-Specific Standee' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      playMenuClick();
                      setTargetType(opt.id);
                    }}
                    className={`rounded-xl px-4 py-2.5 text-start text-xs font-semibold transition cursor-pointer ${
                      targetType === opt.id
                        ? 'bg-[#3B140A] text-white'
                        : 'bg-white text-[#3B140A] ring-1 ring-[#3B140A]/12 hover:bg-[#EFECE6]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {targetType === 'table' && (
              <div>
                <label className="block text-xs font-semibold text-[#5C3A2E] mb-1">
                  {language === 'ur' ? 'ٹیبل نمبر' : 'Table Number'}
                </label>
                <select
                  value={tableNumber}
                  onChange={(e) => {
                    playMenuClick();
                    setTableNumber(e.target.value);
                  }}
                  className="w-full rounded-xl border border-[#3B140A]/15 bg-white px-3.5 py-2.5 text-sm font-semibold focus:border-[#9D3311] focus:outline-none"
                >
                  {Array.from({ length: 12 }).map((_, idx) => {
                    const num = String(idx + 1).padStart(2, '0');
                    return (
                      <option key={num} value={num}>
                        Table {num} {idx < 6 ? '(Outdoor Garden)' : '(Family Lounge)'}
                      </option>
                    );
                  })}
                </select>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#5C3A2E] mb-1">
                {language === 'ur' ? 'ویب سائٹ لنک (Vercel URL)' : 'Website Domain URL'}
              </label>
              <input
                type="url"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                dir="ltr"
                className="w-full rounded-xl border border-[#3B140A]/15 bg-white px-3.5 py-2 text-xs text-[#3B140A] focus:border-[#9D3311] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleDownloadPoster}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#9D3311] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#7E280C] transition cursor-pointer whitespace-nowrap"
              >
                <Download className="h-4 w-4" />
                <span>{language === 'ur' ? 'پوسٹر ڈاؤن لوڈ' : 'Download PNG'}</span>
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#3B140A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#5C2515] transition cursor-pointer whitespace-nowrap"
              >
                <Printer className="h-4 w-4" />
                <span>{language === 'ur' ? 'پرنٹ کریں' : 'Print Standee'}</span>
              </button>
            </div>
          </div>

          {/* Printable Luxury Table Standee Preview */}
          <div className="md:col-span-6 flex justify-center">
            <div className="w-full max-w-[290px] overflow-hidden rounded-3xl bg-white p-5 text-center shadow-lg ring-1 ring-[#3B140A]/15 print:max-w-sm print:mx-auto print:border-2 print:border-[#3B140A]">
              <div className="flex justify-center">
                <PavilionLogo variant="dark" className="h-14 w-14" />
              </div>
              <p className="mt-1 font-display text-lg font-extrabold text-[#3B140A]">
                {CAFE_INFO.name}
              </p>
              <p className="text-[11px] font-semibold text-[#9D3311]">
                {targetType === 'table'
                  ? `TABLE ${tableNumber} · SCAN TO ORDER`
                  : targetType === 'daily'
                  ? "TODAY'S CHEF MENU"
                  : 'SCAN FOR DIGITAL MENU'}
              </p>

              <div className="my-4 flex justify-center rounded-2xl bg-[#F4EFEA] p-3">
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt="The Pavilion Cafe Menu QR Code"
                    className="h-44 w-44 rounded-lg bg-white p-1.5"
                  />
                ) : (
                  <div className="h-44 w-44 animate-pulse rounded-lg bg-[#EFECE6]" />
                )}
              </div>

              <p className="text-[11px] font-semibold text-[#3B140A] tabular-nums" dir="ltr">
                WhatsApp: {CAFE_INFO.whatsappDisplay}
              </p>
              <p className="mt-0.5 text-[10px] text-[#5C3A2E]">
                CBG Sports Complex · Phase II Cantt, Gujranwala
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
