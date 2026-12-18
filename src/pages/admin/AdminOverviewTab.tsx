import React from 'react';
import {
  Briefcase,
  Building2,
  Database,
  FileText,
  Layers,
  MessageSquare,
  Plus,
  Sparkles,
  Tag,
} from 'lucide-react';
import type { ActivityLog, CmsBundle, InquiryItem } from '../../types/cms';
import { isOfferCurrentlyActive } from '../../utils/validation';

interface AdminOverviewTabProps {
  bundle: CmsBundle;
  inquiries: InquiryItem[];
  activityLogs: ActivityLog[];
  syncedFromFirestore: boolean;
  isFirebaseAdmin: boolean;
  onSelectTab: (tab: string) => void;
  onSyncDefaults: () => Promise<void>;
  syncingDefaults: boolean;
}

export function AdminOverviewTab({
  bundle,
  inquiries,
  activityLogs,
  syncedFromFirestore,
  isFirebaseAdmin,
  onSelectTab,
  onSyncDefaults,
  syncingDefaults,
}: AdminOverviewTabProps) {
  const newInquiriesCount = inquiries.filter((i) => i.status === 'New').length;
  const activeOffersCount = bundle.offers.filter((o) => isOfferCurrentlyActive(o)).length;
  const publishedBlogsCount = bundle.blogs.filter((b) => b.published).length;

  const kpis = [
    { label: 'Total Projects', value: bundle.portfolio.length, icon: Briefcase, tab: 'portfolio' },
    { label: 'Total Brands', value: bundle.brands.length, icon: Building2, tab: 'brands' },
    { label: 'Total Services', value: bundle.services.length, icon: Layers, tab: 'services' },
    { label: 'Total Leads', value: inquiries.length, icon: MessageSquare, tab: 'leads' },
    { label: 'New Inquiries', value: newInquiriesCount, icon: Sparkles, tab: 'leads' },
    { label: 'Active Offers', value: activeOffersCount, icon: Tag, tab: 'offers' },
    { label: 'Published Blogs', value: publishedBlogsCount, icon: FileText, tab: 'blogs' },
    { label: 'Testimonials', value: bundle.testimonials.length, icon: Sparkles, tab: 'testimonials' },
  ];

  return (
    <div className="space-y-8">
      {/* Database Sync Status */}
      <div className="bg-white border border-[#171717]/10 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#FAF9F6] border border-[#D8D0C1] flex items-center justify-center text-[#B58A3A] shrink-0">
            <Database className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-[#171717]">
              Website Status: {syncedFromFirestore ? 'Live Firestore Synced' : 'Default Catalog Ready to Initialize'}
            </h2>
            <p className="text-xs text-[#171717]/65 mt-0.5">
              {isFirebaseAdmin
                ? 'Firebase Owner authenticated. Any edit or initialization writes directly to Cloud Firestore.'
                : 'Connect your Google Owner account in the header bar above to enable Firestore & Storage writes.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={!isFirebaseAdmin || syncingDefaults}
          onClick={() => void onSyncDefaults()}
          className="px-4 py-2.5 rounded-lg bg-[#171717] text-white text-xs font-semibold hover:bg-[#B58A3A] transition-colors disabled:opacity-50 whitespace-nowrap"
        >
          {syncingDefaults ? 'Syncing Catalog...' : 'Initialize / Sync Full Catalog to Firestore'}
        </button>
      </div>

      {/* Real Database KPI Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.label}
              type="button"
              onClick={() => onSelectTab(kpi.tab)}
              className="text-left bg-white border border-[#171717]/10 rounded-xl p-5 hover:border-[#B58A3A] transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-medium text-[#171717]/60">{kpi.label}</span>
                <Icon className="w-4 h-4 text-[#B58A3A]" aria-hidden="true" />
              </div>
              <p className="text-2xl font-bold text-[#171717] tabular-nums">{kpi.value}</p>
            </button>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white border border-[#171717]/10 rounded-xl p-5">
        <h3 className="text-sm font-bold text-[#171717] mb-3">Quick Actions</h3>
        <div className="flex flex-wrap gap-2.5">
          {[
            { label: 'Edit Hero & Sections', tab: 'visual' },
            { label: 'View CRM Leads', tab: 'leads' },
            { label: 'Add Portfolio Case', tab: 'portfolio' },
            { label: 'Manage Services', tab: 'services' },
            { label: 'Create Offer', tab: 'offers' },
            { label: 'Publish Blog Post', tab: 'blogs' },
            { label: 'Upload Media Assets', tab: 'media' },
            { label: 'Customize Theme Colors', tab: 'appearance' },
          ].map((act) => (
            <button
              key={act.tab}
              type="button"
              onClick={() => onSelectTab(act.tab)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FAF9F6] border border-[#171717]/10 text-xs font-semibold text-[#171717] hover:border-[#B58A3A] hover:text-[#B58A3A] transition-colors"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{act.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Inquiries & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#171717]">Recent Inquiries</h3>
            <button
              type="button"
              onClick={() => onSelectTab('leads')}
              className="text-xs font-semibold text-[#B58A3A] hover:underline"
            >
              Open CRM
            </button>
          </div>

          {inquiries.length === 0 ? (
            <p className="text-xs text-[#171717]/60 py-6 text-center">
              {isFirebaseAdmin
                ? 'No project inquiries recorded in Firestore yet.'
                : 'Connect Google Owner account to view live Firestore inquiries.'}
            </p>
          ) : (
            <div className="divide-y divide-[#171717]/8">
              {inquiries.slice(0, 5).map((inq) => (
                <div key={inq.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#171717] truncate">
                      {inq.fullName} · {inq.businessName}
                    </p>
                    <p className="text-xs text-[#171717]/60 truncate">
                      {inq.monthlyBudget} · {inq.requiredServices.slice(0, 2).join(', ')}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#B58A3A] shrink-0">
                    {inq.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white border border-[#171717]/10 rounded-xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-[#171717]">Recent Activity Logs</h3>
          {activityLogs.length === 0 ? (
            <p className="text-xs text-[#171717]/60 py-6 text-center">
              Admin changes and CRM updates appear here once saved to Firestore.
            </p>
          ) : (
            <div className="divide-y divide-[#171717]/8">
              {activityLogs.slice(0, 6).map((log) => (
                <div key={log.id} className="py-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#171717]">{log.action}</span>
                    <span className="text-[#171717]/50 tabular-nums">
                      {new Date(log.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-xs text-[#171717]/65 mt-0.5 truncate">{log.summary}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
