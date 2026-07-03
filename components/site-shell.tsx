import Link from "next/link";
import { getContent } from "@/lib/store";
import { navItems, safeExternalUrl, whatsappLink } from "@/lib/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { CvsLogo } from "@/components/cvs-logo";
import { BrandUiStyles } from "@/components/brand-ui-styles";
import { ProductHeroMotion } from "@/components/product-hero-motion";
import { ApprovedHeroStyles } from "@/components/approved-hero-styles";
import { ConceptBFontOverrides } from "@/components/concept-b-font-overrides";

export function BrandMark() {
  return <CvsLogo compact className="brand-mark" />;
}

function SocialLink({ label, href }: { label: string; href: string }) {
  const safe = safeExternalUrl(href);
  return safe ? <a href={safe} target="_blank" rel="noreferrer">{label}</a> : <span>{label}</span>;
}

export async function SiteShell({ children }: { children: React.ReactNode }) {
  const content = await getContent();
  const { settings, home } = content;
  const whatsapp = whatsappLink(settings.whatsappNumber, home.hero.primaryCtaMessage);
  return <><BrandUiStyles /><ProductHeroMotion /><ApprovedHeroStyles /><ConceptBFontOverrides /><header className="site-header"><Link href="/" className="brand" aria-label={`${settings.companyName} home`}><CvsLogo /></Link><nav aria-label="Main navigation">{navItems.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav><a className="button button--small" href={whatsapp} target="_blank" rel="noreferrer">{home.hero.primaryCtaLabel}</a></header><main>{children}</main><footer className="footer"><div className="footer__intro"><Link href="/" className="brand"><CvsLogo /></Link><p>{settings.footerDescription}</p><p className="footer__contact">{settings.location} · {settings.serviceArea}<br />{settings.email} · {settings.phone}</p></div><div><h3>Navigate</h3>{navItems.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div><div><h3>Legal</h3><Link href="/legal/privacy-policy">Privacy policy</Link><Link href="/legal/terms-and-conditions">Terms & conditions</Link><Link href="/legal/cookie-policy">Cookie policy</Link><Link href="/legal/refund-cancellation-policy">Refund / cancellation</Link></div><div><h3>Social</h3><SocialLink label="LinkedIn" href={settings.linkedin} /><SocialLink label="Instagram" href={settings.instagram} /><SocialLink label="YouTube" href={settings.youtube} /></div><div className="footer__bottom"><span>© {new Date().getFullYear()} {settings.companyName}. All rights reserved.</span><ThemeToggle /></div></footer></>;
}
