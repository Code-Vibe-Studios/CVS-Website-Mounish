import { NextRequest, NextResponse } from "next/server";
import { isOwnerSession, ownerCookieName } from "@/lib/auth";
import { getContent, saveContent } from "@/lib/store";

export const runtime = "nodejs";

function authorized(request: NextRequest) {
  return isOwnerSession(request.cookies.get(ownerCookieName)?.value);
}

export async function GET(request: NextRequest) {
  if (!authorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(await getContent());
}

export async function PUT(request: NextRequest) {
  if (!authorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { content } = await request.json();
    if (!content || typeof content !== "object") return NextResponse.json({ error: "Invalid content payload." }, { status: 400 });
    return NextResponse.json(await saveContent(content));
  } catch {
    return NextResponse.json({ error: "Unable to save content." }, { status: 500 });
  }
}
