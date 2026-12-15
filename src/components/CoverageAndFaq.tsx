import React, { useState } from 'react';
import { ChevronDown, Clock, ExternalLink, MapPin } from 'lucide-react';
import { FAQ_ITEMS, Language, MEDINA_DISTRICTS } from '../data/scrapData';
import { SiteSettings } from '../types/cms';

interface CoverageAndFaqProps {
  lang: Language;
  settings: SiteSettings;
  onSelectDistrict: (districtName: string) => void;
}

export const CoverageAndFaq: React.FC<CoverageAndFaqProps> = ({
  lang,
  settings,
  onSelectDistrict,
}) => {
  const isEn = lang === 'en';
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="py-12 lg:py-16 cosmic-canvas text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Location & 24-Hour Availability Banner */}
        <div className="bubble-panel rounded-3xl p-6 sm:p-8 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <p className="text-xs font-semibold tracking-wider text-violet-300 uppercase">
                {isEn ? 'Madinah Yard Location & 24/7 Availability' : 'موقع الساحة وساعات العمل'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {isEn
                  ? 'Al-Madinah Al-Munawwarah — Open 24 Hours'
                  : 'المدينة المنورة — خدمة متواصلة ٢٤ ساعة'}
              </h2>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                  <span>{isEn ? settings.locationAddressEn : settings.locationAddressAr}</span>
                </span>
                <span className="inline-flex items-center gap-2 font-medium text-amber-300">
                  <Clock className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                  <span>{isEn ? settings.availabilityEn : settings.availabilityAr}</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={
                  settings.googleMapsUrl ||
                  'https://www.google.com/maps/search/?api=1&query=GHXW%2BM44+Madinah+Saudi+Arabia'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-950 bg-white hover:bg-amber-100 rounded-full transition-colors whitespace-nowrap"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>{isEn ? 'Open GHXW+M44 Map' : 'فتح الموقع على الخريطة'}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Madinah Coverage Districts */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wider text-amber-300 uppercase mb-2">
              {isEn ? 'Neighborhood Pickup Coverage' : 'تغطية أحياء المدينة المنورة'}
            </p>
            <h3
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3"
              style={{ textWrap: 'balance' }}
            >
              {isEn
                ? 'Fast 24/7 Dispatch Across Every Madinah District'
                : 'وصول سريع ٢٤ ساعة لجميع أحياء المدينة المنورة'}
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
              {isEn
                ? 'Select your neighborhood below to book pickup. We serve residential villas, apartments, hotels near Al-Haram, and commercial workshops.'
                : 'اختر حيك أدناه لحجز السحب مباشرة. نخدم الفلل والشقق والفنادق القريبة من الحرم والورش والمصانع.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MEDINA_DISTRICTS.map((district) => {
                const name = isEn ? district.nameEn : district.nameAr;
                return (
                  <button
                    key={district.id}
                    type="button"
                    onClick={() => onSelectDistrict(name)}
                    className="flex items-center justify-between gap-3 px-4 py-3 text-start bubble-card rounded-2xl transition-all duration-150 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <span className="flex items-center gap-2.5 text-sm font-medium text-slate-200 group-hover:text-white truncate">
                      <MapPin
                        className="w-4 h-4 text-amber-300 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="truncate">{name}</span>
                    </span>
                    <span className="text-xs font-semibold text-violet-300 group-hover:text-amber-300 whitespace-nowrap shrink-0">
                      {isEn ? 'Select' : 'اختر'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* SEO FAQ Accordion */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wider text-violet-300 uppercase mb-2">
              {isEn ? 'Common Questions' : 'الأسئلة الشائعة'}
            </p>
            <h3
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-6"
              style={{ textWrap: 'balance' }}
            >
              {isEn
                ? 'Frequently Asked Questions About Selling Scrap'
                : 'أسئلة متكررة حول بيع السكراب والأجهزة'}
            </h3>

            <div className="space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bubble-panel rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start font-display text-base font-semibold text-white hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <span>{isEn ? item.qEn : item.qAr}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-amber-300' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-2 text-sm text-slate-300 leading-relaxed border-t border-white/10">
                        {isEn ? item.aEn : item.aAr}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
