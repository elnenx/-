export type SizeId = '40x60' | '60x90' | '70x100' | 'triptych-jumbo';
export type FrameId = 'natural-wood' | 'matte-black' | 'gold' | 'frameless';
export type PaymentMethod = 'cod' | 'instapay';
export type CategoryId = 'all' | 'reception' | 'horses-coffee' | 'sadu-heritage';

export interface SizeOption {
  id: SizeId;
  label: string;
  shortLabel: string;
  dimensionsText: string;
  multiplier: number;
  isTriptych: boolean;
  discountBadge?: string;
}

export interface FrameOption {
  id: FrameId;
  label: string;
  swatchColor: string;
  borderColor: string;
  extraCost: number;
}

export interface Governorate {
  id: string;
  name: string;
  shippingFee: number;
  deliveryDays: string;
}

export interface CartItem {
  key: string;
  productId: string;
  title: string;
  image: string;
  sizeId: SizeId;
  sizeLabel: string;
  frameId: FrameId;
  frameLabel: string;
  unitPrice: number;
  quantity: number;
}

export interface CheckoutFormInput {
  name: string;
  phone: string;
  governorateId: string;
  address: string;
  paymentMethod: PaymentMethod;
}

export interface CheckoutValidationResult {
  valid: boolean;
  normalizedPhone: string;
  errors: {
    name?: string;
    phone?: string;
    governorateId?: string;
    address?: string;
  };
}

export const FREE_SHIPPING_THRESHOLD_EGP = 1500;

export const SIZE_MULTIPLIERS: Record<SizeId, number> = {
  '40x60': 1,
  '60x90': 1.55,
  '70x100': 2.0,
  // 3-piece jumbo bundle with 20% savings applied vs 3 separate 60x90 panels
  'triptych-jumbo': 3.2,
};

export const FRAME_EXTRA_COST: Record<FrameId, number> = {
  frameless: 0,
  'natural-wood': 140,
  'matte-black': 140,
  gold: 210,
};

export const GOVERNORATES: Governorate[] = [
  { id: 'cairo', name: 'القاهرة', shippingFee: 65, deliveryDays: '2–3 أيام عمل' },
  { id: 'giza', name: 'الجيزة والشيخ زايد', shippingFee: 65, deliveryDays: '2–3 أيام عمل' },
  { id: 'alexandria', name: 'الإسكندرية', shippingFee: 75, deliveryDays: '2–4 أيام عمل' },
  { id: 'dakahlia', name: 'الدقهلية (المنصورة)', shippingFee: 80, deliveryDays: '3–4 أيام عمل' },
  { id: 'sharqia', name: 'الشرقية', shippingFee: 80, deliveryDays: '3–4 أيام عمل' },
  { id: 'gharbia', name: 'الغربية (طنطا)', shippingFee: 80, deliveryDays: '3–4 أيام عمل' },
  { id: 'monufia', name: 'المنوفية', shippingFee: 80, deliveryDays: '3–4 أيام عمل' },
  { id: 'qalyubia', name: 'القليوبية', shippingFee: 70, deliveryDays: '2–3 أيام عمل' },
  { id: 'ismailia', name: 'الإسماعيلية ومدن القناة', shippingFee: 85, deliveryDays: '3–4 أيام عمل' },
  { id: 'red-sea', name: 'البحر الأحمر والغردقة', shippingFee: 110, deliveryDays: '4–5 أيام عمل' },
  { id: 'south-sinai', name: 'جنوب سيناء (شرم الشيخ ودهب)', shippingFee: 115, deliveryDays: '4–6 أيام عمل' },
  { id: 'upper-egypt', name: 'محافظات الصعيد', shippingFee: 105, deliveryDays: '4–5 أيام عمل' },
];

export function calculateItemPrice(
  basePrice40x60: number,
  sizeId: SizeId,
  frameId: FrameId
): number {
  const safeBase = Math.max(0, basePrice40x60);
  const sized = Math.round((safeBase * SIZE_MULTIPLIERS[sizeId]) / 10) * 10;
  const frameCost = FRAME_EXTRA_COST[frameId] ?? 0;
  return sized + frameCost;
}

export function calculateTriptychOriginalPrice(
  basePrice40x60: number,
  frameId: FrameId
): number {
  const single60x90 = calculateItemPrice(basePrice40x60, '60x90', frameId);
  return Math.round((single60x90 * 2.75) / 10) * 10;
}

