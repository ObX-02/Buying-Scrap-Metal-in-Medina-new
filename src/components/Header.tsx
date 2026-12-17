import React, { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { Language } from '../data/scrapData';
import { BrandLogo } from './BrandLogo';

export type AppRouteKey =
  | 'home'
  | 'services'
  | 'service-detail'
  | 'gallery'
  | 'rates'
  | 'guides'
  | 'page-detail'
  | 'contact'
  | 'admin';

interface HeaderProps {
  lang: Language;
  brandName: string;
  phone: string;
  currentPath: string;
  activeRoute: AppRouteKey;
  onNavigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  brandName,
  phone,
  activeRoute,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isEn = lang === 'en';
  const cleanPhone = phone.replace(/\s+/g, '');

  const navItems: { path: string; label: string; matchRoutes: AppRouteKey[] }[] = isEn
    ? [
        { path: '/', label: 'Home', matchRoutes: ['home'] },
        { path: '/services', label: 'Our Services', matchRoutes: ['services', 'service-detail'] },
        { path: '/gallery', label: 'Gallery', matchRoutes: ['gallery'] },
        { path: '/rates', label: 'Rates', matchRoutes: ['rates'] },
        { path: '/contact', label: 'Contact Us', matchRoutes: ['contact'] },
      ]
    : [
        { path: '/', label: 'الرئيسية', matchRoutes: ['home'] },
        { path: '/services', label: 'خدماتنا', matchRoutes: ['services', 'service-detail'] },
        { path: '/gallery', label: 'المعرض', matchRoutes: ['gallery'] },
        { path: '/rates', label: 'الأسعار', matchRoutes: ['rates'] },
        { path: '/contact', label: 'اتصل بنا', matchRoutes: ['contact'] },
      ];

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-sky-100 text-slate-900 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Logo + Preserved Website Name */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-lg"
        >
          <BrandLogo size={36} className="shrink-0" />
          <span className="font-display text-sm sm:text-base font-bold tracking-tight text-slate-900">
            {isEn ? brandName : 'شراء سكراب المعادن بالمدينة'}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-600"
        >
          {navItems.map((item) => {
            const active = item.matchRoutes.includes(activeRoute);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`transition-colors whitespace-nowrap shrink-0 py-1 underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-sm ${
                  active
                    ? 'text-sky-600 underline decoration-sky-500 decoration-2'
                    : 'hover:text-sky-600'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Sky Blue Call Now Action + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`tel:${cleanPhone}`}
            className="hidden sm:inline-flex items-center gap-2.5 px-4 py-2 text-xs sm:text-sm font-bold sky-btn-primary rounded-full whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <span className="w-6 h-6 rounded-full bg-white text-sky-600 flex items-center justify-center shrink-0">
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="font-mono-nums" dir="ltr">
              {phone}
            </span>
            <span className="hidden md:inline font-medium text-sky-100">
              {isEn ? 'Call Now' : 'اتصل الآن'}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-slate-700 hover:text-sky-600 hover:bg-sky-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-sky-100 bg-white px-4 py-4 space-y-2 shadow-lg">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {navItems.map((item) => {
              const active = item.matchRoutes.includes(activeRoute);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`px-3 py-2.5 text-sm font-semibold rounded-xl transition-colors ${
                    active
                      ? 'bg-sky-50 text-sky-700 border border-sky-200'
                      : 'text-slate-700 hover:text-sky-600 hover:bg-sky-50/70'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/guides"
              onClick={(e) => handleLinkClick(e, '/guides')}
              className="px-3 py-2.5 text-sm font-semibold text-slate-700 hover:text-sky-600 hover:bg-sky-50/70 rounded-xl transition-colors"
            >
              {isEn ? 'Guides & Articles' : 'الأدلة والمقالات'}
            </a>
            <a
              href="/admin/leads"
              onClick={(e) => handleLinkClick(e, '/admin/leads')}
              className="px-3 py-2.5 text-sm font-semibold text-sky-600 hover:bg-sky-50/70 rounded-xl transition-colors"
            >
              {isEn ? 'Admin Console' : 'لوحة الإدارة'}
            </a>
          </nav>

          <div className="pt-2 border-t border-sky-100">
            <a
              href={`tel:${cleanPhone}`}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 text-sm font-bold sky-btn-primary rounded-full"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="font-mono-nums" dir="ltr">
                {isEn ? `Call ${phone} (24/7)` : `اتصل ${phone} (٢٤ ساعة)`}
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
