import type {
  BlogCategory,
  BlogPost,
  CmsBundle,
  FaqItem,
  HomepageSection,
  IndustryItem,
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
import { slugify } from '../utils/validation';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_agency_growth_1797574619907.jpg';
export const ABOUT_IMAGE_PATH = '/src/assets/images/about_agency_studio_1797574621160.jpg';
export const SKINCARE_IMAGE_PATH = '/src/assets/images/portfolio_skincare_editorial_1797574620879.jpg';
export const FASHION_IMAGE_PATH = '/src/assets/images/portfolio_fashion_ecommerce_1797574619165.jpg';
export const FINTECH_IMAGE_PATH = '/src/assets/images/portfolio_fintech_dashboard_1797574620874.jpg';
export const OFFER_BANNER_PATH = '/src/assets/images/offer_growth_banner_1797574618578.jpg';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: 'global',
  brandName: 'S2X Media',
  tagline: 'We Build Brands. We Drive Growth.',
  supportingText:
    'Strategic marketing, powerful creativity and performance-driven solutions to help businesses grow in the digital world.',
  websiteTitle: 'S2X Media — We Build Brands. We Drive Growth.',
  metaDescription:
    'S2X Media is a full-service digital marketing and e-commerce growth agency delivering performance marketing, Shopify development, branding, SEO, and AI search strategy.',
  primaryLogoUrl: '',
  altLogoUrl: '',
  footerLogoUrl: '',
  faviconUrl: '',
  logoWidth: 148,
  logoHeight: 36,
  brandSliderEnabled: true,
  headerConfig: {
    backgroundColor: '#FFFFFF',
    opacity: 0.9,
    textColor: '#171717',
    ctaText: 'Get Started',
    ctaLink: '/contact',
    ctaBgColor: '#B58A3A',
    ctaTextColor: '#FFFFFF',
    visible: true,
    sticky: true,
    blurEnabled: true,
  },
  heroConfig: {
    kicker: 'Digital Growth Partner',
    heading: 'Your Business Deserves More Than Just Marketing.',
    description:
      'We combine performance marketing, creative strategy and e-commerce expertise to turn business goals into measurable digital growth.',
    primaryCtaText: "Let's Grow Your Business",
    primaryCtaLink: '/contact',
    secondaryCtaText: 'Explore Our Work',
    secondaryCtaLink: '/portfolio',
    backgroundColor: '#FAF9F6',
    textColor: '#171717',
    desktopImageUrl: HERO_IMAGE_PATH,
    mobileImageUrl: HERO_IMAGE_PATH,
    backgroundImageUrl: '',
    bannerText: 'Accepting Q1 Growth & E-Commerce Retainer Partners',
    bannerEnabled: false,
    imagePosition: 'right',
    spacing: 'spacious',
    headlineSize: 'clamp(2.25rem, 4vw, 3.75rem)',
    animationEnabled: true,
  },
  aboutConfig: {
    kicker: 'About S2X Media',
    headline: 'A Strategic Growth Partner Built for Modern Brands.',
    ourStoryTitle: 'Our Story',
    ourStoryBody:
      'S2X Media was founded to bridge the gap between disconnected creative studios and rigid media buyers. We bring brand storytelling, high-converting storefront engineering, and disciplined paid acquisition under one accountable roof.',
    whoWeAreTitle: 'Who We Are',
    whoWeAreBody:
      'We are a multidisciplinary team of performance marketers, Shopify architects, creative directors, and search strategists partnering with ambitious businesses across consumer e-commerce and B2B services.',
    missionTitle: 'Our Mission',
    missionBody:
      'To build durable brand equity while executing transparent, data-backed acquisition systems that turn marketing spend into sustainable commercial growth.',
    visionTitle: 'Our Vision',
    visionBody:
      'To become the most trusted growth partner for emerging and established digital businesses navigating paid media, e-commerce conversion, and next-generation search discovery.',
    approachTitle: 'Our Approach',
    approachBody:
      'Every engagement starts with unit economics, customer psychology, and funnel diagnostics—ensuring ad creative, landing experiences, and retention channels reinforce one another.',
    expertiseTitle: 'Our Expertise',
    expertiseBody:
      'From Meta and Google Performance Max structures to custom Shopify themes, conversion rate optimization, technical SEO, and AEO/GEO readiness.',
    whyChooseUsTitle: 'Why Businesses Choose Us',
    whyChooseUsPoints: [
      'Senior-led strategy paired with hands-on daily execution',
      'Full-funnel integration across creative, storefront CRO, and paid media',
      'Transparent reporting grounded in real analytics and business metrics',
      'Honest distinction between proven ad platforms and emerging AI channels',
    ],
    workingProcessTitle: 'Our Working Process',
    workingProcessBody:
      'We operate in structured growth sprints—auditing tracking and margins first, launching disciplined creative tests, and iterating weekly based on verified conversion data.',
    studioImageUrl: ABOUT_IMAGE_PATH,
    secondaryImageUrl: OFFER_BANNER_PATH,
  },
  processConfig: {
    kicker: 'How We Work',
    heading: 'Your Growth Deserves a Strategic Partner.',
    subtitle:
      'A disciplined five-stage methodology uniting research, creative production, storefront engineering, and continuous optimization.',
    visible: true,
    steps: [
      {
        id: 'step-discover',
        stepNumber: '01',
        title: 'DISCOVER',
        description: 'Understand the business, audience, competitors and objectives.',
        detail:
          'We audit historical ad accounts, analytics tracking, unit economics, customer feedback, and competitor positioning to establish clear growth benchmarks.',
      },
      {
        id: 'step-strategize',
        stepNumber: '02',
        title: 'STRATEGIZE',
        description: 'Develop a customized marketing and growth strategy.',
        detail:
          'We architect channel mix, creative messaging angles, funnel architecture, and retention touchpoints tailored to your margins and market stage.',
      },
      {
        id: 'step-create',
        stepNumber: '03',
        title: 'CREATE',
        description: 'Build creative campaigns and digital experiences.',
        detail:
          'Our creative and web teams craft scroll-stopping ad creatives, landing pages, Shopify storefronts, and brand assets built to convert.',
      },
      {
        id: 'step-launch',
        stepNumber: '04',
        title: 'LAUNCH',
        description: 'Implement marketing campaigns and digital solutions.',
        detail:
          'We deploy campaigns with clean GTM and conversion API tracking, structured audience testing, and quality-assured storefront releases.',
      },
      {
        id: 'step-optimize',
        stepNumber: '05',
        title: 'OPTIMIZE',
        description: 'Analyze performance and continuously improve.',
        detail:
          'Weekly creative iteration, bid refinement, search visibility expansion, and CRO experiments compound results over time.',
      },
    ],
  },
  promoConfig: {
    headline: 'Your Next Growth Opportunity Starts Here.',
    subheading: "Let's build a marketing strategy designed around your business goals.",
    ctaText: 'Explore Our Offers',
    ctaLink: '/offers',
    bannerImageUrl: OFFER_BANNER_PATH,
    visible: true,
  },
  contactConfig: {
    heading: "Let's Start a Conversation.",
    subtitle:
      'Share your goals, timeline, and target channels. Our team responds within one business day with an initial diagnostic perspective.',
    email: 'hello@s2xmedia.com',
    whatsappDisplay: '03183137226',
    whatsappInternational: '+923183137226',
    phone: '+923183137226',
    officeLocation: 'Digital-First Agency · Serving Global & Regional Brands',
    businessHours: 'Monday – Saturday · 9:00 AM – 7:00 PM PKT',
    responseNote: 'Direct WhatsApp & Email consultation available for new project inquiries.',
  },
  whatsappConfig: {
    number: '+923183137226',
    defaultMessage:
      'Hello S2X Media, I am interested in your digital marketing services. I would like to discuss my business requirements.',
    buttonColor: '#B58A3A',
    position: 'bottom-right',
    visible: true,
    mobileVisible: true,
    desktopVisible: true,
  },
  footerConfig: {
    brandDescription:
      'S2X Media is a full-service digital marketing and e-commerce growth agency helping businesses build memorable brands and scalable acquisition systems.',
    copyrightText: `© ${new Date().getFullYear()} S2X Media. All rights reserved.`,
    privacyLabel: 'Privacy Policy',
    termsLabel: 'Terms & Conditions',
    cookieLabel: 'Cookie Policy',
    backgroundColor: '#171717',
    textColor: '#FAF9F6',
  },
  themeConfig: {
    primaryColor: '#171717',
    secondaryColor: '#D8D0C1',
    accentColor: '#B58A3A',
    backgroundColor: '#FFFFFF',
    surfaceColor: '#FAF9F6',
    textColor: '#171717',
    headingColor: '#171717',
    buttonColor: '#B58A3A',
    buttonTextColor: '#FFFFFF',
    hoverColor: '#9A722B',
    fontFamily: 'Plus Jakarta Sans',
    headingFontSize: '36px',
    bodyFontSize: '16px',
    buttonFontWeight: '600',
    cardRadius: '12px',
    buttonRadius: '8px',
    sectionSpacing: 'normal',
    animationsEnabled: true,
  },
  legalConfig: {
    privacyPolicyTitle: 'Privacy Policy',
    privacyPolicyBody:
      'S2X Media respects your privacy and handles all inquiry and contact data strictly for project consultation and client communication. Information submitted through our contact forms (including name, business details, email address, and WhatsApp number) is stored securely and never sold or shared with unauthorized third parties. To request deletion or updates to your submitted records, contact hello@s2xmedia.com.',
    termsTitle: 'Terms & Conditions',
    termsBody:
      'All digital marketing, creative design, Shopify development, and consulting engagements with S2X Media are governed by written project scopes and service agreements. Demonstration case studies and placeholder reviews shown prior to client publication represent illustrative workflow templates and do not guarantee specific financial returns. Emerging AI search and advertising advisory services reflect evolving platform capabilities.',
    cookieTitle: 'Cookie Policy',
    cookieBody:
      'S2X Media uses essential technical cookies strictly required for secure administrator authentication and site preferences. We do not deploy intrusive cross-site advertising trackers without explicit notice. You may manage cookie preferences directly within your browser settings at any time.',
    lastUpdated: '2026-01-15',
  },
  updatedAt: new Date().toISOString(),
};

