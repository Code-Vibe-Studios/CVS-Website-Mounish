import { ProjectForm } from "@/components/project-form";
import { Reveal } from "@/components/reveal";
import { SiteShell } from "@/components/site-shell";
import { site, whatsappLink } from "@/lib/site";

export default function HomePage() {
  return (
    <SiteShell>
      <section className="hero section">
        <div className="hero__copy">
          <p className="eyebrow">We design, build & scale</p>
          <h1>{site.hero}</h1>
          <p className="lead">{site.description}</p>
          <div className="hero__actions"><a className="button" href={whatsappLink()} target="_blank" rel="noreferrer">Chat on WhatsApp</a><a className="button button--ghost" href="#start-project">Start a project</a></div>
        </div>
        <div className="hero__art"><div className="signal-art" aria-label="Abstract technology artwork"><span /><i /><b /><em /><strong /><small /></div></div>
      </section>

      <Reveal direction="left"><section className="featured-strip section section--slim"><div><p className="eyebrow">One featured project</p><h2>Tip My Trip</h2></div><p>Mobile application for Araa, Australia</p><a href="#case-study">View case study →</a></section></Reveal>

      <Reveal><section className="section" id="services"><p className="eyebrow">Capabilities</p><h2>Technology built around your business, not a template.</h2><p className="section-copy">From polished digital experiences to reliable delivery teams, choose the capability that moves your business forward.</p><div className="service-grid">{site.services.map((service, index) => <article className="card service-card" key={service.title}><span className="card-number">0{index + 1}</span><h3>{service.title}</h3><p>{service.copy}</p><a href="#start-project">Explore capability →</a></article>)}</div></section></Reveal>

      <Reveal><section className="section section--tint"><div className="two-column"><div><p className="eyebrow">Why Code Vibe Studios</p><h2>A partner that stays invested beyond launch.</h2><p className="section-copy">We combine product thinking, clear communication, and practical delivery for a relationship built to last.</p></div><div className="value-grid">{site.differentiators.map(([title, copy]) => <article className="card value-card" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section></Reveal>

      <Reveal><section className="section"><p className="eyebrow">How we work</p><h2>A clear path from discovery to dependable support.</h2><p className="section-copy">Every engagement is structured for clarity, quality, and a launch you can confidently build on.</p><ol className="process">{site.process.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step}</strong></li>)}</ol></section></Reveal>

      <Reveal direction="right"><section className="section" id="case-study"><article className="case-study"><div><p className="eyebrow">Featured case study</p><h2>Tip My Trip</h2><p className="section-copy">A cost-conscious mobile app delivery for Araa, Australia.</p><p>Built with minimal reliance on external APIs and sources to keep delivery practical and affordable.</p><a className="button" href="https://play.google.com/store/apps/details?id=com.tipmyticket.tmt&pcampaignid=web_share" target="_blank" rel="noreferrer">View on Google Play</a></div><div className="phone-mockup"><div><b>Tip My Trip</b><span /><span /><p>Plan your next experience.</p></div></div></article></section></Reveal>

      <Reveal><section className="section"><p className="eyebrow">Full-service delivery</p><h2>More ways we can support your next move.</h2><p className="section-copy">All capabilities are available through one accountable studio partner.</p><div className="tag-list">{site.serviceTags.map((tag) => <span key={tag}>{tag}</span>)}</div></section></Reveal>

      <Reveal direction="up"><section className="section section--cta" id="start-project"><div><p className="eyebrow">Start a project</p><h2>Tell us what you are building.</h2><p className="section-copy">Share a few details and we will respond with the right next step.</p><a className="button" href={whatsappLink()} target="_blank" rel="noreferrer">Chat on WhatsApp</a><p className="small-note">Or send a project brief</p></div><div className="form-card"><h3>Start a project</h3><ProjectForm compact /></div></section></Reveal>
    </SiteShell>
  );
}
