export const legalSlugs = ["privacy-policy", "terms-and-conditions", "cookie-policy", "refund-cancellation-policy"] as const;
export type LegalSlug = (typeof legalSlugs)[number];

export type PageSeo = { title: string; description: string; keywords: string; ogImage: string };
export type Service = { id: string; title: string; copy: string; ctaLabel: string; enabled: boolean };
export type Differentiator = { id: string; title: string; copy: string; enabled: boolean };
export type CaseStudy = { id: string; title: string; eyebrow: string; subtitle: string; summary: string; externalUrl: string; ctaLabel: string; image: string; active: boolean; featured: boolean };
export type Testimonial = { id: string; quote: string; name: string; role: string; company: string; avatar: string; active: boolean };
export type Job = { id: string; title: string; location: string; employmentType: string; summary: string; applyEmail: string; active: boolean };
export type LegalPage = { title: string; intro: string; body: string };

export type ContentState = {
  settings: {
    companyName: string;
    legalName: string;
    email: string;
    billingEmail: string;
    phone: string;
    whatsappNumber: string;
    location: string;
    serviceArea: string;
    footerDescription: string;
    linkedin: string;
    instagram: string;
    youtube: string;
  };
  pages: {
    contact: { eyebrow: string; title: string; description: string; whatsappLabel: string };
    testimonials: { eyebrow: string; title: string; description: string; emptyMessage: string };
    careers: { eyebrow: string; title: string; description: string; emptyMessage: string };
  };
  home: {
    hero: { eyebrow: string; headline: string; description: string; primaryCtaLabel: string; primaryCtaMessage: string; secondaryCtaLabel: string };
    featuredStrip: { eyebrow: string; title: string; copy: string; linkLabel: string };
    services: { eyebrow: string; title: string; description: string };
    why: { eyebrow: string; title: string; description: string };
    process: { eyebrow: string; title: string; description: string; steps: string[] };
    cases: { eyebrow: string };
    delivery: { eyebrow: string; title: string; description: string; tags: string[] };
    cta: { eyebrow: string; title: string; description: string; whatsappLabel: string; note: string; formTitle: string };
  };
  services: Service[];
  differentiators: Differentiator[];
  caseStudies: CaseStudy[];
  testimonials: Testimonial[];
  jobs: Job[];
  seo: { default: PageSeo; pages: { home: PageSeo; contact: PageSeo; testimonials: PageSeo; careers: PageSeo } };
  legal: Record<LegalSlug, LegalPage>;
};

