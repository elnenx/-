import { type CategoryId, type FrameOption, type SizeOption } from '../utils/storeLogic';

export const IMAGES = {
  sinaiDunes: '/src/assets/images/art_sinai_dunes_triptych_1796084788053.jpg',
  arabianHorse: '/src/assets/images/art_arabian_horse_1796084788555.jpg',
  saduHeritage: '/src/assets/images/art_sadu_heritage_1796084788606.jpg',
  arabicCoffee: '/src/assets/images/art_arabic_coffee_dallah_1796084789755.jpg',
  desertMoon: '/src/assets/images/art_desert_moon_palms_1796084790059.jpg',
  canvasMacro: '/src/assets/images/canvas_macro_texture_1796084790032.jpg',
} as const;

export interface WallSwatch {
  id: string;
  label: string;
  hex: string;
  isDark: boolean;
}

export const WALL_SWATCHES: WallSwatch[] = [
  { id: 'vanilla', label: 'فانيلا', hex: '#FAF6EE', isDark: false },
  { id: 'warm-sand', label: 'رملي دافئ', hex: '#E6DEC8', isDark: false },
  { id: 'modern-gray', label: 'رمادي مودرن', hex: '#CBD2D9', isDark: false },
  { id: 'dark-navy', label: 'كحلي داكن', hex: '#162642', isDark: true },
];

export const SIZE_OPTIONS: SizeOption[] = [
  {
    id: '40x60',
    label: '40×60 سم',
    shortLabel: '40×60',
    dimensionsText: 'قطعة واحدة · مناسب للممرات والزوايا',
    multiplier: 1,
    isTriptych: false,
  },
  {
    id: '60x90',
    label: '60×90 سم',
    shortLabel: '60×90',
    dimensionsText: 'قطعة واحدة · مقاس مثالي لغرف النوم',
    multiplier: 1.55,
    isTriptych: false,
  },
  {
    id: '70x100',
    label: '70×100 سم',
    shortLabel: '70×100',
    dimensionsText: 'قطعة كبيرة · حضور واضح فوق الكنبة',
    multiplier: 2.0,
    isTriptych: false,
  },
  {
    id: 'triptych-jumbo',
    label: 'طقم 3 قطع جامبو',
    shortLabel: '3 قطع جامبو',
    dimensionsText: '3 لوحات (كل لوحة 50×70 سم) · خصم 20%',
    multiplier: 3.2,
    isTriptych: true,
    discountBadge: 'وفر 20%',
  },
];

export const FRAME_OPTIONS: FrameOption[] = [
  {
    id: 'natural-wood',
    label: 'خشبي طبيعي',
    swatchColor: '#C59B6D',
    borderColor: '#B58958',
    extraCost: 140,
  },
  {
    id: 'matte-black',
    label: 'أسود مطفي',
    swatchColor: '#1E242B',
    borderColor: '#1A1F26',
    extraCost: 140,
  },
  {
    id: 'gold',
    label: 'ذهبي',
    swatchColor: '#D4AF37',
    borderColor: '#C69D2C',
    extraCost: 210,
  },
  {
    id: 'frameless',
    label: 'بدون برواز',
    swatchColor: '#F4EFE6',
    borderColor: 'transparent',
    extraCost: 0,
  },
];

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  basePrice40x60: number;
  image: string;
  imageCropScale: string;
  macroNote: string;
  defaultSizeId: '60x90' | '70x100' | 'triptych-jumbo';
  isThreePieceSet?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: 'sinai-dunes-triptych',
    title: 'كثبان سيناء عند الغروب',
    subtitle: 'طقم ريسبشن 3 قطع · كانفاس 380 جم',
    category: 'reception',
    categoryLabel: 'أطقم الريسبشن',
    basePrice40x60: 450,
    image: IMAGES.sinaiDunes,
    imageCropScale: 'scale-[1.32] object-center',
    macroNote: 'طباعة أصلية على كانفاس قطني مشدود على خشب سويدي سمك 3 سم',
    defaultSizeId: 'triptych-jumbo',
    isThreePieceSet: true,
  },
  {
    id: 'arabian-steed-ink',
    title: 'صهيل الخيل العربي',
    subtitle: 'حبر كحلي ولمسات ذهب · كانفاس مشدود',
    category: 'horses-coffee',
    categoryLabel: 'الخيل والقهوة العربية',
    basePrice40x60: 480,
    image: IMAGES.arabianHorse,
    imageCropScale: 'scale-[1.28] object-center',
    macroNote: 'تفاصيل نسيج الكانفاس البارز مع زوايا خشبية مقواة لا تتأثر بالرطوبة',
    defaultSizeId: '70x100',
  },
  {
    id: 'sadu-geometric-weave',
    title: 'نقوش السدو السيناوي',
    subtitle: 'هندسة بدوية تراثية · ألوان ثابتة',
    category: 'sadu-heritage',
    categoryLabel: 'نقوش السدو والتراث',
    basePrice40x60: 450,
    image: IMAGES.saduHeritage,
    imageCropScale: 'scale-[1.56] object-[54%_38%]',
    macroNote: 'أحبار إيطالية مقاومة لأشعة الشمس مع ملمس نسيجي غني وطبيعي',
    defaultSizeId: '70x100',
  },
  {
    id: 'dallah-desert-nights',
    title: 'دَلّة القهوة ونجوم الصحراء',
    subtitle: 'فخامة الضيافة العربية · تصميم حصري',
    category: 'horses-coffee',
    categoryLabel: 'الخيل والقهوة العربية',
    basePrice40x60: 460,
    image: IMAGES.arabicCoffee,
    imageCropScale: 'scale-[1.16] object-center',
    macroNote: 'سطح مطفي يمنع انعكاس إضاءة النجف مع تشطيب برواز دقيق الزوايا',
    defaultSizeId: '60x90',
  },
  {
    id: 'oasis-crescent-moon',
    title: 'واحة الهلال والنخيل',
    subtitle: 'سكينة الليل البدوي · كحلي وتيراكوتا',
    category: 'reception',
    categoryLabel: 'أطقم الريسبشن',
    basePrice40x60: 490,
    image: IMAGES.desertMoon,
    imageCropScale: 'scale-[1.32] object-center',
    macroNote: 'شد يدوي محكم على شاسيه خشب طبيعي مع تعليقة معدنية جاهزة للتركيب',
    defaultSizeId: 'triptych-jumbo',
    isThreePieceSet: true,
  },
  {
    id: 'nomad-horizon-trio',
    title: 'أفق البادية الهندسي',
    subtitle: 'تدرجات رملية وتفاصيل سدو دقيقة',
    category: 'sadu-heritage',
    categoryLabel: 'نقوش السدو والتراث',
    basePrice40x60: 450,
    image: IMAGES.sinaiDunes,
    imageCropScale: 'scale-[1.46] object-[65%_50%]',
    macroNote: 'نسيج كانفاس سميك 100% قطن يحافظ على حدة الخطوط الهندسية البدوية',
    defaultSizeId: '60x90',
  },
];

