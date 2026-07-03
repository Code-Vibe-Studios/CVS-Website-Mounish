import type { Metadata } from "next";
import "./globals.css";
import "./motion.css";

export const metadata: Metadata = {
  title: { default: "Code Vibe Studios", template: "%s | Code Vibe Studios" },
  description: "Websites, mobile applications, AI solutions, and IT services for clients worldwide.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://codevibestudios.com"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="dark"><body>{children}</body></html>;
}
