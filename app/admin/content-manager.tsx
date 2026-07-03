"use client";

import { useEffect, useMemo, useState, type ChangeEvent } from "react";
import { legalSlugs, type CaseStudy, type ContentState, type Differentiator, type Job, type LegalSlug, type PageSeo, type Service, type Testimonial } from "@/lib/content";

type Section = "brand" | "home" | "services" | "cases" | "testimonials" | "careers" | "seo" | "legal";
const labels: Record<Section, string> = { brand: "Brand & contact", home: "Homepage", services: "Services", cases: "Case studies", testimonials: "Testimonials", careers: "Careers", seo: "SEO", legal: "Legal" };
const uid = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`);

export function ContentManager() {
  const [content, setContent] = useState<ContentState | null>(null);
  const [section, setSection] = useState<Section>("brand");
  const [selectedLegal, setSelectedLegal] = useState<LegalSlug>("privacy-policy");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    void (async () => {
      const response = await fetch("/api/admin/content");
      if (!response.ok) { setNotice("Unable to load website content."); return; }
      setContent(await response.json());
    })();
  }, []);

  const update = (mutate: (draft: ContentState) => void) => {
    setContent((current) => {
      if (!current) return current;
      const draft = structuredClone(current);
      mutate(draft);
      return draft;
    });
  };

  async function save() {
    if (!content) return;
    setSaving(true);
    setNotice("");
    const response = await fetch("/api/admin/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ content }) });
    setSaving(false);
    if (!response.ok) { setNotice("Changes could not be saved. Please try again."); return; }
    setContent(await response.json());
    setNotice("Saved. Refresh the public website to see the latest content.");
  }

  if (!content) return <section className="admin-panel"><p className="admin-muted">Loading content manager…</p></section>;

  return <section className="cms">
    <div className="cms-tabs" aria-label="Content manager sections">{(Object.keys(labels) as Section[]).map((item) => <button key={item} className={section === item ? "active" : ""} onClick={() => setSection(item)}>{labels[item]}</button>)}</div>
    {section === "brand" && <BrandEditor content={content} update={update} />}
    {section === "home" && <HomeEditor content={content} update={update} />}
    {section === "services" && <ServicesEditor content={content} update={update} />}
    {section === "cases" && <CasesEditor content={content} update={update} />}
    {section === "testimonials" && <TestimonialsEditor content={content} update={update} />}
    {section === "careers" && <CareersEditor content={content} update={update} />}
    {section === "seo" && <SeoEditor content={content} update={update} />}
    {section === "legal" && <LegalEditor content={content} update={update} selected={selectedLegal} setSelected={setSelectedLegal} />}
    <div className="cms-savebar"><p>{notice || "Edits remain in this screen until you save."}</p><button className="button" disabled={saving} onClick={() => void save()}>{saving ? "Saving…" : "Save all changes"}</button></div>
  </section>;
}

type EditorProps = { content: ContentState; update: (mutate: (draft: ContentState) => void) => void };

function BrandEditor({ content, update }: EditorProps) {
  return <EditorPanel title="Brand, contact & social details" description="These details feed the navigation, footer, contact page, links, and WhatsApp actions.">
    <div className="editor-grid">
      <Field label="Public company name" value={content.settings.companyName} onChange={(value) => update((draft) => { draft.settings.companyName = value; })} />
      <Field label="Legal company name" value={content.settings.legalName} onChange={(value) => update((draft) => { draft.settings.legalName = value; })} />
      <Field label="Main email" value={content.settings.email} onChange={(value) => update((draft) => { draft.settings.email = value; })} type="email" />
      <Field label="Billing email" value={content.settings.billingEmail} onChange={(value) => update((draft) => { draft.settings.billingEmail = value; })} type="email" />
      <Field label="Phone displayed on the site" value={content.settings.phone} onChange={(value) => update((draft) => { draft.settings.phone = value; })} />
      <Field label="WhatsApp number (country code, digits only)" value={content.settings.whatsappNumber} onChange={(value) => update((draft) => { draft.settings.whatsappNumber = value.replace(/\D/g, ""); })} />
      <Field label="Location" value={content.settings.location} onChange={(value) => update((draft) => { draft.settings.location = value; })} />
      <Field label="Service-area line" value={content.settings.serviceArea} onChange={(value) => update((draft) => { draft.settings.serviceArea = value; })} />
    </div>
    <Field label="Footer description" value={content.settings.footerDescription} onChange={(value) => update((draft) => { draft.settings.footerDescription = value; })} multiline />
    <h3 className="editor-subtitle">Social links</h3><div className="editor-grid"><Field label="LinkedIn URL" value={content.settings.linkedin} onChange={(value) => update((draft) => { draft.settings.linkedin = value; })} type="url" /><Field label="Instagram URL" value={content.settings.instagram} onChange={(value) => update((draft) => { draft.settings.instagram = value; })} type="url" /><Field label="YouTube URL" value={content.settings.youtube} onChange={(value) => update((draft) => { draft.settings.youtube = value; })} type="url" /></div>
    <h3 className="editor-subtitle">Contact page copy</h3><div className="editor-grid"><Field label="Eyebrow" value={content.pages.contact.eyebrow} onChange={(value) => update((draft) => { draft.pages.contact.eyebrow = value; })} /><Field label="WhatsApp button label" value={content.pages.contact.whatsappLabel} onChange={(value) => update((draft) => { draft.pages.contact.whatsappLabel = value; })} /><Field label="Page title" value={content.pages.contact.title} onChange={(value) => update((draft) => { draft.pages.contact.title = value; })} /><Field label="Description" value={content.pages.contact.description} onChange={(value) => update((draft) => { draft.pages.contact.description = value; })} multiline /></div>
  </EditorPanel>;
}

function HomeEditor({ content, update }: EditorProps) {
  const h = content.home;
  return <><EditorPanel title="Homepage hero" description="The first message, conversion CTA, and WhatsApp prefilled message."><div className="editor-grid"><Field label="Eyebrow" value={h.hero.eyebrow} onChange={(value) => update((draft) => { draft.home.hero.eyebrow = value; })} /><Field label="Primary button label" value={h.hero.primaryCtaLabel} onChange={(value) => update((draft) => { draft.home.hero.primaryCtaLabel = value; })} /><Field label="Headline" value={h.hero.headline} onChange={(value) => update((draft) => { draft.home.hero.headline = value; })} multiline /><Field label="Description" value={h.hero.description} onChange={(value) => update((draft) => { draft.home.hero.description = value; })} multiline /><Field label="Prefilled WhatsApp message" value={h.hero.primaryCtaMessage} onChange={(value) => update((draft) => { draft.home.hero.primaryCtaMessage = value; })} multiline /><Field label="Secondary CTA label" value={h.hero.secondaryCtaLabel} onChange={(value) => update((draft) => { draft.home.hero.secondaryCtaLabel = value; })} /></div></EditorPanel>
    <EditorPanel title="Homepage section copy"><CopyFields title="Featured strip" fields={h.featuredStrip} onChange={(key, value) => update((draft) => { draft.home.featuredStrip[key as keyof typeof draft.home.featuredStrip] = value; })} /><CopyFields title="Services section" fields={h.services} onChange={(key, value) => update((draft) => { draft.home.services[key as keyof typeof draft.home.services] = value; })} /><CopyFields title="Why choose us" fields={h.why} onChange={(key, value) => update((draft) => { draft.home.why[key as keyof typeof draft.home.why] = value; })} /><CopyFields title="Process section" fields={{ eyebrow: h.process.eyebrow, title: h.process.title, description: h.process.description }} onChange={(key, value) => update((draft) => { if (key === "eyebrow") draft.home.process.eyebrow = value; if (key === "title") draft.home.process.title = value; if (key === "description") draft.home.process.description = value; })} /><CopyFields title="Delivery section" fields={{ eyebrow: h.delivery.eyebrow, title: h.delivery.title, description: h.delivery.description }} onChange={(key, value) => update((draft) => { if (key === "eyebrow") draft.home.delivery.eyebrow = value; if (key === "title") draft.home.delivery.title = value; if (key === "description") draft.home.delivery.description = value; })} /><CopyFields title="Start a project section" fields={h.cta} onChange={(key, value) => update((draft) => { draft.home.cta[key as keyof typeof draft.home.cta] = value; })} /></EditorPanel>
    <EditorPanel title="Process steps & service tags" description="Use one line per item. Empty lines are ignored."><div className="editor-grid"><Field label="Process steps" value={h.process.steps.join("\n")} onChange={(value) => update((draft) => { draft.home.process.steps = lines(value); })} multiline /><Field label="Service tags" value={h.delivery.tags.join("\n")} onChange={(value) => update((draft) => { draft.home.delivery.tags = lines(value); })} multiline /></div></EditorPanel></>;
}

function ServicesEditor({ content, update }: EditorProps) {
  return <><EditorPanel title="Service cards" description="Add, remove, reorder, publish, and edit the services shown on the homepage."><ListControls onAdd={() => update((draft) => { draft.services.push({ id: uid(), title: "New service", copy: "Describe this service.", ctaLabel: "Explore capability →", enabled: true }); })} label="Add service" />{content.services.map((item, index) => <ServiceEditor key={item.id} item={item} index={index} total={content.services.length} onChange={(next) => update((draft) => { draft.services[index] = next; })} onRemove={() => update((draft) => { draft.services.splice(index, 1); })} onMove={(direction) => update((draft) => move(draft.services, index, direction))} />)}</EditorPanel>
    <EditorPanel title="Why choose us cards"><ListControls onAdd={() => update((draft) => { draft.differentiators.push({ id: uid(), title: "New differentiator", copy: "Explain why it matters.", enabled: true }); })} label="Add differentiator" />{content.differentiators.map((item, index) => <DifferentiatorEditor key={item.id} item={item} index={index} total={content.differentiators.length} onChange={(next) => update((draft) => { draft.differentiators[index] = next; })} onRemove={() => update((draft) => { draft.differentiators.splice(index, 1); })} onMove={(direction) => update((draft) => move(draft.differentiators, index, direction))} />)}</EditorPanel></>;
}

function CasesEditor({ content, update }: EditorProps) {
  return <EditorPanel title="Case studies & portfolio" description="The featured case study is shown on the homepage. You can keep additional projects ready for future portfolio pages."><ListControls onAdd={() => update((draft) => { draft.caseStudies.push({ id: uid(), eyebrow: "Case study", title: "New project", subtitle: "Short project introduction.", summary: "What was delivered and why it mattered.", externalUrl: "", ctaLabel: "Explore project", image: "", active: true, featured: false }); })} label="Add case study" />{content.caseStudies.map((item, index) => <CaseEditor key={item.id} item={item} index={index} total={content.caseStudies.length} onChange={(next) => update((draft) => { draft.caseStudies[index] = next; })} onRemove={() => update((draft) => { draft.caseStudies.splice(index, 1); })} onMove={(direction) => update((draft) => move(draft.caseStudies, index, direction))} />)}</EditorPanel>;
}

function TestimonialsEditor({ content, update }: EditorProps) {
  return <EditorPanel title="Testimonials" description="Only enabled testimonials appear on the public Testimonials page."><div className="editor-grid"><Field label="Page eyebrow" value={content.pages.testimonials.eyebrow} onChange={(value) => update((draft) => { draft.pages.testimonials.eyebrow = value; })} /><Field label="Page title" value={content.pages.testimonials.title} onChange={(value) => update((draft) => { draft.pages.testimonials.title = value; })} /><Field label="Page description" value={content.pages.testimonials.description} onChange={(value) => update((draft) => { draft.pages.testimonials.description = value; })} multiline /><Field label="Empty-state message" value={content.pages.testimonials.emptyMessage} onChange={(value) => update((draft) => { draft.pages.testimonials.emptyMessage = value; })} multiline /></div><ListControls onAdd={() => update((draft) => { draft.testimonials.push({ id: uid(), quote: "Client feedback goes here.", name: "Client name", role: "Role", company: "Company", avatar: "", active: true }); })} label="Add testimonial" />{content.testimonials.map((item, index) => <TestimonialEditor key={item.id} item={item} index={index} total={content.testimonials.length} onChange={(next) => update((draft) => { draft.testimonials[index] = next; })} onRemove={() => update((draft) => { draft.testimonials.splice(index, 1); })} onMove={(direction) => update((draft) => move(draft.testimonials, index, direction))} />)}</EditorPanel>;
}

function CareersEditor({ content, update }: EditorProps) {
  return <EditorPanel title="Careers & job openings" description="Enabled openings appear on the Careers page. Every opening can use a different application email."><div className="editor-grid"><Field label="Page eyebrow" value={content.pages.careers.eyebrow} onChange={(value) => update((draft) => { draft.pages.careers.eyebrow = value; })} /><Field label="Page title" value={content.pages.careers.title} onChange={(value) => update((draft) => { draft.pages.careers.title = value; })} /><Field label="Page description" value={content.pages.careers.description} onChange={(value) => update((draft) => { draft.pages.careers.description = value; })} multiline /><Field label="Empty-state message" value={content.pages.careers.emptyMessage} onChange={(value) => update((draft) => { draft.pages.careers.emptyMessage = value; })} multiline /></div><ListControls onAdd={() => update((draft) => { draft.jobs.push({ id: uid(), title: "New role", location: "Hyderabad / Remote", employmentType: "Full time", summary: "Describe the role and the kind of person you are looking for.", applyEmail: draft.settings.email, active: true }); })} label="Add job opening" />{content.jobs.map((item, index) => <JobEditor key={item.id} item={item} index={index} total={content.jobs.length} onChange={(next) => update((draft) => { draft.jobs[index] = next; })} onRemove={() => update((draft) => { draft.jobs.splice(index, 1); })} onMove={(direction) => update((draft) => move(draft.jobs, index, direction))} />)}</EditorPanel>;
}

function SeoEditor({ content, update }: EditorProps) {
  const pages = Object.entries(content.seo.pages) as [keyof ContentState["seo"]["pages"], PageSeo][];
  return <EditorPanel title="Search and social preview settings" description="Titles, descriptions, keywords, and social-share images are editable per public page. Uploads are stored on your VPS."><SeoFields title="Website default" value={content.seo.default} onChange={(next) => update((draft) => { draft.seo.default = next; })} />{pages.map(([slug, value]) => <SeoFields key={slug} title={`${slug[0].toUpperCase()}${slug.slice(1)} page`} value={value} onChange={(next) => update((draft) => { draft.seo.pages[slug] = next; })} />)}</EditorPanel>;
}

function LegalEditor({ content, update, selected, setSelected }: EditorProps & { selected: LegalSlug; setSelected: (slug: LegalSlug) => void }) {
  const page = content.legal[selected];
  return <EditorPanel title="Legal pages" description="Update this content with your approved legal wording before launch."><label className="field"><span>Legal page</span><select value={selected} onChange={(event) => setSelected(event.target.value as LegalSlug)}>{legalSlugs.map((slug) => <option key={slug} value={slug}>{slug.replaceAll("-", " ")}</option>)}</select></label><Field label="Page title" value={page.title} onChange={(value) => update((draft) => { draft.legal[selected].title = value; })} /><Field label="Intro" value={page.intro} onChange={(value) => update((draft) => { draft.legal[selected].intro = value; })} multiline /><Field label="Policy body" value={page.body} onChange={(value) => update((draft) => { draft.legal[selected].body = value; })} multiline rows={14} /></EditorPanel>;
}

function CopyFields({ title, fields, onChange }: { title: string; fields: Record<string, string>; onChange: (key: string, value: string) => void }) {
  return <div className="copy-fields"><h3 className="editor-subtitle">{title}</h3><div className="editor-grid">{Object.entries(fields).map(([key, value]) => <Field key={key} label={humanize(key)} value={value} onChange={(next) => onChange(key, next)} multiline={key === "description" || key === "note"} />)}</div></div>;
}

function ServiceEditor({ item, index, total, onChange, onRemove, onMove }: ListItemProps<Service>) { return <RepeatCard title={item.title || "Service"} enabled={item.enabled} onEnabled={(enabled) => onChange({ ...item, enabled })} index={index} total={total} onRemove={onRemove} onMove={onMove}><div className="editor-grid"><Field label="Service title" value={item.title} onChange={(value) => onChange({ ...item, title: value })} /><Field label="CTA label" value={item.ctaLabel} onChange={(value) => onChange({ ...item, ctaLabel: value })} /><Field label="Description" value={item.copy} onChange={(value) => onChange({ ...item, copy: value })} multiline /></div></RepeatCard>; }
function DifferentiatorEditor({ item, index, total, onChange, onRemove, onMove }: ListItemProps<Differentiator>) { return <RepeatCard title={item.title || "Differentiator"} enabled={item.enabled} onEnabled={(enabled) => onChange({ ...item, enabled })} index={index} total={total} onRemove={onRemove} onMove={onMove}><div className="editor-grid"><Field label="Title" value={item.title} onChange={(value) => onChange({ ...item, title: value })} /><Field label="Description" value={item.copy} onChange={(value) => onChange({ ...item, copy: value })} multiline /></div></RepeatCard>; }
function CaseEditor({ item, index, total, onChange, onRemove, onMove }: ListItemProps<CaseStudy>) { return <RepeatCard title={item.title || "Case study"} enabled={item.active} onEnabled={(active) => onChange({ ...item, active })} index={index} total={total} onRemove={onRemove} onMove={onMove}><div className="editor-grid"><Field label="Eyebrow" value={item.eyebrow} onChange={(value) => onChange({ ...item, eyebrow: value })} /><Field label="Title" value={item.title} onChange={(value) => onChange({ ...item, title: value })} /><Field label="Subtitle" value={item.subtitle} onChange={(value) => onChange({ ...item, subtitle: value })} multiline /><Field label="Summary" value={item.summary} onChange={(value) => onChange({ ...item, summary: value })} multiline /><Field label="External project URL" value={item.externalUrl} onChange={(value) => onChange({ ...item, externalUrl: value })} type="url" /><Field label="Button label" value={item.ctaLabel} onChange={(value) => onChange({ ...item, ctaLabel: value })} /></div><ImageField label="Project image" value={item.image} onChange={(image) => onChange({ ...item, image })} /><label className="switch"><input type="checkbox" checked={item.featured} onChange={(event) => onChange({ ...item, featured: event.target.checked })} />Feature on homepage</label></RepeatCard>; }
function TestimonialEditor({ item, index, total, onChange, onRemove, onMove }: ListItemProps<Testimonial>) { return <RepeatCard title={item.name || "Testimonial"} enabled={item.active} onEnabled={(active) => onChange({ ...item, active })} index={index} total={total} onRemove={onRemove} onMove={onMove}><div className="editor-grid"><Field label="Client name" value={item.name} onChange={(value) => onChange({ ...item, name: value })} /><Field label="Role" value={item.role} onChange={(value) => onChange({ ...item, role: value })} /><Field label="Company" value={item.company} onChange={(value) => onChange({ ...item, company: value })} /><Field label="Quote" value={item.quote} onChange={(value) => onChange({ ...item, quote: value })} multiline /></div><ImageField label="Client avatar (optional)" value={item.avatar} onChange={(avatar) => onChange({ ...item, avatar })} /></RepeatCard>; }
function JobEditor({ item, index, total, onChange, onRemove, onMove }: ListItemProps<Job>) { return <RepeatCard title={item.title || "Job opening"} enabled={item.active} onEnabled={(active) => onChange({ ...item, active })} index={index} total={total} onRemove={onRemove} onMove={onMove}><div className="editor-grid"><Field label="Job title" value={item.title} onChange={(value) => onChange({ ...item, title: value })} /><Field label="Location" value={item.location} onChange={(value) => onChange({ ...item, location: value })} /><Field label="Employment type" value={item.employmentType} onChange={(value) => onChange({ ...item, employmentType: value })} /><Field label="Application email" value={item.applyEmail} onChange={(value) => onChange({ ...item, applyEmail: value })} type="email" /><Field label="Role summary" value={item.summary} onChange={(value) => onChange({ ...item, summary: value })} multiline /></div></RepeatCard>; }

type ListItemProps<T extends { id: string }> = { item: T; index: number; total: number; onChange: (item: T) => void; onRemove: () => void; onMove: (direction: -1 | 1) => void };
function RepeatCard({ title, enabled, onEnabled, index, total, onRemove, onMove, children }: { title: string; enabled: boolean; onEnabled: (value: boolean) => void; index: number; total: number; onRemove: () => void; onMove: (direction: -1 | 1) => void; children: React.ReactNode }) { return <article className="repeat-card"><div className="repeat-card__header"><h3>{title}</h3><div className="repeat-card__actions"><label className="switch"><input type="checkbox" checked={enabled} onChange={(event) => onEnabled(event.target.checked)} />Published</label><button type="button" disabled={index === 0} onClick={() => onMove(-1)}>↑</button><button type="button" disabled={index === total - 1} onClick={() => onMove(1)}>↓</button><button type="button" className="danger" onClick={onRemove}>Remove</button></div></div>{children}</article>; }
function SeoFields({ title, value, onChange }: { title: string; value: PageSeo; onChange: (next: PageSeo) => void }) { return <div className="seo-fields"><h3 className="editor-subtitle">{title}</h3><div className="editor-grid"><Field label="SEO title" value={value.title} onChange={(titleValue) => onChange({ ...value, title: titleValue })} /><Field label="Keywords" value={value.keywords} onChange={(keywords) => onChange({ ...value, keywords })} /><Field label="SEO description" value={value.description} onChange={(description) => onChange({ ...value, description })} multiline /></div><ImageField label="Open Graph / social-share image" value={value.ogImage} onChange={(ogImage) => onChange({ ...value, ogImage })} /></div>; }
function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) { const [uploading, setUploading] = useState(false); const [error, setError] = useState(""); async function upload(event: ChangeEvent<HTMLInputElement>) { const file = event.target.files?.[0]; if (!file) return; setUploading(true); setError(""); const form = new FormData(); form.append("file", file); const response = await fetch("/api/admin/media", { method: "POST", body: form }); const data = await response.json(); setUploading(false); if (!response.ok) { setError(data.error || "Upload failed."); return; } onChange(data.url); event.target.value = ""; } return <div className="image-field"><Field label={`${label} URL`} value={value} onChange={onChange} type="url" /><label className="upload-button">{uploading ? "Uploading…" : "Upload image"}<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={upload} disabled={uploading} /></label>{error && <p className="form-message form-message--error">{error}</p>}{value && <img className="image-preview" src={value} alt="Selected preview" />}</div>; }
function Field({ label, value, onChange, multiline = false, rows = 5, type = "text" }: { label: string; value: string; onChange: (value: string) => void; multiline?: boolean; rows?: number; type?: string }) { return <label className="field"><span>{label}</span>{multiline ? <textarea rows={rows} value={value} onChange={(event) => onChange(event.target.value)} /> : <input type={type} value={value} onChange={(event) => onChange(event.target.value)} />}</label>; }
function EditorPanel({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) { return <section className="editor-panel"><div><h2>{title}</h2>{description && <p>{description}</p>}</div>{children}</section>; }
function ListControls({ onAdd, label }: { onAdd: () => void; label: string }) { return <div className="list-controls"><button type="button" className="button button--small" onClick={onAdd}>{label}</button></div>; }
function move<T>(items: T[], index: number, direction: -1 | 1) { const target = index + direction; if (target < 0 || target >= items.length) return; [items[index], items[target]] = [items[target], items[index]]; }
function lines(value: string) { return value.split("\n").map((line) => line.trim()).filter(Boolean); }
function humanize(value: string) { return value.replace(/([A-Z])/g, " $1").replace(/^./, (char) => char.toUpperCase()); }
