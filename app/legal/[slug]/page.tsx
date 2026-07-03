import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/site-shell";
import { legalSlugs, type LegalSlug } from "@/lib/content";
import { getContent } from "@/lib/store";

export const dynamic = "force-dynamic";
export function generateStaticParams() { return legalSlugs.map((slug) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!legalSlugs.includes(slug as LegalSlug)) return {};
  const content = await getContent();
  const page = content.legal[slug as LegalSlug];
  return { title: page.title, description: page.intro };
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!legalSlugs.includes(slug as LegalSlug)) notFound();
  const content = await getContent();
  const policy = content.legal[slug as LegalSlug];
  const contactAddress = content.settings.email;
  return <SiteShell><article className="section legal-page"><p className="eyebrow">Legal</p><h1>{policy.title}</h1><p className="lead">{policy.intro}</p><div className="legal-copy"><h2>Company information</h2><p>The legal entity for this website is {content.settings.legalName}.</p><h2>{policy.title}</h2><p className="legal-body">{policy.body}</p><h2>Contact</h2><p>For policy questions, contact <a href={`mailto:${contactAddress}`}>{contactAddress}</a>.</p></div></article></SiteShell>;
}
