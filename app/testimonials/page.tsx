import { SiteShell } from "@/components/site-shell";

export const metadata = { title: "Testimonials" };

export default function TestimonialsPage() {
  return <SiteShell><section className="section page-hero"><p className="eyebrow">Testimonials</p><h1>Trusted partnerships start with good work.</h1><p className="lead">Approved client feedback will appear here as the Code Vibe Studios portfolio grows.</p><div className="testimonial-grid">{[1, 2, 3].map((item) => <article className="card testimonial-placeholder" key={item}><p className="eyebrow">Client testimonial</p><blockquote>“Approved client feedback will appear here.”</blockquote><footer>Client name · Company</footer></article>)}</div><p className="small-note">Testimonials are managed from the owner dashboard and remain hidden until they are approved.</p></section></SiteShell>;
}
