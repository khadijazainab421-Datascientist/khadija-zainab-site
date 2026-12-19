import { Headline } from "@/components/Headline";
import { CertList } from "@/components/Profile";
import { certifications } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Certifications",
  description: "Khadija Zainab's certifications: Junior Cybersecurity Analyst Career Path, Introduction to Cybersecurity and Python Essentials 2.",
  path: "/certifications/",
});

export default function CertificationsPage() {
  return (
    <div className="wrap" style={{ paddingBottom: "4rem" }}>
      <div className="page-head">
        <div className="page-head__top"><span className="kicker">Certifications</span><span className="mono">{certifications.length} listed</span></div>
        <Headline text="Learning, *certified.*" className="display display-xl" />
        <p className="serif-lede">Courses and career paths I&rsquo;ve completed in cybersecurity and programming. Where a credential can be verified publicly, the link goes straight to the issuer.</p>
      </div>
      <CertList />
    </div>
  );
}