export const DEFAULT_NAVIGATION: NavigationItem[] = [
  { id: 'nav-home', label: 'Home', href: '/', order: 1, visible: true },
  { id: 'nav-about', label: 'About', href: '/about', order: 2, visible: true },
  { id: 'nav-services', label: 'Services', href: '/services', order: 3, hasDropdown: true, visible: true },
  { id: 'nav-portfolio', label: 'Portfolio', href: '/portfolio', order: 4, visible: true },
  { id: 'nav-industries', label: 'Industries', href: '/industries', order: 5, visible: true },
  { id: 'nav-offers', label: 'Offers', href: '/offers', order: 6, visible: true },
  { id: 'nav-insights', label: 'Insights', href: '/insights', order: 7, visible: true },
  { id: 'nav-contact', label: 'Contact', href: '/contact', order: 8, visible: true },
];

export const DEFAULT_SECTIONS: HomepageSection[] = [
  {
    id: 'sec-hero',
    key: 'hero',
    title: 'Your Business Deserves More Than Just Marketing.',
    subtitle: 'We combine performance marketing, creative strategy and e-commerce expertise.',
    backgroundColor: '#FAF9F6',
    textColor: '#171717',
    spacing: 'spacious',
    alignment: 'left',
    order: 1,
    visible: true,
  },
  {
    id: 'sec-brands',
    key: 'brands',
    title: 'Brand Collaborations',
    subtitle: 'Verified partners & client engagements',
    backgroundColor: '#FFFFFF',
    textColor: '#171717',
    spacing: 'compact',
    alignment: 'center',
    order: 2,
    visible: true,
  },
  {
    id: 'sec-services',
    key: 'services',
    title: 'Full-Spectrum Growth Capabilities',
    subtitle: 'Six specialized practices engineered to build brand demand and measurable revenue.',
    backgroundColor: '#FFFFFF',
    textColor: '#171717',
    spacing: 'normal',
    alignment: 'left',
    order: 3,
    visible: true,
  },
  {
    id: 'sec-stats',
    key: 'stats',
    title: 'Agency Snapshot',
    subtitle: 'Measured milestones across active engagements and industry verticals.',
    backgroundColor: '#FAF9F6',
    textColor: '#171717',
    spacing: 'compact',
    alignment: 'left',
    order: 4,
    visible: true,
  },
  {
    id: 'sec-portfolio',
    key: 'portfolio',
    title: 'Selected Case Study Templates',
    subtitle: 'Editable project blueprints demonstrating our strategic and creative execution.',
    backgroundColor: '#FFFFFF',
    textColor: '#171717',
    spacing: 'normal',
    alignment: 'left',
    order: 5,
    visible: true,
  },
  {
    id: 'sec-industries',
    key: 'industries',
    title: 'Industries We Serve',
    subtitle: 'Tailored acquisition and creative systems across eleven high-growth sectors.',
    backgroundColor: '#FAF9F6',
    textColor: '#171717',
    spacing: 'normal',
    alignment: 'left',
    order: 6,
    visible: true,
  },
  {
    id: 'sec-process',
    key: 'process',
    title: 'Your Growth Deserves a Strategic Partner.',
    subtitle: 'Five disciplined stages from discovery to continuous optimization.',
    backgroundColor: '#FFFFFF',
    textColor: '#171717',
    spacing: 'normal',
    alignment: 'left',
    order: 7,
    visible: true,
  },
  {
    id: 'sec-testimonials',
    key: 'testimonials',
    title: 'Client Perspectives',
    subtitle: 'Demo review templates—manage or replace with verified testimonials in Admin.',
    backgroundColor: '#FAF9F6',
    textColor: '#171717',
    spacing: 'normal',
    alignment: 'left',
    order: 8,
    visible: true,
  },
  {
    id: 'sec-promo',
    key: 'promo',
    title: 'Your Next Growth Opportunity Starts Here.',
    subtitle: "Let's build a marketing strategy designed around your business goals.",
    backgroundColor: '#171717',
    textColor: '#FFFFFF',
    spacing: 'normal',
    alignment: 'left',
    order: 9,
    visible: true,
  },
  {
    id: 'sec-insights',
    key: 'insights',
    title: 'Agency Insights & Playbooks',
    subtitle: 'Research-backed articles on performance marketing, Shopify CRO, SEO, and AI search.',
    backgroundColor: '#FFFFFF',
    textColor: '#171717',
    spacing: 'normal',
    alignment: 'left',
    order: 10,
    visible: true,
  },
  {
    id: 'sec-faq',
    key: 'faq',
    title: 'Frequently Asked Questions',
    subtitle: 'Clear answers on our services, campaign process, pricing, and onboarding.',
    backgroundColor: '#FAF9F6',
    textColor: '#171717',
    spacing: 'normal',
    alignment: 'left',
    order: 11,
    visible: true,
  },
  {
    id: 'sec-contact',
    key: 'contact',
    title: "Let's Start a Conversation.",
    subtitle: 'Submit your project brief or connect directly via WhatsApp.',
    backgroundColor: '#FFFFFF',
    textColor: '#171717',
    spacing: 'normal',
    alignment: 'left',
    order: 12,
    visible: true,
  },
];

