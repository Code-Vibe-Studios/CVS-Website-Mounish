import { SiteShell } from "@/components/site-shell";
import { site } from "@/lib/site";

export const metadata = { title: "Careers" };

export default function CareersPage() {
  return <SiteShell><section className="section page-hero"><p className="eyebrow">Careers</p><div className="two-column"><div><h1>Build work that matters.</h1></div><p className="lead">We are building a studio for people who care about craft, ownership, and long-term client impact.</p></div><div className="job-card"><div><h2>Future opening — Software Engineer</h2><p>Hyderabad / Remote · Full time</p><small>Role details and eligibility are managed from the owner dashboard.</small></div><a className="button button--ghost" href={`mailto:${site.email}?subject=Career application`}>Apply by email</a></div><p className="small-note">To apply, send your resume to {site.email}. No suitable opening today? Keep an eye on this page as the studio grows.</p></section></SiteShell>;
}
