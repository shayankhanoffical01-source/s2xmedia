import React, { useCallback, useEffect, useState } from 'react';
import {
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Paintbrush,
  Settings,
  ShieldAlert,
  Sparkles,
  Tag,
} from 'lucide-react';
import { OWNER_ADMIN_EMAIL, useCms } from '../../context/CmsContext';
import {
  fetchActivityLogsAdmin,
  fetchInquiriesAdmin,
  fetchMediaAdmin,
  syncDefaultsToFirestore,
} from '../../lib/cmsService';
import type { ActivityLog, InquiryItem, MediaAsset } from '../../types/cms';
import { useDocumentSeo } from '../../utils/router';
import { S2XLogo } from '../../components/IconResolver';
import { AdminAuthScreen, type AdminSessionState } from './AdminAuthScreen';
import { AdminOverviewTab } from './AdminOverviewTab';
import { AdminLeadsTab } from './AdminLeadsTab';
import { AdminVisualEditorTab } from './AdminVisualEditorTab';
import { AdminAppearanceTab } from './AdminAppearanceTab';
import {
  AdminBrandsTab,
  AdminPortfolioTab,
  AdminServicesTab,
  AdminStatsAndIndustriesTab,
} from './AdminCatalogTabs';
import {
  AdminBlogsTab,
  AdminFaqsAndSocialTab,
  AdminOffersTab,
  AdminTestimonialsTab,
} from './AdminMarketingTabs';
import { AdminMediaTab, AdminSettingsTab } from './AdminMediaAndSettingsTabs';

const SIDEBAR_ITEMS = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'visual', label: 'Visual Editor', icon: Layers },
  { id: 'appearance', label: 'Theme & Brand', icon: Paintbrush },
  { id: 'leads', label: 'CRM Leads', icon: MessageSquare },
  { id: 'services', label: 'Services', icon: Sparkles },
  { id: 'portfolio', label: 'Portfolio', icon: Briefcase },
  { id: 'brands', label: 'Brand Slider', icon: Building2 },
  { id: 'stats', label: 'Stats & Industries', icon: BarChart3 },
  { id: 'offers', label: 'Offers Manager', icon: Tag },
  { id: 'testimonials', label: 'Testimonials', icon: Sparkles },
  { id: 'blogs', label: 'Blog CMS', icon: FileText },
  { id: 'faqs', label: 'FAQs & Social', icon: HelpCircle },
  { id: 'media', label: 'Media Storage', icon: ImageIcon },
  { id: 'settings', label: 'Security & Settings', icon: Settings },
];

