import { notFound } from "next/navigation";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/lib/site";

const policies: Record<string, { title: string; intro: string }> = {
  "privacy-policy": { title: "Privacy Policy", intro: "This page is ready for the approved privacy-policy wording for Code Vibe Studios." },
  "terms-and-conditions": { title: "Terms & Conditions", intro: "This page is ready for the approved terms and conditions for Code Vibe Studios." },
  "cookie-policy": { title: "Cookie Policy", intro: "This page is ready for the approved cookie-policy wording and consent choices." },
  "refund-cancellation-policy": { title: "Refund / Cancellation Policy", intro: "This page is ready for the approved refund and cancellation-policy wording." },
};

export function generateStaticParams() { return Object.keys(policies).map((slug) => ({ slug })); }

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const policy = policies[slug];
  if (!policy) notFound();
  return <SiteShell><article className="section legal-page"><p className="eyebrow">Legal</p><h1>{policy.title}</h1><p className="lead">{policy.intro}</p><div className="legal-copy"><h2>Company information</h2><p>The legal entity for this website is {site.legalName}. Please replace this placeholder copy with your approved policy text before public launch.</p><h2>Contact</h2><p>For policy questions, contact <a href={`mailto:${site.email}`}>{site.email}</a>.</p></div></article></SiteShell>;
}
