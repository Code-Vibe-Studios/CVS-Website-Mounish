import crypto from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { cloneDefaultContent, normalizeContent, type ContentState } from "@/lib/content";

export type LeadStatus = "NEW" | "CONTACTED" | "QUALIFIED" | "PROPOSAL_SENT" | "WON" | "LOST";
export type Lead = { id: string; name: string; company?: string; email: string; phone?: string; country?: string; service?: string; budget?: string; preferredContact?: string; projectDetails: string; status: LeadStatus; createdAt: string };
export type Invoice = { id: string; clientName: string; clientEmail: string; description: string; amount: number; currency: string; status: "DRAFT" | "PAYMENT_LINK_READY" | "PAID" | "CANCELLED"; paymentLink?: string; createdAt: string };

type Store = { leads: Lead[]; invoices: Invoice[]; content: ContentState };
const file = path.join(process.cwd(), "data", "store.json");
const empty = (): Store => ({ leads: [], invoices: [], content: cloneDefaultContent() });

async function readStore(): Promise<Store> {
  try {
    const raw = JSON.parse(await fs.readFile(file, "utf8")) as Partial<Store>;
    return {
      leads: Array.isArray(raw.leads) ? raw.leads : [],
      invoices: Array.isArray(raw.invoices) ? raw.invoices : [],
      content: normalizeContent(raw.content),
    };
  } catch {
    return empty();
  }
}

async function writeStore(store: Store) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(store, null, 2), "utf8");
}

export async function addLead(input: Omit<Lead, "id" | "status" | "createdAt">) { const store = await readStore(); const lead: Lead = { id: crypto.randomUUID(), status: "NEW", createdAt: new Date().toISOString(), ...input }; store.leads.unshift(lead); await writeStore(store); return lead; }
export async function listLeads() { return (await readStore()).leads; }
export async function updateLeadStatus(id: string, status: LeadStatus) { const store = await readStore(); const lead = store.leads.find((item) => item.id === id); if (!lead) return null; lead.status = status; await writeStore(store); return lead; }
export async function addInvoice(input: Omit<Invoice, "id" | "createdAt">) { const store = await readStore(); const invoice: Invoice = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...input }; store.invoices.unshift(invoice); await writeStore(store); return invoice; }
export async function listInvoices() { return (await readStore()).invoices; }

export async function getContent() { return (await readStore()).content; }
export async function saveContent(content: unknown) {
  const store = await readStore();
  store.content = normalizeContent(content);
  await writeStore(store);
  return store.content;
}
