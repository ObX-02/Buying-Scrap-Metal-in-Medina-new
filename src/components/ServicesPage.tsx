import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { Language, SCRAP_MATERIALS } from '../data/scrapData';
import { CmsPageRecord } from '../types/cms';
import { ResilientImage } from './ResilientImage';

interface ServicesPageProps {
  lang: Language;
  cmsPages: CmsPageRecord[];
  initialSearch?: string;
  onNavigate: (path: string) => void;
  onEnquireService?: (serviceTitle: string) => void;
}

type FilterKey = 'all' | 'metals' | 'ac' | 'kitchen';

export const ServicesPage: React.FC<ServicesPageProps> = ({
  lang,
  cmsPages,
  initialSearch = '',
  onNavigate,
  onEnquireService,
}) => {
  const isEn = lang === 'en';
  const [filter, setFilter] = useState<FilterKey>('all');
  const [search, setSearch] = useState(initialSearch);

  const tabs: { key: FilterKey; labelEn: string; labelAr: string }[] = [
    { key: 'all', labelEn: 'All Services', labelAr: 'جميع الخدمات' },
    { key: 'metals', labelEn: 'Copper, Aluminum & Steel', labelAr: 'نحاس وألمنيوم وحديد' },
    { key: 'ac', labelEn: 'AC Units & Coils', labelAr: 'مكيفات وملفات تبريد' },
    { key: 'kitchen', labelEn: 'Kitchens & Appliances', labelAr: 'مطابخ وأجهزة منزلية' },
  ];

  // Build unified list combining core SCRAP_MATERIALS + CMS edits (matched by id OR slug) + custom Admin pages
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
        number: item.number,
        filterGroup: item.filterGroup,
        title: edited
          ? (isEn ? edited.titleEn : edited.titleAr) || edited.titleEn
          : isEn
          ? item.titleEn
          : item.titleAr,
        meta: isEn ? item.metaEn : item.metaAr,
        description: edited
          ? (isEn ? edited.excerptEn : edited.excerptAr) ||
            edited.excerptEn ||
            edited.contentEn.slice(0, 140)
          : isEn
          ? item.descriptionEn
          : item.descriptionAr,
        imageSrc: edited?.coverImage || item.imageSrc,
        href: `/services/${activeSlug}`,
      };
    });

    const extraCustomPages = cmsPages
      .filter((p) => p.published && p.pageType === 'page' && !matchedCmsIds.has(p.id))
      .map((p, idx) => {
        const num = SCRAP_MATERIALS.length + idx + 1;
        return {
          id: p.id,
          slug: p.slug,
          number: `${num < 10 ? `0${num}` : num}.`,
          filterGroup: 'metals' as const,
          title: (isEn ? p.titleEn : p.titleAr) || p.titleEn,
          meta: isEn ? 'Custom Service · Madinah 24/7' : 'خدمة مخصصة · المدينة ٢٤ ساعة',
          description:
            (isEn ? p.excerptEn : p.excerptAr) || p.excerptEn || p.contentEn.slice(0, 140),
          imageSrc: p.coverImage || SCRAP_MATERIALS[0].imageSrc,
          href: `/services/${p.slug}`,
        };
      });

    return [...core, ...extraCustomPages];
  }, [cmsPages, isEn]);

  const visibleItems = serviceCards.filter((item) => {
    const matchesTab = filter === 'all' || item.filterGroup === filter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.slug.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section className="min-h-[82vh] py-12 lg:py-16 sky-canvas text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => go(e, '/')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 hover:text-sky-700 mb-6"
        >
          <ArrowLeft className={`w-4 h-4 ${!isEn ? 'rotate-180' : ''}`} aria-hidden="true" />
          <span>{isEn ? 'Back to Home' : 'العودة للرئيسية'}</span>
        </a>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-sky-600 uppercase mb-2">
              {isEn ? '24/7 Madinah Scrap Services' : 'خدمات شراء السكراب ٢٤ ساعة'}
            </p>
            <h1
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              {isEn ? (
                <>
                  What We Buy — <span className="text-sky-600">Select a Service</span>
                </>
              ) : (
                <>
                  خدمات الشراء — <span className="text-sky-600">اختر الخدمة</span>
                </>
              )}
            </h1>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              {isEn
                ? 'Every service below opens its dedicated URL with pickup details, accepted scrap grades, and direct 24/7 booking in Madinah.'
                : 'كل خدمة أدناه تفتح في صفحة مستقلة برابط خاص بها مع التفاصيل الكاملة والأسعار ورابط الحجز.'}
            </p>
          </div>

          <div className="w-full lg:w-80">
            <div className="relative">
              <Search className="w-4 h-4 text-sky-600 absolute start-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isEn ? 'Filter services...' : 'ابحث في الخدمات...'}
                className="w-full sky-input rounded-full ps-10 pe-4 py-2.5 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter scrap services"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 sky-panel rounded-2xl mb-10"
        >
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.key)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-sky-700 hover:bg-sky-50'
                }`}
              >
                {isEn ? tab.labelEn : tab.labelAr}
              </button>
            );
          })}
        </div>

        {/* Uniform Equal-Height 3-Column Card Grid */}
        {visibleItems.length === 0 ? (
          <div className="sky-panel rounded-2xl p-10 text-center">
            <p className="text-base font-bold text-slate-900">
              {isEn ? 'No matching services found.' : 'لم يتم العثور على خدمات مطابقة.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setSearch('');
              }}
              className="mt-4 px-5 py-2.5 text-xs font-bold sky-btn-primary rounded-full cursor-pointer"
            >
              {isEn ? 'Reset Filters' : 'عرض جميع الخدمات'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
            {visibleItems.map((item) => (
              <div
                key={item.id}
                className="group h-full sky-card rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <a
                    href={item.href}
                    onClick={(e) => go(e, item.href)}
                    className="block aspect-[4/3] w-full overflow-hidden bg-sky-50 border-b border-sky-100"
                  >
                    <ResilientImage
                      src={item.imageSrc}
                      alt={item.title}
                      title={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </a>

                  <div className="p-5 pb-0">
                    <p className="text-xs text-sky-600 font-semibold mb-1.5 truncate">
                      {item.meta}
                    </p>
                    <a href={item.href} onClick={(e) => go(e, item.href)}>
                      <h2 className="font-display text-lg font-bold text-slate-900 hover:text-sky-600 transition-colors leading-snug mb-2 line-clamp-2 min-h-[3.2rem]">
                        <span className="font-mono-nums text-sky-600 me-2">{item.number}</span>
                        {item.title}
                      </h2>
                    </a>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 min-h-[3.8rem]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-4 mt-4 border-t border-sky-100 flex items-center gap-3">
                  <a
                    href={item.href}
                    onClick={(e) => go(e, item.href)}
                    className="flex-1 py-2.5 px-3 text-center text-xs font-bold sky-btn-primary rounded-full whitespace-nowrap"
                  >
                    {isEn ? 'Know More' : 'التفاصيل'}
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      onEnquireService ? onEnquireService(item.title) : onNavigate('/contact')
                    }
                    className="flex-1 py-2.5 px-3 text-center text-xs font-bold sky-btn-dark rounded-full whitespace-nowrap cursor-pointer"
                  >
                    {isEn ? 'Enquire Now' : 'اطلب تسعيرة'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
