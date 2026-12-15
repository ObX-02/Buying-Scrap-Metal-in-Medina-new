import heroBackdropImg from '../assets/images/hero_madinah_metallic_backdrop_1797349337858.jpg';
import copperStudioImg from '../assets/images/service_copper_wire_studio_1797349338414.jpg';
import acStudioImg from '../assets/images/service_ac_unit_studio_1797349338304.jpg';
import kitchenStudioImg from '../assets/images/service_aluminum_kitchen_studio_1797349338902.jpg';
import steelStudioImg from '../assets/images/service_steel_appliances_studio_1797349338190.jpg';
import ctaBannerImg from '../assets/images/cta_madinah_pickup_banner_1797349338963.jpg';
import { BuiltInPageId, CmsPageRecord, PageSeoConfig, ScrapRateRecord, SiteSettings } from '../types/cms';

export type Language = 'en' | 'ar';

export const GENERATED_ASSETS = {
  heroBackdrop: heroBackdropImg,
  copperStudio: copperStudioImg,
  acStudio: acStudioImg,
  kitchenStudio: kitchenStudioImg,
  steelStudio: steelStudioImg,
  ctaBanner: ctaBannerImg,
};

export const BUSINESS_INFO = {
  brandName: 'Buying Scrap Metal in Madinah',
  brandNameAr: 'شراء سكراب المعادن بالمدينة المنورة',
  ownerName: 'Saddam Hussain',
  ownerNameAr: 'صدام حسين',
  phoneDisplay: '0577894248',
  phoneIntl: '+966577894248',
  whatsappUrl: 'https://wa.me/966577894248',
  email: 'saddamh0269806@gmail.com',
  cityEn: 'Al-Madinah Al-Munawwarah, Saudi Arabia',
  cityAr: 'المدينة المنورة، المملكة العربية السعودية',
  hoursEn: 'Open 24 Hours · 7 Days a Week',
  hoursAr: 'متاح ٢٤ ساعة · طوال أيام الأسبوع',
  yardVideoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-12_at_9.16.08_PM_f6847e6d.mp4',
  heroImageSrc: heroBackdropImg,
  ctaImageSrc: ctaBannerImg,
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brandName: BUSINESS_INFO.brandName,
  ownerName: BUSINESS_INFO.ownerName,
  phone: BUSINESS_INFO.phoneDisplay,
  email: BUSINESS_INFO.email,
  availabilityEn: 'Open 24 Hours · 7 Days a Week',
  availabilityAr: 'متاح ٢٤ ساعة · طوال أيام الأسبوع',
  locationAddressEn: 'GHXW+M44 Madinah, Saudi Arabia (Al-Madinah Al-Munawwarah)',
  locationAddressAr: 'GHXW+M44، المدينة المنورة، المملكة العربية السعودية',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=GHXW%2BM44+Madinah+Saudi+Arabia',
};

export const DEFAULT_PAGE_SEO: Record<BuiltInPageId, PageSeoConfig> = {
  home: {
    pageId: 'home',
    title: 'Buying Scrap Metal in Madinah | 24/7 Instant Cash & Pickup',
    metaDescription:
      'Sell copper, aluminum kitchens, old ACs, iron, and appliances in Madinah 24/7 for top cash. Same-day pickup and digital weighing by Saddam Hussain. Call 0577894248.',
    keywords:
      'buying scrap metal in madinah, scrap buyer madinah, 24 hours scrap pickup madinah, sell copper madinah, used ac buyer madinah, شراء سكراب المدينة المنورة',
    ogTitle: 'Buying Scrap Metal in Madinah | 24/7 Instant Cash & Pickup',
    ogDescription:
      'Open 24 hours in Al-Madinah Al-Munawwarah. Top cash paid for copper, aluminum kitchens, window & split ACs, steel, and home appliances.',
  },
  services: {
    pageId: 'services',
    title: 'Scrap Metal & AC Buying Services | Madinah 24/7',
    metaDescription:
      'Explore all scrap materials bought 24 hours in Madinah: copper cables, brass, extruded aluminum, kitchen cabinets, window & split ACs, gas ovens, and steel.',
    keywords: 'scrap services madinah, copper scrap buyer, aluminum kitchen buyer madinah',
    ogTitle: 'Scrap Metal & Appliance Buying Services in Madinah',
    ogDescription: 'Full dismantling, digital weighing, and instant cash payout across Madinah.',
  },
  gallery: {
    pageId: 'gallery',
    title: 'Madinah Scrap Yard Video & Recent Purchases Gallery',
    metaDescription:
      'Watch our live Madinah scrap collection yard walkthrough video and browse real ACs, aluminum kitchens, and appliances bought by Saddam Hussain.',
    keywords: 'madinah scrap yard video, used ac purchases madinah, aluminum kitchen scrap photos',
    ogTitle: 'Inside Our Madinah Scrap Collection Yard',
    ogDescription: 'Real video tour and verified customer buybacks across Al-Madinah.',
  },
  estimator: {
    pageId: 'estimator',
    title: 'Madinah Scrap Price Estimator | Copper, Aluminum & AC Rates',
    metaDescription:
      'Calculate an instant SAR estimate for scrap copper, brass, aluminum frames, steel, window ACs, and kitchens in Madinah before booking your free 24/7 pickup.',
    keywords: 'scrap copper price madinah, scrap metal rates sar, scrap calculator madinah',
    ogTitle: 'Scrap Metal Value Estimator — Madinah SAR Rates',
    ogDescription: 'Check indicative buying rates in SAR and book free 24-hour pickup.',
  },
  coverage: {
    pageId: 'coverage',
    title: '24/7 Madinah Service Location & Neighborhood Coverage',
    metaDescription:
      '24-hour scrap pickup coverage across Al-Haram, Quba, Al-Aziziyah, Uhud, Al-Awali, King Fahd District, and Madinah Industrial Zone.',
    keywords: 'scrap pickup quba madinah, aziziyah scrap buyer, madinah industrial scrap yard',
    ogTitle: '24/7 Pickup Coverage Across Every Madinah District',
    ogDescription: '30–60 minute dispatch anywhere in Al-Madinah Al-Munawwarah.',
  },
  articles: {
    pageId: 'articles',
    title: 'Scrap Metal Guides & Price Articles | Madinah Recycling',
    metaDescription:
      'Read expert local guides on sorting copper, selling broken AC units, and getting top scrap metal payouts in Al-Madinah Al-Munawwarah.',
    keywords: 'madinah scrap metal blog, copper sorting guide saudi, sell broken ac madinah',
    ogTitle: 'Madinah Scrap Metal Guides & Market Updates',
    ogDescription: 'Helpful guides for homeowners, contractors, and hotels in Madinah.',
  },
  contact: {
    pageId: 'contact',
    title: 'Contact Saddam Hussain | 24/7 Scrap Pickup 0577894248',
    metaDescription:
      'Call or WhatsApp 0577894248 or email saddamh0269806@gmail.com anytime—open 24 hours in Madinah for free scrap metal and AC pickup.',
    keywords: 'contact scrap buyer madinah, 0577894248, saddam hussain scrap madinah',
    ogTitle: 'Book 24/7 Free Scrap Pickup in Madinah',
    ogDescription: 'Call 0577894248 or send your district details for immediate dispatch.',
  },
};