export const defaultContent: ContentState = {
  settings: {
    companyName: "Code Vibe Studios", legalName: "Nisham Code Vibe Studios Pvt Ltd", email: "info@codevibestudios.com", billingEmail: "billing@codevibestudios.com", phone: "+91 89044 19595", whatsappNumber: "918904419595", location: "Hyderabad, India", serviceArea: "Serving clients worldwide", footerDescription: "Quality digital products, dependable delivery, and long-term technology partnership for clients worldwide.", linkedin: "", instagram: "", youtube: "",
  },
  pages: {
    contact: { eyebrow: "Contact", title: "Let’s talk about what comes next.", description: "Tell us what you need. We will respond with the next best step for your project.", whatsappLabel: "Chat on WhatsApp" },
    testimonials: { eyebrow: "Testimonials", title: "Trusted partnerships start with good work.", description: "Client feedback from Code Vibe Studios partnerships.", emptyMessage: "Approved client feedback will appear here as the Code Vibe Studios portfolio grows." },
    careers: { eyebrow: "Careers", title: "Build work that matters.", description: "We are building a studio for people who care about craft, ownership, and long-term client impact.", emptyMessage: "No suitable opening today? Keep an eye on this page as the studio grows." },
  },
  home: {
    hero: { eyebrow: "We design, build & scale", headline: "From idea to launch: websites, apps, AI, and IT services.", description: "Global technology delivery for startups, agencies, and ambitious teams that need quality, clarity, and a long-term partner.", primaryCtaLabel: "Chat on WhatsApp", primaryCtaMessage: "Hi Code Vibe Studios, I’m interested in discussing a project.", secondaryCtaLabel: "Start a project" },
    featuredStrip: { eyebrow: "One featured project", title: "Tip My Trip", copy: "Mobile application for Araa, Australia", linkLabel: "View case study →" },
    services: { eyebrow: "Capabilities", title: "Technology built around your business, not a template.", description: "From polished digital experiences to reliable delivery teams, choose the capability that moves your business forward." },
    why: { eyebrow: "Why Code Vibe Studios", title: "A partner that stays invested beyond launch.", description: "We combine product thinking, clear communication, and practical delivery for a relationship built to last." },
    process: { eyebrow: "How we work", title: "A clear path from discovery to dependable support.", description: "Every engagement is structured for clarity, quality, and a launch you can confidently build on.", steps: ["Discovery", "Strategy", "Design", "Development", "Testing", "Launch", "Ongoing support"] },
    cases: { eyebrow: "Featured case study" },
    delivery: { eyebrow: "Full-service delivery", title: "More ways we can support your next move.", description: "All capabilities are available through one accountable studio partner.", tags: ["UI/UX design", "Custom software", "Cloud & DevOps", "Digital marketing", "SEO", "E-commerce", "SaaS products", "API integrations", "Maintenance & AMC", "Security audits", "Analytics & dashboards", "QA & testing", "CRM / ERP", "Dedicated teams", "Branding & creative", "Chatbots & WhatsApp", "Digital transformation"] },
    cta: { eyebrow: "Start a project", title: "Tell us what you are building.", description: "Share a few details and we will respond with the right next step.", whatsappLabel: "Chat on WhatsApp", note: "Or send a project brief", formTitle: "Start a project" },
  },
  services: [
    { id: "service-websites", title: "Custom websites", copy: "High-performing websites, ecommerce, portals, and bespoke web products designed around your goals.", ctaLabel: "Explore capability →", enabled: true },
    { id: "service-mobile", title: "Mobile applications", copy: "Native and cross-platform products for iOS, Android, and the platforms your customers use.", ctaLabel: "Explore capability →", enabled: true },
    { id: "service-ai", title: "AI solutions", copy: "Practical AI automation, assistants, data workflows, and product capabilities with measurable value.", ctaLabel: "Explore capability →", enabled: true },
  ],
  differentiators: [
    { id: "quality", title: "Quality without shortcuts", copy: "Thoughtful design and dependable engineering.", enabled: true },
    { id: "communication", title: "Clear communication", copy: "Simple, proactive updates throughout the work.", enabled: true },
    { id: "affordability", title: "Affordable by design", copy: "The right solution for your scope and budget.", enabled: true },
    { id: "delivery", title: "End-to-end delivery", copy: "From the first idea to post-launch support.", enabled: true },
    { id: "partnership", title: "Long-term partnership", copy: "A team that grows with your needs.", enabled: true },
  ],
  caseStudies: [
    { id: "tip-my-trip", title: "Tip My Trip", eyebrow: "Featured case study", subtitle: "A cost-conscious mobile app delivery for Araa, Australia.", summary: "Built with minimal reliance on external APIs and sources to keep delivery practical and affordable.", externalUrl: "https://play.google.com/store/apps/details?id=com.tipmyticket.tmt&pcampaignid=web_share", ctaLabel: "View on Google Play", image: "", active: true, featured: true },
  ],
  testimonials: [],
  jobs: [],
  seo: {
    default: { title: "Code Vibe Studios", description: "Websites, mobile applications, AI solutions, and IT services for clients worldwide.", keywords: "website development company Hyderabad, mobile app development India, AI solutions company, IT services company, web development agency Australia", ogImage: "" },
    pages: {
      home: { title: "Websites, apps, AI & IT services", description: "Code Vibe Studios delivers websites, mobile applications, AI solutions, and practical IT services for clients worldwide.", keywords: "website development company Hyderabad, mobile app development India, AI solutions company", ogImage: "" },
      contact: { title: "Contact", description: "Start a project with Code Vibe Studios.", keywords: "contact web development company Hyderabad", ogImage: "" },
      testimonials: { title: "Testimonials", description: "Client feedback for Code Vibe Studios.", keywords: "Code Vibe Studios testimonials", ogImage: "" },
      careers: { title: "Careers", description: "Career opportunities at Code Vibe Studios.", keywords: "Code Vibe Studios careers", ogImage: "" },
    },
  },
  legal: {
    "privacy-policy": { title: "Privacy Policy", intro: "This page is ready for the approved privacy-policy wording for Code Vibe Studios.", body: "Replace this content with your approved privacy policy before public launch." },
    "terms-and-conditions": { title: "Terms & Conditions", intro: "This page is ready for the approved terms and conditions for Code Vibe Studios.", body: "Replace this content with your approved terms and conditions before public launch." },
    "cookie-policy": { title: "Cookie Policy", intro: "This page is ready for the approved cookie-policy wording and consent choices.", body: "Replace this content with your approved cookie policy before public launch." },
    "refund-cancellation-policy": { title: "Refund / Cancellation Policy", intro: "This page is ready for the approved refund and cancellation-policy wording.", body: "Replace this content with your approved refund and cancellation policy before public launch." },
  },
};

function isObject(value: unknown): value is Record<string, unknown> { return typeof value === "object" && value !== null && !Array.isArray(value); }
function mergeDefaults<T>(base: T, value: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(value) ? value : base) as T;
  if (isObject(base)) {
    const output: Record<string, unknown> = {};
    const source = isObject(value) ? value : {};
    for (const [key, baseValue] of Object.entries(base)) output[key] = mergeDefaults(baseValue, source[key]);
    return output as T;
  }
  return (typeof value === typeof base ? value : base) as T;
}

export function cloneDefaultContent() { return structuredClone(defaultContent); }
export function normalizeContent(value: unknown): ContentState { return mergeDefaults(cloneDefaultContent(), value); }
