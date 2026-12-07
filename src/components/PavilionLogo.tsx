import React, { useEffect, useState } from 'react';
import { CAFE_INFO } from '../data/cafeData';

interface PavilionLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
  alt?: string;
}

const processedCache: Record<string, string> = {};

export const PavilionLogo: React.FC<PavilionLogoProps> = ({
  variant = 'dark',
  className = 'h-11 w-auto',
  alt = 'The Pavilion Cafe Logo',
}) => {
  const [transparentSrc, setTransparentSrc] = useState<string | null>(
    processedCache[variant] ?? null
  );

  useEffect(() => {
    if (processedCache[variant]) {
      setTransparentSrc(processedCache[variant]);
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = CAFE_INFO.logoSrc;

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 200;
        canvas.height = img.naturalHeight || 200;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;

          // Smoothly remove white & near-white JPEG backdrop to create crisp transparency
          if (lum > 240 && Math.abs(r - g) < 18 && Math.abs(g - b) < 18) {
            data[i + 3] = 0;
          } else if (lum > 210 && Math.abs(r - g) < 22 && Math.abs(g - b) < 22) {
            const alpha = Math.max(0, Math.min(255, Math.round(((242 - lum) / 32) * 255)));
            data[i + 3] = alpha;
          }

          // For dark footer / espresso surfaces, brighten dark lettering into warm ivory
          if (variant === 'light' && data[i + 3] > 10) {
            const isDarkInk = r < 90 && g < 90 && b < 90;
            if (isDarkInk) {
              data[i] = 244;
              data[i + 1] = 239;
              data[i + 2] = 234;
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);
        const dataUrl = canvas.toDataURL('image/png');
        processedCache[variant] = dataUrl;
        if (!cancelled) {
          setTransparentSrc(dataUrl);
        }
      } catch {
        // Keep CSS blend fallback if canvas read fails
      }
    };

    return () => {
      cancelled = true;
    };
  }, [variant]);

  return (
    <img
      src={transparentSrc || CAFE_INFO.logoSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      className={`${className} object-contain select-none ${
        !transparentSrc && variant === 'dark' ? 'mix-blend-multiply' : ''
      }`}
    />
  );
};
