import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { SiteShell } from "@/components/site-shell";
import { getContent } from "@/lib/store";

export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> { const content = await getContent(); const seo = content.seo.pages.testimonials; return { title: seo.title, description: seo.description, keywords: seo.keywords, openGraph: seo.ogImage ? { images: [seo.ogImage] } : undefined }; }

export default async function TestimonialsPage() {
  const content = await getContent();
  const { testimonials, pages } = content;
  const published = testimonials.filter((item) => item.active);
  return <SiteShell><section className="section page-hero"><p className="eyebrow">{pages.testimonials.eyebrow}</p><h1>{pages.testimonials.title}</h1><p className="lead">{pages.testimonials.description}</p>{published.length ? <Reveal><div className="testimonial-grid">{published.map((item) => <article className="card testimonial-placeholder" key={item.id}>{item.avatar && <img className="testimonial-avatar" src={item.avatar} alt={`${item.name} avatar`} />}<p className="eyebrow">Client testimonial</p><blockquote>“{item.quote}”</blockquote><footer>{item.name}{item.role ? ` · ${item.role}` : ""}{item.company ? `, ${item.company}` : ""}</footer></article>)}</div></Reveal> : <div className="empty-state"><p>{pages.testimonials.emptyMessage}</p></div>}</section></SiteShell>;
}
