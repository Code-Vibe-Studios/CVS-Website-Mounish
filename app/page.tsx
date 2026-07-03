import type { Metadata } from "next";
import { HeroHeadline } from "@/components/hero-headline";
import { ProductHeroVisual } from "@/components/product-hero";
import { ProjectForm } from "@/components/project-form";
import { Reveal } from "@/components/reveal";
import { SiteShell } from "@/components/site-shell";
import { getContent } from "@/lib/store";
import { safeExternalUrl, whatsappLink } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContent();
  const seo = content.seo.pages.home;
  return { title: seo.title, description: seo.description, keywords: seo.keywords, openGraph: seo.ogImage ? { images: [seo.ogImage] } : undefined };
}

export default async function HomePage() {
  const content = await getContent();
  const { home, settings } = content;
  const services = content.services.filter((item) => item.enabled);
  const differentiators = content.differentiators.filter((item) => item.enabled);
  const featured = content.caseStudies.find((item) => item.active && item.featured) ?? content.caseStudies.find((item) => item.active);
  const whatsapp = whatsappLink(settings.whatsappNumber, home.hero.primaryCtaMessage);
  const projectUrl = featured ? safeExternalUrl(featured.externalUrl) : "";

  return <SiteShell>
    <section className="hero section"><div className="hero__copy"><p className="eyebrow">{home.hero.eyebrow}</p><HeroHeadline value={home.hero.headline} /><p className="lead">{home.hero.description}</p><div className="hero__actions"><a className="button" href={whatsapp} target="_blank" rel="noreferrer">{home.hero.primaryCtaLabel}</a><a className="button button--ghost" href="#start-project">{home.hero.secondaryCtaLabel}</a></div></div><div className="hero__art"><ProductHeroVisual /></div></section>
    {featured && <Reveal direction="left"><section className="featured-strip section section--slim"><div><p className="eyebrow">{home.featuredStrip.eyebrow}</p><h2>{home.featuredStrip.title}</h2></div><p>{home.featuredStrip.copy}</p><a href="#case-study">{home.featuredStrip.linkLabel}</a></section></Reveal>}
    <Reveal><section className="section" id="services"><p className="eyebrow">{home.services.eyebrow}</p><h2>{home.services.title}</h2><p className="section-copy">{home.services.description}</p><div className="service-grid">{services.map((service, index) => <article className="card service-card" key={service.id}><span className="card-number">{String(index + 1).padStart(2, "0")}</span><h3>{service.title}</h3><p>{service.copy}</p><a href="#start-project">{service.ctaLabel}</a></article>)}</div></section></Reveal>
    <Reveal><section className="section section--tint"><div className="two-column"><div><p className="eyebrow">{home.why.eyebrow}</p><h2>{home.why.title}</h2><p className="section-copy">{home.why.description}</p></div><div className="value-grid">{differentiators.map((item) => <article className="card value-card" key={item.id}><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div></div></section></Reveal>
    <Reveal><section className="section"><p className="eyebrow">{home.process.eyebrow}</p><h2>{home.process.title}</h2><p className="section-copy">{home.process.description}</p><ol className="process">{home.process.steps.map((step, index) => <li key={`${step}-${index}`}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step}</strong></li>)}</ol></section></Reveal>
    {featured && <Reveal direction="right"><section className="section" id="case-study"><article className="case-study"><div><p className="eyebrow">{featured.eyebrow || home.cases.eyebrow}</p><h2>{featured.title}</h2><p className="section-copy">{featured.subtitle}</p><p>{featured.summary}</p>{projectUrl && <a className="button" href={projectUrl} target="_blank" rel="noreferrer">{featured.ctaLabel}</a>}</div>{featured.image ? <div className="case-image"><img src={featured.image} alt={`${featured.title} project`} /></div> : <div className="phone-mockup"><div><b>{featured.title}</b><span /><span /><p>{featured.subtitle}</p></div></div>}</article></section></Reveal>}
    <Reveal><section className="section"><p className="eyebrow">{home.delivery.eyebrow}</p><h2>{home.delivery.title}</h2><p className="section-copy">{home.delivery.description}</p><div className="tag-list">{home.delivery.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></section></Reveal>
    <Reveal direction="up"><section className="section section--cta" id="start-project"><div><p className="eyebrow">{home.cta.eyebrow}</p><h2>{home.cta.title}</h2><p className="section-copy">{home.cta.description}</p><a className="button" href={whatsapp} target="_blank" rel="noreferrer">{home.cta.whatsappLabel}</a><p className="small-note">{home.cta.note}</p></div><div className="form-card"><h3>{home.cta.formTitle}</h3><ProjectForm compact /></div></section></Reveal>
  </SiteShell>;
}
