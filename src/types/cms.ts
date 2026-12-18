export type AvailabilityType = 'available' | 'emerging_strategy';
export type LeadStatus = 'New' | 'Contacted' | 'In Progress' | 'Converted' | 'Not Interested';
export type PreferredContactMethod = 'WhatsApp' | 'Email' | 'Phone Call';
export type SectionSpacing = 'compact' | 'normal' | 'spacious';
export type TextAlignment = 'left' | 'center' | 'right';

export interface HeaderConfig {
  backgroundColor: string;
  opacity: number;
  textColor: string;
  ctaText: string;
  ctaLink: string;
  ctaBgColor: string;
  ctaTextColor: string;
  visible: boolean;
  sticky: boolean;
  blurEnabled: boolean;
}

export interface HeroConfig {
  kicker: string;
  heading: string;
  description: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  backgroundColor: string;
  textColor: string;
  desktopImageUrl: string;
  mobileImageUrl: string;
  backgroundImageUrl: string;
  bannerText: string;
  bannerEnabled: boolean;
  imagePosition: 'right' | 'left';
  spacing: SectionSpacing;
  headlineSize: string;
  animationEnabled: boolean;
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  detail: string;
}

export interface ProcessConfig {
  kicker: string;
  heading: string;
  subtitle: string;
  steps: ProcessStep[];
  visible: boolean;
}

export interface AboutConfig {
  kicker: string;
  headline: string;
  ourStoryTitle: string;
  ourStoryBody: string;
  whoWeAreTitle: string;
  whoWeAreBody: string;
  missionTitle: string;
  missionBody: string;
  visionTitle: string;
  visionBody: string;
  approachTitle: string;
  approachBody: string;
  expertiseTitle: string;
  expertiseBody: string;
  whyChooseUsTitle: string;
  whyChooseUsPoints: string[];
  workingProcessTitle: string;
  workingProcessBody: string;
  studioImageUrl: string;
  secondaryImageUrl: string;
}

export interface PromoConfig {
  headline: string;
  subheading: string;
  ctaText: string;
  ctaLink: string;
  bannerImageUrl: string;
  visible: boolean;
}

export interface ContactConfig {
  heading: string;
  subtitle: string;
  email: string;
  whatsappDisplay: string;
  whatsappInternational: string;
  phone: string;
  officeLocation: string;
  businessHours: string;
  responseNote: string;
}

export interface WhatsappConfig {
  number: string;
  defaultMessage: string;
  buttonColor: string;
  position: 'bottom-right' | 'bottom-left';
  visible: boolean;
  mobileVisible: boolean;
  desktopVisible: boolean;
}

export interface FooterConfig {
  brandDescription: string;
  copyrightText: string;
  privacyLabel: string;
  termsLabel: string;
  cookieLabel: string;
  backgroundColor: string;
  textColor: string;
}

export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  surfaceColor: string;
  textColor: string;
  headingColor: string;
  buttonColor: string;
  buttonTextColor: string;
  hoverColor: string;
  fontFamily: 'Plus Jakarta Sans' | 'Manrope';
  headingFontSize: string;
  bodyFontSize: string;
  buttonFontWeight: string;
  cardRadius: string;
  buttonRadius: string;
  sectionSpacing: SectionSpacing;
  animationsEnabled: boolean;
}

export interface LegalConfig {
  privacyPolicyTitle: string;
  privacyPolicyBody: string;
  termsTitle: string;
  termsBody: string;
  cookieTitle: string;
  cookieBody: string;
  lastUpdated: string;
}

export interface SiteSettings {
  id: string;
  brandName: string;
  tagline: string;
  supportingText: string;
  websiteTitle: string;
  metaDescription: string;
  primaryLogoUrl: string;
  altLogoUrl: string;
  footerLogoUrl: string;
  faviconUrl: string;
  logoWidth: number;
  logoHeight: number;
  brandSliderEnabled: boolean;
  headerConfig: HeaderConfig;
  heroConfig: HeroConfig;
  aboutConfig: AboutConfig;
  processConfig: ProcessConfig;
  promoConfig: PromoConfig;
  contactConfig: ContactConfig;
  whatsappConfig: WhatsappConfig;
  footerConfig: FooterConfig;
  themeConfig: ThemeConfig;
  legalConfig: LegalConfig;
  updatedAt: string;
}

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  order: number;
  hasDropdown?: boolean;
  visible: boolean;
}

