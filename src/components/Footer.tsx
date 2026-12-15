import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { BUSINESS_INFO, Language } from '../data/scrapData';
import { CmsPageRecord, SiteSettings } from '../types/cms';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  lang: Language;
  settings: SiteSettings;
  customPages: CmsPageRecord[];
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  settings,
  customPages,
  onNavigate,
}) => {
  const isEn = lang === 'en';
  const year = new Date().getFullYear();
  const publishedPages = customPages.filter((p) => p.published).slice(0, 6);

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#070815] text-slate-300 border-t border-indigo-200/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-4 space-y-3">
            <a
              href="/"
              onClick={(e) => go(e, '/')}
              className="inline-flex items-center gap-3 font-display text-lg font-bold text-white"
            >
              <BrandLogo size={38} className="shrink-0" />
              <span>{isEn ? settings.brandName : BUSINESS_INFO.brandNameAr}</span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {isEn
                ? '24-hour scrap metal, used air conditioner, aluminum kitchen, and home appliance buyer serving residential and commercial clients across Al-Madinah Al-Munawwarah.'
                : 'مختصون في شراء سكراب المعادن، النحاس، الألمنيوم، المكيفات، والمطابخ المستعملة ٢٤ ساعة في المدينة المنورة مع فك ونقل مجاني ودفع فوري.'}
            </p>
          </div>

          <div className="md:col-span-2 space-y-2 text-sm">
            <p className="font-semibold text-white mb-2">
              {isEn ? 'Pages' : 'الصفحات'}
            </p>
            <ul className="space-y-1.5 text-slate-400">
              <li>
                <a href="/services" onClick={(e) => go(e, '/services')} className="hover:text-white transition-colors">
                  {isEn ? 'Services' : 'الخدمات'}
                </a>
              </li>
              <li>
                <a href="/gallery" onClick={(e) => go(e, '/gallery')} className="hover:text-white transition-colors">
                  {isEn ? 'Yard Gallery' : 'المعرض والفيديو'}
                </a>
              </li>
              <li>
                <a href="/rates" onClick={(e) => go(e, '/rates')} className="hover:text-white transition-colors">
                  {isEn ? 'SAR Rates' : 'حاسبة الأسعار'}
                </a>
              </li>
              <li>
                <a href="/guides" onClick={(e) => go(e, '/guides')} className="hover:text-white transition-colors">
                  {isEn ? 'Guides & Articles' : 'الأدلة والمقالات'}
                </a>
              </li>
              <li>
                <a href="/admin/leads" onClick={(e) => go(e, '/admin/leads')} className="text-amber-300 hover:text-amber-200 transition-colors">
                  {isEn ? 'Admin Console' : 'لوحة الإدارة'}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <p className="font-semibold text-white mb-2">
              {isEn ? 'Popular Service Pages' : 'أهم صفحات الخدمات'}
            </p>
            <ul className="space-y-1.5 text-slate-400">
              {publishedPages.map((p) => {
                const href = p.pageType === 'page' ? `/services/${p.slug}` : `/pages/${p.slug}`;
                return (
                  <li key={p.id}>
                    <a
                      href={href}
                      onClick={(e) => go(e, href)}
                      className="text-start hover:text-white transition-colors line-clamp-1 block"
                    >
                      {(isEn ? p.titleEn : p.titleAr) || p.titleEn}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <p className="font-semibold text-white mb-2">
              {isEn ? '24/7 Contact & Location' : 'التواصل والموقع ٢٤ ساعة'}
            </p>
            <p className="text-slate-400">
              {isEn ? `Owner: ${settings.ownerName}` : `المالك: ${BUSINESS_INFO.ownerNameAr}`}
            </p>
            <p>
              <a
                href={`tel:${settings.phone}`}
                dir="ltr"
                className="font-mono-nums text-amber-300 hover:text-white"
              >
                {settings.phone}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${settings.email}`}
                className="text-slate-300 hover:text-white break-all"
              >
                {settings.email}
              </a>
            </p>
            <p className="text-slate-300 flex items-start gap-1.5">
              <MapPin className="w-4 h-4 text-violet-300 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{isEn ? settings.locationAddressEn : settings.locationAddressAr}</span>
            </p>
            {settings.googleMapsUrl && (
              <p>
                <a
                  href={settings.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 hover:text-amber-300"
                >
                  <span>{isEn ? 'Open GHXW+M44 on Maps' : 'فتح الموقع على الخريطة'}</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </p>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {year} {settings.brandName} · {settings.ownerName}
          </p>
          <p>{isEn ? settings.availabilityEn : settings.availabilityAr}</p>
        </div>
      </div>
    </footer>
  );
};
