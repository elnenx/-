import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Banknote,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
  Truck,
  X,
} from 'lucide-react';
import {
  calculateCartSummary,
  formatEgp,
  generateOrderCode,
  GOVERNORATES,
  validateCheckoutForm,
  type CartItem,
  type CheckoutValidationResult,
  type PaymentMethod,
} from '../utils/storeLogic';

interface CheckoutBottomSheetProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onOrderSuccess: () => void;
}

interface ConfirmedReceipt {
  orderCode: string;
  customerName: string;
  phone: string;
  governorateName: string;
  paymentMethod: PaymentMethod;
  total: number;
  deliveryDays: string;
}

export function CheckoutBottomSheet({
  isOpen,
  items,
  onClose,
  onOrderSuccess,
}: CheckoutBottomSheetProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [governorateId, setGovernorateId] = useState(GOVERNORATES[0].id);
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [errors, setErrors] = useState<CheckoutValidationResult['errors']>({});
  const [confirmedReceipt, setConfirmedReceipt] =
    useState<ConfirmedReceipt | null>(null);

  const summary = calculateCartSummary(items, governorateId);
  const selectedGov =
    GOVERNORATES.find((g) => g.id === governorateId) ?? GOVERNORATES[0];

  const handleClose = () => {
    setErrors({});
    setConfirmedReceipt(null);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm({
      name,
      phone,
      governorateId,
      address,
      paymentMethod,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const receipt: ConfirmedReceipt = {
      orderCode: generateOrderCode(),
      customerName: name.trim(),
      phone: validation.normalizedPhone,
      governorateName: selectedGov.name,
      paymentMethod,
      total: summary.total,
      deliveryDays: summary.deliveryDays,
    };
    setConfirmedReceipt(receipt);
    onOrderSuccess();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="إتمام الطلب السريع"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#0F1E36]/70 backdrop-blur-sm"
          />

          {/* iOS Glassmorphism Bottom Drawer */}
          <motion.div
            initial={{ y: '100%', opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.6 }}
            transition={{ duration: 0.36, ease: [0.34, 1.56, 0.64, 1] }}
            className="relative z-10 w-full sm:max-w-lg max-h-[92vh] flex flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl ios-glass-navy text-white shadow-2xl"
          >
            {/* Drag Handle Affordance */}
            <div className="pt-3 pb-1 flex justify-center sm:hidden">
              <span className="h-1.5 w-11 rounded-full bg-white/30" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/12">
              <div>
                <h2 className="text-lg font-black text-white">
                  {confirmedReceipt ? 'تم تأكيد طلبك بنجاح' : 'اطلب في 30 ثانية'}
                </h2>
                <p className="text-xs font-semibold text-[#F3E5AB]">
                  {confirmedReceipt
                    ? `رقم الطلب: ${confirmedReceipt.orderCode}`
                    : 'بدون تسجيل حساب · معاينة قبل الاستلام'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="إغلاق نافذة الطلب"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {confirmedReceipt ? (
              <div className="overflow-y-auto p-6 space-y-5 text-center">
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FF6B2C]/20 text-[#FF6B2C] border border-[#FF6B2C]/40"
                >
                  <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
                </motion.div>

                <div>
                  <h3 className="text-xl font-black text-white">
                    شكراً يا {confirmedReceipt.customerName}!
                  </h3>
                  <p className="mt-1.5 text-sm text-white/80 leading-relaxed">
                    فريقنا هيراجع طلبك ويتواصل معاك على{' '}
                    <span className="font-bold text-[#F3E5AB] tabular-nums" dir="ltr">
                      {confirmedReceipt.phone}
                    </span>{' '}
                    لتأكيد ميعاد الشحن.
                  </p>
                </div>

                <div className="rounded-2xl bg-white/10 border border-white/15 p-4 text-right space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-white/70">كود الطلب:</span>
                    <span className="font-black text-[#F3E5AB] tabular-nums">
                      {confirmedReceipt.orderCode}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/70">المحافظة:</span>
                    <span className="font-bold">{confirmedReceipt.governorateName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/70">مدة التوصيل المتوقعة:</span>
                    <span className="font-bold">{confirmedReceipt.deliveryDays}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/70">طريقة الدفع:</span>
                    <span className="font-bold">
                      {confirmedReceipt.paymentMethod === 'cod'
                        ? 'الدفع عند الاستلام (كاش)'
                        : 'إنستاباي InstaPay'}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-white/15 pt-2 text-base">
                    <span className="font-bold">الإجمالي المطلوب:</span>
                    <span className="font-black text-[#FF6B2C] tabular-nums">
                      {formatEgp(confirmedReceipt.total)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  className="min-h-[48px] w-full rounded-2xl bg-[#FF6B2C] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#e85d22] cursor-pointer"
                >
                  متابعة التصفح
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex-1 overflow-y-auto px-5 py-4 space-y-4"
              >
                {/* Compact Order Items Strip */}
                {items.length > 0 && (
                  <div className="rounded-2xl bg-white/8 border border-white/12 p-3 space-y-2">
                    {items.map((item) => (
                      <div
                        key={item.key}
                        className="flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={item.image}
                            alt=""
                            referrerPolicy="no-referrer"
                            className="h-10 w-10 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-extrabold text-white truncate">
                              {item.title} × {item.quantity}
                            </p>
                            <p className="text-white/70 truncate">
                              {item.sizeLabel} · {item.frameLabel}
                            </p>
                          </div>
                        </div>
                        <span className="font-black text-[#F3E5AB] tabular-nums shrink-0">
                          {formatEgp(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Name */}
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-bold text-white/90 mb-1.5"
                  >
                    الاسم بالكامل
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثال: أحمد محمود"
                    className="w-full min-h-[46px] rounded-xl bg-white/10 border border-white/20 px-3.5 text-sm font-semibold text-white placeholder:text-white/45 focus:border-[#FF6B2C] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-bold text-[#FFA500]">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Egyptian Mobile & Governorate */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-bold text-white/90 mb-1.5"
                    >
                      رقم الموبايل المصري
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01012345678"
                      className="w-full min-h-[46px] rounded-xl bg-white/10 border border-white/20 px-3.5 text-sm font-semibold text-white text-right placeholder:text-white/45 focus:border-[#FF6B2C] focus:outline-none tabular-nums"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-bold text-[#FFA500]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-gov"
                      className="block text-xs font-bold text-white/90 mb-1.5"
                    >
                      المحافظة
                    </label>
                    <select
                      id="checkout-gov"
                      value={governorateId}
                      onChange={(e) => setGovernorateId(e.target.value)}
                      className="w-full min-h-[46px] rounded-xl bg-[#162642] border border-white/20 px-3 text-sm font-semibold text-white focus:border-[#FF6B2C] focus:outline-none"
                    >
                      {GOVERNORATES.map((gov) => (
                        <option key={gov.id} value={gov.id}>
                          {gov.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-bold text-white/90 mb-1.5"
                  >
                    العنوان بالتفصيل
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="المنطقة، اسم الشارع، رقم العمارة والشقة"
                    className="w-full min-h-[46px] rounded-xl bg-white/10 border border-white/20 px-3.5 text-sm font-semibold text-white placeholder:text-white/45 focus:border-[#FF6B2C] focus:outline-none"
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs font-bold text-[#FFA500]">
                      {errors.address}
                    </p>
                  )}
                </div>

                {/* Payment Method Toggle */}
                <div>
                  <span className="block text-xs font-bold text-white/90 mb-1.5">
                    طريقة الدفع
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cod')}
                      aria-pressed={paymentMethod === 'cod'}
                      className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                        paymentMethod === 'cod'
                          ? 'border-[#FF6B2C] bg-[#FF6B2C] text-white shadow-md'
                          : 'border-white/18 bg-white/8 text-white/85 hover:bg-white/14'
                      }`}
                    >
                      <Banknote className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>الدفع عند الاستلام - كاش</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('instapay')}
                      aria-pressed={paymentMethod === 'instapay'}
                      className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                        paymentMethod === 'instapay'
                          ? 'border-[#FF6B2C] bg-[#FF6B2C] text-white shadow-md'
                          : 'border-white/18 bg-white/8 text-white/85 hover:bg-white/14'
                      }`}
                    >
                      <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>إنستاباي InstaPay</span>
                    </button>
                  </div>
                  {paymentMethod === 'instapay' && (
                    <p className="mt-2 rounded-xl bg-white/10 px-3 py-2 text-[11px] font-semibold text-[#F3E5AB]">
                      هنبعتلك لينك التحويل على إنستاباي بعد تأكيد الطلب والمعاينة مع فريقنا
                    </p>
                  )}
                </div>

                {/* Live Total Summary */}
                <div className="rounded-2xl bg-black/25 border border-white/12 p-3.5 space-y-1.5 text-xs">
                  <div className="flex justify-between text-white/80">
                    <span>قيمة التابلوهات</span>
                    <span className="font-bold tabular-nums">
                      {formatEgp(summary.subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-white/80">
                    <span className="inline-flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5 text-[#F3E5AB]" aria-hidden="true" />
                      <span>الشحن ({selectedGov.name})</span>
                    </span>
                    <span className="font-bold tabular-nums">
                      {summary.shippingFee === 0 ? (
                        <span className="text-[#F3E5AB]">مجاني</span>
                      ) : (
                        formatEgp(summary.shippingFee)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline border-t border-white/15 pt-2 text-sm sm:text-base">
                    <span className="font-black text-white">الإجمالي النهائي</span>
                    <span
                      data-testid="checkout-total"
                      className="text-lg font-black text-[#FF6B2C] tabular-nums"
                    >
                      {formatEgp(summary.total)}
                    </span>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-[#FF6B2C] to-[#FFA500] px-5 py-3.5 text-base font-black text-white shadow-lg shadow-[#FF6B2C]/30 hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  <span>تأكيد الطلب ({formatEgp(summary.total)})</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
