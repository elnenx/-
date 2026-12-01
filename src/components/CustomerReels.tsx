import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, MapPin, ShoppingBag, X } from 'lucide-react';
import {
  CUSTOMER_REELS,
  PRODUCTS,
  type CustomerReel,
  type Product,
} from '../data/catalog';
import { DesertWindStreams } from './DesertMotionBackdrop';
import { type FrameId, type SizeId } from '../utils/storeLogic';

interface CustomerReelsProps {
  onOrderSameSet: (
    product: Product,
    sizeId: SizeId,
    frameId: FrameId
  ) => void;
}

export function CustomerReels({ onOrderSameSet }: CustomerReelsProps) {
  const [activeReel, setActiveReel] = useState<CustomerReel | null>(null);

  const triggerOrderFromReel = (reel: CustomerReel) => {
    const product =
      PRODUCTS.find((p) => p.id === reel.productId) ?? PRODUCTS[0];
    setActiveReel(null);
    onOrderSameSet(product, reel.sizeId, reel.frameId);
  };

  return (
    <section
      id="reels"
      className="relative bg-[#0F1E36] py-12 sm:py-16 text-white overflow-hidden"
    >
      <DesertWindStreams variant="dark" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-xs sm:text-sm font-extrabold text-[#FF6B2C]">
              تجارب حقيقية في بيوت مصرية
            </p>
            <h2 className="mt-1 text-2xl sm:text-4xl font-black text-white">
              من بيوت عملائنا
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-white/75">
            اسحب وشوف شكل التابلوهات بعد التركيب والتغليف قبل الاستلام
          </p>
        </div>

        {/* Horizontal Snap-Scroll 9:16 Reels Carousel */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 no-scrollbar">
          {CUSTOMER_REELS.map((reel, idx) => (
            <motion.article
              key={reel.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative w-[240px] sm:w-[270px] shrink-0 snap-start overflow-hidden rounded-3xl border border-white/15 bg-[#162642] shadow-xl flex flex-col"
            >
              {/* 9:16 Vertical Installation Stage */}
              <div
                style={{ backgroundColor: reel.wallColor }}
                className="relative h-[430px] sm:h-[460px] w-full overflow-hidden flex flex-col justify-between p-4"
              >
                {/* Top City & Duration Row */}
                <div className="relative z-20 flex items-center justify-between text-xs font-bold text-white">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#0F1E36]/80 backdrop-blur-md px-2.5 py-1">
                    <MapPin className="w-3.5 h-3.5 text-[#FF6B2C]" aria-hidden="true" />
                    <span>
                      {reel.city} · {reel.neighborhood}
                    </span>
                  </span>
                  <span className="rounded-md bg-black/55 px-2 py-0.5 tabular-nums">
                    {reel.duration}
                  </span>
                </div>

                {/* Staged Hanging Wall Art Preview (bounded height so bottom CTA never clips) */}
                <div className="relative z-10 flex-1 flex flex-col items-center justify-center pb-28 pt-2">
                  <div
                    className={`overflow-hidden rounded-[4px] border-[5px] shadow-[0_14px_24px_rgba(15,30,54,0.45)] ${
                      reel.sizeId === 'triptych-jumbo'
                        ? 'w-[88%]'
                        : 'w-[58%] max-h-[195px]'
                    } ${
                      reel.frameId === 'matte-black'
                        ? 'border-[#1E242B]'
                        : reel.frameId === 'gold'
                        ? 'border-[#D4AF37]'
                        : 'border-[#C59B6D]'
                    }`}
                  >
                    {reel.sizeId === 'triptych-jumbo' ? (
                      <div className="grid grid-cols-3 gap-1 bg-white/40 p-0.5">
                        {['-48%', '-144%', '-240%'].map((leftPct, i) => (
                          <div
                            key={i}
                            className="relative aspect-[3/4] overflow-hidden"
                          >
                            <img
                              src={reel.image}
                              alt=""
                              referrerPolicy="no-referrer"
                              style={{ left: leftPct }}
                              className="absolute top-[-12%] h-[124%] w-[385%] max-w-none object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="relative aspect-[3/4] w-full overflow-hidden">
                        <img
                          src={reel.image}
                          alt={`تركيب تابلوه عند ${reel.customerName}`}
                          referrerPolicy="no-referrer"
                          className={`h-full w-full object-cover ${
                            reel.productId === 'sadu-geometric-weave'
                              ? 'scale-[1.56] object-[54%_38%]'
                              : 'scale-[1.24]'
                          }`}
                        />
                      </div>
                    )}
                  </div>

                  {/* Minimalist Room Sofa Hint */}
                  <div
                    style={{ backgroundColor: reel.sofaColor }}
                    className="mt-3 h-8 w-[88%] rounded-t-2xl shadow-inner opacity-90"
                  />
                </div>

                {/* Measured Dark Scrim at Bottom */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#0F1E36] via-[#0F1E36]/88 to-transparent z-10"
                />

                <button
                  type="button"
                  onClick={() => setActiveReel(reel)}
                  aria-label={`تشغيل فيديو تركيب ${reel.customerName} في ${reel.city}`}
                  className="absolute left-1/2 top-[40%] z-20 flex h-13 w-13 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full ios-glass-navy text-white shadow-lg hover:scale-110 active:scale-95 transition-transform cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="wa-pulse-ring pointer-events-none absolute inset-0 rounded-full border border-[#FF6B2C]/70"
                  />
                  <Play className="relative z-10 w-5 h-5 fill-white mr-0.5" aria-hidden="true" />
                </button>

                {/* Bottom Overlay Info (pinned inside bottom) */}
                <div className="absolute inset-x-4 bottom-4 z-20 space-y-2.5 text-white">
                  <div>
                    <p className="text-xs font-extrabold text-[#F3E5AB]">
                      {reel.customerName}
                    </p>
                    <p className="mt-0.5 text-xs font-medium leading-relaxed text-white/90 line-clamp-2">
                      «{reel.quote}»
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => triggerOrderFromReel(reel)}
                    className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#FF6B2C] px-3 py-2 text-xs font-extrabold text-white shadow-md hover:bg-[#e85d22] active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>اطلب نفس الطقم</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Reel Preview Modal */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
            onClick={() => setActiveReel(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ duration: 0.28, ease: [0.34, 1.56, 0.64, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label={`فيديو من بيت ${activeReel.customerName}`}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm overflow-hidden rounded-3xl bg-[#0F1E36] border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                aria-label="إغلاق المعاينة"
                className="absolute top-3 left-3 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/80 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div
                style={{ backgroundColor: activeReel.wallColor }}
                className="relative aspect-[9/13] overflow-hidden flex flex-col items-center justify-center p-6"
              >
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-[85%] overflow-hidden rounded-lg border-[6px] border-[#C59B6D] shadow-2xl"
                >
                  <img
                    src={activeReel.image}
                    alt={activeReel.customerName}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-cover scale-[1.18]"
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0F1E36] via-[#0F1E36]/80 to-transparent"
                />
                <div className="absolute inset-x-5 bottom-5 text-white space-y-3">
                  <div>
                    <p className="text-xs font-bold text-[#F3E5AB]">
                      {activeReel.city} · {activeReel.neighborhood}
                    </p>
                    <h3 className="text-lg font-black">{activeReel.customerName}</h3>
                    <p className="mt-1 text-sm text-white/90 leading-relaxed">
                      «{activeReel.quote}»
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => triggerOrderFromReel(activeReel)}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#FF6B2C] px-4 py-3 text-sm font-extrabold text-white shadow-lg hover:bg-[#e85d22] cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>اطلب نفس الطقم دلوقتي</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
