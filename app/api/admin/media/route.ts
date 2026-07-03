import crypto from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { isOwnerSession, ownerCookieName } from "@/lib/auth";

export const runtime = "nodejs";
const maxBytes = 8 * 1024 * 1024;
const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

function authorized(request: NextRequest) { return isOwnerSession(request.cookies.get(ownerCookieName)?.value); }
function extension(type: string) { return ({ "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif" } as Record<string, string>)[type] ?? "img"; }

export async function POST(request: NextRequest) {
  if (!authorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return NextResponse.json({ error: "Choose an image file." }, { status: 400 });
    if (!allowedTypes.has(file.type)) return NextResponse.json({ error: "Use JPG, PNG, WEBP, or GIF images only." }, { status: 400 });
    if (file.size > maxBytes) return NextResponse.json({ error: "Image must be 8 MB or smaller." }, { status: 400 });
    const name = `${crypto.randomUUID()}.${extension(file.type)}`;
    const uploads = path.join(process.cwd(), "data", "uploads");
    await fs.mkdir(uploads, { recursive: true });
    await fs.writeFile(path.join(uploads, name), Buffer.from(await file.arrayBuffer()));
    return NextResponse.json({ url: `/api/media/${name}` }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to upload image." }, { status: 500 });
  }
}
