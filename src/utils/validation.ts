import type { BlogPost, InquiryItem, OfferItem, PreferredContactMethod } from '../types/cms';

export const ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;
export const SLUG_REGEX = /^[a-z0-9-]{1,160}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface InquiryFormInput {
  fullName: string;
  businessName: string;
  email: string;
  whatsappNumber: string;
  websiteUrl?: string;
  industry: string;
  requiredServices: string[];
  monthlyBudget: string;
  projectDetails: string;
  preferredContactMethod: PreferredContactMethod;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 140) || 'item';
}

export function isSafeHttpUrl(url: string | undefined): boolean {
  if (!url || !url.trim()) return true;
  const trimmed = url.trim();
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateInquiryInput(input: InquiryFormInput): ValidationResult {
  const errors: Record<string, string> = {};

  const fullName = input.fullName?.trim() || '';
  if (fullName.length < 2 || fullName.length > 120) {
    errors.fullName = 'Please enter your full name (2–120 characters).';
  }

  const businessName = input.businessName?.trim() || '';
  if (businessName.length < 1 || businessName.length > 140) {
    errors.businessName = 'Please enter your business or brand name.';
  }

  const email = input.email?.trim() || '';
  if (!EMAIL_REGEX.test(email) || email.length > 200) {
    errors.email = 'Please enter a valid business email address.';
  }

  const whatsapp = input.whatsappNumber?.trim() || '';
  const digits = whatsapp.replace(/[^\d]/g, '');
  if (digits.length < 7 || whatsapp.length > 32) {
    errors.whatsappNumber = 'Please enter a valid WhatsApp or phone number.';
  }

  if (input.websiteUrl?.trim()) {
    const candidate = input.websiteUrl.trim().startsWith('http')
      ? input.websiteUrl.trim()
      : `https://${input.websiteUrl.trim()}`;
    if (!isSafeHttpUrl(candidate) || candidate.length > 300) {
      errors.websiteUrl = 'Please enter a valid website URL (e.g. https://yourbrand.com).';
    }
  }

  if (!input.industry?.trim() || input.industry.trim().length > 100) {
    errors.industry = 'Please select your industry.';
  }

  if (!Array.isArray(input.requiredServices) || input.requiredServices.length === 0) {
    errors.requiredServices = 'Select at least one service you are interested in.';
  } else if (input.requiredServices.length > 30) {
    errors.requiredServices = 'Maximum 30 services can be selected per inquiry.';
  }

  if (!input.monthlyBudget?.trim()) {
    errors.monthlyBudget = 'Please select an estimated monthly marketing budget.';
  }

  const details = input.projectDetails?.trim() || '';
  if (details.length < 5 || details.length > 4000) {
    errors.projectDetails = 'Please describe your project goals (5–4000 characters).';
  }

  if (!['WhatsApp', 'Email', 'Phone Call'].includes(input.preferredContactMethod)) {
    errors.preferredContactMethod = 'Select a valid preferred contact method.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateInquiryCode(now: Date = new Date(), suffixRandom?: number): string {
  const yyyy = now.getUTCFullYear();
  const mm = String(now.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(now.getUTCDate()).padStart(2, '0');
  const rand = typeof suffixRandom === 'number'
    ? Math.floor(suffixRandom * 9000 + 1000)
    : Math.floor(1000 + Math.random() * 9000);
  return `S2X-${yyyy}${mm}${dd}-${rand}`;
}

export function buildWhatsappUrl(internationalNumber: string, message: string): string {
  const cleaned = internationalNumber.replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${cleaned}?text=${encoded}`;
}

export function formatInquiryWhatsappMessage(inquiry: {
  inquiryCode: string;
  fullName: string;
  businessName: string;
  requiredServices: string[];
  monthlyBudget: string;
}): string {
  return [
    `Hello S2X Media, I have submitted project inquiry ${inquiry.inquiryCode}.`,
    `Name: ${inquiry.fullName}`,
    `Business: ${inquiry.businessName}`,
    `Services: ${inquiry.requiredServices.join(', ')}`,
    `Budget: ${inquiry.monthlyBudget}`,
    `I would like to discuss next steps.`,
  ].join('\n');
}

export function isOfferCurrentlyActive(offer: OfferItem, now: Date = new Date()): boolean {
  if (!offer.active) return false;
  if (offer.startDate) {
    const start = new Date(offer.startDate);
    if (!Number.isNaN(start.getTime()) && now < start) {
      return false;
    }
  }
  if (offer.expiryDate) {
    const expiry = new Date(offer.expiryDate);
    if (!Number.isNaN(expiry.getTime())) {
      // End of the expiry day in UTC
      const expiryEnd = new Date(expiry);
      if (offer.expiryDate.length <= 10) {
        expiryEnd.setUTCHours(23, 59, 59, 999);
      }
      if (now > expiryEnd) {
        return false;
      }
    }
  }
  return true;
}

export function isBlogCurrentlyVisible(post: BlogPost, now: Date = new Date()): boolean {
  if (!post.published) return false;
  if (post.scheduledAt) {
    const scheduled = new Date(post.scheduledAt);
    if (!Number.isNaN(scheduled.getTime()) && scheduled > now) {
      return false;
    }
  }
  return true;
}

function escapeCsvField(val: string | undefined): string {
  const str = (val ?? '').replace(/\r?\n/g, ' ');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function inquiriesToCsv(inquiries: InquiryItem[]): string {
  const headers = [
    'Inquiry ID',
    'Submitted At',
    'Status',
    'Full Name',
    'Business Name',
    'Email',
    'WhatsApp',
    'Website',
    'Industry',
    'Required Services',
    'Monthly Budget',
    'Preferred Contact',
    'Project Details',
    'Internal Notes',
  ];
  const rows = inquiries.map((inq) => [
    escapeCsvField(inq.inquiryCode),
    escapeCsvField(inq.submittedAt),
    escapeCsvField(inq.status),
    escapeCsvField(inq.fullName),
    escapeCsvField(inq.businessName),
    escapeCsvField(inq.email),
    escapeCsvField(inq.whatsappNumber),
    escapeCsvField(inq.websiteUrl),
    escapeCsvField(inq.industry),
    escapeCsvField(inq.requiredServices.join('; ')),
    escapeCsvField(inq.monthlyBudget),
    escapeCsvField(inq.preferredContactMethod),
    escapeCsvField(inq.projectDetails),
    escapeCsvField(inq.internalNotes),
  ]);
  return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
}