export interface ScrapMaterial {
  id: string;
  slug: string;
  number: string;
  filterGroup: 'metals' | 'ac' | 'kitchen';
  titleEn: string;
  titleAr: string;
  metaEn: string;
  metaAr: string;
  descriptionEn: string;
  descriptionAr: string;
  imageSrc: string;
  altEn: string;
  estimatorCategory: string;
}

export const SCRAP_MATERIALS: ScrapMaterial[] = [
  {
    id: 'copper-brass',
    slug: 'copper-wires-pipes-and-brass',
    number: '01.',
    filterGroup: 'metals',
    titleEn: 'Copper Wires, Pipes & Brass Fittings',
    titleAr: 'أسلاك وأنابيب النحاس والقطع النحاسية',
    metaEn: 'Bare Bright & Insulated · 24–32 SAR/kg',
    metaAr: 'نحاس أحمر وأصفر · ٢٤–٣٢ ريال/كجم',
    descriptionEn:
      'Top market rates in Madinah for stripped electrical cables, AC copper tubing, plumbing pipes, busbars, and clean brass valves.',
    descriptionAr:
      'أعلى أسعار السوق في المدينة المنورة لأسلاك النحاس الكهربائية، أنابيب المكيفات النحاسية، والمواسير والنحاس الأصفر.',
    imageSrc: copperStudioImg,
    altEn: 'Sorted bright copper wires, copper pipes, and brass plumbing fittings',
    estimatorCategory: 'copper',
  },
  {
    id: 'window-split-ac',
    slug: 'window-and-split-ac-units',
    number: '02.',
    filterGroup: 'ac',
    titleEn: 'Window & Split AC Units',
    titleAr: 'مكيفات الشباك والسبليت المستعملة والخردة',
    metaEn: 'Working or Broken · 120–280 SAR/unit',
    metaAr: 'تعمل أو معطلة · ١٢٠–٢٨٠ ريال/وحدة',
    descriptionEn:
      'We buy complete window ACs, split indoor and outdoor units, damaged condensers, and copper coils 24 hours a day across Madinah.',
    descriptionAr:
      'نشتري مكيفات الشباك والسبليت كاملة، الوحدات الخارجية، والكمبروسرات المعطلة أو الشغالة ٢٤ ساعة في المدينة المنورة.',
    imageSrc: acStudioImg,
    altEn: 'Industrial AC condenser unit with copper cooling coils and aluminum fins',
    estimatorCategory: 'ac_unit',
  },
  {
    id: 'aluminum-kitchens',
    slug: 'aluminum-kitchen-cabinets-and-steel-sinks',
    number: '03.',
    filterGroup: 'kitchen',
    titleEn: 'Aluminum Kitchen Cabinets & Steel Sinks',
    titleAr: 'مطابخ الألمنيوم المستعملة والمجالي',
    metaEn: 'Free Dismantling · 80–160 SAR/m',
    metaAr: 'فك مجاني · ٨٠–١٦٠ ريال/متر',
    descriptionEn:
      'Renovating your home or apartment in Madinah? Our crew dismantles and buys complete aluminum kitchens, marble tops, and steel sinks.',
    descriptionAr:
      'هل تجدد مطبخك في المدينة المنورة؟ فريقنا يقوم بفك وشراء مطابخ الألمنيوم الكاملة وأحواض الغسيل الستانلس ستيل فوراً.',
    imageSrc: kitchenStudioImg,
    altEn: 'Modern brushed aluminum kitchen cabinets and double stainless steel sink counter',
    estimatorCategory: 'kitchen',
  },
  {
    id: 'aluminum-steel',
    slug: 'aluminum-iron-and-steel-beams',
    number: '04.',
    filterGroup: 'metals',
    titleEn: 'Extruded Aluminum, Iron & Steel Beams',
    titleAr: 'مقاطع الألمنيوم والحديد والستانلس ستيل',
    metaEn: 'Workshops & Sites · 50 kg to Multi-Ton',
    metaAr: 'مخلفات الورش والمقاولات · كميات كبيرة',
    descriptionEn:
      'We collect window frames, structural I-beams, rebar offcuts, stainless steel sheets, and factory metal waste with flatbed truck loading.',
    descriptionAr:
      'نشتري إطارات الألمنيوم، جسور الحديد، حديد التسليح، وألواح الستانلس ستيل مع تحميل مجاني من موقعك.',
    imageSrc: steelStudioImg,
    altEn: 'Stacked aluminum profiles, stainless steel sheets, and iron beams',
    estimatorCategory: 'aluminum',
  },
  {
    id: 'home-appliances',
    slug: 'gas-stoves-ovens-and-washing-machines',
    number: '05.',
    filterGroup: 'kitchen',
    titleEn: 'Gas Stoves, Ovens & Washing Machines',
    titleAr: 'أفران الغاز والغسالات والأجهزة المنزلية',
    metaEn: 'Appliance Buyback · 24/7 Removal',
    metaAr: 'شراء الأجهزة المنزلية · سحب فوري',
    descriptionEn:
      'Instant cash offers for stainless steel 5-burner gas ranges, automatic and twin-tub washing machines, refrigerators, and water heaters.',
    descriptionAr:
      'أسعار فورية لأفران الغاز ٥ عيون، الغسالات الأوتوماتيك والعادية، الثلاجات، وسخانات المياه التالفة والمستعملة.',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_9.16.10_PM_66780b00.jpeg',
    altEn: 'Five-burner stainless steel gas stove and oven for collection in Madinah',
    estimatorCategory: 'appliance',
  },
  {
    id: 'fleet-pickup',
    slug: '24-7-truck-dispatch-and-digital-weighing',
    number: '06.',
    filterGroup: 'metals',
    titleEn: '24/7 Truck Dispatch & Digital Weighing',
    titleAr: 'سيارات نقل ٢٤ ساعة وميزان إلكتروني معتمد',
    metaEn: '30–60 Min Arrival · Zero Deductions',
    metaAr: 'وصول سريع · وزن شفاف أمام العميل',
    descriptionEn:
      'Our flatbed trucks and portable digital scales come straight to your gate day or night. Watch the exact kilogram reading and get paid.',
    descriptionAr:
      'تصل شاحناتنا مع الميزان الإلكتروني إلى موقعك ٢٤ ساعة. شاهد الوزن الدقيق بالكيلو واستلم المبلغ كاش أو تحويل فوراً.',
    imageSrc: ctaBannerImg,
    altEn: 'Flatbed pickup truck parked on a digital floor scale at the Madinah scrap yard',
    estimatorCategory: 'steel',
  },
];