export const DEFAULT_SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'cat-performance',
    code: 'A',
    title: 'Performance Marketing',
    slug: 'performance-marketing',
    description:
      'Full-funnel paid acquisition, conversion tracking, and ROI-focused campaign management across Meta, Google, YouTube, and TikTok.',
    iconName: 'TrendingUp',
    order: 1,
    published: true,
  },
  {
    id: 'cat-ecommerce',
    code: 'B',
    title: 'E-Commerce & Shopify',
    slug: 'ecommerce-and-shopify',
    description:
      'High-converting Shopify storefronts, theme customization, product page optimization, and end-to-end shopping experience engineering.',
    iconName: 'ShoppingBag',
    order: 2,
    published: true,
  },
  {
    id: 'cat-branding',
    code: 'C',
    title: 'Branding & Creative Design',
    slug: 'branding-and-creative-design',
    description:
      'Cohesive brand identities, guidelines, ad creative systems, packaging design, and visual direction built to stand out.',
    iconName: 'Palette',
    order: 3,
    published: true,
  },
  {
    id: 'cat-social',
    code: 'D',
    title: 'Social Media Marketing',
    slug: 'social-media-marketing',
    description:
      'Strategic social management, content calendars, Reels and short-form video strategy, and organic community growth.',
    iconName: 'Share2',
    order: 4,
    published: true,
  },
  {
    id: 'cat-seo',
    code: 'E',
    title: 'SEO & Search Visibility',
    slug: 'seo-and-search-visibility',
    description:
      'Technical architecture, on-page and off-page authority, e-commerce SEO, local visibility, and transparent reporting.',
    iconName: 'Search',
    order: 5,
    published: true,
  },
  {
    id: 'cat-ai-search',
    code: 'F',
    title: 'AI Search & Emerging Marketing',
    slug: 'ai-search-and-emerging-marketing',
    description:
      'AEO, GEO, and strategic readiness for AI-assisted discovery—clearly separating live capabilities from emerging research.',
    iconName: 'Cpu',
    order: 6,
    published: true,
  },
];

function makeService(
  categoryId: string,
  title: string,
  iconName: string,
  order: number,
  availabilityType: 'available' | 'emerging_strategy' = 'available',
  customShort?: string,
): ServiceItem {
  const slug = slugify(title);
  const isEmerging = availabilityType === 'emerging_strategy';
  return {
    id: `svc-${slug}`,
    categoryId,
    title,
    slug,
    iconName,
    shortDescription:
      customShort ||
      (isEmerging
        ? `Strategic advisory and research-led optimization for ${title} as AI discovery ecosystems evolve.`
        : `End-to-end ${title} engineered for measurable acquisition efficiency and scalable brand growth.`),
    detailedDescription: isEmerging
      ? `${title} focuses on preparing your brand's structured data, authoritative citations, and semantic content for generative and answer-engine discovery. S2X Media provides strategic guidance and content structuring strictly aligned with currently verifiable capabilities—never claiming unsupported ad inventory or unlaunched platform access.`
      : `Our ${title} practice combines structured experimentation, clean conversion attribution, and high-craft creative execution. We partner closely with your internal team to align spend, messaging, and landing experiences with clear unit-economic targets.`,
    benefits: isEmerging
      ? [
          'Structured entity & schema clarity for generative citation readiness',
          'Transparent separation of live search practices vs. emerging ad research',
          'Content architecture aligned with real buyer questions',
          'Ongoing monitoring as AI search interfaces mature',
        ]
      : [
          'Disciplined audience, creative, and funnel architecture',
          'Accurate conversion tracking and clean performance reporting',
          'Iterative testing cadence focused on measurable business KPIs',
          'Direct alignment with your broader brand and e-commerce stack',
        ],
    relatedSlugs: [],
    ctaText: isEmerging ? 'Request Strategy Consultation' : `Inquire About ${title}`,
    availabilityType,
    order,
    published: true,
  };
}

