import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Banknote,
  Camera,
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Quote,
  Recycle,
  Scale,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  Language,
  MEDINA_DISTRICTS,
  REAL_YARD_PHOTOS,
  SCRAP_MATERIALS,
} from '../data/scrapData';
import { compressInquiryPhoto, submitPickupInquiry } from '../services/cmsService';
import { CmsPageRecord, SiteSettings, YardMediaRecord } from '../types/cms';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  lang: Language;
  settings: SiteSettings;
  cmsPages: CmsPageRecord[];
  extraMedia: YardMediaRecord[];
  onToggleLang: (next: Language) => void;
  onNavigate: (path: string) => void;
  onEnquireService: (serviceTitle: string) => void;
  onSelectDistrict: (districtName: string) => void;
}

const BOOKABLE_ITEMS_EN = [
  'Copper Wires, Pipes & Brass',
  'Window & Split AC Units (Working or Broken)',
  'Aluminum Kitchen Cabinets & Steel Sinks',
  'Extruded Aluminum, Iron & Steel Beams',
  'Gas Stoves, Ovens & Washing Machines',
  'Electrical Cables & Transformer Scrap',
  'Hotel / Apartment Bulk Clearance',
  'Mixed Household & Construction Scrap',
];

const BOOKABLE_ITEMS_AR = [
  'أسلاك وأنابيب النحاس والقطع النحاسية',
  'مكيفات الشباك والسبليت المستعملة والخربانة',
  'مطابخ الألمنيوم المستعملة وأحواض الستانلس',
  'مقاطع الألمنيوم والحديد وجسور البناء',
  'أفران الغاز والغسالات والأجهزة المنزلية',
  'كابلات كهربائية ومواتير سكراب',
  'تصفية شقق وفنادق ومقاولات بالكامل',
  'سكراب منزلي وإنشائي مختلط',
];

const FEATURED_PRIORITY_IDS = [
  'photo-ac-lg-inverter-dual',
  'photo-kitchen-woodgrain-alu',
  'photo-appliance-glemgas',
  'photo-ac-daewoo-pickup',
  'photo-ac-exposed-copper',
  'photo-kitchen-dismantled-frames',
];