export const DEFAULT_CMS_PAGES: CmsPageRecord[] = [
  {
    id: 'service-copper-brass',
    slug: 'copper-wires-pipes-and-brass',
    pageType: 'page',
    titleEn: 'Copper Wires, Pipes & Brass Fittings Buyer in Madinah',
    titleAr: 'شراء أسلاك وأنابيب النحاس والقطع النحاسية بالمدينة المنورة',
    excerptEn:
      'Top market SAR rates in Madinah for bare bright copper cables, insulated wiring, AC copper tubing, plumbing pipes, and brass fittings.',
    excerptAr:
      'أعلى أسعار الريال في المدينة المنورة لأسلاك النحاس الصافي والكابلات المعزولة وأنابيب المكيفات والنحاس الأصفر.',
    contentEn:
      'We pay the highest daily market rates in Al-Madinah Al-Munawwarah for all grades of copper and brass scrap, weighed openly on calibrated digital scales.\n\nAccepted items include bare bright stripped electrical cables, insulated copper wiring from construction sites, plumbing copper pipes, industrial busbars, electric motors, and solid brass valves or water fittings.\n\nWhether you have 10 kg from a home renovation or multi-ton contractor cable reels, our 24/7 pickup truck arrives directly at your Madinah location with instant SAR cash or Saudi bank transfer.',
    contentAr:
      'ندفع أعلى الأسعار اليومية في المدينة المنورة لجميع درجات النحاس الأحمر والأصفر مع وزن دقيق ومباشر على الميزان الإلكتروني.\n\nنشتري الكابلات الكهربائية المقشرة والمعزولة، أنابيب النحاس، مواتير الكهرباء، والمحابس النحاسية.\n\nتصل شاحنتنا إلى موقعك على مدار ٢٤ ساعة في جميع أحياء المدينة المنورة مع دفع فوري كاش أو تحويل بنكي.',
    seoTitle: 'Sell Copper Wires, Pipes & Brass in Madinah | 24/7 Cash',
    seoDescription:
      'Get top SAR/kg cash for bare bright copper wires, insulated cables, copper pipes, and brass in Madinah with free 24/7 pickup. Call 0577894248.',
    seoKeywords: 'sell copper wire madinah, copper scrap price madinah, brass buyer madinah, شراء نحاس المدينة المنورة',
    coverImage: copperStudioImg,
    published: true,
    authorName: 'Saddam Hussain',
  },
  {
    id: 'service-window-split-ac',
    slug: 'window-and-split-ac-units',
    pageType: 'page',
    titleEn: 'Used & Broken Window & Split AC Buyer in Madinah',
    titleAr: 'شراء مكيفات الشباك والسبليت المستعملة والخردة بالمدينة المنورة',
    excerptEn:
      'Instant cash for working, damaged, or non-working window ACs, split units, chillers, and copper cooling coils across every Madinah district.',
    excerptAr:
      'دفع فوري لمكيفات الشباك والسبليت الشغالة والمعطلة والوحدات الخارجية وملفات النحاس في جميع أحياء المدينة.',
    contentEn:
      'Replacing old air conditioners in your Madinah home, apartment building, or hotel? Buying Scrap Metal in Madinah buys complete window ACs and split AC systems in any condition—working, weak cooling, burnt compressor, or completely non-working.\n\nWe purchase all major brands including Gree, LG, Samsung, Ugine, Carrier, and central package units. Our crew safely unmounts indoor and outdoor units at zero dismantling fee.\n\nAvailable 24 hours a day across Al-Haram, Quba, Al-Aziziyah, Al-Awali, Uhud, and King Fahd District with immediate cash payout before loading.',
    contentAr:
      'هل تستبدل المكيفات القديمة في منزلك أو شقتك أو فندقك بالمدينة المنورة؟ نشتري مكيفات الشباك والسبليت بأي حالة سواء تعمل أو معطلة تماماً.\n\nنشتري جميع الماركات مثل جري، إل جي، سامسونج، يوجين، وكارير، مع فك مجاني وآمن للوحدات الداخلية والخارجية.\n\nخدمتنا متوفرة ٢٤ ساعة في الحرم وقباء والعزيزية والعوالي وأحد مع دفع فوري قبل التحميل.',
    seoTitle: 'Used & Scrap AC Units Buyer in Madinah | 24/7 Free Removal',
    seoDescription:
      'Sell working or broken window and split AC units in Madinah for 120–280 SAR/unit. Free unmounting and 24-hour pickup. Call 0577894248.',
    seoKeywords: 'used ac buyer madinah, sell broken ac madinah, scrap air conditioner madinah, شراء مكيفات مستعملة المدينة',
    coverImage: acStudioImg,
    published: true,
    authorName: 'Saddam Hussain',
  },
  {
    id: 'service-aluminum-kitchens',
    slug: 'aluminum-kitchen-cabinets-and-steel-sinks',
    pageType: 'page',
    titleEn: 'Aluminum Kitchen Cabinets & Steel Sinks Removal in Madinah',
    titleAr: 'شراء وفك مطابخ الألمنيوم المستعملة والأحواض بالمدينة المنورة',
    excerptEn:
      'Complete kitchen dismantling and instant cash buyback for aluminum wall/base cabinets, stainless steel double sinks, and countertops in Madinah.',
    excerptAr:
      'فك كامل وشراء فوري لدواليب مطابخ الألمنيوم وأحواض الستانلس ستيل والرخام في المدينة المنورة.',
    contentEn:
      'Renovating your home, villa, or apartment kitchen in Madinah? Do not pay haulers to break and discard your old cabinets—we buy your entire aluminum kitchen setup and pay you cash on the spot.\n\nOur experienced crew carefully unbolts upper and lower aluminum kitchen cabinets, stainless steel single and double sinks, exhaust hoods, and granite/marble countertops without damaging surrounding wall tiles.\n\nWe arrive 24/7 anywhere in Al-Madinah Al-Munawwarah, load everything onto our truck for free, and settle your payment in SAR cash or bank transfer immediately.',
    contentAr:
      'عند تجديد مطبخ منزلك أو شقتك في المدينة المنورة، لا تدفع تكاليف التكسير والنقل—نحن نشتري طقم المطبخ الألمنيوم بالكامل وندفع لك فوراً.\n\nيقوم فريقنا بفك الدواليب العلوية والسفلية وأحواض الستانلس ستيل والرخام بعناية تامة دون خدش السيراميك.\n\nنصل إليك خلال ٢٤ ساعة في أي حي بالمدينة المنورة مع تحميل مجاني ودفع فوري.',
    seoTitle: 'Aluminum Kitchen Cabinets & Steel Sinks Buyer | Madinah 24/7',
    seoDescription:
      'Sell used aluminum kitchen cabinets and stainless steel sinks in Madinah. Free careful dismantling and top instant cash 24/7. Call 0577894248.',
    seoKeywords: 'aluminum kitchen cabinets madinah, sell used kitchen madinah, steel sink buyer madinah, شراء مطابخ مستعملة المدينة المنورة',
    coverImage: kitchenStudioImg,
    published: true,
    authorName: 'Saddam Hussain',
  },
  {
    id: 'service-aluminum-steel',
    slug: 'aluminum-iron-and-steel-beams',
    pageType: 'page',
    titleEn: 'Extruded Aluminum, Iron & Structural Steel Buyer in Madinah',
    titleAr: 'شراء مقاطع الألمنيوم والحديد والستانلس ستيل بالمدينة المنورة',
    excerptEn:
      'Bulk and commercial scrap pickup in Madinah for aluminum window frames, steel I-beams, rebar offcuts, stainless sheets, and workshop metal.',
    excerptAr:
      'شراء كميات ومخلفات الورش والمقاولات من إطارات الألمنيوم وجسور الحديد وحديد التسليح بالمدينة المنورة.',
    contentEn:
      'We serve contractors, aluminum workshops, commercial renovations, and warehouses across Madinah Industrial Area and residential districts with reliable 24/7 metal collection.\n\nWe buy clean extruded aluminum window and door profiles, thermal-break frames, heavy structural steel I-beams, construction rebar offcuts, galvanized iron sheets, and food-grade stainless steel.\n\nHeavy flatbed trucks and digital scale receipts ensure fast site clearance and full transparent SAR valuation for loads from 50 kg up to multi-ton lots.',
    contentAr:
      'نخدم شركات المقاولات وورش الألمنيوم والمستودعات في المنطقة الصناعية وجميع أحياء المدينة المنورة على مدار ٢٤ ساعة.\n\nنشتري مقاطع الألمنيوم للشبابيك والأبواب، جسور الحديد، حديد التسليح، الصاج المجلفن، وألواح الستانلس ستيل.\n\nنوفر شاحنات سطحة وميزان إلكتروني معتمد للكميات من ٥٠ كيلو وحتى عدة أطنان.',
    seoTitle: 'Aluminum Profiles, Iron & Steel Scrap Buyer | Madinah',
    seoDescription:
      'Sell aluminum window frames, rebar, steel beams, and stainless steel scrap in Madinah. Flatbed truck pickup and digital weighing 24/7.',
    seoKeywords: 'aluminum scrap madinah, iron steel scrap madinah, rebar buyer madinah, شراء سكراب حديد المدينة',
    coverImage: steelStudioImg,
    published: true,
    authorName: 'Saddam Hussain',
  },
  {
    id: 'service-home-appliances',
    slug: 'gas-stoves-ovens-and-washing-machines',
    pageType: 'page',
    titleEn: 'Gas Stoves, Ovens & Washing Machines Buyer in Madinah',
    titleAr: 'شراء أفران الغاز والغسالات والأجهزة المنزلية بالمدينة المنورة',
    excerptEn:
      'Fast 24/7 pickup and instant cash in Madinah for 5-burner stainless gas ovens, automatic & twin-tub washing machines, fridges, and heaters.',
    excerptAr:
      'سحب فوري ٢٤ ساعة ودفع كاش لأفران الغاز ٥ عيون والغسالات الأوتوماتيك والعادية والثلاجات في المدينة المنورة.',
    contentEn:
      'Clearing out old household appliances in Madinah? We purchase used and non-working 5-burner gas stoves, electric ovens, Samsung and LG twin-tub or front-load washing machines, refrigerators, freezers, and water heaters.\n\nOur pickup team handles heavy lifting from upper-floor apartments cleanly and safely—day or night.\n\nSend a quick photo of your appliances on WhatsApp (0577894248) for an immediate price offer and same-hour collection.',
    contentAr:
      'هل لديك أجهزة منزلية مستعملة أو عطلانة في المدينة المنورة؟ نشتري أفران الغاز ٥ عيون، الغسالات الأوتوماتيك والعادية، الثلاجات، الفريزرات، وسخانات المياه.\n\nفريقنا يتولى تنزيل الأجهزة الثقيلة من الأدوار العليا بأمان وسرعة طوال ٢٤ ساعة.\n\nأرسل صورة عبر واتساب 0577894248 للحصول على تسعيرة فورية وسحب في نفس الساعة.',
    seoTitle: 'Sell Gas Stoves, Ovens & Washing Machines in Madinah',
    seoDescription:
      'Instant cash for used or broken gas ovens, washing machines, refrigerators, and appliances in Madinah with free 24/7 home pickup.',
    seoKeywords: 'sell gas stove madinah, used washing machine buyer madinah, شراء غسالات مستعملة المدينة',
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_9.16.10_PM_66780b00.jpeg',
    published: true,
    authorName: 'Saddam Hussain',
  },
  {
    id: 'service-fleet-dispatch',
    slug: '24-7-truck-dispatch-and-digital-weighing',
    pageType: 'page',
    titleEn: '24/7 Truck Dispatch & Digital Scale Weighing in Madinah',
    titleAr: 'خدمة سيارات النقل ٢٤ ساعة والميزان الإلكتروني بالمدينة المنورة',
    excerptEn:
      'Round-the-clock dispatch anywhere in Al-Madinah Al-Munawwarah within 30–60 minutes, calibrated digital scale weighing, and instant SAR settlement.',
    excerptAr:
      'وصول سريع خلال ٣٠-٦٠ دقيقة في أي حي بالمدينة المنورة، وزن إلكتروني شفاف أمامك، ودفع فوري بالريال السعودي.',
    contentEn:
      'Unlike scrap yards that close early or add hidden hauling fees, Buying Scrap Metal in Madinah operates 24 hours a day, 7 days a week.\n\nEvery dispatch truck carries portable calibrated digital scales for smaller loads, while heavy commercial truckloads are weighed directly on our certified yard weighbridge with clear receipts.\n\nYou approve the exact weight and SAR total before anything leaves your gate—paid in cash or instant Saudi bank transfer.',
    contentAr:
      'على عكس المواقع التي تغلق مبكراً أو تفرض رسوم نقل، نعمل في المدينة المنورة على مدار ٢٤ ساعة طوال أيام الأسبوع.\n\nتتوفر لدينا موازين إلكترونية دقيقة للأحمال الصغيرة وميزان شاحنات معتمد للكميات التجارية.\n\nتتحقق من الوزن والسعر الإجمالي بنفسك قبل مغادرة الشاحنة وتستلم المبلغ فوراً.',
    seoTitle: '24/7 Scrap Pickup Truck & Digital Weighing | Madinah',
    seoDescription:
      '30-60 minute 24/7 scrap pickup truck dispatch across all Madinah districts with calibrated digital scales and zero hidden fees.',
    seoKeywords: '24 hour scrap pickup madinah, digital scale scrap buyer madinah, سحب سكراب ٢٤ ساعة المدينة',
    coverImage: ctaBannerImg,
    published: true,
    authorName: 'Saddam Hussain',
  },
  {
    id: 'guide-copper-prices-madinah',
    slug: 'copper-scrap-prices-madinah-guide',
    pageType: 'article',
    titleEn: 'How to Get Top Cash for Copper & AC Coils in Madinah',
    titleAr: 'كيف تحصل على أعلى سعر لسكراب النحاس والمكيفات في المدينة المنورة',
    excerptEn:
      'Learn how separating bare bright copper wires, insulated cables, and window AC condensers maximizes your instant SAR payout.',
    excerptAr:
      'تعرف على طريقة فرز النحاس الصافي والكابلات وملفات المكيفات للحصول على أعلى قيمة فورية بالريال.',
    contentEn:
      'When selling scrap metal in Al-Madinah Al-Munawwarah, copper and brass consistently bring the highest return per kilogram.\n\nBefore our 24/7 pickup truck arrives, separating bare bright copper plumbing pipes from insulated electrical wires ensures you receive the top clean-copper rate rather than a mixed-grade average.\n\nOld window and split air conditioners—even completely non-working units from brands like Gree, LG, Samsung, and Ugine—contain valuable copper evaporators, condensers, and compressors. Our team removes them safely at no dismantling fee and pays on-site via cash or Saudi bank transfer.',
    contentAr:
      'عند بيع السكراب في المدينة المنورة، يحقق النحاس الأحمر والأصفر أعلى عائد للكيلو.\n\nقبل وصول شاحنتنا المتاحة على مدار ٢٤ ساعة، يساعد فصل مواسير النحاس النظيفة عن الأسلاك المعزولة في حصولك على أعلى سعر للنحاس الصافي.\n\nكما تحتوي مكيفات الشباك والسبليت القديمة—حتى المعطلة تماماً—على ملفات نحاسية وكمبروسرات ذات قيمة عالية، وفريقنا يقوم بفكها مجاناً والدفع فوراً كاش أو تحويل.',
    seoTitle: 'Top Copper & AC Scrap Prices Guide | Madinah',
    seoDescription:
      'Practical tips from Saddam Hussain on sorting copper pipes, electrical cables, and AC coils for maximum cash payouts in Madinah.',
    seoKeywords: 'copper scrap price madinah, ac copper coils madinah, sell copper wires madinah',
    coverImage: copperStudioImg,
    published: true,
    authorName: 'Saddam Hussain',
  },
  {
    id: 'guide-aluminum-kitchen-removal',
    slug: 'selling-used-aluminum-kitchens-madinah',
    pageType: 'article',
    titleEn: 'Selling Used Aluminum Kitchen Cabinets & Appliances in 1 Visit',
    titleAr: 'بيع مطابخ الألمنيوم والأجهزة المنزلية المستعملة في زيارة واحدة',
    excerptEn:
      'Renovating a home, apartment, or hotel kitchen in Madinah? Our crew handles dismantling, stainless steel sinks, gas ovens, and hauling 24/7.',
    excerptAr:
      'هل تجدد مطبخ منزلك أو شقتك في المدينة؟ فريقنا يتولى الفك ونقل الأفران والمجالي والألمنيوم خلال ٢٤ ساعة.',
    contentEn:
      'Kitchen renovations in Madinah often leave behind bulky aluminum wall cabinets, double stainless steel sinks, 5-burner gas ranges, and washing machines.\n\nInstead of paying haulers to clear your property, Buying Scrap Metal in Madinah purchases the entire kitchen setup and pays you cash on the spot.\n\nOur crew arrives day or night—24 hours a day across Quba, Al-Aziziyah, Al-Awali, Uhud, and central Madinah—to unbolt cabinets cleanly without damaging your tiles and weigh all aluminum frames transparently.',
    contentAr:
      'أثناء تجديد المطابخ في المدينة المنورة، تتراكم دواليب الألمنيوم والمجالي وأفران الغاز والغسالات.\n\nبدلاً من دفع تكاليف الإزالة، نشتري طقم المطبخ والأجهزة بالكامل وندفع لك فوراً في الموقع.\n\nفريقنا متاح ٢٤ ساعة في قباء والعزيزية والعوالي وأحد ووسط المدينة لفك الدواليب بعناية ونقلها مجاناً.',
    seoTitle: 'Sell Aluminum Kitchens & Appliances in Madinah 24/7',
    seoDescription:
      'Free dismantling and instant cash for aluminum kitchen cabinets, steel sinks, gas stoves, and washing machines anywhere in Madinah.',
    seoKeywords: 'aluminum kitchen scrap madinah, sell used stove madinah, مطابخ المنيوم مستعملة المدينة',
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_9.16.10_PM__1__1623c8b7.jpeg',
    published: true,
    authorName: 'Saddam Hussain',
  },
];