const RAW_SERVICES: ServiceItem[] = [
  // Category A: Performance Marketing
  makeService('cat-performance', 'Meta Ads Management', 'Target', 1),
  makeService('cat-performance', 'Facebook Advertising', 'Megaphone', 2),
  makeService('cat-performance', 'Instagram Advertising', 'Instagram', 3),
  makeService('cat-performance', 'Google Ads Management', 'BarChart3', 4),
  makeService('cat-performance', 'Google Search Ads', 'Search', 5),
  makeService('cat-performance', 'Google Display Ads', 'LayoutGrid', 6),
  makeService('cat-performance', 'Google Performance Max', 'Zap', 7),
  makeService('cat-performance', 'YouTube Ads', 'PlayCircle', 8),
  makeService('cat-performance', 'TikTok Ads', 'Video', 9),
  makeService('cat-performance', 'E-commerce Performance Marketing', 'ShoppingCart', 10),
  makeService('cat-performance', 'Lead Generation Campaigns', 'UserPlus', 11),
  makeService('cat-performance', 'Retargeting & Remarketing', 'RefreshCw', 12),
  makeService('cat-performance', 'Conversion Tracking', 'Activity', 13),
  makeService('cat-performance', 'Google Analytics Integration', 'LineChart', 14),
  makeService('cat-performance', 'Google Tag Manager', 'Code2', 15),
  makeService('cat-performance', 'Campaign Optimization', 'Sliders', 16),
  makeService('cat-performance', 'ROAS & ROI Optimization', 'TrendingUp', 17),
  makeService('cat-performance', 'Advertising Strategy', 'Compass', 18),
  makeService('cat-performance', 'Marketing Funnel Development', 'GitMerge', 19),

  // Category B: E-Commerce & Shopify
  makeService('cat-ecommerce', 'Shopify Store Development', 'ShoppingBag', 1),
  makeService('cat-ecommerce', 'Shopify Store Design', 'Layout', 2),
  makeService('cat-ecommerce', 'Shopify Theme Customization', 'Sliders', 3),
  makeService('cat-ecommerce', 'Shopify Store Setup', 'Settings', 4),
  makeService('cat-ecommerce', 'Product Page Optimization', 'PackageCheck', 5),
  makeService('cat-ecommerce', 'E-commerce Website Development', 'Globe', 6),
  makeService('cat-ecommerce', 'Conversion Rate Optimization', 'MousePointerClick', 7),
  makeService('cat-ecommerce', 'E-commerce Marketing Strategy', 'Compass', 8),
  makeService('cat-ecommerce', 'Product Listing Optimization', 'ListChecks', 9),
  makeService('cat-ecommerce', 'Store Performance Optimization', 'Gauge', 10),
  makeService('cat-ecommerce', 'E-commerce Brand Development', 'Award', 11),
  makeService('cat-ecommerce', 'Shopping Experience Optimization', 'Sparkles', 12),

  // Category C: Branding & Creative Design
  makeService('cat-branding', 'Brand Identity Development', 'Layers', 1),
  makeService('cat-branding', 'Logo Design', 'PenTool', 2),
  makeService('cat-branding', 'Brand Guidelines', 'BookOpen', 3),
  makeService('cat-branding', 'Brand Strategy', 'Compass', 4),
  makeService('cat-branding', 'Social Media Post Design', 'Image', 5),
  makeService('cat-branding', 'Creative Ad Design', 'Sparkles', 6),
  makeService('cat-branding', 'Promotional Banner Design', 'Monitor', 7),
  makeService('cat-branding', 'Product Advertising Creatives', 'Camera', 8),
  makeService('cat-branding', 'Campaign Creative Strategy', 'Lightbulb', 9),
  makeService('cat-branding', 'Packaging Design', 'Box', 10),
  makeService('cat-branding', 'Marketing Graphics', 'Palette', 11),
  makeService('cat-branding', 'Visual Content Strategy', 'Eye', 12),
  makeService('cat-branding', 'Creative Direction', 'Aperture', 13),

  // Category D: Social Media Marketing
  makeService('cat-social', 'Social Media Management', 'Share2', 1),
  makeService('cat-social', 'Instagram Management', 'Instagram', 2),
  makeService('cat-social', 'Facebook Management', 'Globe', 3),
  makeService('cat-social', 'TikTok Management', 'Video', 4),
  makeService('cat-social', 'Social Media Strategy', 'Compass', 5),
  makeService('cat-social', 'Content Planning', 'CalendarDays', 6),
  makeService('cat-social', 'Content Calendar', 'Calendar', 7),
  makeService('cat-social', 'Reels Strategy', 'Film', 8),
  makeService('cat-social', 'Short-Form Video Strategy', 'Clapperboard', 9),
  makeService('cat-social', 'Community Management', 'MessageSquare', 10),
  makeService('cat-social', 'Social Media Optimization', 'Sliders', 11),
  makeService('cat-social', 'Organic Growth Strategy', 'Sprout', 12),
  makeService('cat-social', 'Monthly Content Management', 'Layers', 13),

  // Category E: SEO & Search Visibility
  makeService('cat-seo', 'Technical SEO', 'Cpu', 1),
  makeService('cat-seo', 'On-Page SEO', 'FileText', 2),
  makeService('cat-seo', 'Off-Page SEO', 'Link2', 3),
  makeService('cat-seo', 'E-commerce SEO', 'ShoppingBag', 4),
  makeService('cat-seo', 'Local SEO', 'MapPin', 5),
  makeService('cat-seo', 'Keyword Research', 'Search', 6),
  makeService('cat-seo', 'SEO Audits', 'ClipboardCheck', 7),
  makeService('cat-seo', 'Content Optimization', 'Edit3', 8),
  makeService('cat-seo', 'Website SEO', 'Globe', 9),
  makeService('cat-seo', 'Search Visibility Strategy', 'Compass', 10),
  makeService('cat-seo', 'SEO Reporting', 'BarChart2', 11),

  // Category F: AI Search & Emerging Marketing (explicitly distinguished)
  makeService(
    'cat-ai-search',
    'AEO (Answer Engine Optimization)',
    'HelpCircle',
    1,
    'emerging_strategy',
    'Structuring authoritative FAQs, schema, and direct answers for answer engines and voice/AI summaries.',
  ),
  makeService(
    'cat-ai-search',
    'GEO (Generative Engine Optimization)',
    'Network',
    2,
    'emerging_strategy',
    'Enhancing brand citation clarity and entity authority across generative AI search experiences.',
  ),
  makeService(
    'cat-ai-search',
    'AI Search Optimization',
    'Search',
    3,
    'emerging_strategy',
    'Preparing site architecture and topical authority for evolving AI-powered discovery engines.',
  ),
  makeService(
    'cat-ai-search',
    'ChatGPT Search Visibility',
    'MessageCircle',
    4,
    'emerging_strategy',
    'Strategic content structuring and citation readiness for organic ChatGPT Search discovery (strategy & organic readiness only).',
  ),
  makeService(
    'cat-ai-search',
    'AI Content Optimization',
    'FileText',
    5,
    'emerging_strategy',
    'Refining semantic depth, editorial clarity, and structured data across commercial and editorial pages.',
  ),
  makeService(
    'cat-ai-search',
    'AI Search Strategy',
    'Compass',
    6,
    'emerging_strategy',
    'Forward-looking search roadmaps aligning traditional SEO foundations with emerging AI surfaces.',
  ),
  makeService(
    'cat-ai-search',
    'ChatGPT Advertising Strategy',
    'BookOpen',
    7,
    'emerging_strategy',
    'Strategy-only advisory & readiness planning; S2X Media does not claim access to unreleased or unavailable ad formats.',
  ),
  makeService(
    'cat-ai-search',
    'Emerging AI Advertising Research',
    'Microscope',
    8,
    'emerging_strategy',
    'Ongoing market research evaluating new AI-native advertising channels as platforms officially launch.',
  ),
  makeService(
    'cat-ai-search',
    'AI-Powered Marketing Solutions',
    'Cpu',
    9,
    'available',
    'Practical workflow automation, creative testing velocity, and analytics augmentation using proven AI tooling.',
  ),
];

