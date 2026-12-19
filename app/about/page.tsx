import Link from "next/link";
import { AboutNav, Portrait } from "@/components/about/AboutParts";
import { VynexHeroArt } from "@/components/about/art";
import { Headline } from "@/components/Headline";
import { Icon } from "@/components/icons";
import { founder, organisations, vynex } from "@/lib/about";
import { certifications, getArticles, getProjects, site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Khadija Zainab: Data Science student and founder of Vynex",
  description: "Two connected stories: Vynex, the hosting company Khadija Zainab founded in 2023, and Khadija herself, a BS Data Science student at Virtual University of Pakistan working on machine learning and cybersecurity.",
  path: "/about/",
  type: "profile",
});

export default function AboutPage() {
  const projects = getProjects();
  return (
    <>
      <AboutNav current="/about/" />
      <div className="wrap page-head">
        <span className="kicker">About / {site.name}</span>
        <Headline text="Somewhere *in-between* data and security." className="display display-xl" />
        <p className="serif-lede" style={{ maxWidth: "60ch" }}>
          I&rsquo;m {founder.name}, a Data Science student at the Virtual University of Pakistan, based in Wah Cantonment, and the founder of Vynex. This part of the site tells two connected stories: the company I started, and the journey behind it.
        </p>
      </div>

      <section className="section--tight" aria-label="Two stories">
        <div className="wrap grid grid-2 stories">
          <Link href="/about/vynex/" className="story story--vynex">
            <span className="mono story__n">Story 01 / The company</span>
            <div className="story__art"><VynexHeroArt /></div>
            <h2 className="display display-m">What is <em>Vynex?</em></h2>
            <p className="body-serif">{vynex.lede}</p>
            <span className="story__go">Read the company story <Icon.arrow /></span>
          </Link>
          <Link href="/about/founder/" className="story story--founder">
            <span className="mono story__n">Story 02 / The founder</span>
            <div className="story__portrait"><Portrait photo={founder.photo} name={founder.name} /></div>
            <h2 className="display display-m">About the <em>Founder</em></h2>
            <p className="body-serif">{founder.intro}</p>
            <span className="story__go">Read the founder profile <Icon.arrow /></span>
          </Link>
        </div>
      </section>

      <section className="section--tight">
        <div className="wrap grid grid-4">
          <div className="stat"><b>2023</b><span>Vynex founded in Wah Cantt</span></div>
          <div className="stat"><b>{projects.length}</b><span>projects documented on this site</span></div>
          <div className="stat"><b>{certifications.length}</b><span>courses and certifications</span></div>
          <div className="stat"><b>{organisations.length}</b><span>community organisations</span></div>
        </div>
        <p className="wrap mono source-note">
          {getArticles().length} articles in <Link href="/the-in-between/">The In-Between</Link> · This personal site is separate from the company&rsquo;s accounts and website.
        </p>
      </section>
    </>
  );
}
