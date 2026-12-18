import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsappUrl,
  generateInquiryCode,
  inquiriesToCsv,
  isBlogCurrentlyVisible,
  isOfferCurrentlyActive,
  slugify,
  validateInquiryInput,
} from './validation';
import type { BlogPost, InquiryItem, OfferItem } from '../types/cms';

test('slugify formats titles cleanly', () => {
  assert.equal(slugify('Meta Ads & E-Commerce Growth!'), 'meta-ads-e-commerce-growth');
  assert.equal(slugify('   '), 'item');
});

test('validateInquiryInput rejects invalid fields and accepts complete valid payload', () => {
  const invalid = validateInquiryInput({
    fullName: 'A',
    businessName: '',
    email: 'not-an-email',
    whatsappNumber: '123',
    websiteUrl: 'javascript:alert(1)',
    industry: '',
    requiredServices: [],
    monthlyBudget: '',
    projectDetails: 'hi',
    preferredContactMethod: 'WhatsApp',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.whatsappNumber);
  assert.ok(invalid.errors.websiteUrl);
  assert.ok(invalid.errors.requiredServices);

  const valid = validateInquiryInput({
    fullName: 'Tariq Mahmood',
    businessName: 'Zayra Botanicals',
    email: 'tariq@zayrabotanicals.com',
    whatsappNumber: '+923183137226',
    websiteUrl: 'https://zayrabotanicals.com',
    industry: 'Beauty & Skincare',
    requiredServices: ['Meta Ads Management', 'Shopify Store Development'],
    monthlyBudget: '$3,000 - $7,500',
    projectDetails: 'Looking to scale D2C Meta Ads and rebuild our Shopify product pages.',
    preferredContactMethod: 'WhatsApp',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('generateInquiryCode produces deterministic formatted code', () => {
  const date = new Date('2026-05-14T10:00:00Z');
  const code = generateInquiryCode(date, 0.5);
  assert.equal(code, 'S2X-20260514-5500');
});

test('buildWhatsappUrl strips formatting and encodes message', () => {
  const url = buildWhatsappUrl('+92 318-3137226', 'Hello S2X Media!');
  assert.equal(url, 'https://wa.me/923183137226?text=Hello%20S2X%20Media!');
});

test('isOfferCurrentlyActive hides inactive, future, and expired offers', () => {
  const now = new Date('2026-06-15T12:00:00Z');
  const base: OfferItem = {
    id: 'offer-1',
    packageName: 'Growth Sprint',
    price: '$1,500',
    description: 'Full funnel setup',
    inclusions: ['Meta Ads'],
    ctaText: 'Claim Offer',
    connectWhatsapp: true,
    active: true,
    order: 1,
  };

  assert.equal(isOfferCurrentlyActive({ ...base, active: false }, now), false);
  assert.equal(isOfferCurrentlyActive({ ...base, expiryDate: '2026-06-14' }, now), false);
  assert.equal(isOfferCurrentlyActive({ ...base, expiryDate: '2026-06-15' }, now), true);
  assert.equal(isOfferCurrentlyActive({ ...base, startDate: '2026-07-01' }, now), false);
});

test('isBlogCurrentlyVisible respects published flag and scheduledAt date', () => {
  const now = new Date('2026-06-15T12:00:00Z');
  const post: BlogPost = {
    id: 'blog-1',
    title: 'AEO Guide',
    slug: 'aeo-guide',
    category: 'AEO & GEO',
    excerpt: 'Guide',
    content: 'Content',
    tags: [],
    authorName: 'S2X Team',
    readTime: '4 min read',
    published: true,
    publishedAt: '2026-06-01',
  };
  assert.equal(isBlogCurrentlyVisible(post, now), true);
  assert.equal(isBlogCurrentlyVisible({ ...post, published: false }, now), false);
  assert.equal(isBlogCurrentlyVisible({ ...post, scheduledAt: '2026-06-20T00:00:00Z' }, now), false);
});

test('inquiriesToCsv properly escapes commas and quotes', () => {
  const csv = inquiriesToCsv([
    {
      id: 'inq-1',
      inquiryCode: 'S2X-20260615-1001',
      fullName: 'Sara, Khan',
      businessName: 'Atelier "Noir"',
      email: 'sara@noir.co',
      whatsappNumber: '+923183137226',
      industry: 'Fashion & Apparel',
      requiredServices: ['Branding', 'Meta Ads'],
      monthlyBudget: '$5,000',
      projectDetails: 'Need campaign launch\nby Q3.',
      preferredContactMethod: 'Email',
      status: 'New',
      submittedAt: '2026-06-15T10:00:00Z',
    } satisfies InquiryItem,
  ]);
  assert.ok(csv.includes('"Sara, Khan"'));
  assert.ok(csv.includes('"Atelier ""Noir"""'));
  assert.ok(csv.includes('Branding; Meta Ads'));
});