// Link related services within each category
export const DEFAULT_SERVICES: ServiceItem[] = RAW_SERVICES.map((svc) => {
  const siblings = RAW_SERVICES.filter(
    (other) => other.categoryId === svc.categoryId && other.slug !== svc.slug,
  )
    .slice(0, 3)
    .map((s) => s.slug);
  return { ...svc, relatedSlugs: siblings };
});

export const DEFAULT_STATISTICS: StatisticItem[] = [
  {
    id: 'stat-projects',
    value: '14',
    numericTarget: 14,
    suffix: '',
    heading: 'Completed Projects',
    description: 'Delivered across performance marketing, e-commerce, and brand design.',
    iconName: 'Briefcase',
    order: 1,
    visible: true,
  },
  {
    id: 'stat-brands',
    value: '12',
    numericTarget: 12,
    suffix: '+',
    heading: 'Brands Worked With',
    description: 'Editable partner counter managed directly inside the Admin Dashboard.',
    iconName: 'Building2',
    order: 2,
    visible: true,
  },
  {
    id: 'stat-industries',
    value: '11',
    numericTarget: 11,
    suffix: '',
    heading: 'Industries Served',
    description: 'Specialized playbooks across D2C retail, healthcare, technology, and services.',
    iconName: 'Globe',
    order: 3,
    visible: true,
  },
  {
    id: 'stat-satisfaction',
    value: '98',
    numericTarget: 98,
    suffix: '%',
    heading: 'Client Satisfaction',
    description: 'Editable agency milestone metric reflecting retention and partnership quality.',
    iconName: 'Award',
    order: 4,
    visible: true,
  },
  {
    id: 'stat-experience',
    value: '4',
    numericTarget: 4,
    suffix: '+ Yrs',
    heading: 'Years of Experience',
    description: 'Combined team execution across paid media, Shopify CRO, and search.',
    iconName: 'Clock',
    order: 5,
    visible: true,
  },
];

export const DEFAULT_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'case-aura-botanicals',
    brandName: 'Aura Botanicals',
    industry: 'Beauty & Skincare',
    category: 'E-Commerce & Performance Marketing',
    projectTitle: 'D2C Skincare Storefront & Full-Funnel Meta Acquisition Blueprint',
    slug: 'aura-botanicals-skincare-blueprint',
    projectDescription:
      'Demonstration template illustrating how S2X Media pairs luxury skincare product positioning with Shopify CRO and structured Meta creative testing.',
    businessChallenge:
      'Sample scenario: Rising customer acquisition costs and low mobile product-page add-to-cart rates due to fragmented ad messaging.',
    marketingStrategy:
      'Rebuilt the product detail hierarchy around ingredient proof, subscription bundles, and modular UGC + studio ad creatives across Meta prospecting and retargeting.',
    servicesDelivered: [
      'Shopify Store Design',
      'Product Page Optimization',
      'Meta Ads Management',
      'Creative Ad Design',
    ],
    coverImageUrl: SKINCARE_IMAGE_PATH,
    galleryImages: [SKINCARE_IMAGE_PATH, OFFER_BANNER_PATH],
    results: 'Template structure ready for verified client metrics upon live project onboarding.',
    isDemoTemplate: true,
    featured: true,
    order: 1,
    published: true,
  },
  {
    id: 'case-maison-vance',
    brandName: 'Maison Vance',
    industry: 'Fashion & Apparel',
    category: 'Branding & Shopify',
    projectTitle: 'Editorial Apparel Brand Identity & Seasonal Lookbook Store',
    slug: 'maison-vance-fashion-blueprint',
    projectDescription:
      'Demonstration template showcasing minimalist luxury apparel art direction, Shopify theme customization, and search-ready collection architecture.',
    businessChallenge:
      'Sample scenario: Needed a cohesive editorial aesthetic online that preserved high-margin perception while improving mobile checkout speed.',
    marketingStrategy:
      'Designed bespoke typography, streamlined size-guide overlays, and paired Instagram Reels campaigns with Google Shopping feed hygiene.',
    servicesDelivered: [
      'Brand Identity Development',
      'Shopify Theme Customization',
      'Instagram Advertising',
      'E-commerce SEO',
    ],
    coverImageUrl: FASHION_IMAGE_PATH,
    galleryImages: [FASHION_IMAGE_PATH, HERO_IMAGE_PATH],
    results: 'Template structure ready for verified client metrics upon live project onboarding.',
    isDemoTemplate: true,
    featured: true,
    order: 2,
    published: true,
  },
  {
    id: 'case-veridian-pay',
    brandName: 'Veridian Analytics',
    industry: 'Technology',
    category: 'Performance & Search',
    projectTitle: 'B2B SaaS Lead Generation & Conversion Attribution Architecture',
    slug: 'veridian-analytics-b2b-blueprint',
    projectDescription:
      'Demonstration template detailing Google Search Ads, GTM server-ready event tracking, and high-intent B2B demo request funnels.',
    businessChallenge:
      'Sample scenario: High lead volume with low sales qualification due to broad match keywords and missing offline conversion signals.',
    marketingStrategy:
      'Restructured Google Search campaigns around commercial intent clusters, implemented GA4 + GTM conversion diagnostics, and launched AEO-ready solution pages.',
    servicesDelivered: [
      'Google Search Ads',
      'Conversion Tracking',
      'Google Tag Manager',
      'Technical SEO',
    ],
    coverImageUrl: FINTECH_IMAGE_PATH,
    galleryImages: [FINTECH_IMAGE_PATH, ABOUT_IMAGE_PATH],
    results: 'Template structure ready for verified client metrics upon live project onboarding.',
    isDemoTemplate: true,
    featured: true,
    order: 3,
    published: true,
  },
  {
    id: 'case-atelier-living',
    brandName: 'Atelier Living',
    industry: 'E-commerce & Retail',
    category: 'E-Commerce & CRO',
    projectTitle: 'Multi-Category Home Goods Store Performance & Retention System',
    slug: 'atelier-living-retail-blueprint',
    projectDescription:
      'Demonstration template for multi-SKU retail brands uniting Google Performance Max feed segmentation with landing page speed optimization.',
    businessChallenge:
      'Sample scenario: Ad spend concentrated on low-margin SKUs with slow storefront load times on mobile connections.',
    marketingStrategy:
      'Segmented merchant feeds by margin tier, compressed visual assets, and simplified cart drawer upsells.',
    servicesDelivered: [
      'Google Performance Max',
      'Store Performance Optimization',
      'Conversion Rate Optimization',
      'Product Listing Optimization',
    ],
    coverImageUrl: OFFER_BANNER_PATH,
    galleryImages: [OFFER_BANNER_PATH, HERO_IMAGE_PATH],
    results: 'Template structure ready for verified client metrics upon live project onboarding.',
    isDemoTemplate: true,
    featured: true,
    order: 4,
    published: true,
  },
  {
    id: 'case-crestline-advisory',
    brandName: 'Crestline Advisory',
    industry: 'Professional Services',
    category: 'Branding & SEO',
    projectTitle: 'Executive Consulting Brand Refresh & Organic Search Authority',
    slug: 'crestline-advisory-services-blueprint',
    projectDescription:
      'Demonstration template showing brand positioning, authoritative thought-leadership content structure, and LinkedIn-aligned funnel design.',
    businessChallenge:
      'Sample scenario: Outdated digital presence failing to communicate senior expertise to enterprise decision-makers.',
    marketingStrategy:
      'Created a crisp editorial visual system, structured case-insight templates, and implemented AEO/GEO entity schema across core service pages.',
    servicesDelivered: [
      'Brand Guidelines',
      'Search Visibility Strategy',
      'AEO (Answer Engine Optimization)',
      'Lead Generation Campaigns',
    ],
    coverImageUrl: ABOUT_IMAGE_PATH,
    galleryImages: [ABOUT_IMAGE_PATH, FINTECH_IMAGE_PATH],
    results: 'Template structure ready for verified client metrics upon live project onboarding.',
    isDemoTemplate: true,
    featured: true,
    order: 5,
    published: true,
  },
];

