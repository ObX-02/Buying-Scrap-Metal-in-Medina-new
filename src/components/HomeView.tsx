import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Clock,
  Globe,
  MapPin,
  Phone,
  Scale,
  Search,
  Truck,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  BUSINESS_INFO,
  Language,
  REAL_YARD_PHOTOS,
  SCRAP_MATERIALS,
} from '../data/scrapData';
import { CmsPageRecord, SiteSettings, YardMediaRecord } from '../types/cms';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  lang: Language;
  settings: SiteSettings;
  cmsPages: CmsPageRecord[];
  extraMedia: YardMediaRecord[];
  onToggleLang: (next: Language) => void;
  onNavigate: (path: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  lang,
  settings,
  cmsPages,
  extraMedia,
  onToggleLang,
  onNavigate,
}) => {
  const isEn = lang === 'en';
  const [searchQuery, setSearchQuery] = useState('');
  const [searchScope, setSearchScope] = useState<'services' | 'rates' | 'guides'>('services');

  const cleanPhone = settings.phone.replace(/\s+/g, '');

  // Dynamically combine core SCRAP_MATERIALS + Admin CMS edits + newly created Admin Service Pages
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
        desc: edited
          ? (isEn ? edited.excerptEn : edited.excerptAr) ||
            edited.excerptEn ||
            edited.contentEn.slice(0, 140)
          : isEn
          ? item.descriptionEn
          : item.descriptionAr,
        meta: isEn ? item.metaEn : item.metaAr,
        image: edited?.coverImage || item.imageSrc,
      };
    });

    // Any new custom service page created in Admin automatically appears in Services!
    const customServicePages = cmsPages
      .filter((p) => p.published && p.pageType === 'page' && !matchedCmsIds.has(p.id))
      .map((p) => ({
        id: p.id,
        slug: p.slug,
        title: (isEn ? p.titleEn : p.titleAr) || p.titleEn,
        desc:
          (isEn ? p.excerptEn : p.excerptAr) ||
          p.excerptEn ||
          p.contentEn.slice(0, 140),
        meta: isEn ? '24/7 Service · Madinah' : 'خدمة ٢٤ ساعة · المدينة',
        image: p.coverImage || SCRAP_MATERIALS[0].imageSrc,
      }));

    // Put newly added custom pages alongside featured services in clean 4-column rows
    return [...core, ...customServicePages];
  }, [cmsPages, isEn]);

  // Showcase 6 uniform real yard purchases (including admin media & new 2026-12-13 photos)
  const featuredGallery = [
    ...extraMedia
      .filter((m) => m.published)
      .map((m) => ({
        id: m.id,
        src: m.imageUrl,
        title: (isEn ? m.titleEn : m.titleAr) || m.titleEn,
        meta: (isEn ? m.metaEn : m.metaAr) || (isEn ? 'Madinah Yard' : 'ساحة المدينة'),
      })),
    ...REAL_YARD_PHOTOS.filter((p) =>
      [
        'photo-ac-lg-inverter-dual',
        'photo-kitchen-woodgrain-alu',
        'photo-appliance-glemgas',
        'photo-ac-daewoo-pickup',
        'photo-ac-exposed-copper',
        'photo-kitchen-dismantled-frames',
      ].includes(p.id)
    ).map((p) => ({
      id: p.id,
      src: p.src,
      title: isEn ? p.titleEn : p.titleAr,
      meta: isEn ? p.metaEn : p.metaAr,
    })),
  ].slice(0, 6);

  const trustMetrics = isEn
    ? [
        { icon: Clock, value: '24/7', label: 'Day & Night Pickup' },
        { icon: Banknote, value: '100%', label: 'Instant SAR Cash Pay' },
        { icon: MapPin, value: 'GHXW+M44', label: 'Madinah Yard Location' },
        { icon: Scale, value: 'Digital', label: 'Verified Weighing' },
      ]
    : [
        { icon: Clock, value: '٢٤/٧', label: 'سحب ليلاً ونهاراً' },
        { icon: Banknote, value: '١٠٠٪', label: 'دفع فوري بالريال' },
        { icon: MapPin, value: 'GHXW+M44', label: 'موقع المدينة المنورة' },
        { icon: Scale, value: 'إلكتروني', label: 'ميزان دقيق معتمد' },
      ];

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      if (searchScope === 'rates') onNavigate('/rates');
      else if (searchScope === 'guides') onNavigate('/guides');
      else onNavigate('/services');
      return;
    }

    const matchedPage = cmsPages.find(
      (p) =>
        p.published &&
        (p.titleEn.toLowerCase().includes(q) ||
          p.slug.toLowerCase().includes(q) ||
          (p.seoKeywords || '').toLowerCase().includes(q))
    );
    if (matchedPage) {
      onNavigate(
        matchedPage.pageType === 'page'
          ? `/services/${matchedPage.slug}`
          : `/pages/${matchedPage.slug}`
      );
      return;
    }

    const matchedService = SCRAP_MATERIALS.find(
      (s) =>
        s.titleEn.toLowerCase().includes(q) ||
        s.descriptionEn.toLowerCase().includes(q) ||
        s.slug.toLowerCase().includes(q)
    );
    if (matchedService) {
      onNavigate(`/services/${matchedService.slug}`);
      return;
    }

    onNavigate(`/services?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="cosmic-canvas text-white">
      {/* 1. COSMIC TWILIGHT HERO + FLOATING SEARCH BAR */}
      <section className="relative overflow-hidden border-b border-indigo-200/15">
        <div className="relative min-h-[580px] sm:min-h-[640px] flex flex-col justify-center">
          <ResilientImage
            src={BUSINESS_INFO.heroImageSrc}
            alt={
              isEn
                ? 'Buying Scrap Metal in Madinah twilight industrial skyline'
                : 'شراء سكراب المعادن بالمدينة المنورة'
            }
            title={settings.brandName}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-75"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#171238]/78 via-[#10102A]/72 to-[#090A1A]"
          />

          <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14">
            {/* Utility strip inside hero (keeps Top Bar clean) */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
              <div className="text-xs sm:text-sm text-slate-200 bubble-panel rounded-2xl px-4 py-2">
                <span className="text-amber-300 font-semibold">
                  {isEn ? settings.availabilityEn : settings.availabilityAr}
                </span>
                <span aria-hidden="true" className="mx-2 text-indigo-300/60">
                  ·
                </span>
                <span>
                  {isEn
                    ? `${settings.ownerName} · ${settings.phone}`
                    : `${BUSINESS_INFO.ownerNameAr} · ${settings.phone}`}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div
                  role="group"
                  aria-label="Language Switcher"
                  className="inline-flex items-center gap-1 p-1 bubble-panel rounded-2xl"
                >
                  <Globe className="w-3.5 h-3.5 text-violet-300 ms-2 me-1" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => onToggleLang('en')}
                    className={`px-3 py-1 text-xs font-semibold rounded-xl transition-colors cursor-pointer ${
                      isEn ? 'bg-white text-slate-950' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleLang('ar')}
                    className={`px-3 py-1 text-xs font-semibold rounded-xl transition-colors cursor-pointer ${
                      !isEn ? 'bg-white text-slate-950' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    العربية
                  </button>
                </div>
              </div>
            </div>

            <div className="max-w-3xl">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="text-xs sm:text-sm font-semibold tracking-wider text-violet-300 uppercase mb-3"
              >
                {isEn
                  ? 'Al-Madinah Al-Munawwarah · Direct Yard Buyer'
                  : 'المدينة المنورة · مشتري مباشر ٢٤ ساعة'}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.06 }}
                className="font-display font-bold tracking-tight text-white leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.35rem, 4.8vw, 4rem)',
                  textWrap: 'balance',
                }}
              >
                {isEn ? (
                  <>
                    Turn Scrap Metal &{' '}
                    <span className="text-violet-300">Old ACs Into Cash</span> in Madinah.
                  </>
                ) : (
                  <>
                    حوّل السكراب والمكيفات إلى{' '}
                    <span className="text-violet-300">كاش فوري</span> في المدينة المنورة.
                  </>
                )}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.12 }}
                className="text-base sm:text-lg text-slate-200 mt-4 max-w-2xl leading-relaxed"
              >
                {isEn
                  ? 'We buy copper wires, aluminum kitchen cabinets, stainless steel sinks, window & split ACs, steel beams, and home appliances 24/7 with free dismantling and pickup.'
                  : 'نشتري أسلاك النحاس، مطابخ الألمنيوم، أحواض الستانلس ستيل، مكيفات الشباك والسبليت، الحديد والأجهزة المنزلية ٢٤ ساعة مع فك ونقل مجاني.'}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.18 }}
                className="mt-7 flex flex-wrap items-center gap-4"
              >
                <a
                  href="/services"
                  onClick={(e) => go(e, '/services')}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-950 bg-white hover:bg-amber-100 rounded-full shadow-lg transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <span>{isEn ? 'Explore All Services' : 'تصفح جميع الخدمات'}</span>
                  <ArrowRight className={`w-4 h-4 ${!isEn ? 'rotate-180' : ''}`} aria-hidden="true" />
                </a>

                <a
                  href={`tel:${cleanPhone}`}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bubble-panel hover:border-amber-300/60 rounded-full transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-amber-300" aria-hidden="true" />
                  <span className="font-mono-nums" dir="ltr">
                    {isEn ? `Call ${settings.phone}` : `اتصل ${settings.phone}`}
                  </span>
                </a>
              </motion.div>
            </div>

            {/* Centered Bubble Search Bar matching reference */}
            <motion.form
              onSubmit={handleQuickSearch}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="mt-12 max-w-2xl mx-auto bubble-panel rounded-full p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shadow-2xl"
            >
              <div className="flex items-center gap-2.5 flex-1 px-4 py-1.5">
                <Search className="w-4 h-4 text-violet-300 shrink-0" aria-hidden="true" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isEn
                      ? 'Search copper, aluminum kitchens, ACs, guides...'
                      : 'ابحث عن نحاس، مطابخ ألمنيوم، مكيفات...'
                  }
                  className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 px-1">
                <select
                  aria-label="Search category"
                  value={searchScope}
                  onChange={(e) =>
                    setSearchScope(e.target.value as 'services' | 'rates' | 'guides')
                  }
                  className="bg-[#0B0C20] text-xs font-medium text-slate-200 border border-indigo-300/25 rounded-full px-3.5 py-2.5 focus:outline-none"
                >
                  <option value="services" className="bg-[#0B0C20] text-white">
                    {isEn ? 'Services' : 'الخدمات'}
                  </option>
                  <option value="rates" className="bg-[#0B0C20] text-white">
                    {isEn ? 'SAR Rates' : 'الأسعار'}
                  </option>
                  <option value="guides" className="bg-[#0B0C20] text-white">
                    {isEn ? 'Guides' : 'الأدلة'}
                  </option>
                </select>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 bg-white hover:bg-amber-100 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isEn ? 'Open Page' : 'افتح الصفحة'}
                </button>
              </div>
            </motion.form>
          </div>
        </div>
      </section>

      {/* 2. OUR SERVICES — SEPARATE BUBBLE GLASS CARDS (INCLUDING NEW ADMIN PAGES) */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-violet-300 uppercase mb-2">
                {isEn ? 'Our Services' : 'خدماتنا'}
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    What <span className="text-violet-300">We Buy</span> in Madinah
                  </>
                ) : (
                  <>
                    ماذا <span className="text-violet-300">نشتري</span> في المدينة المنورة
                  </>
                )}
              </h2>
            </div>

            <a
              href="/services"
              onClick={(e) => go(e, '/services')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bubble-panel hover:border-amber-300/60 rounded-full transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>{isEn ? 'View All Services' : 'عرض كل الخدمات'}</span>
              <ArrowRight className={`w-4 h-4 ${!isEn ? 'rotate-180' : ''}`} aria-hidden="true" />
            </a>
          </div>

          {/* Uniform Equal-Height Bubble Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {serviceCards.map((service) => {
              const serviceUrl = `/services/${service.slug}`;
              return (
                <a
                  key={service.id}
                  href={serviceUrl}
                  onClick={(e) => go(e, serviceUrl)}
                  className="group h-full bubble-card rounded-3xl p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <div>
                    <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#0A0B1E] border border-indigo-200/15 mb-5">
                      <ResilientImage
                        src={service.image}
                        alt={service.title}
                        title={service.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white leading-snug mb-2 line-clamp-2 min-h-[3.15rem]">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed line-clamp-3 min-h-[4rem]">
                      {service.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-5 border-t border-indigo-200/15 flex items-center justify-between gap-3">
                    <span className="text-xs text-violet-200/80 truncate">{service.meta}</span>
                    <span className="w-9 h-9 rounded-full border border-indigo-200/25 group-hover:bg-white group-hover:text-slate-950 text-white flex items-center justify-center shrink-0 transition-colors">
                      <ArrowRight
                        className={`w-4 h-4 ${!isEn ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>

          {/* 3. HORIZONTAL 4-COLUMN BUBBLE METRIC BAR */}
          <div className="mt-10 bubble-panel rounded-3xl px-6 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 lg:divide-x divide-indigo-200/15">
            {trustMetrics.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.label}
                  className="flex items-center gap-4 pt-3 sm:pt-0 lg:ps-6 first:pt-0 lg:first:ps-0"
                >
                  <div className="w-11 h-11 rounded-2xl bg-violet-500/15 border border-violet-300/30 text-amber-300 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-lg sm:text-xl font-bold text-white font-mono-nums">
                      {m.value}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-300">{m.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FEATURED YARD PURCHASES — 6 UNIFORM EQUAL-HEIGHT BUBBLE PHOTO CARDS */}
      <section className="py-12 lg:py-16 border-t border-indigo-200/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-violet-300 uppercase mb-2">
                {isEn ? 'Featured Work' : 'نماذج حقيقية'}
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    Recent <span className="text-violet-300">Purchases</span> in Madinah
                  </>
                ) : (
                  <>
                    أحدث <span className="text-violet-300">مشترياتنا</span> في المدينة المنورة
                  </>
                )}
              </h2>
            </div>

            <a
              href="/gallery"
              onClick={(e) => go(e, '/gallery')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bubble-panel hover:border-amber-300/60 rounded-full transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>{isEn ? 'View All Gallery' : 'عرض المعرض والفيديو'}</span>
              <ArrowRight className={`w-4 h-4 ${!isEn ? 'rotate-180' : ''}`} aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {featuredGallery.map((photo) => (
              <a
                key={photo.id}
                href="/gallery"
                onClick={(e) => go(e, '/gallery')}
                className="group relative aspect-[4/3] w-full rounded-3xl overflow-hidden bubble-card transition-all duration-200 hover:-translate-y-1"
              >
                <ResilientImage
                  src={photo.src}
                  alt={photo.title}
                  title={photo.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#090A1A]/95 via-[#090A1A]/20 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 end-3.5 w-9 h-9 rounded-full bg-[#12132C]/80 border border-indigo-200/30 text-white flex items-center justify-center group-hover:bg-white group-hover:text-slate-950 transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>
                <div className="absolute bottom-4 start-4 end-4 bubble-panel rounded-2xl px-4 py-2.5">
                  <p className="text-[11px] text-amber-300 font-medium truncate">
                    {photo.meta}
                  </p>
                  <p className="font-display text-sm sm:text-base font-bold text-white truncate">
                    {photo.title}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BOTTOM ATMOSPHERIC BUBBLE CTA BANNER */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bubble-panel">
            <ResilientImage
              src={BUSINESS_INFO.ctaImageSrc}
              alt={
                isEn
                  ? 'Flatbed pickup truck and digital floor scale at Madinah scrap yard'
                  : 'سيارة نقل وميزان إلكتروني في المدينة المنورة'
              }
              title={settings.brandName}
              className="absolute inset-0 w-full h-full object-cover object-center opacity-75"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0E0D26]/95 via-[#131234]/85 to-[#0E0D26]/45"
            />

            <div className="relative z-10 p-8 sm:p-12 lg:p-14 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-violet-300 uppercase mb-2">
                {isEn
                  ? `24/7 Dispatch · ${settings.locationAddressEn}`
                  : `خدمة ٢٤ ساعة · ${settings.locationAddressAr}`}
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight mb-4"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    Ready to Sell Your <span className="text-violet-300">Scrap Metal</span> Today?
                  </>
                ) : (
                  <>
                    هل لديك <span className="text-violet-300">سكراب أو مكيفات</span> للبيع الآن؟
                  </>
                )}
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-7">
                {isEn
                  ? 'Book a free pickup truck with digital scale weighing anywhere in Madinah, or call Saddam Hussain directly for an instant cash quote.'
                  : 'احجز شاحنة سحب مجانية مع ميزان إلكتروني في أي حي بالمدينة المنورة، أو تواصل مع صدام حسين مباشرة.'}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="/contact"
                  onClick={(e) => go(e, '/contact')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-950 bg-white hover:bg-amber-100 rounded-full transition-colors"
                >
                  <Truck className="w-4 h-4" aria-hidden="true" />
                  <span>{isEn ? 'Get in Touch' : 'احجز سحب مجاني'}</span>
                  <ArrowRight className={`w-4 h-4 ${!isEn ? 'rotate-180' : ''}`} aria-hidden="true" />
                </a>

                <a
                  href="/rates"
                  onClick={(e) => go(e, '/rates')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bubble-panel hover:border-amber-300/60 rounded-full transition-colors"
                >
                  <span>{isEn ? 'Check SAR Calculator' : 'احسب السعر بالريال'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
