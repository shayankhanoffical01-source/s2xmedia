import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { submitPublicInquiry } from '../lib/cmsService';
import type { HomepageSection, InquiryItem, PreferredContactMethod } from '../types/cms';
import {
  buildWhatsappUrl,
  formatInquiryWhatsappMessage,
  validateInquiryInput,
} from '../utils/validation';
import { DynamicIcon } from './IconResolver';

const BUDGET_OPTIONS = [
  'Under $1,000 / mo',
  '$1,000 – $3,000 / mo',
  '$3,000 – $7,500 / mo',
  '$7,500 – $15,000 / mo',
  '$15,000+ / mo',
  'One-Time Project / Audit',
];

export function ContactSection({ sectionMeta }: { sectionMeta?: HomepageSection }) {
  const { bundle } = useCms();
  const { settings, serviceCategories, industries, socialLinks } = bundle;
  const contact = settings.contactConfig;

  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [industry, setIndustry] = useState(industries[0]?.name || 'E-commerce & Retail');
  const [requiredServices, setRequiredServices] = useState<string[]>([
    serviceCategories[0]?.title || 'Performance Marketing',
  ]);
  const [monthlyBudget, setMonthlyBudget] = useState(BUDGET_OPTIONS[1]);
  const [projectDetails, setProjectDetails] = useState('');
  const [preferredContactMethod, setPreferredContactMethod] =
    useState<PreferredContactMethod>('WhatsApp');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<InquiryItem | null>(null);

  const serviceOptions = useMemo(() => {
    const categoryTitles = serviceCategories.filter((c) => c.published).map((c) => c.title);
    const featuredServices = [
      'Meta Ads Management',
      'Google Ads Management',
      'Shopify Store Development',
      'Brand Identity Development',
      'Social Media Management',
      'Technical & E-Commerce SEO',
      'AEO & GEO Strategy',
    ];
    return Array.from(new Set([...categoryTitles, ...featuredServices]));
  }, [serviceCategories]);

  const toggleService = (label: string) => {
    setRequiredServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  };

  const activeSocials = useMemo(
    () => socialLinks.filter((s) => s.enabled && s.url).sort((a, b) => a.order - b.order),
    [socialLinks],
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const payload = {
      fullName,
      businessName,
      email,
      whatsappNumber,
      websiteUrl,
      industry,
      requiredServices,
      monthlyBudget,
      projectDetails,
      preferredContactMethod,
    };

    const validation = validateInquiryInput(payload);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const saved = await submitPublicInquiry(payload);
      setSubmittedInquiry(saved);
      setFullName('');
      setBusinessName('');
      setEmail('');
      setWhatsappNumber('');
      setWebsiteUrl('');
      setProjectDetails('');
    } catch (err) {
      console.error('Inquiry submission failed:', err);
      setSubmitError(
        'We could not save your inquiry right now. Please verify your details or reach us directly on WhatsApp.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const directWhatsappUrl = buildWhatsappUrl(
    contact.whatsappInternational || '+923183137226',
    settings.whatsappConfig.defaultMessage,
  );

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 border-t border-[#171717]/8"
      style={{
        backgroundColor: sectionMeta?.backgroundColor || '#FFFFFF',
        color: sectionMeta?.textColor || '#171717',
      }}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Agency Contact Information */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B58A3A] mb-3">
                Project Consultation
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
                {contact.heading || "Let's Start a Conversation."}
              </h2>
              <p className="mt-4 text-base text-[#171717]/75 leading-relaxed">
                {contact.subtitle}
              </p>
            </div>

            <div className="divide-y divide-[#171717]/10 border-y border-[#171717]/10">
              <div className="py-4 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#FAF9F6] border border-[#D8D0C1]/70 flex items-center justify-center text-[#B58A3A] shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#171717]/55">Business Email</p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-sm font-semibold text-[#171717] hover:text-[#B58A3A] transition-colors"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#FAF9F6] border border-[#D8D0C1]/70 flex items-center justify-center text-[#B58A3A] shrink-0">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#171717]/55">WhatsApp Direct</p>
                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#171717] hover:text-[#B58A3A] transition-colors tabular-nums"
                  >
                    {contact.whatsappDisplay} ({contact.whatsappInternational})
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#FAF9F6] border border-[#D8D0C1]/70 flex items-center justify-center text-[#B58A3A] shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#171717]/55">Phone</p>
                  <a
                    href={`tel:${contact.phone}`}
                    className="text-sm font-semibold text-[#171717] hover:text-[#B58A3A] transition-colors tabular-nums"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#FAF9F6] border border-[#D8D0C1]/70 flex items-center justify-center text-[#B58A3A] shrink-0">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#171717]/55">Consultation Hours</p>
                  <p className="text-sm font-medium text-[#171717]">{contact.businessHours}</p>
                  <p className="text-xs text-[#171717]/60 mt-0.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#B58A3A]" aria-hidden="true" />
                    <span>{contact.officeLocation}</span>
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#171717]/55 mb-3">Connect With S2X Media</p>
              <div className="flex flex-wrap gap-2.5">
                {activeSocials.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.platform}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#171717]/12 bg-[#FAF9F6] text-xs font-medium text-[#171717] hover:border-[#B58A3A] hover:text-[#B58A3A] transition-colors"
                  >
                    <DynamicIcon name={soc.iconName} customUrl={soc.customIconUrl} className="w-3.5 h-3.5" />
                    <span>{soc.platform}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div
              className="bg-[#FAF9F6] border border-[#171717]/10 p-6 sm:p-8 lg:p-10"
              style={{ borderRadius: 'var(--s2x-card-radius)' }}
            >
              {submittedInquiry ? (
                <div className="space-y-6 py-4" data-testid="inquiry-success">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-[#B58A3A]/15 text-[#B58A3A] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#B58A3A] uppercase tracking-wider">
                        Inquiry Saved
                      </p>
                      <h3 className="text-2xl font-bold text-[#171717] mt-1">
                        Thank you, {submittedInquiry.fullName}.
                      </h3>
                      <p className="text-sm text-[#171717]/75 mt-2 leading-relaxed">
                        Your project inquiry has been saved to our team CRM. Reference ID:{' '}
                        <span className="font-mono font-semibold text-[#171717] tabular-nums">
                          {submittedInquiry.inquiryCode}
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  <div className="bg-white border border-[#171717]/10 rounded-xl p-5 space-y-2 text-sm">
                    <p className="font-semibold text-[#171717]">Optional WhatsApp Follow-Up</p>
                    <p className="text-xs text-[#171717]/70 leading-relaxed">
                      Clicking below opens WhatsApp with your inquiry summary prefilled. You will review
                      and confirm sending the message directly inside WhatsApp.
                    </p>
                    <div className="pt-2 flex flex-wrap gap-3">
                      <a
                        href={buildWhatsappUrl(
                          contact.whatsappInternational || '+923183137226',
                          formatInquiryWhatsappMessage(submittedInquiry),
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#B58A3A] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Open Prefilled WhatsApp Chat</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedInquiry(null)}
                        className="px-4 py-3 rounded-lg border border-[#171717]/15 text-sm font-medium text-[#171717] hover:bg-white transition-colors"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="text-xl font-bold text-[#171717]">Project Inquiry Brief</h3>
                    <p className="text-xs text-[#171717]/65 mt-1">
                      Complete the fields below so our strategists can prepare for your consultation.
                    </p>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="inq-fullName" className="block text-xs font-semibold text-[#171717] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="inq-fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Ayesha Siddiqui"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#171717]/15 rounded-lg focus:outline-none focus:border-[#B58A3A]"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inq-businessName" className="block text-xs font-semibold text-[#171717] mb-1.5">
                        Business Name *
                      </label>
                      <input
                        id="inq-businessName"
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="e.g. Nur Skincare Co."
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#171717]/15 rounded-lg focus:outline-none focus:border-[#B58A3A]"
                      />
                      {errors.businessName && (
                        <p className="text-xs text-red-700 mt-1">{errors.businessName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inq-email" className="block text-xs font-semibold text-[#171717] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#171717]/15 rounded-lg focus:outline-none focus:border-[#B58A3A]"
                      />
                      {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="inq-whatsapp" className="block text-xs font-semibold text-[#171717] mb-1.5">
                        WhatsApp Number *
                      </label>
                      <input
                        id="inq-whatsapp"
                        type="tel"
                        required
                        value={whatsappNumber}
                        onChange={(e) => setWhatsappNumber(e.target.value)}
                        placeholder="+92 300 0000000"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#171717]/15 rounded-lg focus:outline-none focus:border-[#B58A3A]"
                      />
                      {errors.whatsappNumber && (
                        <p className="text-xs text-red-700 mt-1">{errors.whatsappNumber}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inq-website" className="block text-xs font-semibold text-[#171717] mb-1.5">
                        Website URL
                      </label>
                      <input
                        id="inq-website"
                        type="url"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        placeholder="https://yourstore.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#171717]/15 rounded-lg focus:outline-none focus:border-[#B58A3A]"
                      />
                      {errors.websiteUrl && (
                        <p className="text-xs text-red-700 mt-1">{errors.websiteUrl}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inq-industry" className="block text-xs font-semibold text-[#171717] mb-1.5">
                        Industry *
                      </label>
                      <select
                        id="inq-industry"
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#171717]/15 rounded-lg focus:outline-none focus:border-[#B58A3A]"
                      >
                        {industries.map((ind) => (
                          <option key={ind.id} value={ind.name}>
                            {ind.name}
                          </option>
                        ))}
                        <option value="Other">Other</option>
                      </select>
                      {errors.industry && (
                        <p className="text-xs text-red-700 mt-1">{errors.industry}</p>
                      )}
                    </div>
                  </div>

                  {/* Required Services Multi-select */}
                  <div>
                    <p className="text-xs font-semibold text-[#171717] mb-2">
                      Required Services * <span className="font-normal text-[#171717]/55">(Select all that apply)</span>
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {serviceOptions.map((svc) => {
                        const checked = requiredServices.includes(svc);
                        return (
                          <label
                            key={svc}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                              checked
                                ? 'bg-white border-[#B58A3A] text-[#171717] font-semibold'
                                : 'bg-white/60 border-[#171717]/12 text-[#171717]/80 hover:border-[#171717]/25'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleService(svc)}
                              className="accent-[#B58A3A] w-3.5 h-3.5"
                            />
                            <span className="truncate">{svc}</span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.requiredServices && (
                      <p className="text-xs text-red-700 mt-1">{errors.requiredServices}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="inq-budget" className="block text-xs font-semibold text-[#171717] mb-1.5">
                        Monthly Marketing Budget *
                      </label>
                      <select
                        id="inq-budget"
                        value={monthlyBudget}
                        onChange={(e) => setMonthlyBudget(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#171717]/15 rounded-lg focus:outline-none focus:border-[#B58A3A]"
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.monthlyBudget && (
                        <p className="text-xs text-red-700 mt-1">{errors.monthlyBudget}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inq-method" className="block text-xs font-semibold text-[#171717] mb-1.5">
                        Preferred Contact Method *
                      </label>
                      <select
                        id="inq-method"
                        value={preferredContactMethod}
                        onChange={(e) =>
                          setPreferredContactMethod(e.target.value as PreferredContactMethod)
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#171717]/15 rounded-lg focus:outline-none focus:border-[#B58A3A]"
                      >
                        <option value="WhatsApp">WhatsApp</option>
                        <option value="Email">Email</option>
                        <option value="Phone Call">Phone Call</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inq-details" className="block text-xs font-semibold text-[#171717] mb-1.5">
                      Project Details & Goals *
                    </label>
                    <textarea
                      id="inq-details"
                      rows={4}
                      required
                      value={projectDetails}
                      onChange={(e) => setProjectDetails(e.target.value)}
                      placeholder="Tell us about your current channels, target timeline, and growth objectives..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#171717]/15 rounded-lg focus:outline-none focus:border-[#B58A3A]"
                    />
                    {errors.projectDetails && (
                      <p className="text-xs text-red-700 mt-1">{errors.projectDetails}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    style={{
                      backgroundColor: 'var(--s2x-btn-bg)',
                      color: 'var(--s2x-btn-text)',
                      borderRadius: 'var(--s2x-btn-radius)',
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold shadow-sm hover:opacity-90 disabled:opacity-60 transition-opacity"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{submitting ? 'Submitting Brief...' : 'Submit Project Inquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
