import { promises as fs } from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
const mimeTypes: Record<string, string> = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".gif": "image/gif" };

export async function GET(_: NextRequest, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (path.basename(file) !== file) return new NextResponse("Not found", { status: 404 });
  const extension = path.extname(file).toLowerCase();
  const contentType = mimeTypes[extension];
  if (!contentType) return new NextResponse("Not found", { status: 404 });
  try {
    const data = await fs.readFile(path.join(process.cwd(), "data", "uploads", file));
    return new NextResponse(data, { headers: { "Content-Type": contentType, "Cache-Control": "public, max-age=31536000, immutable" } });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
