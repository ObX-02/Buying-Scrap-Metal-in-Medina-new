import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  BuiltInPageId,
  CmsPageRecord,
  PageSeoConfig,
  PickupInquiryRecord,
  ScrapRateRecord,
  SiteSettings,
  YardMediaRecord,
} from '../types/cms';

function formatTimestamp(val: unknown): string | undefined {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string') return val;
  return undefined;
}

export async function fetchSiteSettings(): Promise<SiteSettings | null> {
  const path = 'siteSettings/main';
  try {
    const snap = await getDoc(doc(db, 'siteSettings', 'main'));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      brandName: d.brandName,
      ownerName: d.ownerName,
      phone: d.phone,
      email: d.email,
      availabilityEn: d.availabilityEn,
      availabilityAr: d.availabilityAr,
      locationAddressEn: d.locationAddressEn,
      locationAddressAr: d.locationAddressAr,
      googleMapsUrl: d.googleMapsUrl || '',
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveSiteSettings(settings: SiteSettings): Promise<void> {
  const path = 'siteSettings/main';
  try {
    await setDoc(doc(db, 'siteSettings', 'main'), {
      brandName: settings.brandName.trim().slice(0, 100),
      ownerName: settings.ownerName.trim().slice(0, 80),
      phone: settings.phone.trim().slice(0, 20),
      email: settings.email.trim().slice(0, 120),
      availabilityEn: settings.availabilityEn.trim().slice(0, 120),
      availabilityAr: settings.availabilityAr.trim().slice(0, 120),
      locationAddressEn: settings.locationAddressEn.trim().slice(0, 220),
      locationAddressAr: settings.locationAddressAr.trim().slice(0, 220),
      googleMapsUrl: (settings.googleMapsUrl || '').trim().slice(0, 400),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchAllPageSeo(): Promise<Record<BuiltInPageId, PageSeoConfig> | null> {
  const path = 'pageSeo';
  try {
    const q = query(collection(db, path), limit(20));
    const snap = await getDocs(q);
    if (snap.empty) return null;
    const map = {} as Record<BuiltInPageId, PageSeoConfig>;
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      const pageId = d.pageId as BuiltInPageId;
      map[pageId] = {
        pageId,
        title: d.title,
        metaDescription: d.metaDescription,
        keywords: d.keywords || '',
        ogTitle: d.ogTitle,
        ogDescription: d.ogDescription,
      };
    });
    return map;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function savePageSeo(seo: PageSeoConfig): Promise<void> {
  const path = `pageSeo/${seo.pageId}`;
  try {
    const cleanTitle = seo.title.trim().slice(0, 100);
    const cleanDesc = seo.metaDescription.trim().slice(0, 260);
    const cleanOgTitle = (seo.ogTitle.trim() || cleanTitle).slice(0, 100);
    const cleanOgDesc = (seo.ogDescription.trim() || cleanDesc).slice(0, 260);

    await setDoc(doc(db, 'pageSeo', seo.pageId), {
      pageId: seo.pageId,
      title: cleanTitle,
      metaDescription: cleanDesc,
      keywords: (seo.keywords || '').trim().slice(0, 400),
      ogTitle: cleanOgTitle,
      ogDescription: cleanOgDesc,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchCmsPages(includeDrafts: boolean): Promise<CmsPageRecord[]> {
  const path = 'cmsPages';
  try {
    const q = includeDrafts
      ? query(collection(db, path), orderBy('updatedAt', 'desc'), limit(50))
      : query(
          collection(db, path),
          where('published', '==', true),
          limit(50)
        );
    const snap = await getDocs(q);
    const list: CmsPageRecord[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      list.push({
        id: docSnap.id,
        slug: d.slug,
        pageType: d.pageType,
        titleEn: d.titleEn,
        titleAr: d.titleAr || '',
        excerptEn: d.excerptEn || '',
        excerptAr: d.excerptAr || '',
        contentEn: d.contentEn,
        contentAr: d.contentAr || '',
        seoTitle: d.seoTitle,
        seoDescription: d.seoDescription,
        seoKeywords: d.seoKeywords || '',
        coverImage: d.coverImage || '',
        published: Boolean(d.published),
        authorName: d.authorName,
        createdAt: formatTimestamp(d.createdAt),
        updatedAt: formatTimestamp(d.updatedAt),
      });
    });
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCmsPage(
  page: Omit<CmsPageRecord, 'createdAt' | 'updatedAt'> & { isNew: boolean }
): Promise<void> {
  const safeId = page.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128);
  const path = `cmsPages/${safeId}`;
  const cleanSlug = page.slug
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);

  const safeSlug = cleanSlug.length >= 2 ? cleanSlug : `page-${Date.now()}`;
  const safeTitleEn = page.titleEn.trim().slice(0, 160);
  const safeContentEn = page.contentEn.trim().slice(0, 15000);
  const safeSeoTitle = (page.seoTitle.trim() || safeTitleEn).slice(0, 100);
  const safeSeoDesc = (
    page.seoDescription.trim() ||
    page.excerptEn?.trim() ||
    safeContentEn
  )
    .slice(0, 260);
  const safeAuthor = (page.authorName.trim() || 'Saddam Hussain').slice(0, 80);

  let docExistsInDb = false;
  try {
    const docRef = doc(db, 'cmsPages', safeId);
    const existingSnap = await getDoc(docRef);
    docExistsInDb = existingSnap.exists();

    const commonPayload = {
      slug: safeSlug,
      pageType: page.pageType,
      titleEn: safeTitleEn,
      titleAr: (page.titleAr || '').trim().slice(0, 160),
      excerptEn: (page.excerptEn || '').trim().slice(0, 360),
      excerptAr: (page.excerptAr || '').trim().slice(0, 360),
      contentEn: safeContentEn,
      contentAr: (page.contentAr || '').trim().slice(0, 15000),
      seoTitle: safeSeoTitle.length >= 3 ? safeSeoTitle : safeTitleEn.slice(0, 100),
      seoDescription:
        safeSeoDesc.length >= 5 ? safeSeoDesc : `${safeTitleEn} - Madinah 24/7 Scrap Service`.slice(0, 260),
      seoKeywords: (page.seoKeywords || '').trim().slice(0, 400),
      coverImage: (page.coverImage || '').slice(0, 300000),
      published: Boolean(page.published),
      authorName: safeAuthor.length >= 2 ? safeAuthor : 'Saddam Hussain',
    };

    if (!docExistsInDb) {
      await setDoc(docRef, {
        ...commonPayload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(docRef, {
        ...commonPayload,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(
      error,
      !docExistsInDb ? OperationType.CREATE : OperationType.UPDATE,
      path
    );
  }
}

export async function deleteCmsPage(pageId: string): Promise<void> {
  const path = `cmsPages/${pageId}`;
  try {
    await deleteDoc(doc(db, 'cmsPages', pageId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchScrapRates(): Promise<ScrapRateRecord[]> {
  const path = 'scrapRates';
  try {
    const q = query(collection(db, path), limit(30));
    const snap = await getDocs(q);
    const list: ScrapRateRecord[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      list.push({
        categoryId: d.categoryId,
        labelEn: d.labelEn,
        labelAr: d.labelAr,
        unitEn: d.unitEn,
        unitAr: d.unitAr,
        minRateSar: Number(d.minRateSar),
        maxRateSar: Number(d.maxRateSar),
      });
    });
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveScrapRate(rate: ScrapRateRecord): Promise<void> {
  const safeId = rate.categoryId.replace(/[^a-z0-9_-]/g, '_').slice(0, 40);
  const path = `scrapRates/${safeId}`;
  const minVal = Math.max(0, Number(rate.minRateSar) || 0);
  const maxVal = Math.max(minVal, Number(rate.maxRateSar) || minVal);
  try {
    await setDoc(doc(db, 'scrapRates', safeId), {
      categoryId: safeId,
      labelEn: rate.labelEn.trim().slice(0, 100),
      labelAr: rate.labelAr.trim().slice(0, 100),
      unitEn: rate.unitEn.trim().slice(0, 20),
      unitAr: rate.unitAr.trim().slice(0, 20),
      minRateSar: minVal,
      maxRateSar: maxVal,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchYardMedia(includeUnpublished: boolean): Promise<YardMediaRecord[]> {
  const path = 'yardMedia';
  try {
    const q = includeUnpublished
      ? query(collection(db, path), orderBy('updatedAt', 'desc'), limit(50))
      : query(collection(db, path), where('published', '==', true), limit(50));
    const snap = await getDocs(q);
    const list: YardMediaRecord[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      list.push({
        id: docSnap.id,
        category: d.category,
        titleEn: d.titleEn,
        titleAr: d.titleAr || '',
        metaEn: d.metaEn || '',
        metaAr: d.metaAr || '',
        imageUrl: d.imageUrl,
        published: Boolean(d.published),
      });
    });
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveYardMedia(
  item: YardMediaRecord & { isNew: boolean }
): Promise<void> {
  const safeId = item.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128);
  const path = `yardMedia/${safeId}`;
  let docExistsInDb = false;
  try {
    const docRef = doc(db, 'yardMedia', safeId);
    const existingSnap = await getDoc(docRef);
    docExistsInDb = existingSnap.exists();

    const payload = {
      category: item.category,
      titleEn: item.titleEn.trim().slice(0, 120),
      titleAr: (item.titleAr || '').trim().slice(0, 120),
      metaEn: (item.metaEn || '').trim().slice(0, 120),
      metaAr: (item.metaAr || '').trim().slice(0, 120),
      imageUrl: item.imageUrl.slice(0, 300000),
      published: Boolean(item.published),
    };

    if (!docExistsInDb) {
      await setDoc(docRef, {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(docRef, {
        ...payload,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(
      error,
      !docExistsInDb ? OperationType.CREATE : OperationType.UPDATE,
      path
    );
  }
}

export async function deleteYardMedia(mediaId: string): Promise<void> {
  const path = `yardMedia/${mediaId}`;
  try {
    await deleteDoc(doc(db, 'yardMedia', mediaId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function submitPickupInquiry(payload: {
  id: string;
  name: string;
  phone: string;
  district: string;
  material: string;
  details: string;
}): Promise<void> {
  const safeId = payload.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128);
  const path = `inquiries/${safeId}`;
  try {
    await setDoc(doc(db, 'inquiries', safeId), {
      name: payload.name.trim().slice(0, 100),
      phone: payload.phone.trim().slice(0, 20),
      district: payload.district.trim().slice(0, 100),
      material: payload.material.trim().slice(0, 160),
      details: payload.details.trim().slice(0, 1000),
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchInquiriesAdmin(): Promise<PickupInquiryRecord[]> {
  const path = 'inquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    const list: PickupInquiryRecord[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      list.push({
        id: docSnap.id,
        name: d.name,
        phone: d.phone,
        district: d.district,
        material: d.material,
        details: d.details || '',
        status: d.status,
        adminNote: d.adminNote || '',
        createdAt: formatTimestamp(d.createdAt),
        updatedAt: formatTimestamp(d.updatedAt),
      });
    });
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateInquiryAdmin(
  inquiryId: string,
  status: 'new' | 'contacted' | 'completed',
  adminNote: string
): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), {
      status,
      adminNote: adminNote.trim().slice(0, 500),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInquiryAdmin(inquiryId: string): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await deleteDoc(doc(db, 'inquiries', inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