export const HomeView: React.FC<HomeViewProps> = ({
  lang,
  settings,
  cmsPages,
  extraMedia,
  onToggleLang,
  onNavigate,
  onEnquireService,
  onSelectDistrict,
}) => {
  const isEn = lang === 'en';
  const cleanPhone = settings.phone.replace(/\s+/g, '');
  const waBase = `https://wa.me/${
    cleanPhone.startsWith('0') ? `966${cleanPhone.slice(1)}` : cleanPhone
  }`;

  // Hero Booking Card State (Sell Scrap / Free Pickup & Dismantling)
  const [heroTab, setHeroTab] = useState<'sell' | 'bulk'>('sell');
  const [heroName, setHeroName] = useState('');
  const [heroPhone, setHeroPhone] = useState('');
  const [heroEmail, setHeroEmail] = useState('');
  const [heroAddress, setHeroAddress] = useState('');
  const [heroSelectedItem, setHeroSelectedItem] = useState(BOOKABLE_ITEMS_EN[0]);
  const [heroPhotoUrl, setHeroPhotoUrl] = useState('');
  const [heroPhotoName, setHeroPhotoName] = useState('');
  const [heroPhotoLoading, setHeroPhotoLoading] = useState(false);
  const [heroError, setHeroError] = useState('');
  const [heroSubmitting, setHeroSubmitting] = useState(false);
  const [heroSubmitted, setHeroSubmitted] = useState<{
    name: string;
    phone: string;
    email?: string;
    district: string;
    material: string;
    hasPhoto: boolean;
  } | null>(null);

  const handleHeroPhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setHeroError('');
    setHeroPhotoLoading(true);
    try {
      const compressed = await compressInquiryPhoto(file);
      setHeroPhotoUrl(compressed);
      setHeroPhotoName(file.name);
    } catch {
      setHeroError(
        isEn
          ? 'Could not read image file. Please select a valid JPG or PNG picture.'
          : 'تعذر قراءة الصورة، يرجى اختيار صورة بصيغة JPG أو PNG.'
      );
    } finally {
      setHeroPhotoLoading(false);
      e.target.value = '';
    }
  };

  const handleHeroBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setHeroError('');

    const trimmedName = heroName.trim();
    const cleaned = heroPhone.replace(/[\s-]/g, '');
    const trimmedEmail = heroEmail.trim();

    if (trimmedName.length < 2) {
      setHeroError(isEn ? 'Please enter your full name.' : 'يرجى إدخال الاسم الكامل.');
      return;
    }
    if (!/^(?:\+?966|0)?5\d{8}$|^\d{8,14}$/.test(cleaned)) {
      setHeroError(
        isEn
          ? 'Please enter a valid Saudi mobile number (e.g. 0577894248).'
          : 'يرجى إدخال رقم جوال صحيح (مثال: 0577894248).'
      );
      return;
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setHeroError(
        isEn
          ? 'Please enter a valid Gmail or email address (or leave it empty).'
          : 'يرجى إدخال بريد إلكتروني صحيح أو تركه فارغاً.'
      );
      return;
    }

    const districtVal =
      heroAddress.trim() || (isEn ? 'Al-Madinah Al-Munawwarah' : 'المدينة المنورة');
    const modeLabel =
      heroTab === 'sell'
        ? isEn
          ? 'Residential / Shop Scrap Pickup'
          : 'سحب سكراب منزلي / محل'
        : isEn
        ? 'Commercial / Bulk Dismantling'
        : 'سحب كميات تجارية / فك مطابخ ومكيفات';

    setHeroSubmitting(true);
    try {
      await submitPickupInquiry({
        id: `inq_${Date.now()}`,
        name: trimmedName,
        phone: cleaned,
        email: trimmedEmail,
        district: districtVal,
        material: heroSelectedItem,
        details: modeLabel,
        photoDataUrl: heroPhotoUrl,
      });
      setHeroSubmitted({
        name: trimmedName,
        phone: cleaned,
        email: trimmedEmail || undefined,
        district: districtVal,
        material: heroSelectedItem,
        hasPhoto: Boolean(heroPhotoUrl),
      });
      setHeroName('');
      setHeroPhone('');
      setHeroEmail('');
      setHeroAddress('');
      setHeroPhotoUrl('');
      setHeroPhotoName('');
    } catch {
      setHeroError(
        isEn
          ? 'Could not save online right now. Please call or WhatsApp 0577894248 directly.'
          : 'تعذر الإرسال، يرجى الاتصال أو مراسلتنا على واتساب 0577894248 مباشرة.'
      );
    } finally {
      setHeroSubmitting(false);
    }
  };

  // Combine core SCRAP_MATERIALS + Admin CMS edits + newly created Admin Service Pages
  const serviceCards = useMemo(() => {
    const matchedCmsIds = new Set<string>();

    const core = SCRAP_MATERIALS.map((item) => {
      const edited = cmsPages.find(
        (p) => p.published && (p.id === `service-${item.id}` || p.slug === item.slug)
      );
      if (edited) matchedCmsIds.add(edited.id);

      const activeSlug = edited?.slug || item.slug;
      return {
        id: edited?.id || item.id,
        slug: activeSlug,
        title: edited
          ? (isEn ? edited.titleEn : edited.titleAr) || edited.titleEn
          : isEn
          ? item.titleEn
          : item.titleAr,
        image: edited?.coverImage || item.imageSrc,
      };
    });

    const customServicePages = cmsPages
      .filter((p) => p.published && p.pageType === 'page' && !matchedCmsIds.has(p.id))
      .map((p) => ({
        id: p.id,
        slug: p.slug,
        title: (isEn ? p.titleEn : p.titleAr) || p.titleEn,
        image: p.coverImage || SCRAP_MATERIALS[0].imageSrc,
      }));

    return [...core, ...customServicePages];
  }, [cmsPages, isEn]);

  // Featured Yard Photos (Admin uploaded + Priority real photos + remaining yard photos, 9 big cards)
  const featuredGallery = useMemo(() => {
    const adminItems = extraMedia
      .filter((m) => m.published)
      .map((m) => ({
        id: m.id,
        src: m.imageUrl,
        title: (isEn ? m.titleEn : m.titleAr) || m.titleEn,
        meta: (isEn ? m.metaEn : m.metaAr) || (isEn ? 'Madinah Yard' : 'ساحة المدينة'),
      }));

    const orderedReal = [
      ...REAL_YARD_PHOTOS.filter((p) => FEATURED_PRIORITY_IDS.includes(p.id)),
      ...REAL_YARD_PHOTOS.filter((p) => !FEATURED_PRIORITY_IDS.includes(p.id)),
    ].map((p) => ({
      id: p.id,
      src: p.src,
      title: isEn ? p.titleEn : p.titleAr,
      meta: isEn ? p.metaEn : p.metaAr,
    }));

    return [...adminItems, ...orderedReal].slice(0, 9);
  }, [extraMedia, isEn]);

  const whyCards = isEn
    ? [
        {
          icon: Clock,
          title: 'Comfort & Convenience',
          desc: 'Open 24 hours across Madinah. Book a free pickup and dismantling crew straight from your home, shop, or building site.',
        },
        {
          icon: Banknote,
          title: 'Instant Payment',
          desc: 'Unlike slow scrap dealers, we never hold your money. Receive instant SAR cash or bank transfer before our truck leaves.',
        },
        {
          icon: TrendingUp,
          title: 'Right Price for Right Scrap',
          desc: 'Every kilogram is weighed openly on calibrated digital scales so you receive top Madinah market rates for copper, ACs, and kitchens.',
        },
      ]
    : [
        {
          icon: Clock,
          title: 'راحة وسرعة ٢٤ ساعة',
          desc: 'متاحون على مدار الساعة في المدينة المنورة. نصل لباب بيتك أو موقعك للفك والتحميل المجاني دون أي عناء.',
        },
        {
          icon: Banknote,
          title: 'دفع فوري كاش أو تحويل',
          desc: 'على عكس التجار الآخرين، ندفع لك كامل المبلغ بالريال السعودي نقداً أو تحويلاً فورياً قبل مغادرة الشاحنة.',
        },
        {
          icon: TrendingUp,
          title: 'أعلى سعر ووزن إلكتروني',
          desc: 'نزن النحاس والألمنيوم والحديد أمامك على ميزان إلكتروني معتمد لضمان حصولك على أعلى قيمة عادلة في السوق.',
        },
      ];

  const testimonials = isEn
    ? [
        {
          quote:
            'Saddam Hussain and his crew arrived in Quba within 40 minutes, dismantled our old aluminum kitchen cleanly, and paid cash right on the spot. Very honest rates.',
          author: 'Abdullah Al-Harbi · Quba, Madinah',
        },
        {
          quote:
            'We cleared 6 broken window and split AC units plus copper piping from our apartment renovation in Al-Aziziyah. Accurate digital scale and respectful team.',
          author: 'Mohammed Al-Johani · Al-Aziziyah',
        },
        {
          quote:
            'Called them at 11 PM for leftover electrical copper cables and steel frames near Al-Uyun. Fast 24/7 pickup and instant Saudi bank transfer without hassle.',
          author: 'Tariq Al-Subhi · Al-Uyun, Madinah',
        },
      ]
    : [
        {
          quote:
            'وصل صدام حسين وفريقه إلى حي قباء خلال ٤٠ دقيقة، فكوا مطبخ الألمنيوم القديم بنظافة ودفعوا المبلغ كاش فوراً. أسعارهم ممتازة وأمينة.',
          author: 'عبدالله الحربي · حي قباء، المدينة',
        },
        {
          quote:
            'بعنا ٦ مكيفات شباك وسبليت مع مواسير النحاس في العزيزية. ميزان إلكتروني دقيق وتعامل راقي وسرعة في التنفيذ.',
          author: 'محمد الجهني · العزيزية، المدينة',
        },
        {
          quote:
            'تواصلت معهم ليلاً لبيع كابلات نحاس وحديد في حي العيون، حضروا فوراً وتم التحويل البنكي في نفس اللحظة.',
          author: 'طارق الصبحي · العيون، المدينة',
        },
      ];

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const itemsList = isEn ? BOOKABLE_ITEMS_EN : BOOKABLE_ITEMS_AR;

  return (
    <div className="sky-canvas text-slate-900">
      {/* 1. EXPANSIVE HERO BANNER + CENTERED WHITE TWO-TAB BOOKING CARD */}
      <section className="relative overflow-hidden border-b border-sky-200 min-h-[680px] lg:min-h-[760px] flex flex-col justify-center">
        <ResilientImage
          src={BUSINESS_INFO.heroImageSrc}
          alt={
            isEn
              ? 'Buying Scrap Metal in Madinah — copper, aluminum & AC scrap yard'
              : 'شراء سكراب المعادن بالمدينة المنورة'
          }
          title={settings.brandName}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B1628]/80 via-[#0F2442]/75 to-[#0B1628]/85"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          {/* Top Utility Bar inside Hero (24/7 Info + Saddam Hussain + Gmail + Bilingual Switcher) */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8 lg:mb-10">
            <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 bg-white/95 text-slate-800 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold shadow-sm">
              <span className="text-sky-600 font-bold">
                {isEn ? settings.availabilityEn : settings.availabilityAr}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="font-bold text-slate-900">
                {isEn ? settings.ownerName : BUSINESS_INFO.ownerNameAr}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <a
                href={`tel:${cleanPhone}`}
                dir="ltr"
                className="font-mono-nums text-sky-700 hover:text-sky-900 font-bold"
              >
                {settings.phone}
              </a>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <a
                href={`mailto:${settings.email}`}
                dir="ltr"
                className="inline-flex items-center gap-1.5 text-slate-700 hover:text-sky-700 font-medium break-all"
              >
                <Mail className="w-3.5 h-3.5 text-sky-600 shrink-0" aria-hidden="true" />
                <span>{settings.email}</span>
              </a>
            </div>

            <div
              role="group"
              aria-label="Language Switcher"
              className="inline-flex items-center gap-1 p-1 bg-white/95 rounded-full shadow-sm"
            >
              <Globe className="w-3.5 h-3.5 text-sky-600 ms-2 me-1" aria-hidden="true" />
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-colors cursor-pointer ${
                  isEn ? 'bg-sky-600 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('ar')}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-colors cursor-pointer ${
                  !isEn ? 'bg-sky-600 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                العربية
              </button>
            </div>
          </div>

          {/* Centered White Two-Tab Form Card */}
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden border border-sky-100">
            {/* Two-Tab Split Header */}
            <div className="grid grid-cols-2">
              <button
                type="button"
                onClick={() => setHeroTab('sell')}
                className={`py-4 px-5 text-sm sm:text-base font-bold transition-colors cursor-pointer ${
                  heroTab === 'sell'
                    ? 'bg-sky-500 text-white'
                    : 'bg-[#0B1628] text-white hover:bg-[#13233E]'
                }`}
              >
                {isEn ? 'Sell Scrap (24/7)' : 'بيع السكراب (٢٤ ساعة)'}
              </button>
              <button
                type="button"
                onClick={() => setHeroTab('bulk')}
                className={`py-4 px-5 text-sm sm:text-base font-bold transition-colors cursor-pointer ${
                  heroTab === 'bulk'
                    ? 'bg-sky-500 text-white'
                    : 'bg-[#0B1628] text-white hover:bg-[#13233E]'
                }`}
              >
                {isEn ? 'Free Pickup & Dismantling' : 'فك وسحب مجاني'}
              </button>
            </div>

            {heroSubmitted ? (
              <div className="p-8 sm:p-10 text-center space-y-5">
                <CheckCircle2 className="w-12 h-12 text-sky-600 mx-auto" aria-hidden="true" />
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  {isEn
                    ? 'Pickup Request Received!'
                    : 'تم استلام طلب السحب بنجاح!'}
                </h2>
                <p className="text-base text-slate-600 max-w-lg mx-auto leading-relaxed">
                  {isEn
                    ? `Thank you, ${heroSubmitted.name}. Our Madinah team will contact ${heroSubmitted.phone} shortly.${
                        heroSubmitted.hasPhoto ? ' Your scrap picture was attached for fast estimation.' : ''
                      } You can also send details directly via WhatsApp.`
                    : `شكراً لك ${heroSubmitted.name}. سيتواصل معك فريقنا في المدينة على ${heroSubmitted.phone} فوراً.`}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={`${waBase}?text=${encodeURIComponent(
                      `Salam ${settings.ownerName}, I want to sell: ${heroSubmitted.material} (${heroSubmitted.district}). Phone: ${heroSubmitted.phone}${
                        heroSubmitted.email ? ` | Email: ${heroSubmitted.email}` : ''
                      }`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-bold sky-btn-primary rounded-full"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>{isEn ? 'Send on WhatsApp' : 'إرسال عبر الواتساب'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setHeroSubmitted(null)}
                    className="px-6 py-3 text-sm sm:text-base font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full cursor-pointer"
                  >
                    {isEn ? 'New Request' : 'طلب جديد'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleHeroBook} noValidate className="p-6 sm:p-9 space-y-5">
                {heroError && (
                  <div
                    role="alert"
                    className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm font-medium text-red-700"
                  >
                    {heroError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="hero-name"
                      className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5"
                    >
                      {isEn ? 'Name' : 'الاسم'}
                    </label>
                    <input
                      id="hero-name"
                      type="text"
                      value={heroName}
                      onChange={(e) => setHeroName(e.target.value)}
                      placeholder={isEn ? 'Full Name' : 'الاسم الكامل'}
                      className="w-full sky-input px-4 py-3 text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="hero-phone"
                      className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5"
                    >
                      {isEn ? 'Phone Number' : 'رقم الجوال'}
                    </label>
                    <input
                      id="hero-phone"
                      type="tel"
                      dir="ltr"
                      value={heroPhone}
                      onChange={(e) => setHeroPhone(e.target.value)}
                      placeholder="05XXXXXXXX"
                      className="w-full sky-input px-4 py-3 text-sm sm:text-base font-mono-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="hero-email"
                      className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5"
                    >
                      {isEn ? 'Gmail / Email (Optional)' : 'البريد الإلكتروني / جيميل (اختياري)'}
                    </label>
                    <input
                      id="hero-email"
                      type="email"
                      dir="ltr"
                      value={heroEmail}
                      onChange={(e) => setHeroEmail(e.target.value)}
                      placeholder="yourname@gmail.com"
                      className="w-full sky-input px-4 py-3 text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="hero-address"
                      className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5"
                    >
                      {isEn ? 'Address / Madinah District' : 'العنوان / الحي في المدينة المنورة'}
                    </label>
                    <input
                      id="hero-address"
                      type="text"
                      value={heroAddress}
                      onChange={(e) => setHeroAddress(e.target.value)}
                      placeholder={
                        isEn
                          ? 'e.g. Al-Uyun, Quba, Al-Aziziyah'
                          : 'مثال: العيون، قباء، العزيزية'
                      }
                      className="w-full sky-input px-4 py-3 text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hero-item-list"
                    className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5"
                  >
                    {heroTab === 'sell'
                      ? isEn
                        ? 'What do you want to sell?'
                        : 'ماذا تريد أن تبيع؟'
                      : isEn
                      ? 'Select items for free dismantling & pickup'
                      : 'اختر العناصر المطلوب فكها وسحبها مجاناً'}
                  </label>
                  <select
                    id="hero-item-list"
                    size={5}
                    value={heroSelectedItem}
                    onChange={(e) => setHeroSelectedItem(e.target.value)}
                    className="w-full sky-input px-3.5 py-2 text-sm sm:text-base cursor-pointer"
                  >
                    {itemsList.map((item) => (
                      <option key={item} value={item} className="py-1.5 px-2">
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Scrap Picture Upload */}
                <div>
                  <label
                    htmlFor="hero-photo-upload"
                    className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5"
                  >
                    {isEn
                      ? 'Upload Scrap Picture (Optional — Helps Give Exact Quote)'
                      : 'إرفاق صورة السكراب (اختياري — لتسعيرة أسرع)'}
                  </label>
                  <div className="flex flex-wrap items-center gap-4">
                    <label
                      htmlFor="hero-photo-upload"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-sky-300 bg-sky-50/70 hover:bg-sky-100/80 text-xs sm:text-sm font-bold text-sky-700 cursor-pointer transition-colors"
                    >
                      <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {heroPhotoLoading
                          ? isEn
                            ? 'Processing image...'
                            : 'جاري تجهيز الصورة...'
                          : heroPhotoUrl
                          ? isEn
                            ? 'Change Picture'
                            : 'تغيير الصورة'
                          : isEn
                          ? 'Choose Photo / Camera'
                          : 'اختر صورة أو التقط بالكاميرا'}
                      </span>
                      <input
                        id="hero-photo-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleHeroPhotoChange}
                        className="sr-only"
                      />
                    </label>

                    {heroPhotoUrl && (
                      <div className="inline-flex items-center gap-3 bg-sky-50 border border-sky-200 rounded-xl p-2 pe-3">
                        <img
                          src={heroPhotoUrl}
                          alt="Uploaded scrap preview"
                          className="w-14 h-14 object-cover rounded-lg border border-sky-200"
                        />
                        <div className="text-xs max-w-[160px]">
                          <p className="font-bold text-slate-800 truncate">
                            {heroPhotoName || (isEn ? 'Scrap Photo Ready' : 'الصورة جاهزة')}
                          </p>
                          <p className="text-sky-700 font-medium">
                            {isEn ? 'Attached to pickup' : 'مرفقة مع الطلب'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setHeroPhotoUrl('');
                            setHeroPhotoName('');
                          }}
                          aria-label={isEn ? 'Remove picture' : 'حذف الصورة'}
                          className="p-1.5 rounded-full text-slate-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2 text-center">
                  <button
                    type="submit"
                    disabled={heroSubmitting || heroPhotoLoading}
                    className="inline-flex items-center justify-center gap-2 px-10 py-3.5 text-base font-bold sky-btn-primary rounded-full disabled:opacity-60 cursor-pointer"
                  >
                    <span>
                      {heroSubmitting
                        ? isEn
                          ? 'Booking...'
                          : 'جاري الحجز...'
                        : isEn
                        ? 'Book Now'
                        : 'احجز الآن'}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 2. WELCOME / ABOUT SPLIT SECTION (Spacious Scroll Section) */}
      <section className="py-20 lg:py-28 bg-white border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-14 lg:mb-16">
            <p className="text-sm sm:text-base font-semibold text-sky-600 mb-3">
              {isEn
                ? `Welcome to ${settings.brandName}`
                : `مرحباً بكم في ${BUSINESS_INFO.brandNameAr}`}
            </p>
            <h1
              className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.12] font-bold text-slate-900 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {isEn
                ? 'Your First Choice for Selling Scrap in Madinah — Open 24/7!'
                : 'خيارك الأول لبيع السكراب في المدينة المنورة — ٢٤ ساعة!'}
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[16/11] lg:min-h-[420px] w-full rounded-3xl overflow-hidden border border-sky-100 shadow-xl bg-sky-50">
                <ResilientImage
                  src={BUSINESS_INFO.ctaImageSrc}
                  alt={
                    isEn
                      ? 'Buying Scrap Metal in Madinah pickup truck and digital scale'
                      : 'سيارة نقل وميزان إلكتروني في المدينة المنورة'
                  }
                  title={settings.brandName}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-base sm:text-lg text-slate-600 leading-8">
                {isEn
                  ? `Led by ${settings.ownerName}, our Madinah collection yard (${settings.locationAddressEn}) buys all types of scrap metal and used appliances 24 hours a day. We eliminate middlemen so homeowners, hotels, and workshops get top SAR payouts.`
                  : `بإدارة ${BUSINESS_INFO.ownerNameAr} في المدينة المنورة (${settings.locationAddressAr})، نشتري جميع أنواع السكراب والمعادن والأجهزة المستعملة على مدار ٢٤ ساعة دون وسطاء لضمان أعلى سعر لك.`}
              </p>
              <p className="text-base sm:text-lg text-slate-600 leading-8">
                {isEn
                  ? 'We buy stripped copper wires, AC copper pipes, brass fittings, complete aluminum kitchen cabinets, stainless steel sinks, window & split ACs (working or broken), iron beams, gas ovens, and washing machines with free dismantling and digital weighing.'
                  : 'نشتري أسلاك وأنابيب النحاس، النحاس الأصفر، مطابخ الألمنيوم الكاملة، أحواض الستانلس ستيل، مكيفات الشباك والسبليت الشغالة والمعطلة، الحديد، الأفران والغسالات مع فك ونقل مجاني ووزن إلكتروني.'}
              </p>
              <div className="pt-3 flex flex-wrap items-center gap-4">
                <a
                  href="/services"
                  onClick={(e) => go(e, '/services')}
                  className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-bold sky-btn-primary rounded-full"
                >
                  <span>{isEn ? 'Know More' : 'اعرف المزيد'}</span>
                  <ArrowRight
                    className={`w-4 h-4 ${!isEn ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="/gallery"
                  onClick={(e) => go(e, '/gallery')}
                  className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-bold sky-btn-dark rounded-full"
                >
                  <span>{isEn ? 'Watch Yard Video' : 'شاهد فيديو الساحة'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT WE DO? — LARGE 3-COLUMN FEATURE CARDS */}
      <section className="py-20 lg:py-28 sky-canvas border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="w-14 h-14 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center mx-auto mb-4">
              <Recycle className="w-7 h-7" aria-hidden="true" />
            </div>
            <p className="text-sm sm:text-base font-semibold text-sky-600 mb-2">
              {isEn ? 'What We Do?' : 'ماذا نقدم؟'}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-900">
              {isEn ? 'Buy Scrap 24/7 in Madinah' : 'شراء السكراب ٢٤ ساعة'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {whyCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="sky-card rounded-3xl p-8 sm:p-10 min-h-[280px] text-center flex flex-col items-center justify-start"
                >
                  <div className="w-14 h-14 rounded-full bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                    {card.title}
                  </h3>
                  <p className="text-base text-slate-600 leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OUR SERVICES GRID — LARGE EQUAL-HEIGHT WHITE CARDS + KNOW MORE & ENQUIRE NOW */}
      <section className="py-20 lg:py-28 bg-white border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-sm sm:text-base font-semibold text-sky-600 mb-2">
                {isEn ? 'Our Services' : 'خدماتنا'}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-900">
                {isEn ? 'What We Buy in Madinah' : 'نشتري جميع المعادن والأجهزة'}
              </h2>
            </div>

            <a
              href="/services"
              onClick={(e) => go(e, '/services')}
              className="px-7 py-3 text-sm sm:text-base font-bold sky-btn-primary rounded-full whitespace-nowrap shrink-0"
            >
              {isEn ? 'View All' : 'عرض الكل'}
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {serviceCards.map((service) => {
              const serviceUrl = `/services/${service.slug}`;
              return (
                <div
                  key={service.id}
                  className="sky-card rounded-3xl overflow-hidden flex flex-col justify-between"
                >
                  <a
                    href={serviceUrl}
                    onClick={(e) => go(e, serviceUrl)}
                    className="block aspect-[4/3] w-full overflow-hidden bg-sky-50 border-b border-sky-100"
                  >
                    <ResilientImage
                      src={service.image}
                      alt={service.title}
                      title={service.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.04]"
                    />
                  </a>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between text-center gap-5">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 line-clamp-2 min-h-[3.5rem] flex items-center justify-center">
                      {service.title}
                    </h3>

                    <div className="flex items-center justify-center gap-3">
                      <a
                        href={serviceUrl}
                        onClick={(e) => go(e, serviceUrl)}
                        className="flex-1 py-3 px-4 text-sm font-bold sky-btn-primary rounded-full whitespace-nowrap"
                      >
                        {isEn ? 'Know More' : 'التفاصيل'}
                      </a>
                      <button
                        type="button"
                        onClick={() => onEnquireService(service.title)}
                        className="flex-1 py-3 px-4 text-sm font-bold sky-btn-dark rounded-full whitespace-nowrap cursor-pointer"
                      >
                        {isEn ? 'Enquire Now' : 'اطلب تسعيرة'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. DARK NAVY CONTRAST BAND + LARGE REAL YARD PHOTOS SHOWCASE */}
      <section className="py-20 lg:py-28 bg-[#0B1628] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-16 border-b border-slate-800 text-center md:text-start">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-sky-400 font-bold text-lg">
                <MapPin className="w-5 h-5" aria-hidden="true" />
                <span>{isEn ? 'GHXW+M44 Madinah Yard' : 'موقع الساحة بالمدينة'}</span>
              </div>
              <p className="text-base text-slate-300 leading-relaxed">
                {isEn
                  ? 'Direct local yard in Al-Madinah Al-Munawwarah serving Al-Uyun, Quba, Al-Aziziyah, Uhud, Al-Awali, and the Industrial Zone 24/7.'
                  : 'ساحة تجميع مباشرة في المدينة المنورة تخدم العيون وقباء والعزيزية وأحد والعوالي والمنطقة الصناعية ٢٤ ساعة.'}
              </p>
            </div>

            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-sky-400 font-bold text-lg">
                <Scale className="w-5 h-5" aria-hidden="true" />
                <span>{isEn ? 'Certified Digital Weighing' : 'ميزان إلكتروني معتمد'}</span>
              </div>
              <p className="text-base text-slate-300 leading-relaxed">
                {isEn
                  ? 'Every batch of copper, brass, aluminum, and steel is weighed openly in front of you with zero hidden deductions.'
                  : 'نزن كل شحنة من النحاس والألمنيوم والحديد أمامك مباشرة بكل شفافية وبدون أي خصم خفي.'}
              </p>
            </div>

            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-sky-400 font-bold text-lg">
                <Phone className="w-5 h-5" aria-hidden="true" />
                <span>{isEn ? 'SAR Calculator & Dispatch' : 'حاسبة الأسعار الفورية'}</span>
              </div>
              <p className="text-base text-slate-300 leading-relaxed mb-4">
                {isEn
                  ? 'Check daily SAR buying rates before booking your free pickup truck.'
                  : 'احسب القيمة التقديرية بالريال قبل حجز الشاحنة المجانية.'}
              </p>
              <a
                href="/rates"
                onClick={(e) => go(e, '/rates')}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-bold sky-btn-primary rounded-full"
              >
                <span>{isEn ? 'Open SAR Calculator' : 'افتح حاسبة الأسعار'}</span>
                <ArrowRight
                  className={`w-4 h-4 ${!isEn ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* 9 Real Yard Purchases Preview Grid */}
          <div className="pt-14">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                {isEn ? 'Real Yard Photos & Recent Purchases' : 'صور حقيقية من ساحتنا بالمدينة'}
              </h2>
              <a
                href="/gallery"
                onClick={(e) => go(e, '/gallery')}
                className="px-6 py-3 text-sm font-bold sky-btn-primary rounded-full"
              >
                {isEn ? `View All (${REAL_YARD_PHOTOS.length + extraMedia.length}+ Photos)` : 'عرض جميع الصور والفيديو'}
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredGallery.map((photo) => (
                <a
                  key={photo.id}
                  href="/gallery"
                  onClick={(e) => go(e, '/gallery')}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-700 bg-slate-900"
                >
                  <ResilientImage
                    src={photo.src}
                    alt={photo.title}
                    title={photo.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1628]/90 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-4 start-4 end-4">
                    <p className="text-xs font-semibold text-sky-300 truncate">
                      {photo.meta}
                    </p>
                    <p className="font-display text-base font-bold text-white truncate">
                      {photo.title}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. HAPPY CUSTOMERS TESTIMONIALS */}
      <section className="py-20 lg:py-28 sky-canvas border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="w-14 h-14 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center mx-auto mb-4">
              <Recycle className="w-7 h-7" aria-hidden="true" />
            </div>
            <p className="text-sm sm:text-base font-semibold text-sky-600 mb-2">
              {isEn ? 'What Clients Say?' : 'آراء عملائنا'}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-900">
              {isEn ? 'Happy Customers' : 'عملاء سعداء في المدينة'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {testimonials.map((t) => (
              <div
                key={t.author}
                className="sky-card rounded-3xl p-8 sm:p-9 min-h-[280px] text-center flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-9 h-9 text-sky-500 mx-auto mb-5" aria-hidden="true" />
                  <p className="text-base text-slate-600 leading-relaxed mb-6">
                    {t.quote}
                  </p>
                </div>
                <p className="text-sm font-bold text-slate-900 pt-4 border-t border-sky-100">
                  {t.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MADINAH DISTRICTS & COVERAGE STRIP */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-14 h-14 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-6 h-6" aria-hidden="true" />
          </div>
          <p className="text-sm sm:text-base font-semibold text-sky-600 mb-2">
            {isEn ? 'Open 24/7 Across All Neighborhoods' : 'خدمة ٢٤ ساعة في جميع الأحياء'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-10">
            {isEn ? 'Madinah Areas We Serve Daily' : 'أحياء المدينة المنورة التي نخدمها يومياً'}
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {MEDINA_DISTRICTS.slice(0, 6).map((d) => {
              const label = isEn ? d.nameEn : d.nameAr;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => onSelectDistrict(label)}
                  className="sky-card rounded-2xl px-4 py-4 text-sm sm:text-base font-bold text-slate-700 hover:text-sky-700 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-sky-500 shrink-0" aria-hidden="true" />
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
