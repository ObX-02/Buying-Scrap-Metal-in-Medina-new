import React, { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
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
  currentPath: string;
  activeRoute: AppRouteKey;
  onNavigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  brandName,
  activeRoute,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isEn = lang === 'en';

  const navItems: { path: string; label: string; matchRoutes: AppRouteKey[] }[] = isEn
    ? [
        { path: '/', label: 'Home', matchRoutes: ['home'] },
        { path: '/services', label: 'Services', matchRoutes: ['services', 'service-detail'] },
        { path: '/gallery', label: 'Gallery', matchRoutes: ['gallery'] },
        { path: '/rates', label: 'Rates', matchRoutes: ['rates'] },
        { path: '/contact', label: 'Contact', matchRoutes: ['contact'] },
      ]
    : [
        { path: '/', label: 'الرئيسية', matchRoutes: ['home'] },
        { path: '/services', label: 'الخدمات', matchRoutes: ['services', 'service-detail'] },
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
    <header className="sticky top-0 z-40 bg-[#0B0C20]/85 backdrop-blur-xl border-b border-indigo-200/15 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Custom Brand Logo + Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-lg"
        >
          <BrandLogo size={36} className="shrink-0 drop-shadow-md" />
          <span className="font-display text-sm sm:text-base font-bold tracking-tight text-white">
            {isEn ? brandName : 'شراء سكراب المعادن بالمدينة'}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          {navItems.map((item) => {
            const active = item.matchRoutes.includes(activeRoute);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`transition-colors whitespace-nowrap shrink-0 py-1 underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-sm ${
                  active
                    ? 'text-white underline decoration-violet-400 decoration-2 font-semibold'
                    : 'hover:text-white hover:underline decoration-white/40'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-white hover:bg-amber-100 rounded-full shadow-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <span>{isEn ? 'Get a Quote' : 'اطلب تسعيرة'}</span>
            <ArrowRight className={`w-4 h-4 ${!isEn ? 'rotate-180' : ''}`} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-indigo-200/15 bg-[#10122A]/98 px-4 py-4 space-y-2 backdrop-blur-xl">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {navItems.map((item) => {
              const active = item.matchRoutes.includes(activeRoute);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`px-3 py-2.5 text-sm font-medium rounded-xl transition-colors ${
                    active
                      ? 'bg-violet-500/20 text-white font-semibold border border-violet-300/30'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/guides"
              onClick={(e) => handleLinkClick(e, '/guides')}
              className="px-3 py-2.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
            >
              {isEn ? 'Guides & Articles' : 'الأدلة والمقالات'}
            </a>
            <a
              href="/admin/leads"
              onClick={(e) => handleLinkClick(e, '/admin/leads')}
              className="px-3 py-2.5 text-sm font-medium text-amber-300 hover:text-amber-200 hover:bg-white/5 rounded-xl transition-colors"
            >
              {isEn ? 'Admin Console' : 'لوحة الإدارة'}
            </a>
          </nav>

          <div className="pt-2 border-t border-white/10">
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 text-sm font-semibold text-slate-950 bg-white hover:bg-amber-100 rounded-full transition-colors"
            >
              <span>{isEn ? 'Request 24/7 Pickup' : 'اطلب سحب مجاني ٢٤ ساعة'}</span>
              <ArrowRight className={`w-4 h-4 ${!isEn ? 'rotate-180' : ''}`} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
