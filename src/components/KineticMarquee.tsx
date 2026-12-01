import { SaduDiamondSeparator } from './SaduMotifs';

const MARQUEE_ITEMS = [
  'خصم 20% على أطقم الـ 3 قطع',
  'دفع عند الاستلام أو إنستاباي',
  'تغليف محمي ضد الكسر',
  'تنفيذ مقاسات خاصة حسب طلبك',
];

export function KineticMarquee() {
  return (
    <div
      aria-label="مميزات المتجر والعروض"
      className="relative w-full overflow-hidden bg-[#FF6B2C] py-3 text-white shadow-sm select-none"
    >
      <div className="animate-marquee-rtl flex items-center">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex shrink-0 items-center gap-6 px-3"
          >
            {MARQUEE_ITEMS.map((text, idx) => (
              <div
                key={`${dupIndex}-${idx}`}
                className="flex items-center gap-6 whitespace-nowrap"
              >
                <span className="text-sm sm:text-base font-extrabold tracking-wide">
                  ★ {text}
                </span>
                <SaduDiamondSeparator className="w-3.5 h-3.5 text-[#F3E5AB]" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
