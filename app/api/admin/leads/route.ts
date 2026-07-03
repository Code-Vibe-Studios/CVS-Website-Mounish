import { NextRequest, NextResponse } from "next/server";
import { isOwnerSession, ownerCookieName } from "@/lib/auth";
import { listLeads, updateLeadStatus, type LeadStatus } from "@/lib/store";

function authorized(request: NextRequest) { return isOwnerSession(request.cookies.get(ownerCookieName)?.value); }

export async function GET(request: NextRequest) {
  if (!authorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(await listLeads());
}

export async function PATCH(request: NextRequest) {
  if (!authorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, status } = await request.json();
  const allowed: LeadStatus[] = ["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL_SENT", "WON", "LOST"];
  if (!id || !allowed.includes(status)) return NextResponse.json({ error: "Invalid update" }, { status: 400 });
  const lead = await updateLeadStatus(id, status);
  return lead ? NextResponse.json(lead) : NextResponse.json({ error: "Lead not found" }, { status: 404 });
}
