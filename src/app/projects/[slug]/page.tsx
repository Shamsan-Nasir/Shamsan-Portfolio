import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink, Layers3 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { notFound } from "next/navigation";
import { projects } from "@/data/portfolio";
import { SiteNav } from "@/components/site-nav";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return { title: `${project.name} | Shamsan Nasir`, description: project.shortDescription };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <SiteNav />
      <main id="main-content" className="detail-page page-width">
        <Link href="/#projects" className="back-link"><ArrowLeft size={15} /> Back to selected work</Link>
        <Reveal className="detail-hero">
          <div className="detail-hero__meta"><span className="mono">PROJECT / {project.number}</span><span className="detail-status">{project.status}</span></div>
          <h1>{project.name}<span>.</span></h1>
          <p className="detail-hero__category">{project.category}</p>
          <p className="detail-hero__description">{project.description}</p>
          <div className="detail-actions"><a className="button button--primary" href={project.liveUrl} target="_blank" rel="noreferrer">{project.slug === "eventhive" ? "Live API" : "Live application"} <ExternalLink size={15} /></a><a className="button button--quiet" href={project.githubUrl} target="_blank" rel="noreferrer"><FaGithub size={16} /> Repository <ArrowUpRight size={14} /></a></div>
        </Reveal>
        <Reveal className="detail-visual" delay={0.08}><ProjectVisual type={project.visual} large /></Reveal>
        <div className="detail-content-grid">
          <div className="detail-main-column">
            <section className="detail-block"><h2>Project context</h2><p>{project.status}. Individual contribution details are pending confirmation.</p><p className="muted">The visual above is an illustrative preview, not a production screenshot.</p></section>
            <Reveal className="detail-block"><span className="detail-label">02 / ENGINEERING HIGHLIGHTS</span><h2>What sits beneath the interface.</h2><ul className="detail-list">{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul></Reveal>
            <Reveal className="detail-block"><span className="detail-label">03 / CHALLENGES</span><h2>Where the thinking happens.</h2><ul className="detail-list">{project.challenges.map((item) => <li key={item}>{item}</li>)}</ul></Reveal>
            <Reveal className="detail-block"><span className="detail-label">04 / NEXT ITERATIONS</span><h2>What I&apos;d improve next.</h2><ul className="detail-list">{project.improvements.map((item) => <li key={item}>{item}</li>)}</ul></Reveal>
          </div>
          <aside className="detail-sidebar">
            <Reveal className="detail-sidebar-card"><div className="detail-sidebar-card__heading"><Layers3 size={17} /> TECHNOLOGY STACK</div><div className="detail-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="detail-sidebar-divider" /><span className="detail-label">PROJECT LINKS</span><a href={project.liveUrl} target="_blank" rel="noreferrer">Live application <ArrowUpRight size={14} /></a><a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub repository <ArrowUpRight size={14} /></a></Reveal>
          </aside>
        </div>
        <div className="detail-next"><span className="mono">KEEP EXPLORING</span><Link href="/#projects">More selected work <ArrowUpRight size={16} /></Link></div>
      </main>
    </>
  );
}
