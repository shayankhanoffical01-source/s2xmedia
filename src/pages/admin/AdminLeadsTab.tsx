import React, { useMemo, useState } from 'react';
import { Download, Search, Trash2, X } from 'lucide-react';
import { deleteAdminDocument, updateInquiryAdmin } from '../../lib/cmsService';
import type { InquiryItem, LeadStatus } from '../../types/cms';
import { buildWhatsappUrl, inquiriesToCsv } from '../../utils/validation';

const LEAD_STATUSES: LeadStatus[] = [
  'New',
  'Contacted',
  'In Progress',
  'Converted',
  'Not Interested',
];

interface AdminLeadsTabProps {
  inquiries: InquiryItem[];
  isFirebaseAdmin: boolean;
  onRefresh: () => Promise<void>;
}

export function AdminLeadsTab({ inquiries, isFirebaseAdmin, onRefresh }: AdminLeadsTabProps) {
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [serviceFilter, setServiceFilter] = useState<string>('All');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedLead, setSelectedLead] = useState<InquiryItem | null>(null);
  const [editStatus, setEditStatus] = useState<LeadStatus>('New');
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const uniqueServices = useMemo(() => {
    const set = new Set<string>();
    inquiries.forEach((i) => i.requiredServices.forEach((s) => set.add(s)));
    return ['All', ...Array.from(set)];
  }, [inquiries]);

  const filtered = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return inquiries.filter((inq) => {
      if (statusFilter !== 'All' && inq.status !== statusFilter) return false;
      if (serviceFilter !== 'All' && !inq.requiredServices.includes(serviceFilter)) return false;
      if (dateFilter && !inq.submittedAt.startsWith(dateFilter)) return false;
      if (!q) return true;
      return (
        inq.fullName.toLowerCase().includes(q) ||
        inq.businessName.toLowerCase().includes(q) ||
        inq.email.toLowerCase().includes(q) ||
        inq.inquiryCode.toLowerCase().includes(q)
      );
    });
  }, [inquiries, searchText, statusFilter, serviceFilter, dateFilter]);

  const openLead = (inq: InquiryItem) => {
    setSelectedLead(inq);
    setEditStatus(inq.status);
    setEditNotes(inq.internalNotes || '');
  };

  const handleSaveLead = async () => {
    if (!selectedLead || !isFirebaseAdmin) return;
    setSaving(true);
    try {
      await updateInquiryAdmin(selectedLead.id, {
        status: editStatus,
        internalNotes: editNotes,
      });
      await onRefresh();
      setSelectedLead(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!isFirebaseAdmin) return;
    await deleteAdminDocument('inquiries', id, 'Deleted inquiry');
    if (selectedLead?.id === id) setSelectedLead(null);
    await onRefresh();
  };

  const handleExportCsv = () => {
    const csv = inquiriesToCsv(filtered);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `s2x-media-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#171717]">CRM Lead Inquiries</h2>
          <p className="text-xs text-[#171717]/65">
            Track project inquiries, update lead stages, record notes, and export filtered CSVs.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportCsv}
          disabled={filtered.length === 0}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#171717] text-white text-xs font-semibold hover:bg-[#B58A3A] disabled:opacity-50"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Export CSV ({filtered.length})</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white border border-[#171717]/10 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#171717]/40 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            aria-label="Search leads"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search name, brand, ID..."
            className="w-full pl-9 pr-3 py-2 text-xs border border-[#171717]/15 rounded-lg"
          />
        </div>

        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-xs border border-[#171717]/15 rounded-lg bg-white"
        >
          <option value="All">All Statuses</option>
          {LEAD_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by service"
          value={serviceFilter}
          onChange={(e) => setServiceFilter(e.target.value)}
          className="px-3 py-2 text-xs border border-[#171717]/15 rounded-lg bg-white"
        >
          {uniqueServices.map((svc) => (
            <option key={svc} value={svc}>
              {svc === 'All' ? 'All Services' : svc}
            </option>
          ))}
        </select>

        <input
          type="date"
          aria-label="Filter by submission date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="px-3 py-2 text-xs border border-[#171717]/15 rounded-lg bg-white"
        />
      </div>

      {/* Table */}
      <div className="bg-white border border-[#171717]/10 rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#171717]/10 bg-[#FAF9F6] text-[#171717]/65">
              <th className="py-3 px-4 font-semibold">Ref ID</th>
              <th className="py-3 px-4 font-semibold">Client & Business</th>
              <th className="py-3 px-4 font-semibold">Contact</th>
              <th className="py-3 px-4 font-semibold">Services</th>
              <th className="py-3 px-4 font-semibold">Budget</th>
              <th className="py-3 px-4 font-semibold">Status</th>
              <th className="py-3 px-4 font-semibold">Date</th>
              <th className="py-3 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#171717]/8">
            {filtered.map((inq) => (
              <tr key={inq.id} className="hover:bg-[#FAF9F6]">
                <td className="py-3 px-4 font-mono text-[#171717]/75 tabular-nums whitespace-nowrap">
                  {inq.inquiryCode}
                </td>
                <td className="py-3 px-4">
                  <p className="font-semibold text-[#171717]">{inq.fullName}</p>
                  <p className="text-[#171717]/60">{inq.businessName}</p>
                </td>
                <td className="py-3 px-4">
                  <p>{inq.email}</p>
                  <p className="text-[#171717]/60 tabular-nums">{inq.whatsappNumber}</p>
                </td>
                <td className="py-3 px-4 max-w-[200px] truncate">
                  {inq.requiredServices.join(', ')}
                </td>
                <td className="py-3 px-4 whitespace-nowrap tabular-nums">{inq.monthlyBudget}</td>
                <td className="py-3 px-4 font-semibold text-[#B58A3A] whitespace-nowrap">
                  {inq.status}
                </td>
                <td className="py-3 px-4 whitespace-nowrap tabular-nums text-[#171717]/60">
                  {new Date(inq.submittedAt).toLocaleDateString()}
                </td>
                <td className="py-3 px-4 text-right whitespace-nowrap space-x-2">
                  <button
                    type="button"
                    onClick={() => openLead(inq)}
                    className="px-2.5 py-1.5 rounded bg-[#FAF9F6] border border-[#171717]/15 font-semibold hover:border-[#B58A3A]"
                  >
                    View
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDeleteLead(inq.id)}
                    aria-label={`Delete inquiry ${inq.inquiryCode}`}
                    className="p-1.5 rounded text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <p className="py-12 text-center text-xs text-[#171717]/60">
            {isFirebaseAdmin
              ? 'No inquiries match your current filters.'
              : 'Connect your Google Owner account to load private CRM leads from Firestore.'}
          </p>
        )}
      </div>

      {/* Lead Detail Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-[#171717]/50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#171717]/10 pb-4">
              <div>
                <p className="text-xs font-mono text-[#B58A3A]">{selectedLead.inquiryCode}</p>
                <h3 className="text-lg font-bold text-[#171717]">
                  {selectedLead.fullName} — {selectedLead.businessName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                aria-label="Close inquiry details"
                className="p-2 rounded-lg hover:bg-[#F3F3F3]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#FAF9F6] p-4 rounded-xl">
              <p><strong>Email:</strong> {selectedLead.email}</p>
              <p><strong>WhatsApp:</strong> {selectedLead.whatsappNumber}</p>
              <p><strong>Website:</strong> {selectedLead.websiteUrl || 'Not provided'}</p>
              <p><strong>Industry:</strong> {selectedLead.industry}</p>
              <p><strong>Budget:</strong> {selectedLead.monthlyBudget}</p>
              <p><strong>Preferred:</strong> {selectedLead.preferredContactMethod}</p>
              <p className="sm:col-span-2">
                <strong>Services:</strong> {selectedLead.requiredServices.join(', ')}
              </p>
            </div>

            <div className="text-xs space-y-1">
              <p className="font-semibold text-[#171717]">Project Brief:</p>
              <p className="p-3.5 bg-[#FAF9F6] rounded-lg text-[#171717]/80 whitespace-pre-line">
                {selectedLead.projectDetails}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Lead Status</label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as LeadStatus)}
                  className="w-full px-3 py-2 text-xs border border-[#171717]/15 rounded-lg"
                >
                  {LEAD_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <a
                  href={buildWhatsappUrl(
                    selectedLead.whatsappNumber,
                    `Hello ${selectedLead.fullName}, regarding your S2X Media inquiry (${selectedLead.inquiryCode}) for ${selectedLead.businessName}...`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-2.5 px-4 rounded-lg bg-[#B58A3A] text-white text-xs font-semibold"
                >
                  Message Client on WhatsApp
                </a>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Internal CRM Notes</label>
              <textarea
                rows={3}
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                placeholder="Call notes, scope thoughts, follow-up dates..."
                className="w-full px-3 py-2 text-xs border border-[#171717]/15 rounded-lg"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                className="px-4 py-2 rounded-lg border border-[#171717]/15 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!isFirebaseAdmin || saving}
                onClick={() => void handleSaveLead()}
                className="px-5 py-2 rounded-lg bg-[#171717] text-white text-xs font-semibold hover:bg-[#B58A3A] disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save CRM Update'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
