import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { DEFAULT_CMS_BUNDLE } from '../data/defaultSiteData';
import type {
  ActivityLog,
  BlogCategory,
  BlogPost,
  BrandPartner,
  CmsBundle,
  FaqItem,
  HomepageSection,
  IndustryItem,
  InquiryItem,
  LeadStatus,
  MediaAsset,
  NavigationItem,
  OfferItem,
  PortfolioItem,
  ServiceCategory,
  ServiceItem,
  SiteSettings,
  SocialLink,
  StatisticItem,
  TestimonialItem,
} from '../types/cms';
import { generateInquiryCode, type InquiryFormInput } from '../utils/validation';
import { auth, db, handleFirestoreError, OperationType, storage } from './firebase';

function mergeSettings(raw: Partial<SiteSettings> | null): SiteSettings {
  const base = DEFAULT_CMS_BUNDLE.settings;
  if (!raw) return base;
  return {
    ...base,
    ...raw,
    headerConfig: { ...base.headerConfig, ...(raw.headerConfig || {}) },
    heroConfig: { ...base.heroConfig, ...(raw.heroConfig || {}) },
    aboutConfig: { ...base.aboutConfig, ...(raw.aboutConfig || {}) },
    processConfig: { ...base.processConfig, ...(raw.processConfig || {}) },
    promoConfig: { ...base.promoConfig, ...(raw.promoConfig || {}) },
    contactConfig: { ...base.contactConfig, ...(raw.contactConfig || {}) },
    whatsappConfig: { ...base.whatsappConfig, ...(raw.whatsappConfig || {}) },
    footerConfig: { ...base.footerConfig, ...(raw.footerConfig || {}) },
    themeConfig: { ...base.themeConfig, ...(raw.themeConfig || {}) },
    legalConfig: { ...base.legalConfig, ...(raw.legalConfig || {}) },
  };
}

function getOrderValue(item: unknown): number {
  if (item && typeof item === 'object' && 'order' in item && typeof (item as { order?: unknown }).order === 'number') {
    return (item as { order: number }).order;
  }
  return 999;
}

async function fetchCollectionPublic<T extends object>(
  colName: string,
  filterField?: string,
  filterVal?: boolean,
): Promise<T[] | null> {
  try {
    const colRef = collection(db, colName);
    const q = filterField
      ? query(colRef, where(filterField, '==', filterVal ?? true), limit(200))
      : query(colRef, limit(200));
    const snap = await getDocs(q);
    if (snap.empty) return null;
    const rows = snap.docs.map((d) => ({ ...(d.data() as T), id: d.id }));
    return rows.sort((a, b) => getOrderValue(a) - getOrderValue(b));
  } catch (error) {
    // Public fallback only if collection doesn't exist or offline; log structured info if permission error
    console.warn(`Public read notice on ${colName}:`, error instanceof Error ? error.message : error);
    return null;
  }
}

export async function fetchAllCollectionAdmin<T extends object>(colName: string): Promise<T[]> {
  try {
    const q = query(collection(db, colName), limit(250));
    const snap = await getDocs(q);
    const rows = snap.docs.map((d) => ({ ...(d.data() as T), id: d.id }));
    return rows.sort((a, b) => getOrderValue(a) - getOrderValue(b));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, colName);
  }
}

