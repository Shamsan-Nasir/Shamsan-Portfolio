'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
import {CursorAura} from './cursor-aura';
export function ClientChrome(){const path=usePathname();useEffect(()=>{if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target)}},{threshold:.12});document.querySelectorAll('.section-heading,.project-card,.about-main,.about-aside,.storyboard,.skill-stage,.timeline article,.academic,.lab-list,.experiment,.journal-list>a,.video-frame,.contact-panel,.detail-block,.article-section').forEach(el=>observer.observe(el));return()=>observer.disconnect()},[path]);return <CursorAura/>}
