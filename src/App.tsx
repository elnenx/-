import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { FRAME_OPTIONS, SIZE_OPTIONS, type Product } from './data/catalog';
import {
  calculateItemPrice,
  updateCartQuantity,
  upsertCartItem,
  type CartItem,
  type CategoryId,
  type FrameId,
  type SizeId,
} from './utils/storeLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { KineticMarquee } from './components/KineticMarquee';
import { RoomSimulator } from './components/RoomSimulator';
import { BentoAndCatalog } from './components/BentoAndCatalog';
import { CustomerReels } from './components/CustomerReels';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutBottomSheet } from './components/CheckoutBottomSheet';
import { CustomOrderModal } from './components/CustomOrderModal';
import { MobileMenuDrawer } from './components/MobileMenuDrawer';
import { FloatingWhatsApp, Footer } from './components/FooterAndWhatsApp';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCustomOrderOpen, setIsCustomOrderOpen] = useState(false);

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const buildCartPayload = (
    product: Product,
    sizeId: SizeId,
    frameId: FrameId
  ) => {
    const sizeObj =
      SIZE_OPTIONS.find((s) => s.id === sizeId) ?? SIZE_OPTIONS[1];
    const frameObj =
      FRAME_OPTIONS.find((f) => f.id === frameId) ?? FRAME_OPTIONS[0];
    const unitPrice = calculateItemPrice(product.basePrice40x60, sizeId, frameId);

    return {
      productId: product.id,
      title: product.title,
      image: product.image,
      sizeId,
      sizeLabel: sizeObj.label,
      frameId,
      frameLabel: frameObj.label,
      unitPrice,
    };
  };

  const handleAddToCart = (
    product: Product,
    sizeId: SizeId,
    frameId: FrameId
  ) => {
    const payload = buildCartPayload(product, sizeId, frameId);
    setCartItems((prev) => upsertCartItem(prev, payload, 1));
  };

  const handleOrderNow = (
    product: Product,
    sizeId: SizeId,
    frameId: FrameId
  ) => {
    const payload = buildCartPayload(product, sizeId, frameId);
    setCartItems((prev) => {
      const exists = prev.some(
        (i) =>
          i.productId === payload.productId &&
          i.sizeId === payload.sizeId &&
          i.frameId === payload.frameId
      );
      return exists ? prev : upsertCartItem(prev, payload, 1);
    });
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) => updateCartQuantity(prev, key, delta));
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = () => {
    setCartItems([]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir="rtl"
        className="min-h-screen bg-[#FAF6EE] text-[#0F1E36] flex flex-col"
      >
        <Navbar
          cartCount={totalCount}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenMenu={() => setIsMenuOpen(true)}
          onOpenCustomOrder={() => setIsCustomOrderOpen(true)}
        />

        <main className="flex-1">
          <HeroSection onOpenCustomOrder={() => setIsCustomOrderOpen(true)} />
          <KineticMarquee />
          <RoomSimulator
            onAddToCart={handleAddToCart}
            onOrderNow={handleOrderNow}
          />
          <BentoAndCatalog
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onAddToCart={handleAddToCart}
            onOrderNow={handleOrderNow}
          />
          <CustomerReels onOrderSameSet={handleOrderNow} />
        </main>

        <Footer onOpenCustomOrder={() => setIsCustomOrderOpen(true)} />

        <FloatingWhatsApp />

        <MobileMenuDrawer
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenCustomOrder={() => setIsCustomOrderOpen(true)}
        />

        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onProceedToCheckout={handleProceedToCheckout}
        />

        <CheckoutBottomSheet
          isOpen={isCheckoutOpen}
          items={cartItems}
          onClose={() => setIsCheckoutOpen(false)}
          onOrderSuccess={handleOrderSuccess}
        />

        <CustomOrderModal
          isOpen={isCustomOrderOpen}
          onClose={() => setIsCustomOrderOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
