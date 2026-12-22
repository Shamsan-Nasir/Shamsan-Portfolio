import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { journalPosts } from "@/data/portfolio";
import { SiteNav } from "@/components/site-nav";
import { Reveal } from "@/components/reveal";

export function generateStaticParams() {
  return journalPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = journalPosts.find((item) => item.slug === slug);
  if (!post) return { title: "Article not found" };
  return { title: `${post.title} | Problem Solving Journal`, description: post.excerpt };
}

export default async function JournalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = journalPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <>
      <SiteNav />
      <main id="main-content" className="article-page page-width">
        <Link href="/blog" className="back-link"><ArrowLeft size={15} /> Back to journal</Link>
        <Reveal className="article-hero"><div className="article-meta"><span>{post.number} / {post.category}</span><span>{post.readTime}</span></div><h1>{post.title}<span>.</span></h1><p>{post.excerpt}</p></Reveal>
        <div className="article-layout"><article className="article-body">{post.body.map((section, index) => <Reveal className="article-section" key={section.heading} delay={index * 0.04}><span className="article-section__number">{String(index + 1).padStart(2, "0")}</span><div id={`chapter-${index+1}`}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></Reveal>)}</article><aside className="article-contents"><span className="eyebrow">In this story</span>{post.body.map((section,index)=><a key={section.heading} href={`#chapter-${index+1}`}><span>0{index+1}</span>{section.heading}</a>)}</aside></div>
        <div className="article-footer"><Link href="/blog" className="text-link"><ArrowLeft size={15} /> More notes</Link><Link href="/#contact" className="text-link">Start a conversation <ArrowUpRight size={15} /></Link></div>
      </main>
    </>
  );
}
