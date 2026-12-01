import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ShoppingBag, Zap } from 'lucide-react';
import {
  FRAME_OPTIONS,
  PRODUCTS,
  SIZE_OPTIONS,
  WALL_SWATCHES,
  type Product,
} from '../data/catalog';
import {
  calculateItemPrice,
  calculateTriptychOriginalPrice,
  formatEgp,
  type FrameId,
  type SizeId,
} from '../utils/storeLogic';
import { DesertWindStreams } from './DesertMotionBackdrop';
import { SaduDivider } from './SaduMotifs';

interface RoomSimulatorProps {
  onAddToCart: (
    product: Product,
    sizeId: SizeId,
    frameId: FrameId
  ) => void;
  onOrderNow: (
    product: Product,
    sizeId: SizeId,
    frameId: FrameId
  ) => void;
}

const SIZE_WIDTH_CLASSES: Record<SizeId, string> = {
  '40x60': 'w-[108px] sm:w-[132px]',
  '60x90': 'w-[144px] sm:w-[176px]',
  '70x100': 'w-[178px] sm:w-[216px]',
  'triptych-jumbo': 'w-[88%] max-w-[330px] sm:max-w-[390px]',
};

const FRAME_STYLE_CLASSES: Record<FrameId, string> = {
  'natural-wood':
    'border-[6px] sm:border-[8px] border-[#C59B6D] shadow-[0_18px_28px_-10px_rgba(15,30,54,0.42),inset_0_0_0_1px_rgba(60,38,16,0.22)]',
  'matte-black':
    'border-[6px] sm:border-[8px] border-[#1E242B] shadow-[0_18px_28px_-10px_rgba(0,0,0,0.5),inset_0_0_0_1px_rgba(255,255,255,0.08)]',
  gold:
    'border-[6px] sm:border-[8px] border-[#D4AF37] shadow-[0_18px_28px_-10px_rgba(15,30,54,0.42),inset_0_0_0_1px_rgba(120,88,12,0.3)]',
  frameless:
    'border-0 shadow-[0_16px_26px_-8px_rgba(15,30,54,0.38)]',
};

