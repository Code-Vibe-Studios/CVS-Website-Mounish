import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isOwnerSession, ownerCookieName } from "@/lib/auth";
import { AdminDashboard } from "./dashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const cookieStore = await cookies();
  if (!isOwnerSession(cookieStore.get(ownerCookieName)?.value)) redirect("/admin/login");
  return <AdminDashboard />;
}
