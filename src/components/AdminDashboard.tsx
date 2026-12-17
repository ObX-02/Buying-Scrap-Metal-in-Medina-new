import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  ExternalLink,
  FilePlus2,
  Globe,
  Image as ImageIcon,
  Inbox,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { ADMIN_EMAILS, auth, db, googleProvider } from '../firebase';
import {
  DEFAULT_RATES,
  DEFAULT_SITE_SETTINGS,
  GENERATED_ASSETS,
  REAL_YARD_PHOTOS,
} from '../data/scrapData';
import {
  deleteCmsPage,
  deleteInquiryAdmin,
  deleteYardMedia,
  fetchInquiriesAdmin,
  saveCmsPage,
  savePageSeo,
  saveScrapRate,
  saveSiteSettings,
  saveYardMedia,
  updateInquiryAdmin,
} from '../services/cmsService';
import {
  BuiltInPageId,
  CmsPageRecord,
  PageSeoConfig,
  PickupInquiryRecord,
  ScrapRateRecord,
  SiteSettings,
  YardMediaRecord,
} from '../types/cms';
import { BRAND_LOGO_SVG_STRING, BrandLogo } from './BrandLogo';

export type AdminTab = 'inquiries' | 'business' | 'seo' | 'pages' | 'media';

const ADMIN_TAB_PATHS: Record<AdminTab, string> = {
  inquiries: '/admin/leads',
  business: '/admin/business',
  seo: '/admin/seo',
  pages: '/admin/pages',
  media: '/admin/media',
};

interface AdminDashboardProps {
  activeTabFromUrl: AdminTab;
  currentPath: string;
  siteSettings: SiteSettings;
  pageSeoMap: Record<BuiltInPageId, PageSeoConfig>;
  cmsPages: CmsPageRecord[];
  scrapRates: ScrapRateRecord[];
  yardMedia: YardMediaRecord[];
  onRefreshPublicData: () => Promise<void>;
  onNavigate: (path: string) => void;
  onExitAdmin: () => void;
}

const BUILTIN_PAGE_LABELS: { id: BuiltInPageId; label: string; path: string }[] = [
  { id: 'home', label: 'Home / Main Landing', path: '' },
  { id: 'services', label: 'Services Catalog', path: 'services' },
  { id: 'gallery', label: 'Yard Video & Gallery', path: 'gallery' },
  { id: 'estimator', label: 'SAR Rate Calculator', path: 'rates' },
  { id: 'coverage', label: 'Madinah Districts', path: 'rates' },
  { id: 'articles', label: 'Guides & Custom Pages', path: 'guides' },
  { id: 'contact', label: '24/7 Contact & Pickup', path: 'contact' },
];

