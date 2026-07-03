import { NextResponse } from "next/server";
import { createOwnerSession, ownerCookie } from "@/lib/auth";

export async function POST(request: Request) {
  const { password } = await request.json();
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || !password || password !== expected) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ownerCookie(createOwnerSession()));
  return response;
}