export function getCartItemKey(
  productId: string,
  sizeId: SizeId,
  frameId: FrameId
): string {
  return `${productId}__${sizeId}__${frameId}`;
}

export function upsertCartItem(
  items: CartItem[],
  incoming: Omit<CartItem, 'key' | 'quantity'>,
  delta = 1
): CartItem[] {
  const key = getCartItemKey(incoming.productId, incoming.sizeId, incoming.frameId);
  const existing = items.find((i) => i.key === key);
  if (existing) {
    return items.map((i) =>
      i.key === key ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i
    );
  }
  return [...items, { ...incoming, key, quantity: Math.max(1, delta) }];
}

export function updateCartQuantity(
  items: CartItem[],
  key: string,
  delta: number
): CartItem[] {
  return items
    .map((item) =>
      item.key === key ? { ...item, quantity: item.quantity + delta } : item
    )
    .filter((item) => item.quantity > 0);
}

export function calculateCartSummary(items: CartItem[], governorateId: string) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const gov = GOVERNORATES.find((g) => g.id === governorateId) ?? GOVERNORATES[0];

  const qualifiesForFreeShipping =
    subtotal >= FREE_SHIPPING_THRESHOLD_EGP || items.length === 0;
  const shippingFee = qualifiesForFreeShipping ? 0 : gov.shippingFee;
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD_EGP - subtotal);
  const total = subtotal + shippingFee;

  return {
    subtotal,
    itemCount,
    shippingFee,
    freeShippingRemaining,
    qualifiesForFreeShipping: subtotal >= FREE_SHIPPING_THRESHOLD_EGP,
    total,
    deliveryDays: gov.deliveryDays,
  };
}

export function normalizeArabicDigits(value: string): string {
  const arabicZero = '٠'.charCodeAt(0);
  const easternZero = '۰'.charCodeAt(0);
  return value
    .replace(/[٠-٩]/g, (ch) => String(ch.charCodeAt(0) - arabicZero))
    .replace(/[۰-۹]/g, (ch) => String(ch.charCodeAt(0) - easternZero));
}

export function normalizeEgyptianPhone(rawPhone: string): string {
  const ascii = normalizeArabicDigits(rawPhone).replace(/[\s\-()]/g, '');
  if (ascii.startsWith('+20')) {
    return '0' + ascii.slice(3);
  }
  if (ascii.startsWith('0020')) {
    return '0' + ascii.slice(4);
  }
  if (ascii.startsWith('20') && ascii.length === 12) {
    return '0' + ascii.slice(2);
  }
  return ascii;
}

export function validateEgyptianPhone(rawPhone: string): boolean {
  const normalized = normalizeEgyptianPhone(rawPhone);
  return /^01[0125][0-9]{8}$/.test(normalized);
}

export function validateCheckoutForm(
  form: CheckoutFormInput
): CheckoutValidationResult {
  const errors: CheckoutValidationResult['errors'] = {};
  const trimmedName = form.name.trim();
  const normalizedPhone = normalizeEgyptianPhone(form.phone);
  const trimmedAddress = form.address.trim();

  if (trimmedName.length < 3) {
    errors.name = 'اكتب اسمك الثنائي أو الثلاثي عشان المندوب يتواصل معاك';
  }

  if (!validateEgyptianPhone(form.phone)) {
    errors.phone = 'اكتب رقم موبايل مصري صحيح مكوّن من 11 رقم (يبدأ بـ 010 أو 011 أو 012 أو 015)';
  }

  if (!form.governorateId || !GOVERNORATES.some((g) => g.id === form.governorateId)) {
    errors.governorateId = 'اختار المحافظة';
  }

  if (trimmedAddress.length < 8) {
    errors.address = 'اكتب العنوان بالتفصيل (المنطقة، الشارع، رقم العمارة)';
  }

  return {
    valid: Object.keys(errors).length === 0,
    normalizedPhone,
    errors,
  };
}

export function formatEgp(amount: number): string {
  return `${Math.round(amount).toLocaleString('en-US')} ج.م`;
}

export function generateOrderCode(seed?: number): string {
  const num = seed !== undefined ? seed : Math.floor(1000 + Math.random() * 9000);
  return `WAJD-${num}`;
}
