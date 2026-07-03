export const site = {
  name: "Code Vibe Studios",
  legalName: "Nisham Code Vibe Studios Pvt Ltd",
  description:
    "Global technology delivery for startups, agencies, and ambitious teams that need quality, clarity, and a long-term partner.",
  email: "info@codevibestudios.com",
  phone: "+91 89044 19595",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "918904419595",
  location: "Hyderabad, India",
  hero: "From idea to launch: websites, apps, AI, and IT services.",
  primaryCta: "Chat on WhatsApp",
  services: [
    { title: "Custom websites", copy: "High-performing websites, ecommerce, portals, and bespoke web products designed around your goals." },
    { title: "Mobile applications", copy: "Native and cross-platform products for iOS, Android, and the platforms your customers use." },
    { title: "AI solutions", copy: "Practical AI automation, assistants, data workflows, and product capabilities with measurable value." },
  ],
  serviceTags: [
    "UI/UX design", "Custom software", "Cloud & DevOps", "Digital marketing", "SEO", "E-commerce",
    "SaaS products", "API integrations", "Maintenance & AMC", "Security audits", "Analytics & dashboards",
    "QA & testing", "CRM / ERP", "Dedicated teams", "Branding & creative", "Chatbots & WhatsApp",
    "Digital transformation",
  ],
  differentiators: [
    ["Quality without shortcuts", "Thoughtful design and dependable engineering."],
    ["Clear communication", "Simple, proactive updates throughout the work."],
    ["Affordable by design", "The right solution for your scope and budget."],
    ["End-to-end delivery", "From the first idea to post-launch support."],
    ["Long-term partnership", "A team that grows with your needs."],
  ],
  process: ["Discovery", "Strategy", "Design", "Development", "Testing", "Launch", "Ongoing support"],
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/contact", label: "Contact" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/careers", label: "Careers" },
];

export function whatsappLink(message = "Hi Code Vibe Studios, I’m interested in discussing a project.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
