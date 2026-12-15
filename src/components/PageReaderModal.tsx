import React from 'react';
import { ArrowLeft, MessageSquare, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, SCRAP_MATERIALS } from '../data/scrapData';
import { CmsPageRecord, ScrapRateRecord, SiteSettings } from '../types/cms';
import { ResilientImage } from './ResilientImage';

interface PageReaderModalProps {
  lang: Language;
  page: CmsPageRecord;
  settings: SiteSettings;
  rates: ScrapRateRecord[];
  onBack: () => void;
  onNavigate: (path: string) => void;
  onBookPickup: (materialTitle: string) => void;
}

export const PageReaderModal: React.FC<PageReaderModalProps> = ({
  lang,
  page,
  settings,
  rates,
  onBack,
  onNavigate,
  onBookPickup,
}) => {
  const isEn = lang === 'en';
  const title = (isEn ? page.titleEn : page.titleAr) || page.titleEn;
  const content = (isEn ? page.contentEn : page.contentAr) || page.contentEn;
  const paragraphs = content.split(/\n\s*\n/).filter((p) => p.trim().length > 0);
  const cleanPhone = settings.phone.replace(/\s+/g, '');
  const waHref = `https://wa.me/${cleanPhone.startsWith('0') ? `966${cleanPhone.slice(1)}` : cleanPhone}?text=${encodeURIComponent(
    `Salam ${settings.ownerName}, I want to sell: ${title}`
  )}`;

  const linkedService = SCRAP_MATERIALS.find((s) => s.slug === page.slug);
  const linkedRate = linkedService
    ? rates.find((r) => r.categoryId === linkedService.estimatorCategory)
    : null;

  const isServicePage = page.pageType === 'page' || Boolean(linkedService);
  const currentUrlPath = isServicePage ? `/services/${page.slug}` : `/pages/${page.slug}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="cosmic-canvas text-white min-h-[82vh] py-10 lg:py-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-400">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-white transition-colors"
            >
              {isEn ? 'Home' : 'الرئيسية'}
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={isServicePage ? '/services' : '/guides'}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(isServicePage ? '/services' : '/guides');
              }}
              className="hover:text-white transition-colors"
            >
              {isServicePage
                ? isEn
                  ? 'Services'
                  : 'الخدمات'
                : isEn
                ? 'Guides'
                : 'الأدلة'}
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-violet-300 font-medium truncate max-w-[220px] sm:max-w-xs">
              {page.slug}
            </span>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:text-amber-300 cursor-pointer"
          >
            <ArrowLeft className={`w-4 h-4 ${!isEn ? 'rotate-180' : ''}`} aria-hidden="true" />
            <span>
              {isServicePage
                ? isEn
                  ? 'All Services'
                  : 'كل الخدمات'
                : isEn
                ? 'All Guides'
                : 'كل المقالات'}
            </span>
          </button>
        </div>

        <div className="bubble-panel rounded-3xl overflow-hidden shadow-xl">
          {page.coverImage && (
            <div className="aspect-[16/9] w-full bg-[#090A1A] border-b border-indigo-200/15 overflow-hidden">
              <ResilientImage
                src={page.coverImage}
                alt={title}
                title={title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-6 sm:p-10">
            <p className="text-xs text-slate-400 mb-3 flex flex-wrap items-center gap-2">
              <span className="text-amber-300 font-semibold">
                {isServicePage
                  ? isEn
                    ? '24/7 Madinah Service'
                    : 'خدمة المدينة ٢٤ ساعة'
                  : isEn
                  ? 'Madinah Price Guide'
                  : 'دليل الأسعار بالمدينة'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{page.authorName}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-nums" dir="ltr">
                {currentUrlPath}
              </span>
            </p>

            <h1
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-6"
              style={{ textWrap: 'balance' }}
            >
              {title}
            </h1>

            {linkedRate && (
              <div className="mb-8 p-5 rounded-2xl bg-[#0B0F1D]/80 border border-amber-400/25 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-400">
                    {isEn ? 'Indicative Madinah Buying Rate' : 'السعر التقديري الحالي في المدينة'}
                  </p>
                  <p className="font-mono-nums text-2xl font-bold text-amber-300 mt-0.5" dir="ltr">
                    {linkedRate.minRateSar} – {linkedRate.maxRateSar} SAR /{' '}
                    {isEn ? linkedRate.unitEn : linkedRate.unitAr}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/rates')}
                  className="px-4 py-2 text-xs font-semibold text-slate-950 bg-white hover:bg-amber-100 rounded-xl transition-colors cursor-pointer"
                >
                  {isEn ? 'Open SAR Calculator' : 'افتح حاسبة الأسعار'}
                </button>
              </div>
            )}

            <div className="space-y-4 text-base text-slate-200 leading-relaxed">
              {paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            {page.seoKeywords && (
              <div className="mt-8 pt-6 border-t border-white/10 text-xs text-slate-400">
                <span className="font-semibold text-slate-200">
                  {isEn ? 'Topics: ' : 'الكلمات المفتاحية: '}
                </span>
                <span>{page.seoKeywords}</span>
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-indigo-200/15 bg-[#090A1A]/75 -mx-6 sm:-mx-10 -mb-6 sm:-mb-10 px-6 sm:px-10 py-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-display text-lg font-bold text-white">
                  {isEn
                    ? 'Need 24/7 Scrap Pickup in Madinah?'
                    : 'هل تحتاج سحب سكراب ٢٤ ساعة في المدينة المنورة؟'}
                </p>
                <p className="text-sm text-slate-300 mt-0.5">
                  {isEn
                    ? `Call ${settings.phone} or book free dismantling & instant cash.`
                    : `اتصل على ${settings.phone} أو احجز فك وسحب مجاني ودفع فوري.`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBookPickup(title)}
                  className="px-5 py-2.5 text-sm font-semibold text-slate-950 bg-white hover:bg-amber-100 rounded-full transition-colors cursor-pointer"
                >
                  {isEn ? 'Book Free Pickup' : 'احجز سحب مجاني'}
                </button>
                <a
                  href={`tel:${cleanPhone}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bubble-panel hover:border-amber-300/60 rounded-full transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-300" aria-hidden="true" />
                  <span className="font-mono-nums" dir="ltr">
                    {settings.phone}
                  </span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-full transition-colors"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>{isEn ? 'WhatsApp' : 'واتساب'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
