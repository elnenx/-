import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Ruler } from 'lucide-react';
import { SaduLogoIcon } from './SaduMotifs';

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCart: () => void;
  onOpenCustomOrder: () => void;
}

const MENU_LINKS = [
  { href: '#hero', label: 'الرئيسية' },
  { href: '#simulator', label: 'جرّب التابلوه على حيطتك' },
  { href: '#collections', label: 'المجموعات البدوية' },
  { href: '#catalog', label: 'كل التابلوهات' },
  { href: '#reels', label: 'من بيوت عملائنا' },
];

export function MobileMenuDrawer({
  isOpen,
  onClose,
  onOpenCart,
  onOpenCustomOrder,
}: MobileMenuDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-start"
          role="dialog"
          aria-modal="true"
          aria-label="القائمة الرئيسية"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F1E36]/60 backdrop-blur-sm"
          />

          <motion.nav
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col justify-between bg-[#0F1E36] p-6 text-white shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/12">
                <div className="flex items-center gap-2">
                  <SaduLogoIcon className="w-7 h-7" />
                  <span className="text-lg font-black">وَجْد للتابلوهات</span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="إغلاق القائمة"
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl bg-white/10 text-white cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <ul className="mt-5 space-y-1.5">
                {MENU_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={onClose}
                      className="flex min-h-[46px] items-center rounded-xl px-3 text-base font-bold text-white/90 hover:bg-white/10 hover:text-[#F3E5AB] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5 border-t border-white/12 pt-5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCustomOrder();
                }}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-white/12 px-4 text-sm font-bold text-[#F3E5AB] cursor-pointer"
              >
                <Ruler className="w-4 h-4" aria-hidden="true" />
                <span>اطلب مقاس خاص</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCart();
                }}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#FF6B2C] px-4 text-sm font-extrabold text-white cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>افتح السلة</span>
              </button>
            </div>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
}