const QUICK_COVER_OPTIONS = [
  { label: 'Copper Studio', src: GENERATED_ASSETS.copperStudio },
  { label: 'AC Units Studio', src: GENERATED_ASSETS.acStudio },
  { label: 'Aluminum Kitchen Studio', src: GENERATED_ASSETS.kitchenStudio },
  { label: 'Steel & Iron Studio', src: GENERATED_ASSETS.steelStudio },
  { label: 'Madinah Pickup Truck', src: GENERATED_ASSETS.ctaBanner },
  { label: '5-Burner Gas Oven', src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.03_AM__3__d76e39b1.jpeg' },
  { label: 'LG Commercial Dual AC', src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.04_AM__1__21f5b446.jpeg' },
  { label: 'Aluminum Kitchen Lot', src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_11.35.06_AM__2__af2ecd42.jpeg' },
];

async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 800;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        let dataUrl = canvas.toDataURL('image/jpeg', 0.72);
        if (dataUrl.length > 250000) {
          dataUrl = canvas.toDataURL('image/jpeg', 0.55);
        }
        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error('Invalid image file'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

function downloadSvgLogo() {
  const blob = new Blob([BRAND_LOGO_SVG_STRING], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'buying-scrap-metal-madinah-logo.svg';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function downloadPngLogo() {
  const svgBlob = new Blob([BRAND_LOGO_SVG_STRING], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(img, 0, 0, 512, 512);
      const pngUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = 'buying-scrap-metal-madinah-logo-512.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
    URL.revokeObjectURL(url);
  };
  img.src = url;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  activeTabFromUrl,
  currentPath,
  siteSettings,
  pageSeoMap,
  cmsPages,
  scrapRates,
  yardMedia,
  onRefreshPublicData,
  onNavigate,
  onExitAdmin,
}) => {
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>(activeTabFromUrl);
  const [feedback, setFeedback] = useState<{
    type: 'ok' | 'err';
    text: string;
    openHref?: string;
  } | null>(null);
  const [savingAction, setSavingAction] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(activeTabFromUrl);
  }, [activeTabFromUrl]);

  const switchAdminTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setFeedback(null);
    onNavigate(ADMIN_TAB_PATHS[tab]);
  };

  // 1. Inquiries state
  const [inquiries, setInquiries] = useState<PickupInquiryRecord[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);
  const [inquiryFilter, setInquiryFilter] = useState<'all' | 'new' | 'contacted' | 'completed'>('all');
  const [inquirySearch, setInquirySearch] = useState('');
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [previewLeadPhoto, setPreviewLeadPhoto] = useState<{ src: string; name: string } | null>(null);

  // 2. Business settings & rates state
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(siteSettings);
  const [ratesForm, setRatesForm] = useState<ScrapRateRecord[]>(
    DEFAULT_RATES.map((d) => {
      const found = scrapRates.find((r) => r.categoryId === d.categoryId);
      return (
        found || {
          categoryId: d.categoryId,
          labelEn: d.labelEn,
          labelAr: d.labelAr,
          unitEn: d.unitEn,
          unitAr: d.unitAr,
          minRateSar: d.minRateSar,
          maxRateSar: d.maxRateSar,
        }
      );
    })
  );

  // 3. Built-in SEO Editor state
  const [selectedSeoPage, setSelectedSeoPage] = useState<BuiltInPageId>('home');
  const [seoForm, setSeoForm] = useState<PageSeoConfig>(pageSeoMap.home);

  // 4. Custom Pages & SEO Articles Editor state
  const [editingPageId, setEditingPageId] = useState<string | null>(null);
  const [pageForm, setPageForm] = useState<{
    slug: string;
    pageType: 'page' | 'article';
    titleEn: string;
    titleAr: string;
    excerptEn: string;
    excerptAr: string;
    contentEn: string;
    contentAr: string;
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string;
    coverImage: string;
    published: boolean;
    authorName: string;
  }>({
    slug: '',
    pageType: 'page',
    titleEn: '',
    titleAr: '',
    excerptEn: '',
    excerptAr: '',
    contentEn: '',
    contentAr: '',
    seoTitle: '',
    seoDescription: '',
    seoKeywords: '',
    coverImage: GENERATED_ASSETS.copperStudio,
    published: true,
    authorName: siteSettings.ownerName || 'Saddam Hussain',
  });

  // 5. Yard Media state
  const [mediaForm, setMediaForm] = useState<{
    category: 'ac' | 'kitchen' | 'appliances' | 'metals';
    titleEn: string;
    titleAr: string;
    metaEn: string;
    metaAr: string;
    imageUrl: string;
    published: boolean;
  }>({
    category: 'metals',
    titleEn: '',
    titleAr: '',
    metaEn: 'Madinah Yard · 24/7 Pickup',
    metaAr: 'ساحة المدينة المنورة',
    imageUrl: '',
    published: true,
  });

  useEffect(() => {
    setSettingsForm(siteSettings);
  }, [siteSettings]);

  useEffect(() => {
    setSeoForm(pageSeoMap[selectedSeoPage]);
  }, [selectedSeoPage, pageSeoMap]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setAuthUser(user);
      if (!user) {
        setIsAuthorized(false);
        setAuthReady(true);
        return;
      }

      const emailMatch =
        Boolean(user.emailVerified) &&
        Boolean(user.email) &&
        ADMIN_EMAILS.includes(user.email!.toLowerCase());

      if (emailMatch) {
        setIsAuthorized(true);
        setAuthReady(true);
        return;
      }

      try {
        const adminSnap = await getDoc(doc(db, 'admins', user.uid));
        setIsAuthorized(adminSnap.exists());
      } catch {
        setIsAuthorized(false);
      } finally {
        setAuthReady(true);
      }
    });
    return unsub;
  }, []);

  const loadInquiries = async () => {
    if (!isAuthorized) return;
    setLoadingInquiries(true);
    try {
      const list = await fetchInquiriesAdmin();
      setInquiries(list);
      const drafts: Record<string, string> = {};
      list.forEach((item) => {
        drafts[item.id] = item.adminNote || '';
      });
      setNoteDrafts(drafts);
    } catch {
      setFeedback({ type: 'err', text: 'Failed to load inquiries from Firestore.' });
    } finally {
      setLoadingInquiries(false);
    }
  };

  useEffect(() => {
    if (isAuthorized) {
      loadInquiries();
      onRefreshPublicData();
    }
  }, [isAuthorized]);

  const showStatus = (type: 'ok' | 'err', text: string, openHref?: string) => {
    setFeedback({ type, text, openHref });
    window.setTimeout(() => {
      setFeedback((prev) => (prev?.text === text ? null : prev));
    }, 6000);
  };

  const handleSignIn = async () => {
    if (signingIn) return;
    setAuthError('');
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code === 'auth/cancelled-popup-request') {
        setAuthError(
          'A Google sign-in popup was already open or interrupted. Please close any open Google popup, click once, and allow popups in Chrome or Safari.'
        );
      } else if (code === 'auth/popup-blocked') {
        setAuthError(
          'Your browser blocked the Google sign-in popup. Allow popups for this site or open the link in Chrome / Safari (not inside WhatsApp browser).'
        );
      } else if (code === 'auth/popup-closed-by-user') {
        setAuthError(
          'Sign-in popup was closed before finishing. Click Sign In with Google once and select an authorized owner Gmail account.'
        );
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          'This domain is not authorized in Firebase Authentication → Settings → Authorized domains.'
        );
      } else {
        setAuthError(
          err instanceof Error ? err.message : 'Google Sign-In failed. Please try again.'
        );
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settingsForm.brandName.trim() || !settingsForm.phone.trim()) {
      showStatus('err', 'Business name and phone number are required.');
      return;
    }
    setSavingAction('settings');
    try {
      await saveSiteSettings(settingsForm);
      await onRefreshPublicData();
      showStatus('ok', '24/7 availability, GHXW+M44 location, and contact settings saved live!');
    } catch (err) {
      showStatus('err', err instanceof Error ? err.message : 'Could not save settings.');
    } finally {
      setSavingAction(null);
    }
  };

  const handleSaveRate = async (rate: ScrapRateRecord) => {
    setSavingAction(`rate_${rate.categoryId}`);
    try {
      await saveScrapRate(rate);
      await onRefreshPublicData();
      showStatus('ok', `Updated SAR buying rates for ${rate.labelEn}.`, '/rates');
    } catch (err) {
      showStatus('err', err instanceof Error ? err.message : 'Could not save rate.');
    } finally {
      setSavingAction(null);
    }
  };

  const handleSaveSeo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (seoForm.title.trim().length < 5 || seoForm.metaDescription.trim().length < 10) {
      showStatus(
        'err',
        'SEO Title needs at least 5 characters and Meta Description at least 10 characters.'
      );
      return;
    }
    setSavingAction('seo');
    try {
      await savePageSeo(seoForm);
      await onRefreshPublicData();
      const targetPath = BUILTIN_PAGE_LABELS.find((b) => b.id === selectedSeoPage)?.path || '';
      showStatus('ok', `SEO metadata saved live for "${selectedSeoPage}"!`, `/${targetPath}`);
    } catch (err) {
      showStatus('err', err instanceof Error ? err.message : 'Could not save SEO settings.');
    } finally {
      setSavingAction(null);
    }
  };

  const handleSlugAuto = (title: string) => {
    if (editingPageId) {
      setPageForm((prev) => ({ ...prev, titleEn: title }));
      return;
    }
    const generated = title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .slice(0, 70);
    setPageForm((prev) => ({
      ...prev,
      titleEn: title,
      slug: generated,
      seoTitle: prev.seoTitle || title.slice(0, 60),
    }));
  };

  const handleUploadPageImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToDataUrl(file);
      setPageForm((prev) => ({ ...prev, coverImage: compressed }));
      showStatus('ok', 'Cover image uploaded and optimized.');
    } catch {
      showStatus('err', 'Could not process image file.');
    }
  };

  const handleUploadGalleryImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToDataUrl(file);
      setMediaForm((prev) => ({ ...prev, imageUrl: compressed }));
      showStatus('ok', 'Photo uploaded and ready to publish.');
    } catch {
      showStatus('err', 'Could not process photo file.');
    }
  };

  const handleSaveCmsPage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pageForm.titleEn.trim().length < 3) {
      showStatus('err', 'Please enter Title (English) — minimum 3 characters.');
      return;
    }
    if (pageForm.contentEn.trim().length < 10) {
      showStatus('err', 'Please enter Full Content (English) — minimum 10 characters.');
      return;
    }

    const id = editingPageId || `page_${Date.now()}`;
    const slug =
      pageForm.slug
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/^-|-$/g, '') ||
      pageForm.titleEn
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') ||
      `page-${Date.now()}`;

    const liveHref = pageForm.pageType === 'page' ? `/services/${slug}` : `/pages/${slug}`;

    setSavingAction('page');
    try {
      await saveCmsPage({
        id,
        isNew: !editingPageId,
        slug,
        pageType: pageForm.pageType,
        titleEn: pageForm.titleEn,
        titleAr: pageForm.titleAr,
        excerptEn: pageForm.excerptEn,
        excerptAr: pageForm.excerptAr,
        contentEn: pageForm.contentEn,
        contentAr: pageForm.contentAr,
        seoTitle: pageForm.seoTitle || pageForm.titleEn.slice(0, 60),
        seoDescription:
          pageForm.seoDescription || pageForm.excerptEn || pageForm.contentEn.slice(0, 155),
        seoKeywords: pageForm.seoKeywords,
        coverImage: pageForm.coverImage,
        published: pageForm.published,
        authorName: pageForm.authorName || settingsForm.ownerName || 'Saddam Hussain',
      });
      await onRefreshPublicData();
      const wasEditing = Boolean(editingPageId);
      setEditingPageId(null);
      setPageForm({
        slug: '',
        pageType: 'page',
        titleEn: '',
        titleAr: '',
        excerptEn: '',
        excerptAr: '',
        contentEn: '',
        contentAr: '',
        seoTitle: '',
        seoDescription: '',
        seoKeywords: '',
        coverImage: GENERATED_ASSETS.copperStudio,
        published: true,
        authorName: settingsForm.ownerName || 'Saddam Hussain',
      });
      showStatus(
        'ok',
        wasEditing
          ? 'Changes saved! Updated live on Home, Services, and its dedicated URL.'
          : 'New page published live! It now appears in Services and at its own URL.',
        liveHref
      );
    } catch (err) {
      showStatus('err', err instanceof Error ? err.message : 'Failed to save page.');
    } finally {
      setSavingAction(null);
    }
  };

  const handleEditExistingPage = (p: CmsPageRecord) => {
    setEditingPageId(p.id);
    setPageForm({
      slug: p.slug,
      pageType: p.pageType,
      titleEn: p.titleEn,
      titleAr: p.titleAr || '',
      excerptEn: p.excerptEn || '',
      excerptAr: p.excerptAr || '',
      contentEn: p.contentEn,
      contentAr: p.contentAr || '',
      seoTitle: p.seoTitle,
      seoDescription: p.seoDescription,
      seoKeywords: p.seoKeywords || '',
      coverImage: p.coverImage || '',
      published: p.published,
      authorName: p.authorName,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteCmsPage = async (id: string) => {
    try {
      await deleteCmsPage(id);
      await onRefreshPublicData();
      showStatus('ok', 'Page deleted.');
    } catch (err) {
      showStatus('err', err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const handleSaveYardMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mediaForm.titleEn.trim() || !mediaForm.imageUrl.trim()) {
      showStatus('err', 'Please add a title and upload or paste an image URL.');
      return;
    }
    setSavingAction('media');
    try {
      await saveYardMedia({
        id: `media_${Date.now()}`,
        isNew: true,
        category: mediaForm.category,
        titleEn: mediaForm.titleEn,
        titleAr: mediaForm.titleAr,
        metaEn: mediaForm.metaEn,
        metaAr: mediaForm.metaAr,
        imageUrl: mediaForm.imageUrl,
        published: mediaForm.published,
      });
      await onRefreshPublicData();
      setMediaForm({
        category: 'metals',
        titleEn: '',
        titleAr: '',
        metaEn: 'Madinah Yard · 24/7 Pickup',
        metaAr: 'ساحة المدينة المنورة',
        imageUrl: '',
        published: true,
      });
      showStatus('ok', 'Photo added to public Yard Gallery!', '/gallery');
    } catch (err) {
      showStatus('err', err instanceof Error ? err.message : 'Failed to add photo.');
    } finally {
      setSavingAction(null);
    }
  };

  const handleUpdateInquiry = async (
    item: PickupInquiryRecord,
    nextStatus: 'new' | 'contacted' | 'completed'
  ) => {
    try {
      await updateInquiryAdmin(item.id, nextStatus, noteDrafts[item.id] ?? '');
      await loadInquiries();
      showStatus('ok', `Inquiry for ${item.name} marked as ${nextStatus}.`);
    } catch (err) {
      showStatus('err', err instanceof Error ? err.message : 'Failed to update inquiry.');
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    try {
      await deleteInquiryAdmin(id);
      await loadInquiries();
      showStatus('ok', 'Inquiry removed.');
    } catch (err) {
      showStatus('err', err instanceof Error ? err.message : 'Failed to delete inquiry.');
    }
  };

  const filteredInquiries = inquiries.filter((inq) => {
    const matchesStatus = inquiryFilter === 'all' || inq.status === inquiryFilter;
    const q = inquirySearch.trim().toLowerCase();
    const matchesQuery =
      !q ||
      inq.name.toLowerCase().includes(q) ||
      inq.phone.toLowerCase().includes(q) ||
      (inq.email || '').toLowerCase().includes(q) ||
      inq.district.toLowerCase().includes(q) ||
      inq.material.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  if (!authReady) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center sky-canvas text-slate-900">
        <div className="text-sm font-semibold text-sky-700">Checking admin session...</div>
      </div>
    );
  }

  if (!authUser || !isAuthorized) {
    return (
      <div className="min-h-screen sky-canvas text-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full sky-panel rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-5">
            <BrandLogo size={48} className="shrink-0" />
            <div className="w-11 h-11 rounded-2xl bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">
            Admin Console Access
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed mb-6">
            Sign in with your authorized Google account to manage 24/7 pickup leads, update page SEO, edit existing pages, or publish new service pages.
          </p>

          {authUser && !isAuthorized && (
            <div className="mb-5 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
              Signed in as <span className="font-bold text-slate-900">{authUser.email}</span>, which is not authorized as an admin. Please sign in with the registered owner Gmail account.
            </div>
          )}

          {authError && (
            <div className="mb-5 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700">
              {authError}
            </div>
          )}

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleSignIn}
              disabled={signingIn}
              className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-bold sky-btn-primary disabled:opacity-60 disabled:cursor-not-allowed rounded-full cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>{signingIn ? 'Opening Google Sign-In...' : 'Sign In with Google'}</span>
            </button>

            {authUser && (
              <button
                type="button"
                onClick={() => signOut(auth)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            )}

            <button
              type="button"
              onClick={onExitAdmin}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-sky-600 hover:text-sky-700 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Public Website</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const sidebarTabs: {
    id: AdminTab;
    label: string;
    path: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'inquiries', label: 'Pickup Leads', path: '/admin/leads', icon: Inbox },
    { id: 'business', label: '24/7 Info & Rates', path: '/admin/business', icon: Settings },
    { id: 'seo', label: 'Page SEO Editor', path: '/admin/seo', icon: Globe },
    { id: 'pages', label: 'Pages & Articles', path: '/admin/pages', icon: FilePlus2 },
    { id: 'media', label: 'Yard Gallery', path: '/admin/media', icon: ImageIcon },
  ];

  const activeTabMeta = sidebarTabs.find((t) => t.id === activeTab) || sidebarTabs[0];

  return (
    <div className="min-h-screen sky-canvas text-slate-900 flex flex-col lg:flex-row">
      {/* Deep Sky-Navy Sidebar */}
      <aside className="w-full lg:w-68 bg-[#0B1628] text-slate-200 border-b lg:border-b-0 lg:border-e border-slate-800 shrink-0 flex flex-col">
        <div className="p-5 border-b border-slate-800 flex items-center gap-3">
          <BrandLogo size={38} className="shrink-0" />
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-white truncate">
              Madinah Scrap Admin
            </p>
            <p className="text-xs text-sky-300 truncate mt-0.5">{authUser.email}</p>
          </div>
        </div>

        <nav className="p-3 flex lg:flex-col gap-1.5 overflow-x-auto" aria-label="Admin Navigation">
          {sidebarTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchAdminTab(tab.id)}
                className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'sky-btn-primary text-white shadow-md'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-sky-400'}`}
                    aria-hidden="true"
                  />
                  <span>{tab.label}</span>
                </span>
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:block p-4 mt-auto border-t border-slate-800 space-y-2.5">
          <button
            type="button"
            onClick={onExitAdmin}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-slate-900 bg-white hover:bg-sky-50 rounded-full transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>View Live Website</span>
          </button>
          <button
            type="button"
            onClick={() => signOut(auth)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Sky Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar with Active Route URL Display */}
        <div className="bg-white/95 backdrop-blur-md border-b border-sky-100 px-6 py-4 flex flex-wrap items-center justify-between gap-4 shadow-xs">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-medium text-slate-500">Admin Console</span>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span className="font-bold text-sky-600">{activeTabMeta.label}</span>
            <span
              dir="ltr"
              className="ms-2 font-mono-nums text-xs font-semibold text-sky-700 bg-sky-50 border border-sky-200 px-3 py-1 rounded-full"
            >
              {currentPath.startsWith('/admin') ? currentPath : activeTabMeta.path}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold sky-btn-dark rounded-full whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>View Website</span>
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 max-w-6xl w-full mx-auto space-y-6">
          {feedback && (
            <div
              role="status"
              className={`px-4 py-3.5 rounded-2xl border text-sm font-medium flex flex-wrap items-center justify-between gap-3 ${
                feedback.type === 'ok'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-red-50 border-red-200 text-red-700'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{feedback.text}</span>
              </span>
              {feedback.openHref && (
                <button
                  type="button"
                  onClick={() => onNavigate(feedback.openHref!)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold sky-btn-primary rounded-full cursor-pointer"
                >
                  <span>Open Live Page</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              )}
            </div>
          )}

          {/* TAB 1: PICKUP INQUIRIES */}
          {activeTab === 'inquiries' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sky-panel rounded-2xl p-5">
                  <p className="text-xs font-semibold text-slate-500">Total Inquiries</p>
                  <p className="font-mono-nums text-2xl font-bold text-slate-900 mt-1">
                    {inquiries.length}
                  </p>
                </div>
                <div className="sky-panel rounded-2xl p-5">
                  <p className="text-xs font-semibold text-slate-500">New / Pending Dispatch</p>
                  <p className="font-mono-nums text-2xl font-bold text-sky-600 mt-1">
                    {inquiries.filter((i) => i.status === 'new').length}
                  </p>
                </div>
                <div className="sky-panel rounded-2xl p-5">
                  <p className="text-xs font-semibold text-slate-500">Published Pages & Articles</p>
                  <p className="font-mono-nums text-2xl font-bold text-slate-900 mt-1">
                    {cmsPages.filter((p) => p.published).length}
                  </p>
                </div>
              </div>

              <div className="sky-panel rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-sky-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1 p-1 bg-sky-50 border border-sky-200 rounded-xl">
                    {(['all', 'new', 'contacted', 'completed'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setInquiryFilter(st)}
                        className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg capitalize cursor-pointer ${
                          inquiryFilter === st
                            ? 'bg-sky-600 text-white shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>

                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-sky-600 absolute start-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={inquirySearch}
                      onChange={(e) => setInquirySearch(e.target.value)}
                      placeholder="Search name, phone, district..."
                      className="w-full sky-input rounded-full ps-9 pe-3 py-2 text-xs"
                    />
                  </div>
                </div>

                {loadingInquiries ? (
                  <div className="p-8 text-center text-sm text-slate-600">
                    Loading pickup inquiries...
                  </div>
                ) : filteredInquiries.length === 0 ? (
                  <div className="p-10 text-center space-y-2">
                    <p className="text-sm font-bold text-slate-900">
                      No matching pickup requests yet
                    </p>
                    <p className="text-xs text-slate-600">
                      When customers submit the 24/7 pickup form on the website, leads appear here with WhatsApp & Call quick replies.
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-sky-100">
                    {filteredInquiries.map((item) => {
                      const waNum = item.phone.startsWith('0')
                        ? `966${item.phone.slice(1)}`
                        : item.phone.replace(/^\+/, '');
                      return (
                        <div key={item.id} className="p-5 hover:bg-sky-50/40 space-y-3">
                          <div className="flex flex-wrap items-start justify-between gap-4">
                            <div className="flex items-start gap-3 min-w-0">
                              {item.photoDataUrl && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setPreviewLeadPhoto({
                                      src: item.photoDataUrl!,
                                      name: `${item.name} — ${item.material}`,
                                    })
                                  }
                                  className="shrink-0 rounded-xl overflow-hidden border border-sky-200 hover:border-sky-500 transition-colors cursor-pointer"
                                  title="Click to enlarge scrap picture"
                                >
                                  <img
                                    src={item.photoDataUrl}
                                    alt={`Scrap submitted by ${item.name}`}
                                    className="w-20 h-16 object-cover"
                                  />
                                </button>
                              )}
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2 text-sm">
                                  <span className="font-bold text-slate-900">{item.name}</span>
                                  <span aria-hidden="true" className="text-slate-300">
                                    ·
                                  </span>
                                  <span className="font-mono-nums font-bold text-sky-600" dir="ltr">
                                    {item.phone}
                                  </span>
                                  {item.email && (
                                    <>
                                      <span aria-hidden="true" className="text-slate-300">
                                        ·
                                      </span>
                                      <a
                                        href={`mailto:${item.email}`}
                                        dir="ltr"
                                        className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline break-all"
                                      >
                                        <Mail className="w-3.5 h-3.5 shrink-0" />
                                        <span>{item.email}</span>
                                      </a>
                                    </>
                                  )}
                                  <span aria-hidden="true" className="text-slate-300">
                                    ·
                                  </span>
                                  <span className="text-slate-700 font-medium">{item.district}</span>
                                </div>
                                <p className="text-xs text-slate-600 mt-1">
                                  <span className="font-semibold text-slate-900">Material:</span>{' '}
                                  {item.material}
                                  {item.details ? ` — ${item.details}` : ''}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              <a
                                href={`tel:${item.phone}`}
                                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold sky-btn-dark rounded-full"
                              >
                                <Phone className="w-3.5 h-3.5 text-sky-400" />
                                <span>Call</span>
                              </a>
                              <a
                                href={`https://wa.me/${waNum}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-full"
                              >
                                <MessageSquare className="w-3.5 h-3.5" />
                                <span>WhatsApp</span>
                              </a>
                              {item.email && (
                                <a
                                  href={`mailto:${item.email}`}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-full"
                                >
                                  <Mail className="w-3.5 h-3.5" />
                                  <span>Email</span>
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => handleDeleteInquiry(item.id)}
                                aria-label="Delete inquiry"
                                className="p-1.5 text-slate-400 hover:text-red-600 rounded-full hover:bg-red-50 cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <input
                              type="text"
                              value={noteDrafts[item.id] ?? ''}
                              onChange={(e) =>
                                setNoteDrafts((prev) => ({
                                  ...prev,
                                  [item.id]: e.target.value,
                                }))
                              }
                              placeholder="Internal dispatch note (e.g. Truck sent at 4 PM, paid 450 SAR)..."
                              className="flex-1 min-w-[220px] px-3.5 py-2 text-xs sky-input"
                            />
                            <select
                              value={item.status}
                              onChange={(e) =>
                                handleUpdateInquiry(
                                  item,
                                  e.target.value as 'new' | 'contacted' | 'completed'
                                )
                              }
                              className="px-3 py-2 text-xs font-semibold sky-input"
                            >
                              <option value="new" className="bg-white text-slate-900">
                                Status: New
                              </option>
                              <option value="contacted" className="bg-white text-slate-900">
                                Status: Contacted
                              </option>
                              <option value="completed" className="bg-white text-slate-900">
                                Status: Completed
                              </option>
                            </select>
                            <button
                              type="button"
                              onClick={() => handleUpdateInquiry(item, item.status)}
                              className="px-4 py-2 text-xs font-bold sky-btn-primary rounded-full cursor-pointer"
                            >
                              Save Note
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {previewLeadPhoto && (
                <div
                  role="dialog"
                  aria-modal="true"
                  className="fixed inset-0 z-50 bg-[#0B1628]/80 backdrop-blur-xs flex items-center justify-center p-4"
                  onClick={() => setPreviewLeadPhoto(null)}
                >
                  <div
                    className="bg-white rounded-2xl max-w-2xl w-full p-4 space-y-3 shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        {previewLeadPhoto.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => setPreviewLeadPhoto(null)}
                        aria-label="Close preview"
                        className="p-1.5 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <img
                      src={previewLeadPhoto.src}
                      alt={previewLeadPhoto.name}
                      className="w-full max-h-[75vh] object-contain rounded-xl bg-slate-50"
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: BUSINESS BASICS, LOGO KIT & SAR RATES */}
          {activeTab === 'business' && (
            <div className="space-y-6">
              {/* Brand Logo Download Kit */}
              <div className="sky-panel rounded-2xl p-6 flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <BrandLogo size={64} className="shrink-0 drop-shadow-md" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-sky-600">
                      Official Brand Identity
                    </p>
                    <h2 className="font-display text-xl font-bold text-slate-900">
                      {settingsForm.brandName} Logo
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Download your custom vector SVG or high-res PNG logo for WhatsApp Business, trucks, and Google Business Profile.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={downloadSvgLogo}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold sky-btn-primary rounded-full cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download SVG Logo</span>
                  </button>
                  <button
                    type="button"
                    onClick={downloadPngLogo}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold sky-btn-dark rounded-full cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PNG (512px)</span>
                  </button>
                </div>
              </div>

              <form
                noValidate
                onSubmit={handleSaveSettings}
                className="sky-panel rounded-2xl p-6 space-y-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-bold text-slate-900">
                      24/7 Availability, Location & Business Profile
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Changes update the Hero, Location section, Contact card, and Footer live.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setSettingsForm((prev) => ({
                        ...prev,
                        locationAddressEn: DEFAULT_SITE_SETTINGS.locationAddressEn,
                        locationAddressAr: DEFAULT_SITE_SETTINGS.locationAddressAr,
                        googleMapsUrl: DEFAULT_SITE_SETTINGS.googleMapsUrl,
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-full cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Apply GHXW+M44 Madinah</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Business Name
                    </label>
                    <input
                      type="text"
                      value={settingsForm.brandName}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, brandName: e.target.value })
                      }
                      className="w-full sky-input px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Owner Name
                    </label>
                    <input
                      type="text"
                      value={settingsForm.ownerName}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, ownerName: e.target.value })
                      }
                      className="w-full sky-input px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settingsForm.phone}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, phone: e.target.value })
                      }
                      className="w-full sky-input px-3.5 py-2.5 text-sm font-mono-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={settingsForm.email}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, email: e.target.value })
                      }
                      className="w-full sky-input px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Availability (English)
                    </label>
                    <input
                      type="text"
                      value={settingsForm.availabilityEn}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, availabilityEn: e.target.value })
                      }
                      className="w-full sky-input px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Availability (Arabic)
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={settingsForm.availabilityAr}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, availabilityAr: e.target.value })
                      }
                      className="w-full sky-input px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Madinah Location Address (English)
                    </label>
                    <input
                      type="text"
                      value={settingsForm.locationAddressEn}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, locationAddressEn: e.target.value })
                      }
                      className="w-full sky-input px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Madinah Location Address (Arabic)
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={settingsForm.locationAddressAr}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, locationAddressAr: e.target.value })
                      }
                      className="w-full sky-input px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Google Maps Location Link
                  </label>
                  <input
                    type="url"
                    dir="ltr"
                    value={settingsForm.googleMapsUrl || ''}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, googleMapsUrl: e.target.value })
                    }
                    className="w-full sky-input px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={savingAction === 'settings'}
                    className="px-6 py-2.5 text-sm font-bold sky-btn-primary disabled:opacity-60 rounded-full cursor-pointer"
                  >
                    {savingAction === 'settings' ? 'Saving...' : 'Save Business & Location Settings'}
                  </button>
                </div>
              </form>

              {/* Daily Scrap Buying Rates */}
              <div className="sky-panel rounded-2xl p-6 space-y-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Daily Buying Rates (SAR) for Estimator
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Adjust min and max SAR rates used by the public scrap payout calculator.
                  </p>
                </div>

                <div className="divide-y divide-sky-100 border border-sky-100 rounded-2xl overflow-hidden">
                  {ratesForm.map((rate, index) => (
                    <div
                      key={rate.categoryId}
                      className="p-4 flex flex-wrap items-center justify-between gap-4 bg-sky-50/40"
                    >
                      <div className="min-w-[180px]">
                        <p className="text-sm font-bold text-slate-900">{rate.labelEn}</p>
                        <p className="text-xs text-slate-600">Per {rate.unitEn}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                          <span>Min SAR</span>
                          <input
                            type="number"
                            step="0.1"
                            value={rate.minRateSar}
                            onChange={(e) => {
                              const next = [...ratesForm];
                              next[index] = { ...rate, minRateSar: Number(e.target.value) };
                              setRatesForm(next);
                            }}
                            className="w-24 px-3 py-1.5 text-sm font-mono-nums sky-input"
                          />
                        </label>
                        <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                          <span>Max SAR</span>
                          <input
                            type="number"
                            step="0.1"
                            value={rate.maxRateSar}
                            onChange={(e) => {
                              const next = [...ratesForm];
                              next[index] = { ...rate, maxRateSar: Number(e.target.value) };
                              setRatesForm(next);
                            }}
                            className="w-24 px-3 py-1.5 text-sm font-mono-nums sky-input"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => handleSaveRate(rate)}
                          className="px-4 py-1.5 text-xs font-bold sky-btn-primary rounded-full cursor-pointer"
                        >
                          Save Rate
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: EXISTING PAGES SEO EDITOR */}
          {activeTab === 'seo' && (
            <div className="sky-panel rounded-2xl p-6 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Website Pages SEO Manager
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Update Google Title, Meta Description, Keywords, and OpenGraph social tags directly here anytime—no code changes needed.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 p-1.5 bg-sky-50 border border-sky-200 rounded-2xl">
                {BUILTIN_PAGE_LABELS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedSeoPage(item.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-xl cursor-pointer transition-colors ${
                      selectedSeoPage === item.id
                        ? 'bg-sky-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-sky-700 hover:bg-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <form noValidate onSubmit={handleSaveSeo} className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <label className="font-semibold text-slate-700">
                      SEO Page Title (Ideal: 30–60 chars)
                    </label>
                    <span className="font-mono-nums font-semibold text-sky-600">
                      {seoForm.title.length}/100 chars
                    </span>
                  </div>
                  <input
                    type="text"
                    value={seoForm.title}
                    onChange={(e) => setSeoForm({ ...seoForm, title: e.target.value })}
                    className="w-full sky-input px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <label className="font-semibold text-slate-700">
                      Meta Description (Ideal: 120–160 chars)
                    </label>
                    <span className="font-mono-nums font-semibold text-sky-600">
                      {seoForm.metaDescription.length}/260 chars
                    </span>
                  </div>
                  <textarea
                    rows={3}
                    value={seoForm.metaDescription}
                    onChange={(e) =>
                      setSeoForm({ ...seoForm, metaDescription: e.target.value })
                    }
                    className="w-full sky-input px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Focus SEO Keywords (comma-separated English & Arabic)
                  </label>
                  <input
                    type="text"
                    value={seoForm.keywords}
                    onChange={(e) => setSeoForm({ ...seoForm, keywords: e.target.value })}
                    className="w-full sky-input px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      OpenGraph Social Title
                    </label>
                    <input
                      type="text"
                      value={seoForm.ogTitle}
                      onChange={(e) => setSeoForm({ ...seoForm, ogTitle: e.target.value })}
                      className="w-full sky-input px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      OpenGraph Social Description
                    </label>
                    <input
                      type="text"
                      value={seoForm.ogDescription}
                      onChange={(e) =>
                        setSeoForm({ ...seoForm, ogDescription: e.target.value })
                      }
                      className="w-full sky-input px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                {/* Live Google Search Snippet Preview */}
                <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-1 shadow-xs">
                  <p className="text-xs font-semibold text-slate-500">Google Search Result Preview</p>
                  <p className="text-base font-medium text-[#1a0dab]">{seoForm.title}</p>
                  <p className="text-xs text-[#006621]" dir="ltr">
                    https://buying-scrap-metal-in-medina-new.vercel.app/
                    {BUILTIN_PAGE_LABELS.find((b) => b.id === selectedSeoPage)?.path || ''}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {seoForm.metaDescription}
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={savingAction === 'seo'}
                  className="px-6 py-2.5 text-sm font-bold sky-btn-primary disabled:opacity-60 rounded-full cursor-pointer"
                >
                  {savingAction === 'seo' ? 'Saving...' : 'Save Page SEO Settings'}
                </button>
              </form>
            </div>
          )}

          {/* TAB 4: NEW PAGES & EDIT EXISTING PAGES STUDIO */}
          {activeTab === 'pages' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <form
                noValidate
                onSubmit={handleSaveCmsPage}
                className="lg:col-span-7 sky-panel rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-bold text-slate-900">
                      {editingPageId ? 'Edit Existing Page / Article' : 'Create New Page or SEO Article'}
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Service Pages show automatically in Services & at /services/slug. Articles show in Guides & at /pages/slug.
                    </p>
                  </div>
                  {editingPageId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPageId(null);
                        setPageForm({
                          slug: '',
                          pageType: 'page',
                          titleEn: '',
                          titleAr: '',
                          excerptEn: '',
                          excerptAr: '',
                          contentEn: '',
                          contentAr: '',
                          seoTitle: '',
                          seoDescription: '',
                          seoKeywords: '',
                          coverImage: GENERATED_ASSETS.copperStudio,
                          published: true,
                          authorName: settingsForm.ownerName || 'Saddam Hussain',
                        });
                      }}
                      className="text-xs font-bold text-sky-600 hover:underline cursor-pointer whitespace-nowrap"
                    >
                      + Create New Instead
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Type
                    </label>
                    <select
                      value={pageForm.pageType}
                      onChange={(e) =>
                        setPageForm({
                          ...pageForm,
                          pageType: e.target.value as 'page' | 'article',
                        })
                      }
                      className="w-full sky-input px-3.5 py-2.5 text-sm"
                    >
                      <option value="page" className="bg-white text-slate-900">
                        Service Page (Shows in Services Section)
                      </option>
                      <option value="article" className="bg-white text-slate-900">
                        SEO Article / Blog Guide
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      URL Slug (lowercase & hyphens)
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={pageForm.slug}
                      onChange={(e) => setPageForm({ ...pageForm, slug: e.target.value })}
                      placeholder="copper-scrap-prices-madinah"
                      className="w-full sky-input px-3.5 py-2.5 text-sm font-mono-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Title (English)
                    </label>
                    <input
                      type="text"
                      value={pageForm.titleEn}
                      onChange={(e) => handleSlugAuto(e.target.value)}
                      placeholder="Best Scrap Copper Rates in Madinah"
                      className="w-full sky-input px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Title (Arabic - Optional)
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={pageForm.titleAr}
                      onChange={(e) => setPageForm({ ...pageForm, titleAr: e.target.value })}
                      placeholder="أفضل أسعار النحاس بالمدينة المنورة"
                      className="w-full sky-input px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Short Summary / Excerpt (English)
                  </label>
                  <input
                    type="text"
                    value={pageForm.excerptEn}
                    onChange={(e) => setPageForm({ ...pageForm, excerptEn: e.target.value })}
                    placeholder="Quick summary shown on service cards..."
                    className="w-full sky-input px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Full Article / Page Content (English)
                  </label>
                  <textarea
                    rows={5}
                    value={pageForm.contentEn}
                    onChange={(e) => setPageForm({ ...pageForm, contentEn: e.target.value })}
                    placeholder="Write your SEO-rich page details here. Use blank lines between paragraphs."
                    className="w-full sky-input px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Full Content (Arabic - Optional)
                  </label>
                  <textarea
                    rows={3}
                    dir="rtl"
                    value={pageForm.contentAr}
                    onChange={(e) => setPageForm({ ...pageForm, contentAr: e.target.value })}
                    placeholder="اكتب محتوى المقال أو الصفحة بالعربية..."
                    className="w-full sky-input px-3.5 py-2.5 text-sm"
                  />
                </div>

                {/* Cover Image Upload, Quick Picker, or Paste URL */}
                <div className="p-4 bg-sky-50 border border-sky-200 rounded-2xl space-y-3">
                  <label className="block text-xs font-bold text-slate-800">
                    Page Cover Image (Upload, Quick Pick, or Paste URL)
                  </label>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold sky-btn-dark rounded-full cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleUploadPageImage}
                        className="sr-only"
                      />
                    </label>
                    <input
                      type="text"
                      value={pageForm.coverImage}
                      onChange={(e) =>
                        setPageForm({ ...pageForm, coverImage: e.target.value })
                      }
                      placeholder="/assets/aistudio/... or https://..."
                      className="flex-1 min-w-[180px] sky-input px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_COVER_OPTIONS.map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setPageForm({ ...pageForm, coverImage: opt.src })}
                        className="px-2.5 py-1 text-[11px] font-semibold text-sky-700 bg-white hover:bg-sky-100 border border-sky-200 rounded-full cursor-pointer"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  {pageForm.coverImage && (
                    <img
                      src={pageForm.coverImage}
                      alt="Cover preview"
                      className="h-28 w-44 object-cover rounded-xl border border-sky-200"
                    />
                  )}
                </div>

                {/* Dedicated SEO Fields for This Page */}
                <div className="p-4 bg-sky-50/70 border border-sky-200 rounded-2xl space-y-3">
                  <p className="text-xs font-bold text-sky-700">Page SEO Optimization</p>
                  <input
                    type="text"
                    value={pageForm.seoTitle}
                    onChange={(e) => setPageForm({ ...pageForm, seoTitle: e.target.value })}
                    placeholder="SEO Title (30–60 chars)"
                    className="w-full sky-input px-3 py-2 text-xs"
                  />
                  <textarea
                    rows={2}
                    value={pageForm.seoDescription}
                    onChange={(e) =>
                      setPageForm({ ...pageForm, seoDescription: e.target.value })
                    }
                    placeholder="Meta Description (120–160 chars)"
                    className="w-full sky-input px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={pageForm.seoKeywords}
                    onChange={(e) =>
                      setPageForm({ ...pageForm, seoKeywords: e.target.value })
                    }
                    placeholder="SEO Keywords (comma separated)"
                    className="w-full sky-input px-3 py-2 text-xs"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pageForm.published}
                      onChange={(e) =>
                        setPageForm({ ...pageForm, published: e.target.checked })
                      }
                      className="w-4 h-4 accent-sky-600"
                    />
                    <span>Publish immediately on website</span>
                  </label>

                  <button
                    type="submit"
                    disabled={savingAction === 'page'}
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-bold sky-btn-primary disabled:opacity-60 rounded-full cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>
                      {savingAction === 'page'
                        ? 'Saving...'
                        : editingPageId
                        ? 'Save Changes to Page'
                        : 'Publish Page / Article'}
                    </span>
                  </button>
                </div>
              </form>

              {/* Existing Custom Pages & Articles List */}
              <div className="lg:col-span-5 sky-panel rounded-2xl p-6 space-y-4">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  All Service Pages & Articles ({cmsPages.length})
                </h3>
                <p className="text-xs text-slate-600">
                  Click <span className="text-sky-600 font-bold">Edit</span> on any existing page to update its title, content, image, or SEO tags.
                </p>
                <div className="divide-y divide-sky-100">
                  {cmsPages.map((p) => {
                    const liveHref =
                      p.pageType === 'page' ? `/services/${p.slug}` : `/pages/${p.slug}`;
                    return (
                      <div key={p.id} className="py-3.5 space-y-1.5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-900 truncate">
                              {p.titleEn}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                              {p.pageType === 'article' ? 'Article' : 'Service Page'} · {liveHref} ·{' '}
                              <span
                                className={
                                  p.published
                                    ? 'text-emerald-600 font-bold'
                                    : 'text-amber-600 font-bold'
                                }
                              >
                                {p.published ? 'Published' : 'Draft'}
                              </span>
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => onNavigate(liveHref)}
                              className="px-2.5 py-1 text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-full cursor-pointer"
                            >
                              Open
                            </button>
                            <button
                              type="button"
                              onClick={() => handleEditExistingPage(p)}
                              className="px-2.5 py-1 text-xs font-bold text-white bg-sky-600 hover:bg-sky-700 rounded-full cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteCmsPage(p.id)}
                              aria-label="Delete page"
                              className="p-1.5 text-slate-400 hover:text-red-600 rounded-full hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: YARD GALLERY MANAGER */}
          {activeTab === 'media' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <form
                noValidate
                onSubmit={handleSaveYardMedia}
                className="lg:col-span-5 sky-panel rounded-2xl p-6 space-y-4"
              >
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Add Photo to Public Gallery
                </h2>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Category
                  </label>
                  <select
                    value={mediaForm.category}
                    onChange={(e) =>
                      setMediaForm({
                        ...mediaForm,
                        category: e.target.value as 'ac' | 'kitchen' | 'appliances' | 'metals',
                      })
                    }
                    className="w-full sky-input px-3.5 py-2.5 text-sm"
                  >
                    <option value="metals" className="bg-white text-slate-900">
                      Copper, Aluminum & Steel
                    </option>
                    <option value="ac" className="bg-white text-slate-900">
                      AC Units & Coils
                    </option>
                    <option value="kitchen" className="bg-white text-slate-900">
                      Aluminum Kitchens
                    </option>
                    <option value="appliances" className="bg-white text-slate-900">
                      Stoves & Washers
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Photo Title (English)
                  </label>
                  <input
                    type="text"
                    value={mediaForm.titleEn}
                    onChange={(e) => setMediaForm({ ...mediaForm, titleEn: e.target.value })}
                    placeholder="e.g. Copper Cable Batch Pickup"
                    className="w-full sky-input px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Photo Title (Arabic)
                  </label>
                  <input
                    type="text"
                    dir="rtl"
                    value={mediaForm.titleAr}
                    onChange={(e) => setMediaForm({ ...mediaForm, titleAr: e.target.value })}
                    placeholder="مثال: شحنة أسلاك نحاس"
                    className="w-full sky-input px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-700">
                    Upload Image or Paste URL
                  </label>
                  <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold sky-btn-dark rounded-full cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Choose Photo File</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadGalleryImage}
                      className="sr-only"
                    />
                  </label>
                  <input
                    type="text"
                    value={mediaForm.imageUrl}
                    onChange={(e) => setMediaForm({ ...mediaForm, imageUrl: e.target.value })}
                    placeholder="Or paste image URL..."
                    className="w-full sky-input px-3.5 py-2.5 text-xs"
                  />
                </div>

                {mediaForm.imageUrl && (
                  <img
                    src={mediaForm.imageUrl}
                    alt="Preview"
                    className="h-28 w-full object-cover rounded-2xl border border-sky-200"
                  />
                )}

                <button
                  type="submit"
                  disabled={savingAction === 'media'}
                  className="w-full py-2.5 text-sm font-bold sky-btn-primary rounded-full cursor-pointer"
                >
                  {savingAction === 'media' ? 'Publishing...' : 'Publish Photo to Gallery'}
                </button>
              </form>

              <div className="lg:col-span-7 sky-panel rounded-2xl p-6 space-y-4">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Admin-Added Photos ({yardMedia.length}) + Built-In Photos ({REAL_YARD_PHOTOS.length})
                </h3>

                {yardMedia.length === 0 ? (
                  <p className="text-sm text-slate-600">
                    All {REAL_YARD_PHOTOS.length} yard photos are live on the Gallery page. Use the form on the left to add extra purchase photos anytime.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {yardMedia.map((m) => (
                      <div
                        key={m.id}
                        className="sky-card rounded-2xl overflow-hidden"
                      >
                        <img
                          src={m.imageUrl}
                          alt={m.titleEn}
                          className="h-32 w-full object-cover border-b border-sky-100"
                        />
                        <div className="p-3 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-900 truncate">
                              {m.titleEn}
                            </p>
                            <p className="text-xs text-sky-600 font-semibold">{m.category}</p>
                          </div>
                          <button
                            type="button"
                            onClick={async () => {
                              await deleteYardMedia(m.id);
                              await onRefreshPublicData();
                              showStatus('ok', 'Photo removed.');
                            }}
                            aria-label="Delete photo"
                            className="p-1.5 text-slate-400 hover:text-red-600 rounded-full hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
