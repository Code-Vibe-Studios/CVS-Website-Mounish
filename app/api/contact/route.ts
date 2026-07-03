import { NextResponse } from "next/server";
import { addLead } from "@/lib/store";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name || !body.email || !body.projectDetails) {
      return NextResponse.json({ error: "Name, email, and project details are required." }, { status: 400 });
    }
    await addLead({
      name: String(body.name).trim(), company: String(body.company ?? "").trim() || undefined,
      email: String(body.email).trim().toLowerCase(), phone: String(body.phone ?? "").trim() || undefined,
      country: String(body.country ?? "").trim() || undefined, service: String(body.service ?? "").trim() || undefined,
      budget: String(body.budget ?? "").trim() || undefined, preferredContact: String(body.preferredContact ?? "").trim() || undefined,
      projectDetails: String(body.projectDetails).trim(),
    });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to save the inquiry." }, { status: 500 });
  }
}