export function AdminDashboard({ onNavigate }: { onNavigate: (path: string) => void }) {
  const {
    bundle,
    syncedFromFirestore,
    firebaseUser,
    isFirebaseAdmin,
    refreshCms,
    connectFirebaseGoogle,
    disconnectFirebaseGoogle,
  } = useCms();

  useDocumentSeo('Admin Workspace | S2X Media', 'Private S2X Media CMS & CRM dashboard.');

  const [session, setSession] = useState<AdminSessionState | null>(null);
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [media, setMedia] = useState<MediaAsset[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [syncingDefaults, setSyncingDefaults] = useState(false);
  const [googleError, setGoogleError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/session', { credentials: 'include' })
      .then((res) => res.json())
      .then((data: AdminSessionState) => setSession(data))
      .catch(() => setSession({ authenticated: false, setupRequired: false, mustChangePassword: false }));
  }, []);

  const loadAdminCollections = useCallback(async () => {
    if (!isFirebaseAdmin) return;
    try {
      const [inq, med, logs] = await Promise.all([
        fetchInquiriesAdmin(),
        fetchMediaAdmin(),
        fetchActivityLogsAdmin(),
      ]);
      setInquiries(inq);
      setMedia(med);
      setActivityLogs(logs);
    } catch (err) {
      console.error('Admin collections load error:', err);
    }
  }, [isFirebaseAdmin]);

  useEffect(() => {
    if (session?.authenticated && !session.mustChangePassword && isFirebaseAdmin) {
      void loadAdminCollections();
    }
  }, [session, isFirebaseAdmin, loadAdminCollections]);

  const handleLogout = async () => {
    await fetch('/api/admin/logout', {
      method: 'POST',
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
      credentials: 'include',
    });
    setSession({ authenticated: false, setupRequired: false, mustChangePassword: false });
  };

  const handleConnectGoogle = async () => {
    setGoogleError(null);
    try {
      await connectFirebaseGoogle();
    } catch (err) {
      setGoogleError(err instanceof Error ? err.message : 'Google Sign-In failed.');
    }
  };

  const handleSyncDefaults = async () => {
    if (!isFirebaseAdmin) return;
    setSyncingDefaults(true);
    try {
      await syncDefaultsToFirestore(bundle);
      await refreshCms();
      await loadAdminCollections();
    } finally {
      setSyncingDefaults(false);
    }
  };

  if (!session) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center text-sm text-[#171717]/70">
        Verifying administrator session...
      </div>
    );
  }

  if (!session.authenticated || session.mustChangePassword) {
    return (
      <AdminAuthScreen
        session={session}
        onAuthenticated={(next) => setSession(next)}
        onNavigateHome={() => onNavigate('/')}
      />
    );
  }

  const refreshAll = async () => {
    await refreshCms();
    await loadAdminCollections();
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-[256px] bg-[#171717] text-white shrink-0 flex flex-col justify-between">
        <div>
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <S2XLogo settings={bundle.settings} variant="footer" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#B58A3A]">
              Admin
            </span>
          </div>

          <nav aria-label="Admin workspace sections" className="p-3 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-medium text-left transition-colors ${
                    active
                      ? 'bg-[#B58A3A] text-white font-semibold'
                      : 'text-white/75 hover:bg-white/8 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-2 hidden lg:block">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-white/15 text-xs font-medium text-white/85 hover:border-[#B58A3A]"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Public Site</span>
          </button>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-white/70 hover:text-white hover:bg-white/5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Firebase Owner Auth Status Banner */}
        <div className="bg-white border border-[#171717]/10 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {isFirebaseAdmin ? (
            <div className="flex items-center gap-3 text-xs">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-bold text-[#171717]">
                  Firebase Cloud Sync Connected ({firebaseUser?.email})
                </p>
                <p className="text-[#171717]/60">
                  Cloud Firestore writes and Firebase Storage uploads are authorized.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-3 text-xs">
              <ShieldAlert className="w-5 h-5 text-[#B58A3A] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold text-[#171717]">
                  Connect Firebase Owner Account ({OWNER_ADMIN_EMAIL})
                </p>
                <p className="text-[#171717]/65">
                  Firestore security rules require verified Google sign-in as {OWNER_ADMIN_EMAIL} to save edits, manage leads, or upload media.
                </p>
                {googleError && <p className="text-red-700 mt-1">{googleError}</p>}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 shrink-0">
            {isFirebaseAdmin ? (
              <button
                type="button"
                onClick={() => void disconnectFirebaseGoogle()}
                className="px-3.5 py-2 rounded-lg border border-[#171717]/15 text-xs font-semibold hover:bg-[#FAF9F6]"
              >
                Disconnect Google
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void handleConnectGoogle()}
                className="px-4 py-2 rounded-lg bg-[#171717] text-white text-xs font-semibold hover:bg-[#B58A3A] transition-colors"
              >
                Connect Google Sync
              </button>
            )}
          </div>
        </div>

        {/* Active Tab Viewport */}
        {activeTab === 'overview' && (
          <AdminOverviewTab
            bundle={bundle}
            inquiries={inquiries}
            activityLogs={activityLogs}
            syncedFromFirestore={syncedFromFirestore}
            isFirebaseAdmin={isFirebaseAdmin}
            onSelectTab={setActiveTab}
            onSyncDefaults={handleSyncDefaults}
            syncingDefaults={syncingDefaults}
          />
        )}
        {activeTab === 'visual' && (
          <AdminVisualEditorTab
            bundle={bundle}
            isFirebaseAdmin={isFirebaseAdmin}
            onSaved={refreshAll}
            onPreviewSite={() => onNavigate('/')}
          />
        )}
        {activeTab === 'appearance' && (
          <AdminAppearanceTab
            settings={bundle.settings}
            isFirebaseAdmin={isFirebaseAdmin}
            onSaved={refreshAll}
          />
        )}
        {activeTab === 'leads' && (
          <AdminLeadsTab
            inquiries={inquiries}
            isFirebaseAdmin={isFirebaseAdmin}
            onRefresh={loadAdminCollections}
          />
        )}
        {activeTab === 'services' && (
          <AdminServicesTab
            bundle={bundle}
            isFirebaseAdmin={isFirebaseAdmin}
            onSaved={refreshAll}
          />
        )}
        {activeTab === 'portfolio' && (
          <AdminPortfolioTab
            bundle={bundle}
            isFirebaseAdmin={isFirebaseAdmin}
            onSaved={refreshAll}
          />
        )}
        {activeTab === 'brands' && (
          <AdminBrandsTab
            bundle={bundle}
            isFirebaseAdmin={isFirebaseAdmin}
            onSaved={refreshAll}
          />
        )}
        {activeTab === 'stats' && (
          <AdminStatsAndIndustriesTab
            bundle={bundle}
            isFirebaseAdmin={isFirebaseAdmin}
            onSaved={refreshAll}
          />
        )}
        {activeTab === 'offers' && (
          <AdminOffersTab
            bundle={bundle}
            isFirebaseAdmin={isFirebaseAdmin}
            onSaved={refreshAll}
          />
        )}
        {activeTab === 'testimonials' && (
          <AdminTestimonialsTab
            bundle={bundle}
            isFirebaseAdmin={isFirebaseAdmin}
            onSaved={refreshAll}
          />
        )}
        {activeTab === 'blogs' && (
          <AdminBlogsTab
            bundle={bundle}
            isFirebaseAdmin={isFirebaseAdmin}
            onSaved={refreshAll}
          />
        )}
        {activeTab === 'faqs' && (
          <AdminFaqsAndSocialTab
            bundle={bundle}
            isFirebaseAdmin={isFirebaseAdmin}
            onSaved={refreshAll}
          />
        )}
        {activeTab === 'media' && (
          <AdminMediaTab
            media={media}
            isFirebaseAdmin={isFirebaseAdmin}
            onRefresh={loadAdminCollections}
          />
        )}
        {activeTab === 'settings' && (
          <AdminSettingsTab
            settings={bundle.settings}
            session={session}
            isFirebaseAdmin={isFirebaseAdmin}
            onSaved={refreshAll}
            onLogout={handleLogout}
          />
        )}
      </main>
    </div>
  );
}
