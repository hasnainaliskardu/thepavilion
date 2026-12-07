import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

interface AnimatedCoffeeVisualProps {
  src: string;
  alt: string;
  variant?: 'hero' | 'story' | 'reviews';
  className?: string;
}

// Living GIF-like coffee showcase with continuous aroma/bean/shimmer motion + scroll-reactive parallax & tilt
export const AnimatedCoffeeVisual: React.FC<AnimatedCoffeeVisualProps> = ({
  src,
  alt,
  variant = 'hero',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.6,
  });

  // Scroll-linked motion: cup floats, tilts gently, and zooms slightly as user scrolls past
  const scrollY = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    variant === 'hero' ? [18, -12, -32] : [26, 0, -26]
  );
  const scrollRotate = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    variant === 'story' ? [-5, 0, 5] : [4, 0, -4]
  );
  const scrollScale = useTransform(smoothProgress, [0, 0.5, 1], [0.96, 1.03, 0.97]);
  const beanFloatTop = useTransform(smoothProgress, [0, 1], [16, -24]);
  const beanFloatBottom = useTransform(smoothProgress, [0, 1], [-14, 22]);

  return (
    <div ref={containerRef} className={`relative select-none ${className}`}>
      {/* Scroll-reactive outer wrapper */}
      <motion.div
        style={{
          y: scrollY,
          rotate: scrollRotate,
          scale: scrollScale,
        }}
        className="relative"
      >
        {/* Continuous GIF-like organic levitation loop */}
        <motion.div
          animate={{
            y: [0, -8, 0, 5, 0],
            rotate: [0, 1.1, 0, -1.1, 0],
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="relative overflow-hidden rounded-[2.25rem] shadow-2xl ring-1 ring-[#3B140A]/15"
        >
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            className="aspect-[3/4] w-full object-cover"
          />

          {/* Continuous animated specular espresso shimmer sweep (GIF-like liquid light) */}
          <motion.div
            aria-hidden="true"
            animate={{
              x: ['-120%', '140%'],
              opacity: [0, 0.32, 0],
            }}
            transition={{
              duration: 4.2,
              repeat: Infinity,
              repeatDelay: 1.6,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
          />

          {/* Rising aromatic steam / mist wisps */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-6 flex justify-center gap-5">
            {[0, 1, 2].map((wisp) => (
              <motion.span
                key={wisp}
                animate={{
                  y: [16, -34],
                  opacity: [0, 0.55, 0],
                  scale: [0.85, 1.35],
                }}
                transition={{
                  duration: 3.1 + wisp * 0.5,
                  repeat: Infinity,
                  delay: wisp * 0.85,
                  ease: 'easeOut',
                }}
                className="h-8 w-3 rounded-full bg-white/35 blur-md"
              />
            ))}
          </div>
        </motion.div>

        {/* Orbiting animated coffee beans (reacts to both scroll & loop) */}
        <motion.svg
          aria-hidden="true"
          style={{ y: beanFloatTop }}
          animate={{ rotate: [0, 18, -12, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          viewBox="0 0 40 28"
          className="pointer-events-none absolute -top-4 -end-3 h-7 w-9 drop-shadow-md"
        >
          <ellipse cx="20" cy="14" rx="16" ry="10" fill="#4A1C0E" />
          <path
            d="M7 14 C 14 10, 26 18, 33 14"
            stroke="#9D3311"
            strokeWidth="2.2"
            fill="none"
            strokeLinecap="round"
          />
        </motion.svg>

        <motion.svg
          aria-hidden="true"
          style={{ y: beanFloatBottom }}
          animate={{ rotate: [12, -16, 12] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
          viewBox="0 0 40 28"
          className="pointer-events-none absolute -bottom-3 -start-3 h-6 w-8 drop-shadow-md"
        >
          <ellipse cx="20" cy="14" rx="15" ry="9" fill="#3B140A" />
          <path
            d="M8 14 C 15 18, 25 10, 32 14"
            stroke="#D97B48"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </motion.svg>
      </motion.div>
    </div>
  );
};
