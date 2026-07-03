import { NextRequest, NextResponse } from "next/server";
import { isOwnerSession, ownerCookieName } from "@/lib/auth";
import { addInvoice, listInvoices } from "@/lib/store";

function authorized(request: NextRequest) { return isOwnerSession(request.cookies.get(ownerCookieName)?.value); }

async function createRazorpayPaymentLink(input: { amount: number; currency: string; clientName: string; clientEmail: string; description: string }) {
  const key = process.env.RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!key || !secret) return undefined;
  const authorization = Buffer.from(`${key}:${secret}`).toString("base64");
  const response = await fetch("https://api.razorpay.com/v1/payment_links", {
    method: "POST",
    headers: { Authorization: `Basic ${authorization}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      amount: Math.round(input.amount * 100), currency: input.currency,
      description: input.description,
      customer: { name: input.clientName, email: input.clientEmail },
      notify: { sms: false, email: false },
      reminder_enable: false,
      reference_id: `CVS-${Date.now()}`,
    }),
  });
  if (!response.ok) throw new Error("Razorpay payment link request failed");
  const data = await response.json();
  return data.short_url as string | undefined;
}

export async function GET(request: NextRequest) {
  if (!authorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(await listInvoices());
}

export async function POST(request: NextRequest) {
  if (!authorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await request.json();
    const amount = Number(body.amount);
    if (!body.clientName || !body.clientEmail || !body.description || !Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json({ error: "Client, description, and a valid amount are required." }, { status: 400 });
    }
    const currency = String(body.currency || "INR").toUpperCase();
    const paymentLink = await createRazorpayPaymentLink({ amount, currency, clientName: body.clientName, clientEmail: body.clientEmail, description: body.description });
    const invoice = await addInvoice({ clientName: body.clientName, clientEmail: body.clientEmail, description: body.description, amount, currency, paymentLink, status: paymentLink ? "PAYMENT_LINK_READY" : "DRAFT" });
    return NextResponse.json(invoice, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to create the invoice draft. Verify Razorpay setup if payment links are enabled." }, { status: 500 });
  }
}
