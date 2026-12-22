"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";

export function SiteNav() {
  const [active, setActive] = useState("home");
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!onHome) return;
    const sections = ["home", ...navItems.map((item) => item.id)]
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    const updateActive = () => {
      const marker = window.scrollY + (document.querySelector(".site-nav")?.getBoundingClientRect().height ?? 70) + window.innerHeight * 0.36;
      let current = sections[0]?.id ?? "home";
      for (const section of sections) {
        if (section.offsetTop <= marker) current = section.id;
        else break;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = sections.at(-1)?.id ?? current;
      setActive((previous) => previous === current ? previous : current);
    };

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        updateActive();
        frame = 0;
      });
    };
    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [onHome]);

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    return () => document.body.classList.remove("menu-is-open");
  }, [menuOpen]);

  useEffect(() => { const update=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;document.documentElement.style.setProperty("--reading-progress",`${max>0?Math.min(100,window.scrollY/max*100):0}%`)};update();window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);return()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update)}},[pathname]);
  useEffect(()=>{if(!menuOpen)return;const close=(e:KeyboardEvent)=>{if(e.key==="Escape")setMenuOpen(false)};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close)},[menuOpen]);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-nav">
      <div className="site-nav__inner page-width">
        <Link href="/#home" className="brand-mark" onClick={closeMenu} aria-label={`${profile.name} home`}><span className="brand-symbol">SN<span>.</span></span><span className="brand-name">Shamsan<br/><small>Portfolio</small></span></Link>
        <nav className={`site-nav__links ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.id} href={onHome ? item.href : `/${item.href}`} onClick={closeMenu} className={(onHome ? active === item.id : (pathname === (item.id === "journal" ? "/blog" : `/${item.id}`) || pathname.startsWith(item.id === "journal" ? "/blog/" : `/${item.id}/`))) ? "is-active" : onHome && navItems.findIndex(x=>x.id===active)>navItems.findIndex(x=>x.id===item.id) ? "is-passed" : ""} aria-current={onHome && active === item.id ? "location" : undefined}>
              {item.label}
            </a>
          ))}
          <a className="nav-mobile-contact" href={`mailto:${profile.email}`} onClick={closeMenu}>Contact <ArrowUpRight size={15} /></a>
        </nav>
        <a className="site-nav__cta" href="/#contact" onClick={closeMenu}>Contact <ArrowUpRight size={15} /></a>
        <span className="mobile-current">{onHome ? (navItems.find(i=>i.id===active)?.label ?? "Home") : "Portfolio"}</span>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <div className="reading-progress" aria-hidden="true"/>
    </header>
  );
}
