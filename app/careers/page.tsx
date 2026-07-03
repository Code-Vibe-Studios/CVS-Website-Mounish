import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { SiteShell } from "@/components/site-shell";
import { getContent } from "@/lib/store";

export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> { const content = await getContent(); const seo = content.seo.pages.careers; return { title: seo.title, description: seo.description, keywords: seo.keywords, openGraph: seo.ogImage ? { images: [seo.ogImage] } : undefined }; }

export default async function CareersPage() {
  const content = await getContent();
  const { jobs, pages, settings } = content;
  const openings = jobs.filter((job) => job.active);
  return <SiteShell><section className="section page-hero"><p className="eyebrow">{pages.careers.eyebrow}</p><div className="two-column"><div><h1>{pages.careers.title}</h1></div><p className="lead">{pages.careers.description}</p></div>{openings.length ? <Reveal><div className="job-list">{openings.map((job) => <article className="job-card" key={job.id}><div><h2>{job.title}</h2><p>{job.location} · {job.employmentType}</p><small>{job.summary}</small></div><a className="button button--ghost" href={`mailto:${job.applyEmail || settings.email}?subject=${encodeURIComponent(`Application — ${job.title}`)}`}>Apply by email</a></article>)}</div></Reveal> : <div className="empty-state"><p>{pages.careers.emptyMessage}</p><a href={`mailto:${settings.email}?subject=Career application`}>Send a general application to {settings.email}</a></div>}</section></SiteShell>;
}
