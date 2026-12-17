import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize2, Play, X } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, Language, REAL_YARD_PHOTOS, YardPhotoItem } from '../data/scrapData';
import { YardMediaRecord } from '../types/cms';
import { ResilientImage } from './ResilientImage';

interface YardMediaGalleryProps {
  lang: Language;
  extraMedia: YardMediaRecord[];
  onNavigate: (path: string) => void;
}

type PhotoFilter = 'all' | 'ac' | 'kitchen' | 'appliances' | 'metals';

export const YardMediaGallery: React.FC<YardMediaGalleryProps> = ({
  lang,
  extraMedia,
  onNavigate,
}) => {
  const [photoFilter, setPhotoFilter] = useState<PhotoFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isEn = lang === 'en';

  useEffect(() => {
    const vid = videoRef.current;
    return () => {
      if (vid) {
        vid.pause();
        vid.removeAttribute('src');
        vid.load();
      }
    };
  }, []);

  const combinedPhotos: YardPhotoItem[] = [
    ...extraMedia
      .filter((m) => m.published)
      .map((m) => ({
        id: m.id,
        category: m.category,
        src: m.imageUrl,
        titleEn: m.titleEn,
        titleAr: m.titleAr || m.titleEn,
        metaEn: m.metaEn || 'Admin Added · Madinah Yard',
        metaAr: m.metaAr || 'مضاف حديثاً · المدينة المنورة',
      })),
    ...REAL_YARD_PHOTOS,
  ];

  const filteredPhotos: YardPhotoItem[] =
    photoFilter === 'all'
      ? combinedPhotos
      : combinedPhotos.filter((p) => p.category === photoFilter);

  const filterTabs: { key: PhotoFilter; labelEn: string; labelAr: string }[] = [
    {
      key: 'all',
      labelEn: `All Yard Photos (${combinedPhotos.length})`,
      labelAr: `كل الصور (${combinedPhotos.length})`,
    },
    { key: 'ac', labelEn: 'AC Units & Coils', labelAr: 'المكيفات والنحاس' },
    { key: 'kitchen', labelEn: 'Aluminum Kitchens', labelAr: 'مطابخ الألمنيوم' },
    { key: 'appliances', labelEn: 'Stoves & Washers', labelAr: 'أفران وغسالات' },
  ];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  return (
    <section className="min-h-[82vh] py-12 lg:py-16 sky-canvas text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 hover:text-sky-700 mb-6"
        >
          <ArrowLeft className={`w-4 h-4 ${!isEn ? 'rotate-180' : ''}`} aria-hidden="true" />
          <span>{isEn ? 'Back to Home' : 'العودة للرئيسية'}</span>
        </a>

        <div className="max-w-2xl mb-10">
          <p className="text-xs font-bold tracking-wider text-sky-600 uppercase mb-2">
            {isEn ? 'Live Yard & Real Purchases' : 'فيديو الساحة ومشترياتنا الحقيقية'}
          </p>
          <h1
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            {isEn ? (
              <>
                Inside Our <span className="text-sky-600">Madinah Yard</span> & Buybacks
              </>
            ) : (
              <>
                جولة داخل <span className="text-sky-600">ساحتنا بالمدينة</span> والمشتريات
              </>
            )}
          </h1>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            {isEn
              ? 'Inspect our real yard video and actual items purchased from homeowners, apartments, and workshops across Al-Madinah Al-Munawwarah.'
              : 'شاهد الفيديو الحقيقي لساحة التجميع والصور الواقعية للمكيفات ومطابخ الألمنيوم والأجهزة التي نشتريها يومياً في المدينة المنورة.'}
          </p>
        </div>

        {/* Featured Yard Video Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
          <div className="lg:col-span-7 sky-panel rounded-2xl overflow-hidden flex flex-col">
            <div className="relative w-full aspect-video bg-slate-950 flex items-center justify-center">
              <video
                ref={videoRef}
                src={BUSINESS_INFO.yardVideoSrc}
                poster={BUSINESS_INFO.heroImageSrc}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-contain bg-black"
              >
                {isEn
                  ? 'Your browser does not support video playback.'
                  : 'متصفحك لا يدعم تشغيل الفيديو.'}
              </video>
            </div>
            <div className="px-5 py-4 border-t border-sky-100 bg-white flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span className="font-bold text-slate-900 flex items-center gap-2">
                <Play className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
                {isEn
                  ? 'Madinah Scrap Yard Walkthrough Video'
                  : 'فيديو جولة ساحة السكراب بالمدينة المنورة'}
              </span>
              <span>
                {isEn
                  ? 'Aluminum Kitchens · Steel Sinks · Storage Cabinets'
                  : 'مطابخ ألمنيوم · أحواض ستانلس · خزائن'}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0B1628] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-lg">
            <div>
              <p className="text-xs text-sky-400 font-bold uppercase tracking-wider mb-2">
                {isEn
                  ? 'Verified 24/7 Local Buyer · GHXW+M44 Madinah'
                  : 'مشتري معتمد ٢٤ ساعة · GHXW+M44 المدينة المنورة'}
              </p>
              <h2 className="font-display text-2xl font-bold text-white mb-4">
                {isEn
                  ? 'Direct Yard Handling Means Higher Payouts'
                  : 'تعاملك المباشر معنا يضمن لك أعلى سعر'}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                {isEn
                  ? 'Because Saddam Hussain operates a dedicated sorting and collection yard right here in Madinah 24 hours a day, there are no middlemen taking a cut from your scrap value. Whether clearing one AC unit or an entire hotel kitchen, you get direct yard rates.'
                  : 'لأننا ندير ساحة التجميع والفرز مباشرة في المدينة المنورة على مدار ٢٤ ساعة، لا يوجد وسطاء يخصمون من قيمة السكراب الخاص بك. تحصل على السعر الكامل فوراً.'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-5 border-t border-slate-700/80">
              <div>
                <p className="font-mono-nums text-2xl font-bold text-sky-400">24/7</p>
                <p className="text-xs text-slate-300 mt-0.5">
                  {isEn ? 'Open Day & Night' : 'متاح طوال اليوم والليل'}
                </p>
              </div>
              <div>
                <p className="font-mono-nums text-2xl font-bold text-sky-400">
                  {combinedPhotos.length}+
                </p>
                <p className="text-xs text-slate-300 mt-0.5">
                  {isEn ? 'Verified Yard Photos' : 'صور حقيقية موثقة'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Bar + Uniform 3-Column Equal-Height Photo Grid */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            {isEn ? 'Recent Items Purchased in Madinah' : 'نماذج حقيقية من مشترياتنا'}
          </h2>

          <div
            role="tablist"
            aria-label="Filter real yard photos"
            className="flex flex-wrap items-center gap-1.5 p-1.5 sky-panel rounded-2xl self-start sm:self-auto"
          >
            {filterTabs.map((tab) => {
              const active = photoFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setPhotoFilter(tab.key);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredPhotos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.28, delay: (idx % 3) * 0.04 }}
              onClick={() => setLightboxIndex(idx)}
              className="group h-full text-start sky-card rounded-2xl overflow-hidden hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-sky-50 border-b border-sky-100">
                <ResilientImage
                  src={photo.src}
                  alt={isEn ? photo.titleEn : photo.titleAr}
                  title={isEn ? photo.titleEn : photo.titleAr}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 end-3.5 p-2 rounded-full bg-white/90 border border-sky-200 text-sky-700 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold text-sky-600 truncate">
                  {isEn ? photo.metaEn : photo.metaAr}
                </p>
                <p className="font-display text-base font-bold text-slate-900 mt-1 truncate">
                  {isEn ? photo.titleEn : photo.titleAr}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Viewer */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isEn ? activePhoto.titleEn : activePhoto.titleAr}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0B1628] border border-sky-800 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700 text-white">
              <div>
                <p className="text-sm font-semibold">
                  {isEn ? activePhoto.titleEn : activePhoto.titleAr}
                </p>
                <p className="text-xs text-sky-300">
                  {isEn ? activePhoto.metaEn : activePhoto.metaAr}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[72vh]">
              <img
                src={activePhoto.src}
                alt={isEn ? activePhoto.titleEn : activePhoto.titleAr}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredPhotos.length) %
                      filteredPhotos.length
                  )
                }
                aria-label="Previous photo"
                className="absolute start-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#12132C]/85 hover:bg-white hover:text-slate-950 text-white flex items-center justify-center border border-indigo-200/30 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                }
                aria-label="Next photo"
                className="absolute end-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#12132C]/85 hover:bg-white hover:text-slate-950 text-white flex items-center justify-center border border-indigo-200/30 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
