import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Ruler, X } from 'lucide-react';
import { normalizeArabicDigits, validateEgyptianPhone } from '../utils/storeLogic';

interface CustomOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CustomOrderModal({ isOpen, onClose }: CustomOrderModalProps) {
  const [widthCm, setWidthCm] = useState('120');
  const [heightCm, setHeightCm] = useState('80');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setError('');
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const w = Number(normalizeArabicDigits(widthCm));
    const h = Number(normalizeArabicDigits(heightCm));
    if (!Number.isFinite(w) || !Number.isFinite(h) || w < 20 || h < 20) {
      setError('اكتب أبعاد صحيحة بالسنتيمتر (أكبر من 20 سم)');
      return;
    }
    if (!validateEgyptianPhone(phone)) {
      setError('اكتب رقم موبايل مصري صحيح عشان نبعتلك عرض السعر');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="طلب مقاس أو تصميم خاص"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#0F1E36]/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.34, 1.56, 0.64, 1] }}
            className="relative z-10 w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-[#FAF6EE] p-6 text-[#0F1E36] shadow-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Ruler className="w-5 h-5 text-[#FF6B2C]" aria-hidden="true" />
                <h2 className="text-lg font-black">اطلب مقاس أو تصميم خاص</h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="إغلاق"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl hover:bg-black/5 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2
                  className="mx-auto w-12 h-12 text-[#FF6B2C]"
                  aria-hidden="true"
                />
                <h3 className="text-lg font-black">استلمنا طلب المقاس الخاص</h3>
                <p className="text-sm font-semibold text-[#0F1E36]/75">
                  فريق التصميم هيتواصل معاك خلال ساعات بمعاينة مجانية لمقاس{' '}
                  <span className="font-black tabular-nums">
                    {widthCm}×{heightCm} سم
                  </span>
                  .
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-2 min-h-[46px] w-full rounded-xl bg-[#0F1E36] text-white text-sm font-extrabold cursor-pointer"
                >
                  تم
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <p className="text-xs sm:text-sm font-semibold text-[#0F1E36]/75">
                  بننفذ أي مقاس حائط أو طقم متدرج حسب ألوان الفرش والدهان عندك.
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="custom-width"
                      className="block text-xs font-bold mb-1"
                    >
                      العرض (سم)
                    </label>
                    <input
                      id="custom-width"
                      type="text"
                      value={widthCm}
                      onChange={(e) => setWidthCm(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl border border-[#0F1E36]/15 bg-white px-3 text-sm font-bold tabular-nums focus:border-[#FF6B2C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="custom-height"
                      className="block text-xs font-bold mb-1"
                    >
                      الارتفاع (سم)
                    </label>
                    <input
                      id="custom-height"
                      type="text"
                      value={heightCm}
                      onChange={(e) => setHeightCm(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl border border-[#0F1E36]/15 bg-white px-3 text-sm font-bold tabular-nums focus:border-[#FF6B2C] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="custom-phone"
                    className="block text-xs font-bold mb-1"
                  >
                    رقم الواتساب / الموبايل
                  </label>
                  <input
                    id="custom-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01012345678"
                    className="w-full min-h-[44px] rounded-xl border border-[#0F1E36]/15 bg-white px-3 text-right text-sm font-bold tabular-nums focus:border-[#FF6B2C] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="custom-notes"
                    className="block text-xs font-bold mb-1"
                  >
                    وصف التصميم أو الألوان المطلوبة
                  </label>
                  <textarea
                    id="custom-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="مثال: طقم 3 قطع بألوان البيج والكحلي فوق ركنة رمادي"
                    className="w-full rounded-xl border border-[#0F1E36]/15 bg-white p-3 text-sm font-semibold focus:border-[#FF6B2C] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-xs font-bold text-red-600">{error}</p>
                )}

                <button
                  type="submit"
                  className="min-h-[48px] w-full rounded-2xl bg-[#FF6B2C] text-white text-sm font-extrabold shadow-md hover:bg-[#e85d22] cursor-pointer"
                >
                  اطلب معاينة وسعر المقاس الخاص
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
