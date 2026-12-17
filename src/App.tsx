import { useCallback, useEffect, useMemo, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import {
  DEFAULT_CMS_PAGES,
  DEFAULT_PAGE_SEO,
  DEFAULT_RATES,
  DEFAULT_SITE_SETTINGS,
  Language,
  SCRAP_MATERIALS,
} from './data/scrapData';
import {
  fetchAllPageSeo,
  fetchCmsPages,
  fetchScrapRates,
  fetchSiteSettings,
  fetchYardMedia,
} from './services/cmsService';
import {
  BuiltInPageId,
  CmsPageRecord,
  PageSeoConfig,
  ScrapRateRecord,
  SiteSettings,
  YardMediaRecord,
} from './types/cms';
import { AppRouteKey, Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ServicesPage } from './components/ServicesPage';
import { YardMediaGallery } from './components/YardMediaGallery';
import { EstimatorAndProcess } from './components/EstimatorAndProcess';
import { CoverageAndFaq } from './components/CoverageAndFaq';
import { ArticlesAndPagesSection } from './components/ArticlesAndPagesSection';
import { QuoteContactSection } from './components/QuoteContactSection';
import { Footer } from './components/Footer';
import { PageReaderModal } from './components/PageReaderModal';
import { AdminDashboard } from './components/AdminDashboard';

const CANONICAL_ORIGIN = 'https://buying-scrap-metal-in-medina-new.vercel.app';

function updateHeadMeta(
  title: string,
  description: string,
  keywords: string,
  ogTitle: string,
  ogDescription: string,
  canonicalPath: string
) {
  document.title = title;
  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.content = content;
  };
  setMeta('meta[name="description"]', description);
  setMeta('meta[name="keywords"]', keywords);
  setMeta('meta[property="og:title"]', ogTitle);
  setMeta('meta[property="og:description"]', ogDescription);
  setMeta('meta[property="og:url"]', `${CANONICAL_ORIGIN}${canonicalPath}`);
  setMeta('meta[name="twitter:title"]', ogTitle);
  setMeta('meta[name="twitter:description"]', ogDescription);

  const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalEl) {
    canonicalEl.href = `${CANONICAL_ORIGIN}${canonicalPath}`;
  }
}

export type AdminTabKey = 'inquiries' | 'business' | 'seo' | 'pages' | 'media';

interface ParsedRoute {
  key: AppRouteKey;
  slug?: string;
  search?: string;
  adminTab?: AdminTabKey;
}

function parseAdminTab(pathname: string): AdminTabKey {
  const clean = pathname.replace(/\/+$/, '').toLowerCase();
  if (clean === '/admin/business') return 'business';
  if (clean === '/admin/seo') return 'seo';
  if (clean === '/admin/pages') return 'pages';
  if (clean === '/admin/media') return 'media';
  return 'inquiries';
}

