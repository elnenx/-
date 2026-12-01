import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Eye, Plus, Sparkles, ArrowLeft } from 'lucide-react';
import {
  BENTO_COLLECTIONS,
  IMAGES,
  PRODUCTS,
  type Product,
} from '../data/catalog';
import {
  calculateItemPrice,
  formatEgp,
  type CategoryId,
  type FrameId,
  type SizeId,
} from '../utils/storeLogic';
import { DesertWindStreams } from './DesertMotionBackdrop';
import { SaduDivider } from './SaduMotifs';

interface BentoAndCatalogProps {
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  onAddToCart: (product: Product, sizeId: SizeId, frameId: FrameId) => void;
  onOrderNow: (product: Product, sizeId: SizeId, frameId: FrameId) => void;
}

const FILTER_TABS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'كل التصميمات' },
  { id: 'reception', label: 'أطقم الريسبشن' },
  { id: 'horses-coffee', label: 'الخيل والقهوة العربية' },
  { id: 'sadu-heritage', label: 'نقوش السدو والتراث' },
];

export function BentoAndCatalog({
  activeCategory,
  onSelectCategory,
  onAddToCart,
  onOrderNow,
}: BentoAndCatalogProps) {
  const [macroOpenIds, setMacroOpenIds] = useState<Record<string, boolean>>({});
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const toggleMacro = (id: string) => {
    setMacroOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product, product.defaultSizeId, 'natural-wood');
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    window.setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  const handleBentoClick = (catId: Exclude<CategoryId, 'all'>) => {
    onSelectCategory(catId);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="collections"
      className="relative overflow-hidden bg-[#FAF6EE] py-10 sm:py-16 text-[#0F1E36]"
    >
      <DesertWindStreams variant="light" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Asymmetric Bento Collection */}
        <div className="mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6"
          >
            <div>
              <p className="text-xs sm:text-sm font-extrabold text-[#FF6B2C]">
                مجموعات مختارة بعناية
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-black text-[#0F1E36]">
                استكشف عالم وَجْد الفني
              </h2>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#0F1E36]/70">
              اضغط على أي مجموعة لعرض التابلوهات المناسبة لمساحتك
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 md:auto-rows-[210px]">
            {BENTO_COLLECTIONS.map((col, idx) => (
              <motion.button
                key={col.id}
                type="button"
                onClick={() => handleBentoClick(col.id)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.48,
                  delay: idx * 0.08,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
                className={`group relative overflow-hidden rounded-3xl text-right shadow-md hover:shadow-xl transition-shadow cursor-pointer min-h-[210px] ${col.featuredSpan}`}
              >
                <img
                  src={col.image}
                  alt={col.title}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Measured Scrim >= 4.5:1 */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0F1E36]/92 via-[#0F1E36]/45 to-transparent"
                />
                <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-6 text-white">
                  <span className="text-xs font-bold text-[#F3E5AB]">
                    {col.itemCountLabel}
                  </span>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <h3 className="text-xl sm:text-2xl font-black text-white">
                      {col.title}
                    </h3>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FF6B2C] text-white transition-transform group-hover:-translate-x-1">
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm font-medium text-white/85 max-w-md">
                    {col.caption}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        <SaduDivider className="mb-10 sm:mb-12" />

        {/* Smart 2-Column Mobile / 3-Column Desktop Product Grid */}
        <div id="catalog" className="scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0F1E36]">
                تابلوهات جاهزة للتوصيل
              </h2>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-[#0F1E36]/70">
                اضغط على «شوف الخامة» لمعاينة نسيج الكانفاس والبرواز الخشبي عن قرب
              </p>
            </div>

            {/* Category Filter Buttons */}
            <div
              role="tablist"
              aria-label="تصفية المجموعات"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onSelectCategory(tab.id)}
                    className={`min-h-[44px] rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                      active
                        ? 'bg-[#0F1E36] text-white shadow-sm'
                        : 'bg-[#F3E5AB]/55 text-[#0F1E36] hover:bg-[#F3E5AB]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            data-testid="product-grid"
            className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6"
          >
            {filteredProducts.map((product, index) => {
              const isMacro = Boolean(macroOpenIds[product.id]);
              const isAdded = Boolean(addedIds[product.id]);
              const defaultPrice = calculateItemPrice(
                product.basePrice40x60,
                product.defaultSizeId,
                'natural-wood'
              );

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.42,
                    delay: index * 0.05,
                    ease: [0.34, 1.56, 0.64, 1],
                  }}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl bg-[#F3E5AB]/45 border border-[#0F1E36]/10 shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Artwork & Macro Cross-Zoom Frame */}
                  <div className="relative aspect-[4/4.3] overflow-hidden bg-[#EDE1C4]">
                    {/* Room Mockup Artwork Layer */}
                    <div
                      className={`absolute inset-0 flex items-center justify-center p-3 sm:p-5 transition-all duration-500 ease-out ${
                        isMacro
                          ? 'scale-110 opacity-0 pointer-events-none'
                          : 'scale-100 opacity-100'
                      }`}
                    >
                      <div className="relative h-full w-full overflow-hidden rounded-[4px] border-[5px] sm:border-[7px] border-[#C59B6D] shadow-[0_14px_24px_-8px_rgba(15,30,54,0.38)] bg-[#E6D7B7]">
                        <img
                          src={product.image}
                          alt={product.title}
                          referrerPolicy="no-referrer"
                          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.28] ${product.imageCropScale}`}
                        />
                      </div>
                    </div>

                    {/* Macro Canvas Weave & Wooden Frame Layer */}
                    <div
                      className={`absolute inset-0 transition-all duration-500 ease-out ${
                        isMacro
                          ? 'scale-100 opacity-100'
                          : 'scale-95 opacity-0 pointer-events-none'
                      }`}
                    >
                      <img
                        src={IMAGES.canvasMacro}
                        alt={`تكبير خامة الكانفاس والخشب لـ ${product.title}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0F1E36]/90 via-[#0F1E36]/25 to-transparent"
                      />
                      <div className="absolute inset-x-3 bottom-12 sm:bottom-14 text-white">
                        <p className="text-[11px] sm:text-xs font-bold leading-snug">
                          {product.macroNote}
                        </p>
                      </div>
                    </div>

                    {/* Material / Texture Toggle Button ("شوف الخامة") */}
                    <button
                      type="button"
                      onClick={() => toggleMacro(product.id)}
                      aria-pressed={isMacro}
                      aria-label={`شوف الخامة لـ ${product.title}`}
                      className="absolute bottom-2.5 right-2.5 z-10 inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#0F1E36]/85 backdrop-blur-md px-2.5 py-1.5 text-[11px] sm:text-xs font-bold text-white border border-white/15 hover:bg-[#0F1E36] active:scale-95 transition-all cursor-pointer"
                    >
                      {isMacro ? (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-[#F3E5AB]" aria-hidden="true" />
                          <span>عرض التابلوه</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5 text-[#FF6B2C]" aria-hidden="true" />
                          <span>شوف الخامة</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Card Details & Actions */}
                  <div className="flex flex-1 flex-col justify-between p-3 sm:p-5">
                    <div>
                      <p className="text-[11px] sm:text-xs font-bold text-[#0F1E36]/60 truncate">
                        {product.categoryLabel}
                      </p>
                      <h3 className="mt-0.5 text-sm sm:text-lg font-black text-[#0F1E36] leading-snug">
                        {product.title}
                      </h3>
                      <p className="mt-1 text-[11px] sm:text-xs font-semibold text-[#0F1E36]/75 line-clamp-2">
                        {product.subtitle}
                      </p>
                    </div>

                    <div className="mt-3 sm:mt-4 pt-3 border-t border-[#0F1E36]/10">
                      <div className="flex flex-wrap items-baseline justify-between gap-1 mb-2.5">
                        <span className="text-xs sm:text-sm font-black text-[#0F1E36] tabular-nums">
                          يبدأ من {formatEgp(product.basePrice40x60)}
                        </span>
                        <span className="text-[11px] font-bold text-[#FF6B2C] tabular-nums">
                          {product.isThreePieceSet ? 'طقم كامل: ' : 'مقاس كبير: '}
                          {formatEgp(defaultPrice)}
                        </span>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2">
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(product)}
                          aria-label={`أضف ${product.title} للسلة`}
                          className={`flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-extrabold transition-all cursor-pointer active:scale-[0.97] ${
                            isAdded
                              ? 'bg-[#0F1E36] text-[#F3E5AB]'
                              : 'bg-[#FF6B2C] text-white hover:bg-[#e85d22] shadow-sm'
                          }`}
                        >
                          {isAdded ? (
                            <motion.span
                              initial={{ scale: 0.7 }}
                              animate={{ scale: 1 }}
                              className="inline-flex items-center gap-1"
                            >
                              <Check className="w-4 h-4" aria-hidden="true" />
                              <span>تمت الإضافة</span>
                            </motion.span>
                          ) : (
                            <>
                              <Plus className="w-4 h-4" aria-hidden="true" />
                              <span>أضف للسلة</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onOrderNow(product, product.defaultSizeId, 'natural-wood')
                          }
                          aria-label={`اطلب الآن ${product.title}`}
                          className="flex min-h-[44px] items-center justify-center rounded-xl border border-[#0F1E36]/20 bg-white/80 px-3 py-2 text-xs font-extrabold text-[#0F1E36] hover:bg-white active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap"
                        >
                          اطلب الآن
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