export const DEFAULT_INDUSTRIES: IndustryItem[] = [
  {
    id: 'ind-beauty',
    name: 'Beauty & Skincare',
    description: 'High-trust D2C creative, ingredient storytelling, and Shopify replenishment funnels.',
    iconName: 'Sparkles',
    imageUrl: SKINCARE_IMAGE_PATH,
    order: 1,
    published: true,
  },
  {
    id: 'ind-fashion',
    name: 'Fashion & Apparel',
    description: 'Editorial lookbooks, seasonal drop campaigns, and dynamic catalog retargeting.',
    iconName: 'Shirt',
    imageUrl: FASHION_IMAGE_PATH,
    order: 2,
    published: true,
  },
  {
    id: 'ind-ecommerce',
    name: 'E-commerce & Retail',
    description: 'Scalable Shopify engineering, CRO, and ROAS-focused paid acquisition.',
    iconName: 'ShoppingBag',
    imageUrl: HERO_IMAGE_PATH,
    order: 3,
    published: true,
  },
  {
    id: 'ind-healthcare',
    name: 'Healthcare',
    description: 'Compliant patient acquisition, local search visibility, and authoritative medical content.',
    iconName: 'HeartPulse',
    order: 4,
    published: true,
  },
  {
    id: 'ind-realestate',
    name: 'Real Estate',
    description: 'High-intent buyer lead generation, project landing pages, and targeted search campaigns.',
    iconName: 'Building2',
    order: 5,
    published: true,
  },
  {
    id: 'ind-education',
    name: 'Education',
    description: 'Enrollment funnels, cohort launch campaigns, and organic search discovery.',
    iconName: 'GraduationCap',
    order: 6,
    published: true,
  },
  {
    id: 'ind-technology',
    name: 'Technology',
    description: 'B2B demand capture, product positioning, and analytics-driven demo pipelines.',
    iconName: 'Cpu',
    imageUrl: FINTECH_IMAGE_PATH,
    order: 7,
    published: true,
  },
  {
    id: 'ind-food',
    name: 'Food & Beverage',
    description: 'Packaging-led creative, local awareness, and direct-to-consumer bundle offers.',
    iconName: 'Coffee',
    order: 8,
    published: true,
  },
  {
    id: 'ind-lifestyle',
    name: 'Lifestyle',
    description: 'Aspirational brand systems, creator-ready Reels strategy, and community building.',
    iconName: 'Sun',
    order: 9,
    published: true,
  },
  {
    id: 'ind-startups',
    name: 'Startups',
    description: 'Go-to-market launch sprints, lean MVP branding, and early traction validation.',
    iconName: 'Rocket',
    order: 10,
    published: true,
  },
  {
    id: 'ind-professional',
    name: 'Professional Services',
    description: 'Authority positioning, qualified consultation funnels, and local/national SEO.',
    iconName: 'Briefcase',
    imageUrl: ABOUT_IMAGE_PATH,
    order: 11,
    published: true,
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-demo-1',
    clientName: 'Demo Placeholder — E-Commerce Founder',
    clientRole: 'Founder (Sample Template)',
    brandName: 'Sample Retail Partner',
    feedback:
      'Demo testimonial template: S2X Media aligned our Shopify product pages with disciplined Meta creative testing, giving our team clear visibility into acquisition performance.',
    rating: 5,
    date: '2026-01',
    isDemo: true,
    order: 1,
    published: true,
  },
  {
    id: 'test-demo-2',
    clientName: 'Demo Placeholder — Marketing Lead',
    clientRole: 'Head of Growth (Sample Template)',
    brandName: 'Sample Service Brand',
    feedback:
      'Demo testimonial template: From GTM conversion tracking to weekly creative iterations, the team operates as a genuine strategic partner rather than an external vendor.',
    rating: 5,
    date: '2026-02',
    isDemo: true,
    order: 2,
    published: true,
  },
  {
    id: 'test-demo-3',
    clientName: 'Demo Placeholder — Brand Director',
    clientRole: 'Creative Lead (Sample Template)',
    brandName: 'Sample Lifestyle Label',
    feedback:
      'Demo testimonial template: Their brand guidelines and short-form social calendars elevated our visual consistency across every customer touchpoint.',
    rating: 5,
    date: '2026-03',
    isDemo: true,
    order: 3,
    published: true,
  },
];