function parseUrlRoute(pathname: string, hash: string, searchStr: string): ParsedRoute {
  if (hash === '#admin' || pathname === '/admin' || pathname.startsWith('/admin/')) {
    return { key: 'admin', adminTab: parseAdminTab(pathname) };
  }

  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(searchStr);
  const q = params.get('q') || '';

  if (cleanPath === '/') return { key: 'home' };
  if (cleanPath === '/services') return { key: 'services', search: q };
  if (cleanPath.startsWith('/services/')) {
    return { key: 'service-detail', slug: decodeURIComponent(cleanPath.slice('/services/'.length)) };
  }
  if (cleanPath === '/gallery') return { key: 'gallery' };
  if (cleanPath === '/rates' || cleanPath === '/estimator' || cleanPath === '/coverage') {
    return { key: 'rates' };
  }
  if (cleanPath === '/guides' || cleanPath === '/articles') return { key: 'guides' };
  if (cleanPath.startsWith('/pages/')) {
    return { key: 'page-detail', slug: decodeURIComponent(cleanPath.slice('/pages/'.length)) };
  }
  if (cleanPath.startsWith('/guides/')) {
    return { key: 'page-detail', slug: decodeURIComponent(cleanPath.slice('/guides/'.length)) };
  }
  if (cleanPath === '/contact' || cleanPath === '/quote') return { key: 'contact' };

  // Fallback: check if top-level path matches a page slug directly
  return { key: 'page-detail', slug: decodeURIComponent(cleanPath.slice(1)) };
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [locationState, setLocationState] = useState(() => ({
    pathname: window.location.pathname,
    hash: window.location.hash,
    search: window.location.search,
  }));

  const [siteSettings, setSiteSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [pageSeoMap, setPageSeoMap] = useState<Record<BuiltInPageId, PageSeoConfig>>(DEFAULT_PAGE_SEO);
  const [firestorePages, setFirestorePages] = useState<CmsPageRecord[]>([]);
  const [scrapRates, setScrapRates] = useState<ScrapRateRecord[]>(DEFAULT_RATES);
  const [yardMedia, setYardMedia] = useState<YardMediaRecord[]>([]);

  const [selectedEstimatorCategory, setSelectedEstimatorCategory] = useState<string>('copper');
  const [prefilledMaterial, setPrefilledMaterial] = useState<string>('');
  const [prefilledDetails, setPrefilledDetails] = useState<string>('');
  const [prefilledDistrict, setPrefilledDistrict] = useState<string>('');

  // Merge Firestore CMS pages over defaults by id or slug so every existing page is editable & persists
  const mergedCmsPages = useMemo<CmsPageRecord[]>(() => {
    const mapById = new Map<string, CmsPageRecord>();
    const mapBySlug = new Map<string, CmsPageRecord>();

    firestorePages.forEach((p) => {
      mapById.set(p.id, p);
      mapBySlug.set(p.slug, p);
    });

    const combined: CmsPageRecord[] = [...firestorePages];
    DEFAULT_CMS_PAGES.forEach((def) => {
      if (!mapById.has(def.id) && !mapBySlug.has(def.slug)) {
        combined.push(def);
      }
    });
    return combined;
  }, [firestorePages]);

  const loadPublicData = useCallback(async (includeAdminDrafts = false) => {
    try {
      const [settingsRes, seoRes, pagesRes, ratesRes, mediaRes] = await Promise.all([
        fetchSiteSettings().catch(() => null),
        fetchAllPageSeo().catch(() => null),
        fetchCmsPages(includeAdminDrafts).catch(() => []),
        fetchScrapRates().catch(() => []),
        fetchYardMedia(includeAdminDrafts).catch(() => []),
      ]);

      if (settingsRes) {
        const isLegacyPlaceholder =
          settingsRes.locationAddressEn ===
          'Al-Madinah Al-Munawwarah Industrial Area & All Madinah Districts, Saudi Arabia';
        setSiteSettings(
          isLegacyPlaceholder
            ? {
                ...settingsRes,
                locationAddressEn: DEFAULT_SITE_SETTINGS.locationAddressEn,
                locationAddressAr: DEFAULT_SITE_SETTINGS.locationAddressAr,
                googleMapsUrl: DEFAULT_SITE_SETTINGS.googleMapsUrl,
              }
            : settingsRes
        );
      }
      if (seoRes) {
        setPageSeoMap((prev) => ({ ...prev, ...seoRes }));
      }
      if (pagesRes) {
        setFirestorePages(pagesRes);
      }
      if (ratesRes && ratesRes.length > 0) {
        setScrapRates(ratesRes);
      }
      if (mediaRes) {
        setYardMedia(mediaRes);
      }
    } catch {
      // Fallback defaults already populated
    }
  }, []);

  useEffect(() => {
    loadPublicData(false);
  }, [loadPublicData]);

  useEffect(() => {
    const handlePopState = () => {
      setLocationState({
        pathname: window.location.pathname,
        hash: window.location.hash,
        search: window.location.search,
      });
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const navigate = useCallback((nextPath: string) => {
    const normalized = nextPath.startsWith('/') ? nextPath : `/${nextPath}`;
    window.history.pushState({}, '', normalized);
    setLocationState({
      pathname: window.location.pathname,
      hash: window.location.hash,
      search: window.location.search,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const parsedRoute = useMemo(
    () => parseUrlRoute(locationState.pathname, locationState.hash, locationState.search),
    [locationState]
  );

  // Resolve active custom/service page if route is service-detail or page-detail
  const activeDetailPage = useMemo<CmsPageRecord | null>(() => {
    if (parsedRoute.key !== 'service-detail' && parsedRoute.key !== 'page-detail') {
      return null;
    }
    const slug = parsedRoute.slug || '';
    const found = mergedCmsPages.find((p) => p.slug === slug);
    if (found) return found;

    // Fallback: synthesize from SCRAP_MATERIALS if slug matches
    const mat = SCRAP_MATERIALS.find((m) => m.slug === slug);
    if (mat) {
      return {
        id: `service-${mat.id}`,
        slug: mat.slug,
        pageType: 'page',
        titleEn: mat.titleEn,
        titleAr: mat.titleAr,
        excerptEn: mat.descriptionEn,
        excerptAr: mat.descriptionAr,
        contentEn: mat.descriptionEn,
        contentAr: mat.descriptionAr,
        seoTitle: `${mat.titleEn} | Madinah 24/7`,
        seoDescription: mat.descriptionEn,
        seoKeywords: `${mat.titleEn}, Madinah scrap metal`,
        coverImage: mat.imageSrc,
        published: true,
        authorName: siteSettings.ownerName,
      };
    }
    return null;
  }, [parsedRoute, mergedCmsPages, siteSettings.ownerName]);

  // Dynamic per-page SEO title, description, and canonical URL updates
  useEffect(() => {
    if (parsedRoute.key === 'admin') {
      document.title = `Admin Console | ${siteSettings.brandName}`;
      return;
    }

    if ((parsedRoute.key === 'service-detail' || parsedRoute.key === 'page-detail') && activeDetailPage) {
      const canonical =
        activeDetailPage.pageType === 'page'
          ? `/services/${activeDetailPage.slug}`
          : `/pages/${activeDetailPage.slug}`;
      updateHeadMeta(
        activeDetailPage.seoTitle || activeDetailPage.titleEn,
        activeDetailPage.seoDescription || activeDetailPage.excerptEn || '',
        activeDetailPage.seoKeywords || '',
        activeDetailPage.seoTitle || activeDetailPage.titleEn,
        activeDetailPage.seoDescription || activeDetailPage.excerptEn || '',
        canonical
      );
      return;
    }

    const seoKeyMap: Partial<Record<AppRouteKey, BuiltInPageId>> = {
      home: 'home',
      services: 'services',
      gallery: 'gallery',
      rates: 'estimator',
      guides: 'articles',
      contact: 'contact',
    };

    const seoId = seoKeyMap[parsedRoute.key] || 'home';
    const seo = pageSeoMap[seoId] || pageSeoMap.home;
    const cleanPath = locationState.pathname || '/';
    updateHeadMeta(
      seo.title,
      seo.metaDescription,
      seo.keywords,
      seo.ogTitle,
      seo.ogDescription,
      cleanPath
    );
  }, [parsedRoute, activeDetailPage, pageSeoMap, siteSettings.brandName, locationState.pathname]);

  const handleApplyEstimate = ({
    categoryLabel,
    quantityText,
  }: {
    categoryLabel: string;
    quantityText: string;
  }) => {
    setPrefilledMaterial(categoryLabel);
    setPrefilledDetails(quantityText);
    navigate('/contact');
  };

  const handleSelectDistrict = (districtName: string) => {
    setPrefilledDistrict(districtName);
    navigate('/contact');
  };

  const handleBookFromPage = (materialTitle: string) => {
    setPrefilledMaterial(materialTitle);
    navigate('/contact');
  };

  const handleQuickCallback = (contactValue: string) => {
    if (contactValue) {
      setPrefilledDetails(`Callback requested via Footer: ${contactValue}`);
    }
    navigate('/contact');
  };

  const cleanPhone = siteSettings.phone.replace(/\s+/g, '');
  const floatingWaHref = `https://wa.me/${
    cleanPhone.startsWith('0') ? `966${cleanPhone.slice(1)}` : cleanPhone
  }?text=${encodeURIComponent(
    `Salam ${siteSettings.ownerName}, I want to sell scrap metal in Madinah.`
  )}`;

  return (
    <div className="min-h-screen flex flex-col sky-canvas text-slate-900">
      {parsedRoute.key !== 'admin' && (
        <Header
          lang={lang}
          brandName={siteSettings.brandName}
          phone={siteSettings.phone}
          currentPath={locationState.pathname}
          activeRoute={parsedRoute.key}
          onNavigate={navigate}
        />
      )}

      <main className="flex-1">
        {parsedRoute.key === 'admin' ? (
          <AdminDashboard
            key="admin-view"
            activeTabFromUrl={parsedRoute.adminTab || 'inquiries'}
            currentPath={locationState.pathname || '/admin/leads'}
            siteSettings={siteSettings}
            pageSeoMap={pageSeoMap}
            cmsPages={mergedCmsPages}
            scrapRates={scrapRates}
            yardMedia={yardMedia}
            onRefreshPublicData={() => loadPublicData(true)}
            onNavigate={navigate}
            onExitAdmin={() => {
              loadPublicData(false);
              navigate('/');
            }}
          />
        ) : (parsedRoute.key === 'service-detail' || parsedRoute.key === 'page-detail') &&
          activeDetailPage ? (
          <PageReaderModal
            key={`detail-${activeDetailPage.slug}`}
            lang={lang}
            page={activeDetailPage}
            settings={siteSettings}
            rates={scrapRates}
            onBack={() =>
              navigate(activeDetailPage.pageType === 'page' ? '/services' : '/guides')
            }
            onNavigate={navigate}
            onBookPickup={handleBookFromPage}
          />
        ) : parsedRoute.key === 'services' ? (
          <ServicesPage
            key="services-view"
            lang={lang}
            cmsPages={mergedCmsPages}
            initialSearch={parsedRoute.search || ''}
            onNavigate={navigate}
            onEnquireService={handleBookFromPage}
          />
        ) : parsedRoute.key === 'gallery' ? (
          <YardMediaGallery
            key="gallery-view"
            lang={lang}
            extraMedia={yardMedia}
            onNavigate={navigate}
          />
        ) : parsedRoute.key === 'rates' ? (
          <div key="rates-view">
            <EstimatorAndProcess
              lang={lang}
              rates={scrapRates}
              selectedCategoryId={selectedEstimatorCategory}
              onNavigate={navigate}
              onApplyEstimate={handleApplyEstimate}
            />
            <CoverageAndFaq
              lang={lang}
              settings={siteSettings}
              onSelectDistrict={handleSelectDistrict}
            />
          </div>
        ) : parsedRoute.key === 'guides' ? (
          <ArticlesAndPagesSection
            key="guides-view"
            lang={lang}
            pages={mergedCmsPages}
            onNavigate={navigate}
          />
        ) : parsedRoute.key === 'contact' ? (
          <QuoteContactSection
            key="contact-view"
            lang={lang}
            settings={siteSettings}
            prefilledMaterial={prefilledMaterial}
            prefilledDetails={prefilledDetails}
            prefilledDistrict={prefilledDistrict}
            onNavigate={navigate}
          />
        ) : (
          <HomeView
            key="home-view"
            lang={lang}
            settings={siteSettings}
            cmsPages={mergedCmsPages}
            extraMedia={yardMedia}
            onToggleLang={setLang}
            onNavigate={navigate}
            onEnquireService={handleBookFromPage}
            onSelectDistrict={handleSelectDistrict}
          />
        )}
      </main>

      {parsedRoute.key !== 'admin' && (
        <>
          <Footer
            lang={lang}
            settings={siteSettings}
            customPages={mergedCmsPages}
            onNavigate={navigate}
            onQuickCallback={handleQuickCallback}
          />

          {/* Compact Corner Floating WhatsApp & Call Buttons matching Reference Video */}
          <a
            href={floatingWaHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={lang === 'en' ? 'Chat on WhatsApp' : 'تواصل عبر واتساب'}
            className="fixed bottom-4 start-4 z-30 w-12 h-12 rounded-full bg-[#25D366] hover:brightness-105 text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <MessageCircle className="w-6 h-6" aria-hidden="true" />
          </a>

          <a
            href={`tel:${cleanPhone}`}
            aria-label={lang === 'en' ? `Call ${siteSettings.phone}` : `اتصل على ${siteSettings.phone}`}
            className="fixed bottom-4 end-4 z-30 w-12 h-12 rounded-full sky-btn-primary shadow-lg flex items-center justify-center transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
          </a>
        </>
      )}
    </div>
  );
}
