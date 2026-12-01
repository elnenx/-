import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Camera } from 'lucide-react';
import { SaduLogoIcon, SaduPatternOverlay } from './SaduMotifs';

export function FloatingWhatsApp() {
  const [openTip, setOpenTip] = useState(false);

  return (
    <div className="fixed bottom-4 left-4 z-40 flex flex-col items-start gap-2">
      <AnimatePresence>
        {openTip && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label="استشارة مقاس عبر واتساب"
            className="w-72 rounded-2xl bg-[#0F1E36] p-4 text-white shadow-2xl border border-white/15"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-[#FF6B2C]" aria-hidden="true" />
                <p className="text-xs font-black text-[#F3E5AB]">
                  محتار في المقاس أو اللون؟
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpenTip(false)}
                aria-label="إغلاق رسالة واتساب"
                className="p-1 text-white/60 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1.5 text-xs font-medium leading-relaxed text-white/85">
              ابعتلنا صورة الحائط والكنبة على واتساب، ومهندسة الديكور هترشحلك المقاس والألوان المناسبة فوراً مجاناً.
            </p>
            <a
              href="https://wa.me/201000000000?text=%D8%A3%D9%87%D9%84%D8%A7%D9%8B%20%D9%88%D8%AC%D8%AF%D8%8C%20%D8%AD%D8%A7%D8%A8%D8%A8%20%D8%A3%D8%A8%D8%B9%D8%AA%20%D8%B5%D9%88%D8%B1%D8%A9%20%D8%AD%D9%8A%D8%B7%D8%AA%D9%8A%20%D8%B9%D8%B4%D8%A7%D9%86%20%D8%AA%D8%B1%D8%B4%D8%AD%D9%88%D9%84%D9%8A%20%D8%A7%D9%84%D9%85%D9%82%D8%A7%D8%B3"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3 py-2 text-xs font-black text-[#0F1E36] hover:brightness-105"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>ابدأ محادثة واتساب دلوقتي</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative">
        <span
          aria-hidden="true"
          className="wa-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
        />
        <button
          type="button"
          onClick={() => setOpenTip((prev) => !prev)}
          aria-label="ابعت صورة حيطتك ونرشحلك المقاس عبر واتساب"
          className="relative flex min-h-[48px] items-center gap-2 rounded-full bg-[#25D366] px-3.5 sm:px-4 py-2.5 text-[#0F1E36] shadow-xl hover:brightness-105 active:scale-95 transition-all cursor-pointer"
        >
          <MessageCircle className="w-5 h-5 shrink-0 fill-[#0F1E36]" aria-hidden="true" />
          <span className="hidden sm:inline text-xs font-black whitespace-nowrap">
            ابعت صورة حيطتك ونرشحلك المقاس
          </span>
        </button>
      </div>
    </div>
  );
}

interface FooterProps {
  onOpenCustomOrder: () => void;
}

export function Footer({ onOpenCustomOrder }: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-[#0F1E36] border-t border-white/10 pt-10 pb-24 sm:pb-20 text-white">
      <SaduPatternOverlay opacityClass="opacity-[0.04]" color="#F3E5AB" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2.5">
              <SaduLogoIcon className="w-7 h-7" />
              <span className="text-xl font-black">وَجْد للتابلوهات</span>
            </div>
            <p className="mt-3 text-sm font-medium leading-relaxed text-white/75 max-w-xs">
              أول براند مصري متخصص في تابلوهات الكانفاس البدوية المودرن، نجمع بين دفء الصحراء وفخامة الديكور المعاصر.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-black text-[#F3E5AB] mb-3">روابط سريعة</h3>
            <ul className="space-y-2 text-sm font-semibold text-white/80">
              <li>
                <a href="#simulator" className="hover:text-[#FF6B2C] transition-colors">
                  جرّب التابلوه على حيطتك
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#FF6B2C] transition-colors">
                  أطقم الريسبشن والسدو
                </a>
              </li>
              <li>
                <a href="#reels" className="hover:text-[#FF6B2C] transition-colors">
                  آراء وصور عملائنا
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCustomOrder}
                  className="hover:text-[#FF6B2C] transition-colors cursor-pointer"
                >
                  طلب مقاس خاص
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black text-[#F3E5AB] mb-3">ضمان وَجْد</h3>
            <ul className="space-y-2 text-sm font-medium text-white/80">
              <li>معاينة التابلوه بالكامل قبل الدفع للمندوب</li>
              <li>تغليف محمي بطبقات فوم وزوايا كرتون ضد الكسر</li>
              <li>الدفع عند الاستلام (كاش) أو عبر إنستاباي InstaPay</li>
              <li>شحن سريع خلال 2 إلى 4 أيام لكل محافظات مصر</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-semibold text-white/60 sm:pl-64">
          <p>© {new Date().getFullYear()} وَجْد للتابلوهات · صُنع بشغف في مصر</p>
          <p>تراث بدوي بروح عصرية</p>
        </div>
      </div>
    </footer>
  );
}