export interface YardPhotoItem {
  id: string;
  category: 'ac' | 'kitchen' | 'appliances' | 'metals';
  src: string;
  titleEn: string;
  titleAr: string;
  metaEn: string;
  metaAr: string;
}

export const REAL_YARD_PHOTOS: YardPhotoItem[] = [
  {
    id: 'photo-ac-gree',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_9.16.09_PM__3__65c6c9da.jpeg',
    titleEn: 'Gree Window AC Unit',
    titleAr: 'مكيف شباك جري',
    metaEn: 'Window AC · Madinah Pickup',
    metaAr: 'مكيف شباك · المدينة المنورة',
  },
  {
    id: 'photo-ac-ugine',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_9.16.09_PM__1__363c66ce.jpeg',
    titleEn: 'Ugine Platinum Window AC',
    titleAr: 'مكيف شباك يوجين بلاتينيوم',
    metaEn: 'Window AC · High Copper Coil',
    metaAr: 'مكيف شباك · ملف نحاسي',
  },
  {
    id: 'photo-ac-lg',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_9.16.09_PM__2__af44c626.jpeg',
    titleEn: 'LG AC Condenser & Copper Coils',
    titleAr: 'مكيف إل جي بملف نحاسي',
    metaEn: 'AC Coil Recovery · Verified',
    metaAr: 'استخلاص نحاس وألمنيوم',
  },
  {
    id: 'photo-ac-samsung',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_9.16.09_PM__4__6a524059.jpeg',
    titleEn: 'Samsung AC Evaporator & Fins',
    titleAr: 'مكيف شباك سامسونج',
    metaEn: 'Aluminum Fins & Copper Tubing',
    metaAr: 'زعانف ألمنيوم وأنابيب نحاس',
  },
  {
    id: 'photo-ac-open',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_9.16.08_PM_bcb02534.jpeg',
    titleEn: 'Heavy Copper Coil Window AC',
    titleAr: 'وحدة تكييف قديمة بملف نحاس',
    metaEn: 'Non-Working Scrap AC Bought',
    metaAr: 'شراء المكيفات العطلانة',
  },
  {
    id: 'photo-kitchen-full',
    category: 'kitchen',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_9.16.10_PM__1__1623c8b7.jpeg',
    titleEn: 'Complete Aluminum Kitchen Set',
    titleAr: 'طقم مطبخ ألمنيوم كامل',
    metaEn: 'Upper & Lower Cabinets · Madinah',
    metaAr: 'دواليب علوية وسفلية',
  },
  {
    id: 'photo-kitchen-sink',
    category: 'kitchen',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_9.16.10_PM__3__4a38ee76.jpeg',
    titleEn: 'Kitchen Sink Counter & Cabinets',
    titleAr: 'مغسلة مطبخ مع دواليب ألمنيوم',
    metaEn: 'Dismantled & Hauled Free',
    metaAr: 'فك وتحميل مجاني',
  },
  {
    id: 'photo-kitchen-wall',
    category: 'kitchen',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_9.16.10_PM__2__f0641d97.jpeg',
    titleEn: 'Wall-Mounted Aluminum Cabinets',
    titleAr: 'خزائن مطبخ ألمنيوم معلقة',
    metaEn: 'Clean Extruded Aluminum Scrap',
    metaAr: 'سكراب ألمنيوم نظيف',
  },
  {
    id: 'photo-appliance-stove',
    category: 'appliances',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_9.16.10_PM_66780b00.jpeg',
    titleEn: '5-Burner Stainless Gas Oven',
    titleAr: 'فرن غاز ستانلس ستيل ٥ عيون',
    metaEn: 'Kitchen Appliance · Cash Paid',
    metaAr: 'أجهزة مطبخ · دفع فوري',
  },
  {
    id: 'photo-appliance-washer',
    category: 'appliances',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_9.16.09_PM_7407c983.jpeg',
    titleEn: 'Samsung Twin-Tub Washing Machine',
    titleAr: 'غسالة سامسونج حوضين',
    metaEn: 'Home Appliance Pickup',
    metaAr: 'شراء الغسالات المستعملة',
  },
  {
    id: 'photo-ac-unistar-window',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.01_AM_8da62719.jpeg',
    titleEn: 'Unistar Window Air Conditioner',
    titleAr: 'مكيف شباك يوني ستار',
    metaEn: 'Window AC · 24/7 Removal',
    metaAr: 'مكيف شباك · فك وسحب مجاني',
  },
  {
    id: 'photo-ac-daewoo-pickup',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.01_AM__1__de7d32c7.jpeg',
    titleEn: 'Daewoo Split Outdoor Unit on Pickup',
    titleAr: 'وحدة مكيف سبليت دايو على السيارة',
    metaEn: 'Outdoor Compressor · Madinah',
    metaAr: 'كمبروسر خارجي · المدينة المنورة',
  },
  {
    id: 'photo-ac-exposed-copper',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.02_AM_e590a2e2.jpeg',
    titleEn: 'AC Copper Condenser & Tubing Core',
    titleAr: 'ملفات وأنابيب النحاس داخل المكيف',
    metaEn: 'High Copper Recovery',
    metaAr: 'نحاس نقي عالي القيمة',
  },
  {
    id: 'photo-ac-bristol-compressor',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.02_AM__1__8f6d4288.jpeg',
    titleEn: 'Bristol AC Compressor & Copper Assembly',
    titleAr: 'كمبروسر بريستول مع مواسير النحاس',
    metaEn: 'Compressor & Coil Scrap',
    metaAr: 'كمبروسرات وملفات تبريد',
  },
  {
    id: 'photo-ac-gree-daewoo-truck',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.03_AM_ecaaf1f0.jpeg',
    titleEn: 'Gree & Daewoo Split Indoor Units Lot',
    titleAr: 'مجموعة وحدات سبليت جري ودايو',
    metaEn: 'Flatbed Truck Pickup · Madinah',
    metaAr: 'شحن مباشر من العميل',
  },
  {
    id: 'photo-ac-window-coil-fins',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.03_AM__1__5f6111fa.jpeg',
    titleEn: 'Window AC Condenser Fins & Copper Loops',
    titleAr: 'راديتر مكيف شباك نحاس وألمنيوم',
    metaEn: 'Copper-Aluminum Radiator',
    metaAr: 'راديتر نحاس وألمنيوم',
  },
  {
    id: 'photo-ac-haam-split',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.03_AM__2__0744ef12.jpeg',
    titleEn: 'Haam Electric Split Indoor Unit',
    titleAr: 'وحدة مكيف سبليت هام إلكتريك',
    metaEn: 'Split AC · Instant Cash',
    metaAr: 'مكيف سبليت · دفع فوري',
  },
  {
    id: 'photo-appliance-glemgas',
    category: 'appliances',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.03_AM__3__d76e39b1.jpeg',
    titleEn: 'Glemgas 5-Burner Stainless Oven',
    titleAr: 'فرن جليم غاز ستانلس ٥ عيون',
    metaEn: 'Stainless Kitchen Range',
    metaAr: 'فرن ستانلس ستيل',
  },
  {
    id: 'photo-ac-classic-window-1',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.04_AM_a11985ad.jpeg',
    titleEn: 'Classic Window AC Unit Removal',
    titleAr: 'شراء مكيف شباك مستعمل',
    metaEn: 'Working or Faulty Bought',
    metaAr: 'شغال أو عطلان',
  },
  {
    id: 'photo-ac-lg-inverter-dual',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.04_AM__1__21f5b446.jpeg',
    titleEn: 'LG Inverter V Dual-Fan Commercial Unit',
    titleAr: 'وحدة تكييف تجارية إل جي إنفرتر مروحتين',
    metaEn: 'Commercial AC · High Value',
    metaAr: 'تكييف مركزي وتجاري',
  },
  {
    id: 'photo-ac-evaporator-assembly',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.04_AM__2__b40b8df0.jpeg',
    titleEn: 'Window AC Evaporator & Steel Chassis',
    titleAr: 'هيكل ومبخر مكيف شباك كامل',
    metaEn: 'Complete Unit Buyback',
    metaAr: 'شراء الوحدات الكاملة',
  },
  {
    id: 'photo-ac-basic-split-1',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.04_AM__3__ca5ee3bb.jpeg',
    titleEn: 'Basic Split AC Indoor Wall Unit',
    titleAr: 'وحدة مكيف سبليت بيسك داخلية',
    metaEn: 'Split AC · Free Unmount',
    metaAr: 'فك مجاني من الجدار',
  },
  {
    id: 'photo-ac-curved-window',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.05_AM_79404605.jpeg',
    titleEn: 'Curved-Grille Window AC Unit',
    titleAr: 'مكيف شباك شبك أمامي حديث',
    metaEn: '24/7 Madinah Collection',
    metaAr: 'تحصيل ٢٤ ساعة بالمدينة',
  },
  {
    id: 'photo-ac-basic-window-2',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.05_AM__1__4a3c6ec0.jpeg',
    titleEn: 'Basic Window AC Unit Pickup',
    titleAr: 'مكيف شباك بيسك مستعمل',
    metaEn: 'Any Condition Accepted',
    metaAr: 'نشتري جميع الحالات',
  },
  {
    id: 'photo-ac-carrier-coil',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.05_AM__2__c8c4a602.jpeg',
    titleEn: 'Carrier Heavy Copper Condenser Core',
    titleAr: 'ملف نحاس ثقيل مكيف كارير',
    metaEn: 'Heavy Industrial Coil',
    metaAr: 'ملفات نحاس ثقيلة',
  },
  {
    id: 'photo-ac-heavy-housing',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.05_AM__3__4ef03b59.jpeg',
    titleEn: 'Heavy Steel Window AC & Tubing',
    titleAr: 'مكيف شباك هيكل حديد وأنابيب نحاس',
    metaEn: 'Steel & Copper Recovery',
    metaAr: 'حديد ونحاس المكيفات',
  },
  {
    id: 'photo-ac-mitsubishi-daiya',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.06_AM_bee79645.jpeg',
    titleEn: 'Mitsubishi Daiya Window AC',
    titleAr: 'مكيف شباك ميتسوبيشي دايا',
    metaEn: 'Japanese Compressor AC',
    metaAr: 'مكيف كمبروسر ياباني',
  },
  {
    id: 'photo-kitchen-dismantled-frames',
    category: 'kitchen',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.06_AM__1__1345529d.jpeg',
    titleEn: 'Dismantled Aluminum Kitchen Frames',
    titleAr: 'هياكل دواليب مطبخ ألمنيوم مفكوكة',
    metaEn: 'Full Villa Kitchen Removal',
    metaAr: 'فك وشراء مطابخ الفلل',
  },
  {
    id: 'photo-kitchen-woodgrain-alu',
    category: 'kitchen',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.06_AM__2__af2ecd42.jpeg',
    titleEn: 'Wood-Finish Aluminum Kitchen Cabinets',
    titleAr: 'دواليب مطبخ ألمنيوم بلون خشبي',
    metaEn: 'Complete Set · Instant Cash',
    metaAr: 'طقم كامل · دفع كاش',
  },
  {
    id: 'photo-kitchen-base-lot',
    category: 'kitchen',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.06_AM__3__744962af.jpeg',
    titleEn: 'Aluminum Kitchen Base & Drawer Lot',
    titleAr: 'أدراج وخزائن سفلية لمطبخ ألمنيوم',
    metaEn: 'Sorted Extruded Aluminum',
    metaAr: 'ألمنيوم مفروز عالي الجودة',
  },
  {
    id: 'photo-ac-split-wall-clean',
    category: 'ac',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.07_AM_14cc9d6a.jpeg',
    titleEn: 'Split AC Indoor Unit Ready for Pickup',
    titleAr: 'مكيف سبليت جاهز للفك والنقل',
    metaEn: '24/7 Madinah Dispatch',
    metaAr: 'سحب سريع في المدينة',
  },
];