export function RoomSimulator({
  onAddToCart,
  onOrderNow,
}: RoomSimulatorProps) {
  const [selectedWallId, setSelectedWallId] = useState<string>(WALL_SWATCHES[0].id);
  const [selectedSizeId, setSelectedSizeId] = useState<SizeId>('triptych-jumbo');
  const [selectedFrameId, setSelectedFrameId] = useState<FrameId>('natural-wood');
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0].id);
  const [addedFlash, setAddedFlash] = useState(false);

  const activeWall =
    WALL_SWATCHES.find((w) => w.id === selectedWallId) ?? WALL_SWATCHES[0];
  const activeSize =
    SIZE_OPTIONS.find((s) => s.id === selectedSizeId) ?? SIZE_OPTIONS[3];
  const activeFrame =
    FRAME_OPTIONS.find((f) => f.id === selectedFrameId) ?? FRAME_OPTIONS[0];
  const activeProduct =
    PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0];

  const currentPrice = calculateItemPrice(
    activeProduct.basePrice40x60,
    selectedSizeId,
    selectedFrameId
  );
  const originalTriptychPrice =
    selectedSizeId === 'triptych-jumbo'
      ? calculateTriptychOriginalPrice(activeProduct.basePrice40x60, selectedFrameId)
      : null;

  const handleAdd = () => {
    onAddToCart(activeProduct, selectedSizeId, selectedFrameId);
    setAddedFlash(true);
    window.setTimeout(() => setAddedFlash(false), 1500);
  };

  return (
    <section
      id="simulator"
      className="relative overflow-hidden bg-[#FAF6EE] py-12 sm:py-16 lg:py-20 text-[#0F1E36]"
    >
      <DesertWindStreams variant="light" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
        >
          <p className="text-xs sm:text-sm font-extrabold text-[#FF6B2C]">
            معاينة حية قبل ما تشتري
          </p>
          <h2 className="mt-1 text-2xl sm:text-4xl font-black text-[#0F1E36] text-balance">
            جرّب التابلوه على حيطتك
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#0F1E36]/75 font-semibold">
            اختار لون دهان حيطتك، المقاس المناسب فوق الكنبة، ولون البرواز وشوف الشكل والسعر فوراً
          </p>
          <SaduDivider className="mt-4 max-w-xs mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Interactive Room Stage */}
          <div className="lg:col-span-7">
            <div
              data-testid="room-simulator-wall"
              style={{ backgroundColor: activeWall.hex }}
              className="relative overflow-hidden rounded-3xl border border-[#0F1E36]/10 shadow-xl transition-colors duration-300 min-h-[370px] sm:min-h-[450px] flex flex-col justify-between px-4 pt-6 pb-5 sm:px-8 sm:pt-8"
            >
              {/* Subtle daylight window shadow & animated sunbeam */}
              <motion.div
                aria-hidden="true"
                animate={{ x: [-24, 24, -24], opacity: [0.35, 0.6, 0.35] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -top-10 -right-12 h-72 w-72 rounded-full bg-white/30 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-bl from-white/30 via-transparent to-black/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 inset-x-0 h-14 bg-[#E5DAC2]/55 border-t border-[#0F1E36]/8"
              />

              {/* Top Room Indicator Row */}
              <div className="relative z-10 flex items-center justify-between text-xs font-bold">
                <span
                  className={
                    activeWall.isDark ? 'text-[#FAF6EE]/85' : 'text-[#0F1E36]/75'
                  }
                >
                  حائط {activeWall.label} · {activeSize.label}
                </span>
                <span
                  className={
                    activeWall.isDark ? 'text-[#F3E5AB]' : 'text-[#FF6B2C]'
                  }
                >
                  {activeFrame.label}
                </span>
              </div>

              {/* Artwork Hanging Zone */}
              <div className="relative z-10 my-auto flex items-center justify-center py-4 sm:py-6">
                <motion.div
                  layout
                  transition={{
                    type: 'spring',
                    stiffness: 310,
                    damping: 26,
                  }}
                  className={`${SIZE_WIDTH_CLASSES[selectedSizeId]} mx-auto`}
                >
                  {selectedSizeId === 'triptych-jumbo' ? (
                    <div
                      data-testid="simulator-triptych-view"
                      className="grid grid-cols-3 gap-2 sm:gap-3"
                    >
                      {['-48%', '-144%', '-240%'].map(
                        (leftPct, idx) => (
                          <motion.div
                            key={`${activeProduct.id}-panel-${idx}`}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: 0.35,
                              delay: idx * 0.05,
                              ease: [0.34, 1.56, 0.64, 1],
                            }}
                            className={`relative aspect-[3/4] overflow-hidden rounded-[4px] bg-[#E8DCC4] transition-all duration-300 ${FRAME_STYLE_CLASSES[selectedFrameId]}`}
                          >
                            <img
                              src={activeProduct.image}
                              alt={`${activeProduct.title} - قطعة ${idx + 1}`}
                              referrerPolicy="no-referrer"
                              style={{ left: leftPct }}
                              className="absolute top-[-12%] h-[124%] w-[385%] max-w-none object-cover"
                            />
                          </motion.div>
                        )
                      )}
                    </div>
                  ) : (
                    <motion.div
                      key={`${activeProduct.id}-single-${selectedSizeId}`}
                      initial={{ opacity: 0.85, scale: 0.93 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.35,
                        ease: [0.34, 1.56, 0.64, 1],
                      }}
                      data-testid="simulator-single-view"
                      className={`relative mx-auto aspect-[3/4] overflow-hidden rounded-[4px] bg-[#E8DCC4] transition-all duration-300 ${FRAME_STYLE_CLASSES[selectedFrameId]}`}
                    >
                      <img
                        src={activeProduct.image}
                        alt={activeProduct.title}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover ${activeProduct.imageCropScale}`}
                      />
                    </motion.div>
                  )}
                </motion.div>
              </div>

              {/* Minimalist Sofa & Plant Reference Scale */}
              <div className="relative z-10 mx-auto w-full max-w-[360px] sm:max-w-[430px] pt-2">
                <div className="relative flex items-end justify-center gap-3">
                  {/* Minimalist Sofa */}
                  <div className="flex-1">
                    <div className="mx-auto h-8 sm:h-11 w-[92%] rounded-t-2xl bg-[#D7CEBE] border border-black/8 shadow-inner flex gap-1.5 px-2 pt-1.5">
                      <div className="flex-1 rounded-t-xl bg-white/30" />
                      <div className="flex-1 rounded-t-xl bg-white/30" />
                    </div>
                    <div className="relative h-6 sm:h-8 w-full rounded-xl bg-[#C5B9A4] border border-black/10 shadow-[0_10px_18px_-6px_rgba(15,30,54,0.35)] flex items-center justify-between px-3">
                      <div className="h-4 sm:h-5 w-5 sm:w-7 -mt-3 rounded bg-[#FF6B2C] rotate-[-8deg] shadow-sm" />
                      <div className="h-4 sm:h-5 w-5 sm:w-7 -mt-3 rounded bg-[#0F1E36] rotate-[7deg] shadow-sm" />
                    </div>
                    <div className="flex justify-between px-4">
                      <div className="h-2 w-1.5 rounded-b bg-[#6E5135]" />
                      <div className="h-2 w-1.5 rounded-b bg-[#6E5135]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Artwork Selector Strip below wall preview */}
            <div className="mt-4 flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
              <span className="text-xs font-extrabold text-[#0F1E36]/70 whitespace-nowrap shrink-0">
                اختر اللوحة:
              </span>
              {PRODUCTS.slice(0, 5).map((item) => {
                const isSelected = item.id === selectedProductId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedProductId(item.id)}
                    aria-label={`معاينة لوحة ${item.title}`}
                    aria-pressed={isSelected}
                    className={`flex items-center gap-2 rounded-xl px-2.5 py-1.5 min-h-[44px] border transition-all cursor-pointer shrink-0 ${
                      isSelected
                        ? 'border-[#FF6B2C] bg-[#F3E5AB]/55 text-[#0F1E36] shadow-sm'
                        : 'border-[#0F1E36]/12 bg-white/75 text-[#0F1E36]/80 hover:border-[#0F1E36]/30'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-7 w-7 rounded-md object-cover shrink-0"
                    />
                    <span className="text-xs font-bold whitespace-nowrap">
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Controls Panel */}
          <div className="lg:col-span-5 rounded-3xl bg-white p-5 sm:p-6 shadow-md border border-[#0F1E36]/8 space-y-5">
            {/* 1. Wall Color Swatches */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-sm font-extrabold text-[#0F1E36]">
                  1. لون حيطتك
                </h3>
                <span className="text-xs font-bold text-[#0F1E36]/65">
                  {activeWall.label}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {WALL_SWATCHES.map((swatch) => {
                  const active = swatch.id === selectedWallId;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => setSelectedWallId(swatch.id)}
                      aria-label={`لون الحائط: ${swatch.label}`}
                      aria-pressed={active}
                      className={`group flex items-center gap-2 rounded-xl px-3 py-2 min-h-[44px] border transition-all cursor-pointer ${
                        active
                          ? 'border-[#FF6B2C] bg-[#FAF6EE] ring-2 ring-[#FF6B2C]/25'
                          : 'border-[#0F1E36]/12 bg-[#FAF6EE]/40 hover:border-[#0F1E36]/30'
                      }`}
                    >
                      <span
                        style={{ backgroundColor: swatch.hex }}
                        className="h-5 w-5 rounded-full border border-black/15 shrink-0"
                      />
                      <span className="text-xs font-bold text-[#0F1E36] whitespace-nowrap">
                        {swatch.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Size & Layout Scale Switcher */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-sm font-extrabold text-[#0F1E36]">
                  2. المقاس والتكوين
                </h3>
                <span className="text-xs font-semibold text-[#0F1E36]/65">
                  {activeSize.dimensionsText}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {SIZE_OPTIONS.map((size) => {
                  const active = size.id === selectedSizeId;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSelectedSizeId(size.id)}
                      aria-pressed={active}
                      className={`relative flex min-h-[46px] items-center justify-between rounded-xl px-3 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                        active
                          ? 'border-[#FF6B2C] bg-[#FF6B2C] text-white shadow-md shadow-[#FF6B2C]/20'
                          : 'border-[#0F1E36]/12 bg-[#FAF6EE] text-[#0F1E36] hover:border-[#FF6B2C]/50'
                      }`}
                    >
                      <span className="whitespace-nowrap">{size.label}</span>
                      {size.discountBadge && (
                        <span
                          className={`text-[10px] font-black whitespace-nowrap ${
                            active ? 'text-[#F3E5AB]' : 'text-[#FF6B2C]'
                          }`}
                        >
                          {size.discountBadge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Frame Finish Selector */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-sm font-extrabold text-[#0F1E36]">
                  3. نوع البرواز
                </h3>
                <span className="text-xs font-bold text-[#0F1E36]/65">
                  {activeFrame.label}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {FRAME_OPTIONS.map((frame) => {
                  const active = frame.id === selectedFrameId;
                  return (
                    <button
                      key={frame.id}
                      type="button"
                      onClick={() => setSelectedFrameId(frame.id)}
                      aria-label={`برواز: ${frame.label}`}
                      aria-pressed={active}
                      className={`flex flex-col items-center justify-center gap-1.5 rounded-xl p-2 min-h-[68px] border transition-all cursor-pointer ${
                        active
                          ? 'border-[#FF6B2C] bg-[#F3E5AB]/45 ring-2 ring-[#FF6B2C]/25'
                          : 'border-[#0F1E36]/10 bg-[#FAF6EE]/50 hover:border-[#0F1E36]/30'
                      }`}
                    >
                      <span
                        style={{ backgroundColor: frame.swatchColor }}
                        className={`h-6 w-6 rounded-full border ${
                          frame.id === 'frameless'
                            ? 'border-dashed border-[#0F1E36]/40'
                            : 'border-black/20'
                        }`}
                      />
                      <span className="text-[11px] font-bold text-[#0F1E36] text-center leading-tight">
                        {frame.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Price Counter & Action Buttons */}
            <div className="border-t border-[#0F1E36]/10 pt-4">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <span className="block text-xs font-bold text-[#0F1E36]/65">
                    السعر الإجمالي للمقاس المختار
                  </span>
                  <div className="flex items-baseline gap-2.5 mt-0.5">
                    <AnimatePresence mode="popLayout">
                      <motion.span
                        key={currentPrice}
                        initial={{ y: 8, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -8, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        data-testid="simulator-price"
                        className="text-2xl sm:text-3xl font-black text-[#0F1E36] tabular-nums"
                      >
                        {formatEgp(currentPrice)}
                      </motion.span>
                    </AnimatePresence>
                    {originalTriptychPrice && (
                      <span className="text-sm font-bold text-[#0F1E36]/45 line-through tabular-nums">
                        {formatEgp(originalTriptychPrice)}
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-xs font-bold text-[#0F1E36]/75">
                  معاينة قبل الدفع
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onOrderNow(activeProduct, selectedSizeId, selectedFrameId)
                  }
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#FF6B2C] px-4 py-3 text-sm font-extrabold text-white shadow-md shadow-[#FF6B2C]/25 hover:bg-[#e85d22] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <Zap className="w-4 h-4" aria-hidden="true" />
                  <span>اطلب الآن</span>
                </button>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#0F1E36] px-4 py-3 text-sm font-extrabold text-white hover:bg-[#162642] active:scale-[0.98] transition-all cursor-pointer"
                >
                  {addedFlash ? (
                    <>
                      <Check className="w-4 h-4 text-[#F3E5AB]" aria-hidden="true" />
                      <span>تمت الإضافة للسلة</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                      <span>أضف للسلة</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
