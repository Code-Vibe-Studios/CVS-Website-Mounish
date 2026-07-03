import { NextResponse } from "next/server";
import { ownerCookieName } from "@/lib/auth";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set({ name: ownerCookieName, value: "", path: "/", maxAge: 0 });
  return response;
}
