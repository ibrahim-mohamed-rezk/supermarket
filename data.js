// Mock catalog for ماركت فايد supermarket app (دمياط)
// Prices in EGP. tint = CSS variable name for placeholder fallback color.
// img = real product photo (Unsplash) — with placeholder fallback on load error.

// helper
const U = (id, kw) => `https://images.unsplash.com/${id}?w=520&q=80&auto=format&fit=crop`;

window.CATEGORIES = [
  { id: 'cheese', name: 'أجبان',        tint: 'cream',  img: U('photo-1452195100486-9cc805987862') },
  { id: 'bread',  name: 'مخبوزات',      tint: 'bread',  img: U('photo-1509440159596-0249088772ff') },
  { id: 'dairy',  name: 'ألبان',        tint: 'cream',  img: U('photo-1550583724-b2692b85b150') },
  { id: 'veg',    name: 'خضروات',       tint: 'leaf',   img: U('photo-1518977822534-7049a61ee0c2') },
  { id: 'fruit',  name: 'فواكه',        tint: 'tomato', img: U('photo-1610832958506-aa56368176cf') },
  { id: 'meat',   name: 'لحوم ودواجن',  tint: 'meat',   img: U('photo-1607623814075-e51df1bdc82f') },
  { id: 'fish',   name: 'أسماك',        tint: 'fish',   img: U('photo-1535089894977-83d18d1ba1f0') },
  { id: 'pantry', name: 'بقالة',         tint: 'grain', img: U('photo-1586201375761-83865001e31c') },
  { id: 'drinks', name: 'مشروبات',      tint: 'citrus', img: U('photo-1625772299848-391b6a87d7b3') },
  { id: 'sweets', name: 'حلويات',        tint: 'honey', img: U('photo-1486427944299-d1955d23e34d') },
];

