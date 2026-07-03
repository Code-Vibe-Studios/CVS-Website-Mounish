"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { ContentManager } from "./content-manager";

type LeadStatus = "NEW" | "CONTACTED" | "QUALIFIED" | "PROPOSAL_SENT" | "WON" | "LOST";
type Lead = { id: string; name: string; company?: string; email: string; service?: string; budget?: string; projectDetails: string; status: LeadStatus; createdAt: string };
type Invoice = { id: string; clientName: string; clientEmail: string; description: string; amount: number; currency: string; status: string; paymentLink?: string; createdAt: string };
const statusLabel: Record<LeadStatus, string> = { NEW: "New", CONTACTED: "Contacted", QUALIFIED: "Qualified", PROPOSAL_SENT: "Proposal sent", WON: "Won", LOST: "Lost" };

export function AdminDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [tab, setTab] = useState<"overview" | "leads" | "content" | "invoices">("overview");
  const [note, setNote] = useState("");

  const load = async () => {
    const [leadResponse, invoiceResponse] = await Promise.all([fetch("/api/admin/leads"), fetch("/api/admin/invoices")]);
    if (leadResponse.ok) setLeads(await leadResponse.json());
    if (invoiceResponse.ok) setInvoices(await invoiceResponse.json());
  };
  useEffect(() => { void load(); }, []);

  const counts = useMemo(() => ({ new: leads.filter((lead) => lead.status === "NEW").length, content: 8, invoices: invoices.filter((invoice) => invoice.status !== "PAID").length }), [leads, invoices]);
  async function updateLead(id: string, status: LeadStatus) { const response = await fetch("/api/admin/leads", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) }); if (response.ok) setLeads((current) => current.map((lead) => lead.id === id ? { ...lead, status } : lead)); }
  async function createInvoice(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setNote(""); const form = Object.fromEntries(new FormData(event.currentTarget).entries()); const response = await fetch("/api/admin/invoices", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) }); if (!response.ok) { setNote("Invoice draft could not be created. Check the fields and Razorpay configuration."); return; } const invoice = await response.json(); setInvoices((current) => [invoice, ...current]); setNote(invoice.paymentLink ? "Invoice draft and Razorpay payment link created. Review the email copy below before sending manually." : "Invoice draft saved. Add Razorpay keys on the server to create a payment link."); event.currentTarget.reset(); }
  async function logout() { await fetch("/api/admin/logout", { method: "POST" }); window.location.assign("/admin/login"); }

  return <main className="admin-shell"><aside className="admin-sidebar"><div className="brand"><span className="brand-mark" aria-hidden="true"><i /><b /><em /></span><span>CVS Admin</span></div>{(["overview", "leads", "content", "invoices"] as const).map((item) => <button className={tab === item ? "active" : ""} key={item} onClick={() => setTab(item)}>{item === "content" ? "Website CMS" : item[0].toUpperCase() + item.slice(1)}</button>)}<button className="admin-signout" onClick={logout}>Sign out</button></aside><section className="admin-content">
    <header><div><p className="eyebrow">Owner workspace</p><h1>{tab === "overview" ? "Overview" : tab === "content" ? "Website CMS" : tab[0].toUpperCase() + tab.slice(1)}</h1></div><span className="admin-status">Single-owner access</span></header>
    {tab === "overview" && <><div className="admin-metrics"><Metric label="New leads" value={counts.new} /><Metric label="CMS areas" value={counts.content} /><Metric label="Open invoices" value={counts.invoices} /></div><section className="admin-panel"><h2>Lead pipeline</h2><div className="pipeline">{(Object.keys(statusLabel) as LeadStatus[]).map((status) => <div key={status}><span>{statusLabel[status]}</span><strong>{leads.filter((lead) => lead.status === status).length}</strong></div>)}</div></section><section className="admin-panel"><h2>Website CMS is live</h2><p>Manage brand/contact details, homepage copy, services, case studies, testimonials, careers, social links, SEO metadata and images, and every legal-policy page from one workspace.</p><button className="button button--small" onClick={() => setTab("content")}>Open Website CMS</button></section></>}
    {tab === "leads" && <section className="admin-panel"><h2>Project inquiries</h2>{leads.length === 0 ? <p className="admin-muted">No leads yet. New inquiries from the website will appear here.</p> : <div className="lead-list">{leads.map((lead) => <article key={lead.id}><div><h3>{lead.name}{lead.company ? ` · ${lead.company}` : ""}</h3><p>{lead.email}{lead.service ? ` · ${lead.service}` : ""}{lead.budget ? ` · ${lead.budget}` : ""}</p><p>{lead.projectDetails}</p></div><label>Status<select value={lead.status} onChange={(event) => void updateLead(lead.id, event.target.value as LeadStatus)}>{(Object.keys(statusLabel) as LeadStatus[]).map((status) => <option key={status} value={status}>{statusLabel[status]}</option>)}</select></label></article>)}</div>}</section>}
    {tab === "invoices" && <div className="admin-stack"><section className="admin-panel"><h2>Create an invoice draft</h2><form className="invoice-form" onSubmit={createInvoice}><label>Client name<input name="clientName" required /></label><label>Client email<input name="clientEmail" type="email" required /></label><label>Description<input name="description" required placeholder="Website discovery payment" /></label><label>Amount<input name="amount" type="number" min="1" step="0.01" required /></label><label>Currency<select name="currency" defaultValue="INR"><option>INR</option><option>USD</option><option>AUD</option><option>GBP</option><option>EUR</option></select></label><button className="button" type="submit">Create draft</button></form>{note && <p className="form-message form-message--success">{note}</p>}</section><section className="admin-panel"><h2>Invoice drafts</h2>{invoices.length === 0 ? <p className="admin-muted">No invoice drafts yet.</p> : <div className="invoice-list">{invoices.map((invoice) => <article key={invoice.id}><div><h3>{invoice.clientName}</h3><p>{invoice.description}</p><strong>{new Intl.NumberFormat("en", { style: "currency", currency: invoice.currency }).format(invoice.amount)}</strong></div><div><span className="invoice-status">{invoice.status.replaceAll("_", " ")}</span>{invoice.paymentLink && <a className="button button--small" href={invoice.paymentLink} target="_blank" rel="noreferrer">Open payment link</a>}<small>Send manually from your billing email after review.</small></div></article>)}</div>}</section></div>}
    {tab === "content" && <ContentManager />}
  </section></main>;
}
function Metric({ label, value }: { label: string; value: number }) { return <article className="metric"><span>{label}</span><strong>{value}</strong></article>; }