export async function loadPublicCmsBundle(): Promise<{ bundle: CmsBundle; syncedFromFirestore: boolean }> {
  let synced = false;
  let settings = DEFAULT_CMS_BUNDLE.settings;
  try {
    const settingsSnap = await getDoc(doc(db, 'site_settings', 'global'));
    if (settingsSnap.exists()) {
      settings = mergeSettings(settingsSnap.data() as Partial<SiteSettings>);
      synced = true;
    }
  } catch (err) {
    console.warn('Could not read site_settings/global:', err);
  }

  const [
    navigation,
    sections,
    serviceCategories,
    services,
    portfolio,
    brands,
    statistics,
    industries,
    testimonials,
    offers,
    blogs,
    blogCategories,
    faqs,
    socialLinks,
  ] = await Promise.all([
    fetchCollectionPublic<NavigationItem>('navigation', 'visible', true),
    fetchCollectionPublic<HomepageSection>('homepage_sections', 'visible', true),
    fetchCollectionPublic<ServiceCategory>('service_categories', 'published', true),
    fetchCollectionPublic<ServiceItem>('services', 'published', true),
    fetchCollectionPublic<PortfolioItem>('portfolio', 'published', true),
    fetchCollectionPublic<BrandPartner>('brands', 'published', true),
    fetchCollectionPublic<StatisticItem>('statistics', 'visible', true),
    fetchCollectionPublic<IndustryItem>('industries', 'published', true),
    fetchCollectionPublic<TestimonialItem>('testimonials', 'published', true),
    fetchCollectionPublic<OfferItem>('offers', 'active', true),
    fetchCollectionPublic<BlogPost>('blogs', 'published', true),
    fetchCollectionPublic<BlogCategory>('blog_categories'),
    fetchCollectionPublic<FaqItem>('faqs', 'published', true),
    fetchCollectionPublic<SocialLink>('social_links', 'enabled', true),
  ]);

  if (navigation || services || portfolio || blogs) {
    synced = true;
  }

  return {
    syncedFromFirestore: synced,
    bundle: {
      settings,
      navigation: navigation ?? DEFAULT_CMS_BUNDLE.navigation,
      sections: sections ?? DEFAULT_CMS_BUNDLE.sections,
      serviceCategories: serviceCategories ?? DEFAULT_CMS_BUNDLE.serviceCategories,
      services: services ?? DEFAULT_CMS_BUNDLE.services,
      portfolio: portfolio ?? DEFAULT_CMS_BUNDLE.portfolio,
      brands: brands ?? DEFAULT_CMS_BUNDLE.brands,
      statistics: statistics ?? DEFAULT_CMS_BUNDLE.statistics,
      industries: industries ?? DEFAULT_CMS_BUNDLE.industries,
      testimonials: testimonials ?? DEFAULT_CMS_BUNDLE.testimonials,
      offers: offers ?? DEFAULT_CMS_BUNDLE.offers,
      blogs: blogs ?? DEFAULT_CMS_BUNDLE.blogs,
      blogCategories: blogCategories ?? DEFAULT_CMS_BUNDLE.blogCategories,
      faqs: faqs ?? DEFAULT_CMS_BUNDLE.faqs,
      socialLinks: socialLinks ?? DEFAULT_CMS_BUNDLE.socialLinks,
    },
  };
}

export async function submitPublicInquiry(input: InquiryFormInput): Promise<InquiryItem> {
  const now = new Date();
  const id = `inq_${now.getTime()}_${Math.random().toString(36).slice(2, 8)}`;
  const inquiry: InquiryItem = {
    id,
    inquiryCode: generateInquiryCode(now),
    fullName: input.fullName.trim(),
    businessName: input.businessName.trim(),
    email: input.email.trim(),
    whatsappNumber: input.whatsappNumber.trim(),
    websiteUrl: input.websiteUrl?.trim() || '',
    industry: input.industry.trim(),
    requiredServices: input.requiredServices,
    monthlyBudget: input.monthlyBudget.trim(),
    projectDetails: input.projectDetails.trim(),
    preferredContactMethod: input.preferredContactMethod,
    status: 'New',
    internalNotes: '',
    submittedAt: now.toISOString(),
  };

  try {
    await setDoc(doc(db, 'inquiries', id), inquiry);
    return inquiry;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `inquiries/${id}`);
  }
}