export const DEFAULT_OFFERS: OfferItem[] = [
  {
    id: 'offer-growth-audit',
    packageName: 'Full-Funnel Growth & Ad Audit Sprint',
    price: '$750',
    discountPercent: 20,
    description:
      'Comprehensive diagnostic of your Meta/Google ad accounts, GA4 conversion tracking, and storefront CRO priorities with an actionable 90-day roadmap.',
    inclusions: [
      'Meta & Google Ads Account Architecture Audit',
      'GA4 & Google Tag Manager Tracking Verification',
      'Landing Page & Shopify CRO Tear-Down',
      '90-Day Creative & Channel Execution Plan',
    ],
    bannerUrl: OFFER_BANNER_PATH,
    startDate: '2026-01-01',
    expiryDate: '2027-12-31',
    ctaText: 'Claim Growth Audit',
    connectWhatsapp: true,
    active: true,
    order: 1,
  },
  {
    id: 'offer-shopify-launch',
    packageName: 'Shopify Store Launch & Ad Readiness Package',
    price: '$2,400',
    discountPercent: 15,
    description:
      'Complete conversion-focused Shopify store design and setup paired with pixel/CAPI tracking and initial launch creative templates.',
    inclusions: [
      'Custom Shopify Theme Setup & Brand Styling',
      'High-Converting Product & Collection Templates',
      'Meta Pixel, Conversion API & GA4 Integration',
      '10 Launch Ad Creative Templates',
    ],
    bannerUrl: HERO_IMAGE_PATH,
    startDate: '2026-01-01',
    expiryDate: '2027-12-31',
    ctaText: 'Discuss Shopify Package',
    connectWhatsapp: true,
    active: true,
    order: 2,
  },
];

export const DEFAULT_BLOG_CATEGORIES: BlogCategory[] = [
  { id: 'bc-dm', name: 'Digital Marketing', slug: 'digital-marketing', order: 1 },
  { id: 'bc-meta', name: 'Meta Ads', slug: 'meta-ads', order: 2 },
  { id: 'bc-google', name: 'Google Ads', slug: 'google-ads', order: 3 },
  { id: 'bc-shopify', name: 'Shopify', slug: 'shopify', order: 4 },
  { id: 'bc-ecom', name: 'E-commerce Growth', slug: 'ecommerce-growth', order: 5 },
  { id: 'bc-seo', name: 'SEO', slug: 'seo', order: 6 },
  { id: 'bc-aeo', name: 'AEO & GEO', slug: 'aeo-and-geo', order: 7 },
  { id: 'bc-ai', name: 'AI Marketing', slug: 'ai-marketing', order: 8 },
  { id: 'bc-branding', name: 'Branding', slug: 'branding', order: 9 },
  { id: 'bc-creative', name: 'Creative Strategy', slug: 'creative-strategy', order: 10 },
];