export interface EstimatorOption extends ScrapRateRecord {
  defaultQty: number;
  step: number;
  minQty: number;
  maxQty: number;
}

export const DEFAULT_RATES: EstimatorOption[] = [
  {
    categoryId: 'copper',
    labelEn: 'Copper Wires & Pipes',
    labelAr: 'أسلاك وأنابيب النحاس',
    unitEn: 'kg',
    unitAr: 'كجم',
    minRateSar: 24,
    maxRateSar: 32,
    defaultQty: 50,
    step: 5,
    minQty: 5,
    maxQty: 1000,
  },
  {
    categoryId: 'brass',
    labelEn: 'Brass Valves & Fittings',
    labelAr: 'النحاس الأصفر والصمامات',
    unitEn: 'kg',
    unitAr: 'كجم',
    minRateSar: 16,
    maxRateSar: 22,
    defaultQty: 40,
    step: 5,
    minQty: 5,
    maxQty: 1000,
  },
  {
    categoryId: 'aluminum',
    labelEn: 'Aluminum Frames & Profiles',
    labelAr: 'ألمنيوم الشبابيك والمقاطع',
    unitEn: 'kg',
    unitAr: 'كجم',
    minRateSar: 6,
    maxRateSar: 9,
    defaultQty: 100,
    step: 10,
    minQty: 10,
    maxQty: 2000,
  },
  {
    categoryId: 'steel',
    labelEn: 'Iron, Rebar & Steel Scrap',
    labelAr: 'سكراب الحديد والفولاذ',
    unitEn: 'kg',
    unitAr: 'كجم',
    minRateSar: 1.1,
    maxRateSar: 1.6,
    defaultQty: 300,
    step: 25,
    minQty: 50,
    maxQty: 5000,
  },
  {
    categoryId: 'ac_unit',
    labelEn: 'Window / Split AC Units',
    labelAr: 'مكيفات شباك أو سبليت',
    unitEn: 'units',
    unitAr: 'وحدة',
    minRateSar: 120,
    maxRateSar: 280,
    defaultQty: 3,
    step: 1,
    minQty: 1,
    maxQty: 50,
  },
  {
    categoryId: 'kitchen',
    labelEn: 'Full Aluminum Kitchen Set',
    labelAr: 'مطبخ ألمنيوم كامل',
    unitEn: 'meters',
    unitAr: 'متر',
    minRateSar: 80,
    maxRateSar: 160,
    defaultQty: 6,
    step: 1,
    minQty: 2,
    maxQty: 30,
  },
  {
    categoryId: 'appliance',
    labelEn: 'Gas Stoves & Washing Machines',
    labelAr: 'أفران غاز وغسالات',
    unitEn: 'units',
    unitAr: 'جهاز',
    minRateSar: 60,
    maxRateSar: 180,
    defaultQty: 2,
    step: 1,
    minQty: 1,
    maxQty: 30,
  },
];

