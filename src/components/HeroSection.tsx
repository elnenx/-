import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowDownLeft, Sparkles } from 'lucide-react';
import { IMAGES } from '../data/catalog';
import { HeroDesertMotion } from './DesertMotionBackdrop';
import { DesertDunesTransition, SaduPatternOverlay } from './SaduMotifs';

interface HeroSectionProps {
  onOpenCustomOrder: () => void;
}

const HEADLINE_WORDS = ['غيّر', 'شكل', 'بيتك..', 'بلمسة', 'بدوية', 'مودرن'];

export function HeroSection({ onOpenCustomOrder }: HeroSectionProps) {
  const triptychWrapRef = useRef<HTMLDivElement>(null);
  const triptychCardRef = useRef<HTMLDivElement>(null);

  // Subtle 60fps scroll parallax via direct DOM transform (no React state at 60Hz)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!triptychWrapRef.current) return;
        const y = Math.min(window.scrollY, 500);
        triptychWrapRef.current.style.transform = `translate3d(0, ${y * 0.08}px, 0)`;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = triptychCardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = nx * 12;
    const rotateX = -ny * 10;
    el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 0)`;
  };

  const handlePointerLeave = () => {
    const el = triptychCardRef.current;
    if (!el) return;
    el.style.transform =
      'perspective(1000px) rotateX(2deg) rotateY(0deg) translate3d(0, 0, 0)';
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#0F1E36] pt-6 sm:pt-10 lg:pt-12 text-white"
    >
      <SaduPatternOverlay opacityClass="opacity-[0.06]" color="#F3E5AB" />
      <HeroDesertMotion />

      {/* Warm desert horizon ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[520px] -translate-x-1/2 rounded-full bg-[#FF6B2C]/14 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10 pb-8 sm:pb-12">
          {/* Text & CTAs Column */}
          <div className="lg:col-span-6 text-center lg:text-right flex flex-col items-center lg:items-start">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mb-3 text-xs sm:text-sm font-bold text-[#F3E5AB] tracking-wide"
            >
              تراث سيناء والصحراء المصرية · برؤية فنية معاصرة
            </motion.p>

            {/* Split-text staggered word-by-word reveal */}
            <h1 className="text-balance text-[2rem] leading-[1.22] sm:text-5xl sm:leading-[1.18] lg:text-[3.35rem] font-black tracking-tight text-white">
              {HEADLINE_WORDS.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className="inline-block overflow-hidden align-bottom ml-2 sm:ml-2.5"
                >
                  <motion.span
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.58,
                      delay: 0.06 * idx,
                      ease: [0.34, 1.56, 0.64, 1],
                    }}
                    className={`inline-block ${
                      idx >= 4 ? 'text-[#FF6B2C]' : 'text-white'
                    }`}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-xl text-sm sm:text-base font-semibold leading-relaxed text-[#FAF6EE]/85"
            >
              طباعة كانفاس أصلية • معاينة قبل الاستلام • توصيل لكل محافظات مصر
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 flex w-full sm:w-auto flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <a
                href="#catalog"
                className="cta-shimmer relative overflow-hidden inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-[#FF6B2C] to-[#FFA500] px-7 py-3.5 text-base font-extrabold text-white shadow-lg shadow-[#FF6B2C]/30 hover:brightness-105 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
              >
                <span>اختار تابلوهك دلوقتي</span>
                <ArrowDownLeft className="w-5 h-5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenCustomOrder}
                className="ios-glass-light inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm sm:text-base font-bold text-[#FAF6EE] hover:bg-white/20 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-4 h-4 text-[#F3E5AB]" aria-hidden="true" />
                <span>اطلب مقاس أو تصميم خاص</span>
              </button>
            </motion.div>
          </div>

          {/* 3D Perspective Floating Triptych Showcase */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
              ref={triptychWrapRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="relative mx-auto max-w-[480px] lg:max-w-none select-none touch-pan-y"
            >
              {/* Warm wall backdrop vignette inside navy stage */}
              <div className="relative rounded-3xl bg-gradient-to-b from-[#FAF6EE] via-[#F4EBD7] to-[#E6D7B7] px-4 pt-6 pb-4 sm:px-7 sm:pt-8 sm:pb-5 shadow-2xl border border-white/15">
                {/* Ambient wall spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 h-28 bg-gradient-to-b from-white/70 to-transparent"
                />

                {/* 3D Floating Triptych Panels */}
                <div
                  ref={triptychCardRef}
                  style={{
                    transform:
                      'perspective(1000px) rotateX(2deg) rotateY(0deg) translate3d(0, 0, 0)',
                    transition: 'transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1)',
                    transformStyle: 'preserve-3d',
                  }}
                  className="relative z-10 grid grid-cols-3 gap-2.5 sm:gap-3.5 px-1 sm:px-4"
                >
                  {[
                    { leftPct: '-48%', delay: 0 },
                    { leftPct: '-144%', delay: 0.08 },
                    { leftPct: '-240%', delay: 0.16 },
                  ].map((panel, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: [0, -7, 0] }}
                      transition={{
                        opacity: { duration: 0.55, delay: 0.22 + panel.delay },
                        y: {
                          duration: 4.2 + idx * 0.5,
                          delay: 0.7 + idx * 0.35,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        },
                      }}
                      whileHover={{ y: -10, scale: 1.03 }}
                      className="relative aspect-[3/4] overflow-hidden rounded-[6px] border-[5px] sm:border-[7px] border-[#C59B6D] bg-[#E8DCC4] shadow-[0_18px_28px_-10px_rgba(15,30,54,0.45)]"
                    >
                      <img
                        src={IMAGES.sinaiDunes}
                        alt={`لوحة كثبان سيناء - قطعة ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        style={{ left: panel.leftPct }}
                        className="absolute top-[-12%] h-[124%] w-[385%] max-w-none object-cover"
                      />
                      {/* Inner frame bevel */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/15"
                      />
                    </motion.div>
                  ))}
                </div>

                {/* Minimalist Warm Modern Sofa Silhouette beneath Triptych */}
                <div className="relative z-10 mt-6 sm:mt-8 mx-auto max-w-[92%]">
                  {/* Sofa Backrest */}
                  <div className="mx-auto h-9 sm:h-12 w-[92%] rounded-t-2xl bg-gradient-to-b from-[#3A4A63] to-[#27364C] shadow-inner flex justify-center gap-1.5 px-2 pt-2">
                    <div className="flex-1 rounded-t-xl bg-white/5" />
                    <div className="flex-1 rounded-t-xl bg-white/5" />
                    <div className="flex-1 rounded-t-xl bg-white/5" />
                  </div>
                  {/* Sofa Seat & Cushions + Terracotta Throw Pillow */}
                  <div className="relative h-7 sm:h-9 w-full rounded-xl bg-gradient-to-b from-[#2E3E56] to-[#1D2A3D] shadow-[0_12px_20px_-6px_rgba(15,30,54,0.42)] flex items-center justify-between px-3">
                    <div className="h-5 sm:h-6 w-6 sm:w-8 -mt-4 rounded-lg bg-[#FF6B2C] rotate-[-8deg] shadow-md" />
                    <div className="h-5 sm:h-6 w-6 sm:w-8 -mt-4 rounded-lg bg-[#F3E5AB] rotate-[7deg] shadow-md" />
                  </div>
                  {/* Wooden Sofa Legs */}
                  <div className="flex justify-between px-5">
                    <div className="h-2.5 w-2 rounded-b bg-[#A67C52]" />
                    <div className="h-2.5 w-2 rounded-b bg-[#A67C52]" />
                  </div>
                </div>

                {/* Clean subtle caption row */}
                <div className="mt-3 flex items-center justify-between text-[11px] sm:text-xs font-bold text-[#0F1E36]/75 px-1">
                  <span>طقم كثبان سيناء · 3 قطع جامبو</span>
                  <span className="tabular-nums text-[#FF6B2C]">خصم 20%</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Layered Animated SVG Dunes transitioning into Vanilla section */}
      <DesertDunesTransition />
    </section>
  );
}