export interface HomepageSection {
  id: string;
  key:
    | 'hero'
    | 'brands'
    | 'services'
    | 'stats'
    | 'portfolio'
    | 'industries'
    | 'process'
    | 'testimonials'
    | 'promo'
    | 'insights'
    | 'faq'
    | 'contact';
  title: string;
  subtitle: string;
  backgroundColor: string;
  textColor: string;
  spacing: SectionSpacing;
  alignment: TextAlignment;
  order: number;
  visible: boolean;
  desktopHeadlineSize?: string;
  mobileHeadlineSize?: string;
  mobileNote?: string;
}

export interface ServiceCategory {
  id: string;
  code: string;
  title: string;
  slug: string;
  description: string;
  iconName: string;
  order: number;
  published: boolean;
}

export interface ServiceItem {
  id: string;
  categoryId: string;
  title: string;
  slug: string;
  iconName: string;
  customIconUrl?: string;
  imageUrl?: string;
  shortDescription: string;
  detailedDescription: string;
  benefits: string[];
  relatedSlugs: string[];
  ctaText: string;
  pricingNote?: string;
  availabilityType: AvailabilityType;
  order: number;
  published: boolean;
}

export interface PortfolioItem {
  id: string;
  brandName: string;
  brandLogoUrl?: string;
  industry: string;
  category: string;
  projectTitle: string;
  slug: string;
  projectDescription: string;
  businessChallenge: string;
  marketingStrategy: string;
  servicesDelivered: string[];
  coverImageUrl: string;
  galleryImages: string[];
  videoUrl?: string;
  externalUrl?: string;
  results: string;
  isDemoTemplate: boolean;
  featured: boolean;
  order: number;
  published: boolean;
}

export interface BrandPartner {
  id: string;
  name: string;
  logoUrl: string;
  websiteUrl?: string;
  featured: boolean;
  order: number;
  published: boolean;
}

export interface StatisticItem {
  id: string;
  value: string;
  numericTarget?: number;
  suffix?: string;
  heading: string;
  description: string;
  iconName: string;
  order: number;
  visible: boolean;
}

export interface IndustryItem {
  id: string;
  name: string;
  description: string;
  iconName: string;
  imageUrl?: string;
  order: number;
  published: boolean;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  clientRole: string;
  brandName: string;
  photoUrl?: string;
  feedback: string;
  rating: number;
  date: string;
  isDemo: boolean;
  order: number;
  published: boolean;
}

export interface OfferItem {
  id: string;
  packageName: string;
  price: string;
  discountPercent?: number;
  description: string;
  inclusions: string[];
  bannerUrl?: string;
  startDate?: string;
  expiryDate?: string;
  ctaText: string;
  ctaLink?: string;
  connectWhatsapp: boolean;
  active: boolean;
  order: number;
}

export interface InquiryItem {
  id: string;
  inquiryCode: string;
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
  status: LeadStatus;
  internalNotes?: string;
  submittedAt: string;
  updatedAt?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  featuredImageUrl?: string;
  tags: string[];
  seoTitle?: string;
  metaDescription?: string;
  authorName: string;
  readTime: string;
  published: boolean;
  scheduledAt?: string;
  publishedAt: string;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  order: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  order: number;
  published: boolean;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  iconName: string;
  customIconUrl?: string;
  order: number;
  enabled: boolean;
}

export interface MediaAsset {
  id: string;
  name: string;
  slot: string;
  url: string;
  storagePath: string;
  mimeType: string;
  sizeBytes: number;
  uploadedAt: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  targetCollection: string;
  summary: string;
  actorEmail: string;
  createdAt: string;
}

export interface CmsBundle {
  settings: SiteSettings;
  navigation: NavigationItem[];
  sections: HomepageSection[];
  serviceCategories: ServiceCategory[];
  services: ServiceItem[];
  portfolio: PortfolioItem[];
  brands: BrandPartner[];
  statistics: StatisticItem[];
  industries: IndustryItem[];
  testimonials: TestimonialItem[];
  offers: OfferItem[];
  blogs: BlogPost[];
  blogCategories: BlogCategory[];
  faqs: FaqItem[];
  socialLinks: SocialLink[];
}