export const MEDINA_DISTRICTS = [
  { id: 'haram', nameEn: 'Al-Haram & Central Area', nameAr: 'المنطقة المركزية والحرم' },
  { id: 'quba', nameEn: 'Quba District', nameAr: 'حي قباء' },
  { id: 'aziziyah', nameEn: 'Al-Aziziyah', nameAr: 'العزيزية' },
  { id: 'awali', nameEn: 'Al-Awali', nameAr: 'العوالي' },
  { id: 'uhud', nameEn: 'Uhud & Sayyid Al-Shuhada', nameAr: 'أحد وسيد الشهداء' },
  { id: 'king-fahd', nameEn: 'King Fahd District', nameAr: 'حي الملك فهد' },
  { id: 'khalidiyah', nameEn: 'Al-Khalidiyah', nameAr: 'الخالدية' },
  { id: 'sultana', nameEn: 'Sultana & Qiblatayn', nameAr: 'سلطانة والقبلتين' },
  { id: 'industrial', nameEn: 'Madinah Industrial Area', nameAr: 'المنطقة الصناعية بالمدينة' },
  { id: 'ranuna', nameEn: 'Al-Ranuna & Hijrah Rd', nameAr: 'الرانوناء وطريق الهجرة' },
];

export const FAQ_ITEMS = [
  {
    qEn: 'Are you really available 24 hours a day in Madinah?',
    aEn: 'Yes. We operate 24 hours a day, 7 days a week across Al-Madinah Al-Munawwarah so homeowners, hotels, and contractors can schedule day or late-night scrap pickups.',
    qAr: 'هل الخدمة متاحة فعلاً ٢٤ ساعة في المدينة المنورة؟',
    aAr: 'نعم، نعمل ٢٤ ساعة طوال أيام الأسبوع في جميع أحياء المدينة المنورة لخدمة المنازل والفنادق والمقاولين في أي وقت.',
  },
  {
    qEn: 'What types of scrap metal and items do you buy in Madinah?',
    aEn: 'We buy copper wires and pipes, brass, aluminum profiles and kitchen cabinets, iron and structural steel, stainless steel sinks, broken or working window and split ACs, gas ovens, and washing machines.',
    qAr: 'ما هي أنواع السكراب والأغراض التي تشترونها في المدينة المنورة؟',
    aAr: 'نشتري أسلاك ومواسير النحاس، النحاس الأصفر، مقاطع ومطابخ الألمنيوم، الحديد والستانلس ستيل، مكيفات الشباك والسبليت الشغالة والمعطلة، أفران الغاز، والغسالات.',
  },
  {
    qEn: 'Do you charge for pickup, dismantling, or truck loading?',
    aEn: 'No. Pickup, dismantling of aluminum kitchens or AC units, and truck loading are 100% free across all Madinah districts.',
    qAr: 'هل توجد رسوم على الفك أو التحميل أو النقل؟',
    aAr: 'لا، الفك (للمطابخ والمكيفات) والتحميل والنقل مجاني بالكامل في جميع أحياء المدينة المنورة.',
  },
  {
    qEn: 'How do you calculate the price and pay?',
    aEn: 'We weigh metals transparently right in front of you on calibrated digital scales and pay immediately in cash (SAR) or instant Saudi bank transfer before leaving.',
    qAr: 'كيف يتم تحديد السعر والدفع؟',
    aAr: 'يتم وزن المعادن أمامك على ميزان إلكتروني دقيق حسب أسعار السوق اليومية، ويتم الدفع فوراً نقداً أو عبر التحويل البنكي قبل مغادرة الشاحنة.',
  },
];
