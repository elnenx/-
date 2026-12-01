import { motion, AnimatePresence } from 'motion/react';
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowLeft } from 'lucide-react';
import {
  calculateCartSummary,
  formatEgp,
  FREE_SHIPPING_THRESHOLD_EGP,
  type CartItem,
} from '../utils/storeLogic';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onProceedToCheckout,
}: CartDrawerProps) {
  const summary = calculateCartSummary(items, 'cairo');
  const progressPct = Math.min(
    100,
    Math.round((summary.subtotal / FREE_SHIPPING_THRESHOLD_EGP) * 100)
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="سلة المشتريات"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F1E36]/60 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF6EE] text-[#0F1E36] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#0F1E36]/10 px-5 py-4 bg-white">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#FF6B2C]" aria-hidden="true" />
                <h2 className="text-lg font-black">سلة المشتريات</h2>
                <span className="text-xs font-bold text-[#0F1E36]/60 tabular-nums">
                  ({summary.itemCount})
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق السلة"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl hover:bg-[#FAF6EE] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            {items.length > 0 && (
              <div className="bg-[#F3E5AB]/45 px-5 py-3 border-b border-[#0F1E36]/10">
                <p className="text-xs font-bold text-[#0F1E36]">
                  {summary.qualifiesForFreeShipping ? (
                    <span className="text-[#0F1E36]">
                      مبروك! طلبك مؤهل لشحن مجاني لجميع المحافظات
                    </span>
                  ) : (
                    <span>
                      باقي{' '}
                      <strong className="text-[#FF6B2C] tabular-nums">
                        {formatEgp(summary.freeShippingRemaining)}
                      </strong>{' '}
                      وتحصل على شحن مجاني
                    </span>
                  )}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#0F1E36]/12">
                  <div
                    style={{ width: `${progressPct}%` }}
                    className="h-full rounded-full bg-[#FF6B2C] transition-all duration-300"
                  />
                </div>
              </div>
            )}

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F3E5AB]/60 text-[#0F1E36] mb-4">
                    <ShoppingBag className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-black text-[#0F1E36]">
                    سلتك فاضية دلوقتي
                  </h3>
                  <p className="mt-1.5 max-w-xs text-sm font-semibold text-[#0F1E36]/65">
                    جرّب التابلوهات على حيطتك أو اختار من أطقم الريسبشن الجاهزة
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-5 min-h-[44px] rounded-xl bg-[#0F1E36] px-6 py-2.5 text-sm font-extrabold text-white cursor-pointer"
                  >
                    تصفح التابلوهات
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-3.5 rounded-2xl bg-white p-3 shadow-sm border border-[#0F1E36]/8"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="h-20 w-20 rounded-xl object-cover shrink-0 border border-[#0F1E36]/10"
                    />
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-sm font-black text-[#0F1E36] truncate">
                            {item.title}
                          </h3>
                          <p className="text-xs font-semibold text-[#0F1E36]/65 mt-0.5">
                            {item.sizeLabel} · {item.frameLabel}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.key, -item.quantity)
                          }
                          aria-label={`حذف ${item.title}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#0F1E36]/50 hover:bg-red-50 hover:text-red-600 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="inline-flex items-center gap-1 rounded-xl bg-[#FAF6EE] border border-[#0F1E36]/12 p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            aria-label={`زيادة كمية ${item.title}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-white cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-[24px] text-center text-xs font-black tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            aria-label={`تقليل كمية ${item.title}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-white cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-black text-[#0F1E36] tabular-nums">
                          {formatEgp(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Totals & Checkout CTA */}
            {items.length > 0 && (
              <div className="border-t border-[#0F1E36]/10 bg-white px-5 py-4 space-y-3">
                <div className="flex items-center justify-between text-sm font-bold text-[#0F1E36]/80">
                  <span>الإجمالي الفرعي</span>
                  <span className="text-base font-black text-[#0F1E36] tabular-nums">
                    {formatEgp(summary.subtotal)}
                  </span>
                </div>
                <p className="text-[11px] font-semibold text-[#0F1E36]/60">
                  معاينة التابلوه متاحة عند الاستلام قبل دفع المبلغ للمندوب
                </p>
                <button
                  type="button"
                  onClick={onProceedToCheckout}
                  className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-[#FF6B2C] px-5 py-3 text-base font-extrabold text-white shadow-lg shadow-[#FF6B2C]/25 hover:bg-[#e85d22] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span>إتمام الطلب الآن</span>
                  <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
