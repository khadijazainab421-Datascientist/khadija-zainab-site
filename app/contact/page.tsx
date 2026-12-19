import { Headline } from "@/components/Headline";
import { SocialLinks } from "@/components/Social";
import { site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Contact", description: `Contact ${site.name} about data science, machine learning or cybersecurity internships and collaborations.`, path: "/contact/" });

export default function ContactPage() {
  return (
    <div className="wrap" style={{ paddingBottom: "5rem" }}>
      <div className="page-head">
        <span className="kicker">Contact</span>
        <Headline text="Say *hello.*" className="display display-xl" />
        <p className="serif-lede">{site.openTo} The best way to reach me is below.</p>
      </div>
      <div className="grid grid-2" style={{ alignItems: "start" }}>
        <div className="window">
          <div className="window__bar"><span className="window__dots"><i /><i /><i /></span>new_message</div>
          <div className="window__body" style={{ display: "grid", gap: "1rem" }}>
            <p className="body-serif" style={{ margin: 0, fontSize: "1.15rem" }}>
              I&rsquo;m happy to hear about internships, research collaborations, project feedback and article ideas, especially on applying data science to security.
            </p>
            <SocialLinks />
          </div>
        </div>
        <div className="rule-of-thumb">
          <span className="mono">A note on safety</span>
          <p>I will never ask you for a password, a one-time code or payment by message. If someone does in my name, it isn&rsquo;t me.</p>
        </div>
      </div>
    </div>
  );
}