export async function saveAdminDocument<T extends { id: string }>(
  colName: string,
  item: T,
  actionLabel: string,
): Promise<void> {
  const path = `${colName}/${item.id}`;
  try {
    await setDoc(doc(db, colName, item.id), item, { merge: true });
    await logAdminActivity(actionLabel, colName, `Saved ${item.id}`);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteAdminDocument(colName: string, id: string, actionLabel: string): Promise<void> {
  const path = `${colName}/${id}`;
  try {
    await deleteDoc(doc(db, colName, id));
    await logAdminActivity(actionLabel, colName, `Deleted ${id}`);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function updateInquiryAdmin(
  id: string,
  patch: { status: LeadStatus; internalNotes: string },
): Promise<void> {
  const path = `inquiries/${id}`;
  try {
    await updateDoc(doc(db, 'inquiries', id), {
      status: patch.status,
      internalNotes: patch.internalNotes,
      updatedAt: new Date().toISOString(),
    });
    await logAdminActivity('Updated lead status', 'inquiries', `${id} -> ${patch.status}`);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchInquiriesAdmin(): Promise<InquiryItem[]> {
  try {
    const q = query(collection(db, 'inquiries'), orderBy('submittedAt', 'desc'), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ ...(d.data() as InquiryItem), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'inquiries');
  }
}

export async function fetchMediaAdmin(): Promise<MediaAsset[]> {
  try {
    const q = query(collection(db, 'media'), orderBy('uploadedAt', 'desc'), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ ...(d.data() as MediaAsset), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'media');
  }
}

export async function fetchActivityLogsAdmin(): Promise<ActivityLog[]> {
  try {
    const q = query(collection(db, 'activity_logs'), orderBy('createdAt', 'desc'), limit(60));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ ...(d.data() as ActivityLog), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'activity_logs');
  }
}

export async function logAdminActivity(
  action: string,
  targetCollection: string,
  summary: string,
): Promise<void> {
  const id = `log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const entry: ActivityLog = {
    id,
    action,
    targetCollection,
    summary: summary.slice(0, 480),
    actorEmail: auth.currentUser?.email || 'admin',
    createdAt: new Date().toISOString(),
  };
  try {
    await setDoc(doc(db, 'activity_logs', id), entry);
  } catch (err) {
    console.warn('Activity log write skipped:', err);
  }
}

export async function uploadMediaToFirebaseStorage(
  file: File,
  slot: string,
): Promise<MediaAsset> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const id = `media_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const storagePath = `s2x-media/${slot}/${id}_${safeName}`;
  const storageRef = ref(storage, storagePath);

  await uploadBytes(storageRef, file, {
    contentType: file.type || 'application/octet-stream',
  });
  const url = await getDownloadURL(storageRef);

  const asset: MediaAsset = {
    id,
    name: file.name,
    slot,
    url,
    storagePath,
    mimeType: file.type || 'application/octet-stream',
    sizeBytes: file.size,
    uploadedAt: new Date().toISOString(),
  };

  try {
    await setDoc(doc(db, 'media', id), asset);
    await logAdminActivity('Uploaded media asset', 'media', `${file.name} (${slot})`);
    return asset;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `media/${id}`);
  }
}

export async function deleteMediaAssetAdmin(asset: MediaAsset): Promise<void> {
  try {
    if (asset.storagePath) {
      await deleteObject(ref(storage, asset.storagePath)).catch(() => undefined);
    }
    await deleteDoc(doc(db, 'media', asset.id));
    await logAdminActivity('Deleted media asset', 'media', asset.name);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `media/${asset.id}`);
  }
}

export async function syncDefaultsToFirestore(bundle: CmsBundle): Promise<void> {
  const updatedSettings: SiteSettings = { ...bundle.settings, updatedAt: new Date().toISOString() };
  const collectionsToWrite: Array<[string, Array<{ id: string } & object>]> = [
    ['site_settings', [updatedSettings]],
    ['navigation', bundle.navigation],
    ['homepage_sections', bundle.sections],
    ['service_categories', bundle.serviceCategories],
    ['services', bundle.services],
    ['portfolio', bundle.portfolio],
    ['statistics', bundle.statistics],
    ['industries', bundle.industries],
    ['testimonials', bundle.testimonials],
    ['offers', bundle.offers],
    ['blog_categories', bundle.blogCategories],
    ['blogs', bundle.blogs],
    ['faqs', bundle.faqs],
    ['social_links', bundle.socialLinks],
  ];

  const allOps: Array<{ col: string; data: { id: string } }> = [];
  for (const [col, items] of collectionsToWrite) {
    for (const item of items) {
      allOps.push({ col, data: item });
    }
  }

  // Commit in batches of 400 (well under Firestore's 500-op batch limit)
  try {
    for (let i = 0; i < allOps.length; i += 400) {
      const chunk = allOps.slice(i, i + 400);
      const batch = writeBatch(db);
      for (const op of chunk) {
        batch.set(doc(db, op.col, op.data.id), op.data, { merge: true });
      }
      await batch.commit();
    }
    await logAdminActivity('Synced agency defaults to Firestore', 'site_settings', `${allOps.length} documents synced`);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch-sync');
  }
}
