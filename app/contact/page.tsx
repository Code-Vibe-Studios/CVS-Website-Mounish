import type { Metadata } from "next";
import { ProjectForm } from "@/components/project-form";
import { SiteShell } from "@/components/site-shell";
import { getContent } from "@/lib/store";
import { whatsappLink } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContent();
  const seo = content.seo.pages.contact;
  return { title: seo.title, description: seo.description, keywords: seo.keywords, openGraph: seo.ogImage ? { images: [seo.ogImage] } : undefined };
}

export default async function ContactPage() {
  const content = await getContent();
  const { settings, pages, home } = content;
  const whatsapp = whatsappLink(settings.whatsappNumber, home.hero.primaryCtaMessage);
  return <SiteShell><section className="section page-hero two-column"><div><p className="eyebrow">{pages.contact.eyebrow}</p><h1>{pages.contact.title}</h1><p className="lead">{pages.contact.description}</p><a className="button" href={whatsapp} target="_blank" rel="noreferrer">{pages.contact.whatsappLabel}</a><div className="contact-details"><strong>{settings.location}</strong><span>{settings.serviceArea}</span><a href={`mailto:${settings.email}`}>{settings.email}</a><a href={`tel:${settings.phone}`}>{settings.phone}</a></div></div><div className="form-card"><h2>{home.cta.formTitle}</h2><ProjectForm /></div></section></SiteShell>;
}
