import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateItemPrice,
  calculateCartSummary,
  upsertCartItem,
  updateCartQuantity,
  validateEgyptianPhone,
  normalizeEgyptianPhone,
  validateCheckoutForm,
  formatEgp,
  type CartItem,
} from './storeLogic';

test('calculateItemPrice computes EGP price across sizes and frames', () => {
  assert.equal(calculateItemPrice(450, '40x60', 'frameless'), 450);
  assert.equal(calculateItemPrice(450, '40x60', 'natural-wood'), 590);
  assert.equal(calculateItemPrice(450, '60x90', 'matte-black'), 840);
  assert.equal(calculateItemPrice(450, 'triptych-jumbo', 'gold'), 1650);
});

test('upsertCartItem and updateCartQuantity manage cart items cleanly', () => {
  const baseItem = {
    productId: 'sinai-dunes',
    title: 'كثبان سيناء الذهبية',
    image: '/test.jpg',
    sizeId: '60x90' as const,
    sizeLabel: '60×90 سم',
    frameId: 'natural-wood' as const,
    frameLabel: 'خشبي طبيعي',
    unitPrice: 840,
  };

  let cart: CartItem[] = [];
  cart = upsertCartItem(cart, baseItem, 1);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = upsertCartItem(cart, baseItem, 1);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);

  cart = updateCartQuantity(cart, cart[0].key, -1);
  assert.equal(cart[0].quantity, 1);

  cart = updateCartQuantity(cart, cart[0].key, -1);
  assert.equal(cart.length, 0);
});

test('calculateCartSummary applies shipping and free shipping threshold at 1500 EGP', () => {
  const smallCart: CartItem[] = [
    {
      key: 'a',
      productId: 'p1',
      title: 'لوحة',
      image: '/a.jpg',
      sizeId: '40x60',
      sizeLabel: '40×60 سم',
      frameId: 'frameless',
      frameLabel: 'بدون برواز',
      unitPrice: 500,
      quantity: 1,
    },
  ];

  const summarySmall = calculateCartSummary(smallCart, 'cairo');
  assert.equal(summarySmall.subtotal, 500);
  assert.equal(summarySmall.shippingFee, 65);
  assert.equal(summarySmall.total, 565);
  assert.equal(summarySmall.freeShippingRemaining, 1000);
  assert.equal(summarySmall.qualifiesForFreeShipping, false);

  const largeCart: CartItem[] = [{ ...smallCart[0], quantity: 3 }];
  const summaryLarge = calculateCartSummary(largeCart, 'alexandria');
  assert.equal(summaryLarge.subtotal, 1500);
  assert.equal(summaryLarge.shippingFee, 0);
  assert.equal(summaryLarge.total, 1500);
  assert.equal(summaryLarge.qualifiesForFreeShipping, true);
});

test('validateEgyptianPhone supports Arabic digits, +20 prefix, and rejects invalid numbers', () => {
  assert.equal(validateEgyptianPhone('01012345678'), true);
  assert.equal(validateEgyptianPhone('011 9876 5432'), true);
  assert.equal(validateEgyptianPhone('+201223344556'), true);
  assert.equal(validateEgyptianPhone('٠١٥١٢٣٤٥٦٧٨'), true);
  assert.equal(normalizeEgyptianPhone('٠١٠-١٢٣٤-٥٦٧٨'), '01012345678');

  assert.equal(validateEgyptianPhone('01312345678'), false);
  assert.equal(validateEgyptianPhone('0101234'), false);
  assert.equal(validateEgyptianPhone(''), false);
});

test('validateCheckoutForm catches missing/invalid fields and passes valid input', () => {
  const invalid = validateCheckoutForm({
    name: 'أ',
    phone: '0123',
    governorateId: 'cairo',
    address: 'مصر',
    paymentMethod: 'cod',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.address);

  const valid = validateCheckoutForm({
    name: 'أحمد محمود',
    phone: '01098765432',
    governorateId: 'giza',
    address: 'الشيخ زايد، الحي السادس، عمارة 14',
    paymentMethod: 'instapay',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('formatEgp formats numbers cleanly with Egyptian pound label', () => {
  assert.equal(formatEgp(1450), '1,450 ج.م');
  assert.equal(formatEgp(450), '450 ج.م');
});