export interface BentoCollection {
  id: Exclude<CategoryId, 'all'>;
  title: string;
  caption: string;
  itemCountLabel: string;
  image: string;
  featuredSpan: string;
}

export const BENTO_COLLECTIONS: BentoCollection[] = [
  {
    id: 'reception',
    title: 'أطقم الريسبشن',
    caption: 'تناسق 3 قطع يملأ الحائط فوق الكنبة الرئيسية بفخامة الصحراء',
    itemCountLabel: 'الأكثر مبيعاً · خصم 20%',
    image: IMAGES.sinaiDunes,
    featuredSpan: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'horses-coffee',
    title: 'الخيل والقهوة العربية',
    caption: 'أصالة الكرم العربي والفروسية بروح عصرية هادئة',
    itemCountLabel: 'تصاميم حصرية',
    image: IMAGES.arabianHorse,
    featuredSpan: 'md:col-span-1',
  },
  {
    id: 'sadu-heritage',
    title: 'نقوش السدو والتراث',
    caption: 'رموز السدو الهندسية بألوان الكحلي والتيراكوتا والفانيلا',
    itemCountLabel: 'روح سيناء والنوبة',
    image: IMAGES.saduHeritage,
    featuredSpan: 'md:col-span-1',
  },
];

export interface CustomerReel {
  id: string;
  customerName: string;
  city: string;
  neighborhood: string;
  quote: string;
  duration: string;
  productId: string;
  sizeId: '60x90' | '70x100' | 'triptych-jumbo';
  frameId: 'natural-wood' | 'matte-black' | 'gold';
  image: string;
  wallColor: string;
  sofaColor: string;
}

export const CUSTOMER_REELS: CustomerReel[] = [
  {
    id: 'reel-cairo',
    customerName: 'سلمى الشافعي',
    city: 'القاهرة',
    neighborhood: 'التجمع الخامس',
    quote: 'وصلني في يومين متغلف كويس جداً والألوان على الحقيقة أحلى من الصور بكتير',
    duration: '0:24',
    productId: 'sinai-dunes-triptych',
    sizeId: 'triptych-jumbo',
    frameId: 'natural-wood',
    image: IMAGES.sinaiDunes,
    wallColor: '#EDE6D8',
    sofaColor: '#3C4856',
  },
  {
    id: 'reel-alex',
    customerName: 'كريم المنشاوي',
    city: 'إسكندرية',
    neighborhood: 'سموحة',
    quote: 'طقم الخيل بالبرواز الأسود المطفي نقل الريسبشن لحتة تانية خالص',
    duration: '0:19',
    productId: 'arabian-steed-ink',
    sizeId: '70x100',
    frameId: 'matte-black',
    image: IMAGES.arabianHorse,
    wallColor: '#D8DDE2',
    sofaColor: '#253244',
  },
  {
    id: 'reel-mansoura',
    customerName: 'ندى عبد الرحمن',
    city: 'المنصورة',
    neighborhood: 'حي الجامعة',
    quote: 'عاينت الكانفاس قبل ما أدفع للمندوب، الخامة تقيلة ومشدودة بإتقان',
    duration: '0:28',
    productId: 'sadu-geometric-weave',
    sizeId: '70x100',
    frameId: 'gold',
    image: IMAGES.saduHeritage,
    wallColor: '#F3EAD8',
    sofaColor: '#7A543E',
  },
  {
    id: 'reel-zayed',
    customerName: 'يوسف حلمي',
    city: 'الشيخ زايد',
    neighborhood: 'بيفرلي هيلز',
    quote: 'ركن القهوة بقى أجمل مكان في البيت مع تابلوه الدلّة والنجوم',
    duration: '0:21',
    productId: 'dallah-desert-nights',
    sizeId: '60x90',
    frameId: 'natural-wood',
    image: IMAGES.arabicCoffee,
    wallColor: '#1B2D4B',
    sofaColor: '#C9B89E',
  },
];
