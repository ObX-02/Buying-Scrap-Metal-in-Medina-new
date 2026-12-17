import React, { useState } from 'react';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, Language } from '../data/scrapData';
import { CmsPageRecord, SiteSettings } from '../types/cms';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  lang: Language;
  settings: SiteSettings;
  customPages: CmsPageRecord[];
  onNavigate: (path: string) => void;
  onQuickCallback?: (contactValue: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  settings,
  customPages,
  onNavigate,
  onQuickCallback,
}) => {
  const isEn = lang === 'en';
  const year = new Date().getFullYear();
  const [quickInput, setQuickInput] = useState('');
  const publishedPages = customPages.filter((p) => p.published).slice(0, 4);

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onQuickCallback) {
      onQuickCallback(quickInput.trim());
    } else {
      onNavigate('/contact');
    }
    setQuickInput('');
  };

  return (
    <footer className="bg-[#081120] text-slate-300 border-t border-sky-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-800">
          {/* Column 1: About */}
          <div className="md:col-span-4 space-y-3">
            <a
              href="/"
              onClick={(e) => go(e, '/')}
              className="inline-flex items-center gap-3 font-display text-lg font-bold text-white"
            >
              <BrandLogo size={38} className="shrink-0" />
              <span>{isEn ? settings.brandName : BUSINESS_INFO.brandNameAr}</span>
            </a>
            <h3 className="text-sm font-bold text-sky-400 pt-1">
              {isEn ? 'About' : 'من نحن'}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {isEn
                ? 'We buy a wide range of scrap materials in Al-Madinah Al-Munawwarah 24/7, including copper wires, aluminum kitchen cabinets, window & split ACs, iron, steel, ovens, and washing machines with free pickup and instant cash.'
                : 'نشتري جميع أنواع السكراب في المدينة المنورة ٢٤ ساعة: أسلاك النحاس، مطابخ الألمنيوم، مكيفات الشباك والسبليت، الحديد، الأفران والغسالات مع فك ونقل مجاني ودفع فوري.'}
            </p>
          </div>

          {/* Column 2: Useful Links */}
          <div className="md:col-span-2 space-y-2 text-sm">
            <h3 className="font-bold text-white mb-3">
              {isEn ? 'Useful Links' : 'روابط مهمة'}
            </h3>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="/" onClick={(e) => go(e, '/')} className="hover:text-sky-400 transition-colors">
                  {isEn ? 'Home' : 'الرئيسية'}
                </a>
              </li>
              <li>
                <a href="/services" onClick={(e) => go(e, '/services')} className="hover:text-sky-400 transition-colors">
                  {isEn ? 'Our Services' : 'خدماتنا'}
                </a>
              </li>
              <li>
                <a href="/gallery" onClick={(e) => go(e, '/gallery')} className="hover:text-sky-400 transition-colors">
                  {isEn ? 'Yard Gallery' : 'المعرض والفيديو'}
                </a>
              </li>
              <li>
                <a href="/rates" onClick={(e) => go(e, '/rates')} className="hover:text-sky-400 transition-colors">
                  {isEn ? 'SAR Rates' : 'حاسبة الأسعار'}
                </a>
              </li>
              <li>
                <a href="/guides" onClick={(e) => go(e, '/guides')} className="hover:text-sky-400 transition-colors">
                  {isEn ? 'Blog & Guides' : 'الأدلة والمقالات'}
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => go(e, '/contact')} className="hover:text-sky-400 transition-colors">
                  {isEn ? 'Contact Us' : 'اتصل بنا'}
                </a>
              </li>
              <li>
                <a href="/admin/leads" onClick={(e) => go(e, '/admin/leads')} className="text-sky-400 hover:text-sky-300 font-semibold transition-colors">
                  {isEn ? 'Admin Console' : 'لوحة الإدارة'}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="md:col-span-3 space-y-2.5 text-sm">
            <h3 className="font-bold text-white mb-3">
              {isEn ? 'Contact' : 'التواصل'}
            </h3>
            <p className="text-slate-300 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{isEn ? settings.locationAddressEn : settings.locationAddressAr}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${settings.email}`}
                className="text-slate-300 hover:text-sky-400 break-all transition-colors"
              >
                {settings.email}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
              <a
                href={`tel:${settings.phone}`}
                dir="ltr"
                className="font-mono-nums font-bold text-sky-400 hover:text-white transition-colors"
              >
                {settings.phone}
              </a>
            </p>
            {settings.googleMapsUrl && (
              <p className="pt-1">
                <a
                  href={settings.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-white"
                >
                  <span>{isEn ? 'Open GHXW+M44 on Maps' : 'فتح الموقع على الخريطة'}</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </p>
            )}
          </div>

          {/* Column 4: Quick Callback / Service Links */}
          <div className="md:col-span-3 space-y-3 text-sm">
            <h3 className="font-bold text-white">
              {isEn ? 'Quick Pickup Callback' : 'اطلب اتصال سريع'}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {isEn
                ? 'Enter your mobile number or email for a quick 24/7 Madinah scrap quote from Saddam Hussain.'
                : 'أدخل رقم جوالك أو بريدك للتواصل السريع والحصول على تسعيرة فورية.'}
            </p>
            <form
              onSubmit={handleQuickSubmit}
              className="flex items-center bg-[#121F36] border border-slate-700 rounded-full p-1"
            >
              <input
                type="text"
                value={quickInput}
                onChange={(e) => setQuickInput(e.target.value)}
                placeholder={isEn ? 'Enter phone or email' : 'رقم الجوال أو البريد'}
                className="flex-1 min-w-0 bg-transparent px-3.5 py-2 text-xs text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-full sky-btn-primary text-xs font-bold flex items-center justify-center shrink-0 cursor-pointer"
              >
                {isEn ? 'Go' : 'أرسل'}
              </button>
            </form>

            {publishedPages.length > 0 && (
              <div className="pt-2 space-y-1">
                {publishedPages.map((p) => {
                  const href = p.pageType === 'page' ? `/services/${p.slug}` : `/pages/${p.slug}`;
                  return (
                    <a
                      key={p.id}
                      href={href}
                      onClick={(e) => go(e, href)}
                      className="block text-xs text-slate-400 hover:text-sky-400 truncate transition-colors"
                    >
                      {(isEn ? p.titleEn : p.titleAr) || p.titleEn}
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {year} {settings.brandName} · All Rights Reserved · {settings.ownerName}
          </p>
          <p>{isEn ? settings.availabilityEn : settings.availabilityAr}</p>
        </div>
      </div>
    </footer>
  );
};