window.PRODUCTS = [
  // ─── CHEESE (featured) ─────────────────────────────
  { id: 'c01', name: 'جبن دمياطي قديم',    unit: '٥٠٠ جم',  price: 145, was: 175, cat: 'cheese', tint: 'cream',  tag: 'sale',
    img: U('photo-1452195100486-9cc805987862') },
  { id: 'c02', name: 'جبن فيتا بلدي',       unit: '٢٥٠ جم',  price: 58,             cat: 'cheese', tint: 'cream',  tag: 'fresh',
    img: U('photo-1486297678162-eb2a19b0a32d') },
  { id: 'c03', name: 'جبن رومي مستوي',      unit: '٢٥٠ جم',  price: 95,             cat: 'cheese', tint: 'honey',
    img: U('photo-1559561853-08451507cbe7') },
  { id: 'c04', name: 'جبن موزاريلا',         unit: '٢٠٠ جم',  price: 75,  was: 89,  cat: 'cheese', tint: 'cream', tag: 'sale',
    img: U('photo-1626957341926-98752fc2bbf3') },
  { id: 'c05', name: 'جبن قريش بلدي',        unit: '٢٥٠ جم',  price: 28,             cat: 'cheese', tint: 'cream',
    img: U('photo-1559561853-08451507cbe7') },
  { id: 'c06', name: 'جبن شيدر مبشور',       unit: '٢٠٠ جم',  price: 88,             cat: 'cheese', tint: 'honey', tag: 'new',
    img: U('photo-1486297678162-eb2a19b0a32d') },

  // ─── BREAD (featured) ──────────────────────────────
  { id: 'b01', name: 'عيش بلدي طازج',        unit: '٥ أرغفة', price: 10,             cat: 'bread',  tint: 'bread',  tag: 'fresh',
    img: U('photo-1509440159596-0249088772ff') },
  { id: 'b02', name: 'فينو طازج',             unit: '٥ قطع',  price: 18,             cat: 'bread',  tint: 'bread',
    img: U('photo-1568471173242-461f0a730452') },
  { id: 'b03', name: 'كرواسون زبدة',          unit: '٣ قطع',  price: 35,  was: 45,   cat: 'bread',  tint: 'bread', tag: 'sale',
    img: U('photo-1555507036-ab1f4038808a') },
  { id: 'b04', name: 'خبز شوفان كامل',        unit: '٤٠٠ جم', price: 24,             cat: 'bread',  tint: 'grain',
    img: U('photo-1586444248902-2f64eddc13df') },
  { id: 'b05', name: 'توست أبيض',             unit: '٦٠٠ جم', price: 28,             cat: 'bread',  tint: 'cream',
    img: U('photo-1509440159596-0249088772ff') },
  { id: 'b06', name: 'كعك بالسمسم',           unit: '٦ قطع',  price: 32,             cat: 'bread',  tint: 'honey',  tag: 'new',
    img: U('photo-1486427944299-d1955d23e34d') },

  // ─── DAIRY ─────────────────────────────────────────
  { id: 'd01', name: 'حليب طازج كامل',        unit: 'لتر',     price: 32,             cat: 'dairy',  tint: 'cream',
    img: U('photo-1550583724-b2692b85b150') },
  { id: 'd02', name: 'زبادي يوناني',          unit: '٢٠٠ جم', price: 22, was: 28,    cat: 'dairy',  tint: 'cream', tag: 'sale',
    img: U('photo-1571212515416-fbc2ce3b5a93') },
  { id: 'd03', name: 'زبدة فلاحي',             unit: '٢٥٠ جم', price: 78,             cat: 'dairy',  tint: 'honey',
    img: U('photo-1589985270826-4b7bb135bc9d') },
  { id: 'd04', name: 'قشطة طازجة',             unit: '٢٠٠ جم', price: 42,             cat: 'dairy',  tint: 'cream', tag: 'fresh',
    img: U('photo-1628088062854-d1870b4553da') },

  // ─── VEGETABLES ────────────────────────────────────
  { id: 'v01', name: 'خس روماني',              unit: 'حبة',     price: 12,             cat: 'veg',    tint: 'leaf',   tag: 'fresh',
    img: U('photo-1556909114-f6e7ad7d3136') },
  { id: 'v02', name: 'خيار محشي',              unit: '١ كجم',   price: 18,             cat: 'veg',    tint: 'leaf',
    img: U('photo-1604977042946-1eecc30f269a') },
  { id: 'v03', name: 'بصل أحمر',               unit: '١ كجم',   price: 14,             cat: 'veg',    tint: 'berry',
    img: U('photo-1580201092675-a0a6a6cafbb1') },
  { id: 'v04', name: 'بطاطس',                   unit: '١ كجم',   price: 16, was: 22,    cat: 'veg',    tint: 'grain',  tag: 'sale',
    img: U('photo-1518977676601-b53f82aba655') },
  { id: 'v05', name: 'جزر طازج',               unit: '١ كجم',   price: 20,             cat: 'veg',    tint: 'spice',  tag: 'fresh',
    img: U('photo-1598170845058-32b9d6a5da37') },
  { id: 'v06', name: 'فلفل ألوان',             unit: '٥٠٠ جم',  price: 38,             cat: 'veg',    tint: 'tomato',
    img: U('photo-1525607551316-4a8e36567e34') },

  // ─── FRUIT ────────────────────────────────────────
  { id: 'f01', name: 'طماطم بلدي',             unit: '١ كجم',   price: 28, was: 35,    cat: 'fruit',  tint: 'tomato', tag: 'sale',
    img: U('photo-1561136594-7f68413baa99') },
  { id: 'f02', name: 'فراولة قرمزية',          unit: '٥٠٠ جم',  price: 65,             cat: 'fruit',  tint: 'berry',  tag: 'fresh',
    img: U('photo-1543528176-61b239494933') },
  { id: 'f03', name: 'برتقال أبو سرة',         unit: '١ كجم',   price: 32,             cat: 'fruit',  tint: 'citrus',
    img: U('photo-1547514701-42782101795e') },
  { id: 'f04', name: 'موز بلدي',                unit: '١ كجم',   price: 24, was: 30,    cat: 'fruit',  tint: 'honey',  tag: 'sale',
    img: U('photo-1571771019784-3ff35f4f4277') },
  { id: 'f05', name: 'تفاح أحمر',              unit: '١ كجم',   price: 58,             cat: 'fruit',  tint: 'tomato',
    img: U('photo-1568702846914-96b305d2aaeb') },
  { id: 'f06', name: 'مانجو أبيض',             unit: '١ كجم',   price: 95,             cat: 'fruit',  tint: 'citrus', tag: 'new',
    img: U('photo-1553279030-83ba509d3851') },

  // ─── MEAT ─────────────────────────────────────────
  { id: 'm01', name: 'دجاج طازج كامل',         unit: 'كجم',     price: 110,            cat: 'meat',   tint: 'meat',   tag: 'fresh',
    img: U('photo-1587593810167-a84920ea0781') },
  { id: 'm02', name: 'لحم بقري مفروم',         unit: '٥٠٠ جم', price: 185,            cat: 'meat',   tint: 'meat',
    img: U('photo-1607623814075-e51df1bdc82f') },

  // ─── PANTRY ───────────────────────────────────────
  { id: 'g01', name: 'أرز مصري فاخر',          unit: '٢ كجم',   price: 65,             cat: 'pantry', tint: 'grain',
    img: U('photo-1586201375761-83865001e31c') },
  { id: 'g02', name: 'زيت زيتون بكر',          unit: '٥٠٠ مل',  price: 145, was: 175,  cat: 'pantry', tint: 'leaf',   tag: 'sale',
    img: U('photo-1474979266404-7eaacbcd87c5') },
];

// ─── Promo banners shown at the very top of the home screen ─────
window.PROMOS = [
  {
    id: 'pr1',
    eyebrow: 'عرض الافتتاح',
    title: 'خصم ٣٠٪ على\nالجبن الدمياطي',
    sub: 'صنع محلي · على مدار اليوم',
    cta: 'تسوّق الجبن',
    target: 'cheese',
    accent: '#0D1F4A',
    img: U('photo-1452195100486-9cc805987862'),
  },
  {
    id: 'pr2',
    eyebrow: 'كل صباح من الفرن',
    title: 'مخبوزات طازجة\nمن ٥ صباحاً',
    sub: 'عيش بلدي · فينو · كرواسون',
    cta: 'اطلب الآن',
    target: 'bread',
    accent: '#c8602e',
    img: U('photo-1509440159596-0249088772ff'),
  },
  {
    id: 'pr3',
    eyebrow: 'توصيل دمياط',
    title: 'مجاناً لأول طلب\nأكثر من ٢٠٠ ج.م',
    sub: 'في خلال ٢٥ دقيقة لباب البيت',
    cta: 'استخدم MARKET25',
    target: 'cheese',
    accent: '#E30613',
    img: U('photo-1583863788434-e58a36330cf0') /* delivery scene fallback */,
  },
];

// canonical "in cart" starting state — for showing a populated cart
window.INITIAL_CART = [
  { id: 'c01', qty: 1 },   // جبن دمياطي
  { id: 'b01', qty: 2 },   // عيش بلدي
  { id: 'd01', qty: 1 },   // حليب
  { id: 'f02', qty: 1 },   // فراولة
];
