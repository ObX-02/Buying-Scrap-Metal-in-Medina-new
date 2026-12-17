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
    <section className="py-12 lg:py-16 sky-canvas text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Location & 24-Hour Availability Banner */}
        <div className="bg-[#0B1628] text-white rounded-2xl p-6 sm:p-8 mb-12 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <p className="text-xs font-bold tracking-wider text-sky-400 uppercase">
                {isEn ? 'Madinah Yard Location & 24/7 Availability' : 'موقع الساحة وساعات العمل'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {isEn
                  ? 'Al-Madinah Al-Munawwarah — Open 24 Hours'
                  : 'المدينة المنورة — خدمة متواصلة ٢٤ ساعة'}
              </h2>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
                  <span>{isEn ? settings.locationAddressEn : settings.locationAddressAr}</span>
                </span>
                <span className="inline-flex items-center gap-2 font-semibold text-sky-300">
                  <Clock className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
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
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold sky-btn-primary rounded-full whitespace-nowrap"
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
            <p className="text-xs font-bold tracking-wider text-sky-600 uppercase mb-2">
              {isEn ? 'Neighborhood Pickup Coverage' : 'تغطية أحياء المدينة المنورة'}
            </p>
            <h3
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3"
              style={{ textWrap: 'balance' }}
            >
              {isEn
                ? 'Fast 24/7 Dispatch Across Every Madinah District'
                : 'وصول سريع ٢٤ ساعة لجميع أحياء المدينة المنورة'}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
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
                    className="flex items-center justify-between gap-3 px-4 py-3 text-start sky-card rounded-xl transition-all duration-150 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                  >
                    <span className="flex items-center gap-2.5 text-sm font-semibold text-slate-800 group-hover:text-sky-700 truncate">
                      <MapPin
                        className="w-4 h-4 text-sky-500 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="truncate">{name}</span>
                    </span>
                    <span className="text-xs font-bold text-sky-600 group-hover:text-sky-700 whitespace-nowrap shrink-0">
                      {isEn ? 'Select' : 'اختر'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* SEO FAQ Accordion */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-wider text-sky-600 uppercase mb-2">
              {isEn ? 'Common Questions' : 'الأسئلة الشائعة'}
            </p>
            <h3
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-6"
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
                    className="sky-panel rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start font-display text-base font-bold text-slate-900 hover:bg-sky-50/70 transition-colors cursor-pointer"
                    >
                      <span>{isEn ? item.qEn : item.qAr}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-sky-600' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-3 text-sm text-slate-600 leading-relaxed border-t border-sky-100">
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
