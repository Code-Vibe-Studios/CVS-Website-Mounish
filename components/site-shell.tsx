import Link from "next/link";
import { navItems, site, whatsappLink } from "@/lib/site";
import { ThemeToggle } from "@/components/theme-toggle";

export function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><i /><b /><em /></span>;
}

export function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Code Vibe Studios home"><BrandMark /><span>Code Vibe Studios</span></Link>
      <nav aria-label="Main navigation">{navItems.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
      <a className="button button--small" href={whatsappLink()} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__intro">
        <Link href="/" className="brand"><BrandMark /><span>Code Vibe Studios</span></Link>
        <p>Quality digital products, dependable delivery, and long-term technology partnership for clients worldwide.</p>
        <p className="footer__contact">{site.location} · Serving clients worldwide<br />{site.email} · {site.phone}</p>
      </div>
      <div><h3>Navigate</h3>{navItems.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div>
      <div><h3>Legal</h3><Link href="/legal/privacy-policy">Privacy policy</Link><Link href="/legal/terms-and-conditions">Terms & conditions</Link><Link href="/legal/cookie-policy">Cookie policy</Link><Link href="/legal/refund-cancellation-policy">Refund / cancellation</Link></div>
      <div><h3>Coming soon</h3><span>LinkedIn</span><span>Instagram</span><span>YouTube</span></div>
      <div className="footer__bottom"><span>© {new Date().getFullYear()} Code Vibe Studios. All rights reserved.</span><ThemeToggle /></div>
    </footer>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return <><Header /><main>{children}</main><Footer /></>;
}
