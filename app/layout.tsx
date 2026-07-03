import type { Metadata } from "next";
import "./globals.css";
import "./motion.css";
import { getContent } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContent();
  const seo = content.seo.default;
  return {
    title: { default: seo.title, template: `%s | ${content.settings.companyName}` },
    description: seo.description,
    keywords: seo.keywords,
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://codevibestudios.com"),
    openGraph: seo.ogImage ? { images: [seo.ogImage] } : undefined,
    icons: { icon: "/icon", shortcut: "/icon", apple: "/icon" },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="dark"><body>{children}</body></html>;
}
