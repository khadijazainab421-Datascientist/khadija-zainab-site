import { Headline } from "@/components/Headline";
import { CertList } from "@/components/Profile";
import { courses, credentials } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Courses and certifications",
  description: `Khadija Zainab's ${credentials.length} certifications and ${courses.length} courses in cybersecurity, data analysis, Python and project management, including Linux for Security Experts, Ethical Hacking Fundamentals and Excel for Data Analysis.`,
  path: "/certifications/",
});

export default function CertificationsPage() {
  return (
    <div className="wrap" style={{ paddingBottom: "4rem" }}>
      <div className="page-head">
        <div className="page-head__top"><span className="kicker">Courses &amp; certifications</span><span className="mono">{credentials.length} certifications · {courses.length} courses</span></div>
        <Headline text="Learning, *certified.*" className="display display-xl" />
        <p className="serif-lede">Certifications and courses in cybersecurity, data and programming. A square seal marks a certification; a round one marks a course. Where a credential can be verified publicly, the link goes straight to the issuer.</p>
      </div>
      <section aria-labelledby="h-credentials" style={{ display: "grid", gap: "1.4rem" }}>
        <h2 id="h-credentials" className="display display-m">Certifications</h2>
        <CertList kind="certification" />
      </section>
      <section aria-labelledby="h-courses" style={{ display: "grid", gap: "1.4rem", marginTop: "3.5rem" }}>
        <h2 id="h-courses" className="display display-m">Courses</h2>
        <CertList kind="course" />
      </section>
    </div>
  );
}
