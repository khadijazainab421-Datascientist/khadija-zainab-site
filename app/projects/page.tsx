import { ProjectCard } from "@/components/Cards";
import { Headline } from "@/components/Headline";
import { ProjectFilter } from "@/components/ProjectFilter";
import { getProjects, PROJECT_CATEGORIES, PROJECT_STATUS, type ProjectCategory } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Projects: cybersecurity, machine learning and data",
  description: "Khadija Zainab's projects: CyberShield security scanner, phishing email detection, network intrusion detection, churn prediction, Power BI dashboards and more, with real results.",
  path: "/projects/",
});

export default function ProjectsPage() {
  const projects = getProjects();
  const cats = (Object.keys(PROJECT_CATEGORIES) as ProjectCategory[])
    .map((id) => ({ id, label: PROJECT_CATEGORIES[id], count: projects.filter((p) => p.categories.includes(id)).length }))
    .filter((c) => c.count > 0);
  const byStatus = Object.entries(PROJECT_STATUS).map(([k, label]) => ({ label, n: projects.filter((p) => p.status === k).length })).filter((s) => s.n);
  return (
    <>
      <div className="wrap page-head">
        <div className="page-head__top"><span className="kicker">Portfolio</span><span className="mono">{projects.length} projects</span></div>
        <Headline text="What I've *built,* and how far along it is." className="display display-l" />
        <p className="serif-lede">Every project here links to its repository. Each one is labelled as completed, in progress, a learning exercise or an experiment, and where I directed work rather than writing it myself, the project page says so.</p>
        <div className="grid grid-4" style={{ marginTop: "1rem" }}>
          {byStatus.map((s) => <div key={s.label} className="stat"><b>{s.n}</b><span>{s.label.toLowerCase()}</span></div>)}
        </div>
      </div>
      <section className="section--tight" style={{ paddingBottom: "5rem" }}>
        <div className="wrap">
          <ProjectFilter categories={cats}>
            {projects.map((p, i) => <ProjectCard key={p.slug} p={p} wide={i === 0} headingLevel={2} />)}
          </ProjectFilter>
        </div>
      </section>
    </>
  );
}
