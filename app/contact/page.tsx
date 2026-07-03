import { ProjectForm } from "@/components/project-form";
import { SiteShell } from "@/components/site-shell";
import { site, whatsappLink } from "@/lib/site";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return <SiteShell><section className="section page-hero two-column"><div><p className="eyebrow">Contact</p><h1>Let’s talk about what comes next.</h1><p className="lead">Tell us what you need. We will respond with the next best step for your project.</p><a className="button" href={whatsappLink()} target="_blank" rel="noreferrer">Chat on WhatsApp</a><div className="contact-details"><strong>{site.location}</strong><span>Serving clients worldwide</span><a href={`mailto:${site.email}`}>{site.email}</a><a href={`tel:+918904419595`}>{site.phone}</a></div></div><div className="form-card"><h2>Start a project</h2><ProjectForm /></div></section></SiteShell>;
}
