import { ShoppingBag, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SaduLogoIcon } from './SaduMotifs';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenMenu: () => void;
  onOpenCustomOrder: () => void;
}

export function Navbar({
  cartCount,
  onOpenCart,
  onOpenMenu,
  onOpenCustomOrder,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full ios-glass-navy text-white transition-colors">
      <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6">
        {/* Zone 1 (Right in RTL): Brand logo + geometric Sadu icon */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B2C] rounded-lg"
          aria-label="وَجْد للتابلوهات - الرئيسية"
        >
          <SaduLogoIcon className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
          <span className="text-lg sm:text-xl font-black tracking-tight text-white">
            وَجْد للتابلوهات
          </span>
        </a>

        {/* Zone 2 (Center): Concise Desktop Nav Links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-white/85"
        >
          <a
            href="#simulator"
            className="hover:text-[#F3E5AB] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#FF6B2C]"
          >
            جرّب على حيطتك
          </a>
          <a
            href="#collections"
            className="hover:text-[#F3E5AB] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#FF6B2C]"
          >
            المجموعات
          </a>
          <a
            href="#catalog"
            className="hover:text-[#F3E5AB] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#FF6B2C]"
          >
            التابلوهات
          </a>
          <a
            href="#reels"
            className="hover:text-[#F3E5AB] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#FF6B2C]"
          >
            من بيوت عملائنا
          </a>
          <button
            type="button"
            onClick={onOpenCustomOrder}
            className="hover:text-[#F3E5AB] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#FF6B2C] cursor-pointer"
          >
            مقاس خاص
          </button>
        </nav>

        {/* Zone 3 (Left in RTL): Cart icon with animated orange badge + Slide-out menu trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`سلة المشتريات (${cartCount} قطع)`}
            className="relative flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl bg-white/10 hover:bg-white/18 active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B2C]"
          >
            <ShoppingBag className="w-5 h-5 text-white" aria-hidden="true" />
            <AnimatePresence mode="popLayout">
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 22,
                  }}
                  className="absolute -top-1 -left-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#FF6B2C] px-1 text-[11px] font-extrabold text-white shadow-md tabular-nums"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="فتح القائمة الجانبية"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl bg-white/10 hover:bg-white/18 active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B2C]"
          >
            <Menu className="w-5 h-5 text-white" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