export const DEFAULT_BLOGS: BlogPost[] = [
  {
    id: 'blog-meta-creative-testing',
    title: 'Structuring Meta Ads Creative Testing Without Splitting Your Budget Too Thin',
    slug: 'structuring-meta-ads-creative-testing',
    category: 'Meta Ads',
    excerpt:
      'How to pair clean campaign consolidation with disciplined creative variation so Meta algorithms optimize toward real conversions.',
    content: `Modern Meta advertising rewards signal density over micro-segmented ad sets. When budgets are fragmented across dozens of small audiences, campaigns struggle to exit learning phases.\n\nAt S2X Media, we structure creative sprints around distinct buyer angles—problem awareness, social proof, product demonstration, and offer clarity—testing hooks systematically while keeping attribution clean through Conversion API and GA4 verification.\n\nBefore scaling spend, verify that landing page load speed, mobile above-the-fold clarity, and offer alignment support the promise made in your ad creative.`,
    featuredImageUrl: HERO_IMAGE_PATH,
    tags: ['Meta Ads', 'Creative Strategy', 'ROAS'],
    seoTitle: 'Structuring Meta Ads Creative Testing | S2X Media Insights',
    metaDescription:
      'Learn how S2X Media structures Meta Ads creative testing and signal consolidation for scalable e-commerce and lead generation performance.',
    authorName: 'S2X Media Strategy Team',
    readTime: '5 min read',
    published: true,
    publishedAt: '2026-03-10',
  },
  {
    id: 'blog-shopify-cro-checklist',
    title: 'Seven Product Page Fundamentals That Lift Shopify Conversion Rates',
    slug: 'shopify-product-page-conversion-fundamentals',
    category: 'Shopify',
    excerpt:
      'Practical storefront improvements—from visual hierarchy and shipping transparency to mobile sticky cart ergonomics.',
    content: `Paid traffic only compounds when your storefront converts curiosity into confident checkout actions. Many Shopify stores lose qualified visitors in the first five seconds on mobile due to cluttered headers, slow hero galleries, or buried value propositions.\n\nFocus on crisp photography, scannable benefit bullets, clear delivery and return policies near the primary Add to Cart action, and fast theme execution without heavy third-party script bloat.`,
    featuredImageUrl: SKINCARE_IMAGE_PATH,
    tags: ['Shopify', 'CRO', 'E-commerce Growth'],
    seoTitle: 'Shopify Product Page Conversion Fundamentals | S2X Media',
    metaDescription:
      'Discover seven essential Shopify product page UX and speed fundamentals that improve e-commerce conversion efficiency.',
    authorName: 'S2X E-Commerce Lab',
    readTime: '4 min read',
    published: true,
    publishedAt: '2026-03-18',
  },
  {
    id: 'blog-aeo-geo-guide',
    title: 'AEO & GEO Explained: Preparing Your Brand for AI Answer Engines',
    slug: 'aeo-and-geo-guide-for-brands',
    category: 'AEO & GEO',
    excerpt:
      'Understanding Answer Engine Optimization and Generative Engine Optimization with realistic, evidence-backed content architecture.',
    content: `Search behavior is expanding beyond ten blue links toward direct synthesized answers. Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) focus on making your brand's expertise unambiguous, well-structured, and verifiable.\n\nStart with strong technical SEO fundamentals, clear Schema.org structured data, concise direct-answer FAQ blocks, and original brand insights. Just as important: separate proven organic visibility practices from speculative claims about unreleased AI ad formats.`,
    featuredImageUrl: FINTECH_IMAGE_PATH,
    tags: ['AEO & GEO', 'SEO', 'AI Marketing'],
    seoTitle: 'AEO & GEO Explained for Modern Brands | S2X Media',
    metaDescription:
      'A practical guide to Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) built on sound technical SEO.',
    authorName: 'S2X Search Practice',
    readTime: '6 min read',
    published: true,
    publishedAt: '2026-04-02',
  },
  {
    id: 'blog-brand-performance-alignment',
    title: 'Why Brand Identity and Performance Marketing Belong in One Strategy',
    slug: 'brand-identity-and-performance-marketing-alignment',
    category: 'Branding',
    excerpt:
      'Discount-only ad accounts burn out quickly. Here is how distinctive visual systems lower acquisition friction over time.',
    content: `When every ad looks identical to a generic template, brands compete solely on price and aggressive promotions. Investing in coherent typography, art direction, and packaging turns paid impressions into cumulative brand memory.\n\nAt S2X Media, creative direction and media buying share weekly feedback loops so brand equity strengthens direct-response conversion.`,
    featuredImageUrl: FASHION_IMAGE_PATH,
    tags: ['Branding', 'Creative Strategy', 'Digital Marketing'],
    seoTitle: 'Brand Identity Meets Performance Marketing | S2X Media',
    metaDescription:
      'How cohesive brand design and creative direction reinforce paid acquisition and reduce customer acquisition friction.',
    authorName: 'S2X Creative Studio',
    readTime: '4 min read',
    published: true,
    publishedAt: '2026-04-12',
  },
];

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What services does S2X Media provide?',
    answer:
      'S2X Media is a full-service digital marketing and e-commerce growth agency offering Performance Marketing (Meta, Google, YouTube, TikTok), Shopify & E-Commerce Development, Branding & Creative Design, Social Media Management, SEO & Search Visibility, and AI Search & Emerging Marketing Strategy (AEO & GEO).',
    order: 1,
    published: true,
  },
  {
    id: 'faq-2',
    question: 'Do you manage Meta Ads?',
    answer:
      'Yes. We manage full-funnel Facebook and Instagram advertising—covering campaign architecture, audience & creative testing, Conversion API / Pixel setup, retargeting, and ongoing ROAS optimization.',
    order: 2,
    published: true,
  },
  {
    id: 'faq-3',
    question: 'Do you provide Google Ads services?',
    answer:
      'Yes. Our Google Ads practice covers Search, Display, Performance Max, YouTube Ads, Google Analytics (GA4) and Google Tag Manager attribution, and ongoing bid/keyword optimization.',
    order: 3,
    published: true,
  },
  {
    id: 'faq-4',
    question: 'Do you build Shopify stores?',
    answer:
      'Yes. We handle Shopify store setup, custom theme design and customization, product page optimization, conversion rate optimization (CRO), and store speed performance.',
    order: 4,
    published: true,
  },
  {
    id: 'faq-5',
    question: 'Do you provide SEO and AI search optimization?',
    answer:
      'Yes. We deliver technical, on-page, off-page, local, and e-commerce SEO alongside AEO (Answer Engine Optimization) and GEO (Generative Engine Optimization) strategy. We clearly distinguish live search capabilities from emerging AI advertising research.',
    order: 5,
    published: true,
  },
  {
    id: 'faq-6',
    question: 'How do you manage advertising campaigns?',
    answer:
      'We follow a five-step partnership model—Discover, Strategize, Create, Launch, and Optimize—combining verified conversion tracking, disciplined creative sprints, and transparent performance reporting.',
    order: 6,
    published: true,
  },
  {
    id: 'faq-7',
    question: 'Do you work with new businesses?',
    answer:
      'Yes. We partner with both early-stage startups launching their first digital presence and established brands scaling multi-channel acquisition.',
    order: 7,
    published: true,
  },
  {
    id: 'faq-8',
    question: 'How can I get a quotation?',
    answer:
      'You can submit your requirements through our project inquiry form on the Contact section or reach us directly on WhatsApp (+923183137226) for a tailored proposal.',
    order: 8,
    published: true,
  },
  {
    id: 'faq-9',
    question: 'How can I start a project?',
    answer:
      'Click "Get Started" or fill out the inquiry form with your business details, target services, and budget range. We review every brief and respond promptly to schedule an initial discovery consultation.',
    order: 9,
    published: true,
  },
];

export const DEFAULT_SOCIAL_LINKS: SocialLink[] = [
  { id: 'soc-whatsapp', platform: 'WhatsApp', url: 'https://wa.me/923183137226', iconName: 'MessageCircle', order: 1, enabled: true },
  { id: 'soc-instagram', platform: 'Instagram', url: 'https://instagram.com', iconName: 'Instagram', order: 2, enabled: true },
  { id: 'soc-facebook', platform: 'Facebook', url: 'https://facebook.com', iconName: 'Facebook', order: 3, enabled: true },
  { id: 'soc-linkedin', platform: 'LinkedIn', url: 'https://linkedin.com', iconName: 'Linkedin', order: 4, enabled: true },
  { id: 'soc-tiktok', platform: 'TikTok', url: 'https://tiktok.com', iconName: 'Music2', order: 5, enabled: true },
  { id: 'soc-youtube', platform: 'YouTube', url: 'https://youtube.com', iconName: 'Youtube', order: 6, enabled: true },
  { id: 'soc-x', platform: 'X', url: 'https://x.com', iconName: 'Twitter', order: 7, enabled: true },
  { id: 'soc-pinterest', platform: 'Pinterest', url: 'https://pinterest.com', iconName: 'Bookmark', order: 8, enabled: false },
];

export const DEFAULT_CMS_BUNDLE: CmsBundle = {
  settings: DEFAULT_SITE_SETTINGS,
  navigation: DEFAULT_NAVIGATION,
  sections: DEFAULT_SECTIONS,
  serviceCategories: DEFAULT_SERVICE_CATEGORIES,
  services: DEFAULT_SERVICES,
  portfolio: DEFAULT_PORTFOLIO,
  brands: [],
  statistics: DEFAULT_STATISTICS,
  industries: DEFAULT_INDUSTRIES,
  testimonials: DEFAULT_TESTIMONIALS,
  offers: DEFAULT_OFFERS,
  blogs: DEFAULT_BLOGS,
  blogCategories: DEFAULT_BLOG_CATEGORIES,
  faqs: DEFAULT_FAQS,
  socialLinks: DEFAULT_SOCIAL_LINKS,
};
