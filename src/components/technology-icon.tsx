import { Braces, KeyRound, PanelsTopLeft } from "lucide-react";
import {
  SiCss3, SiDjango, SiDocker, SiExpress, SiFirebase, SiGit, SiGithubactions,
  SiHtml5, SiJavascript, SiMongodb, SiNextdotjs, SiNodedotjs, SiPostgresql,
  SiPython, SiReact, SiTailwindcss, SiTypescript,
} from "react-icons/si";
import type { IconType } from "react-icons";

const icons: Record<string, IconType> = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  HTML5: SiHtml5,
  CSS3: SiCss3,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  "Django REST": SiDjango,
  Python: SiPython,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  Firebase: SiFirebase,
  Docker: SiDocker,
  Git: SiGit,
  "GitHub Actions": SiGithubactions,
};

const colors: Record<string,string> = {React:"#61DAFB", "Next.js":"#ffffff", JavaScript:"#F7DF1E", TypeScript:"#3178C6", "Tailwind CSS":"#06B6D4", HTML5:"#E34F26", CSS3:"#1572B6", "Node.js":"#83CD29", Express:"#ffffff", "Django REST":"#44B78B", Python:"#3776AB", PostgreSQL:"#4169E1", MongoDB:"#47A248", Firebase:"#FFCA28", Docker:"#2496ED", Git:"#F05032", "GitHub Actions":"#2088FF"};
export function TechnologyIcon({ name, size = 19, className = "" }: { name: string; size?: number; className?: string }) {
  const Icon = icons[name];
  if (Icon) return <Icon style={{color:colors[name] ?? "currentColor"}} size={size} className={className} aria-hidden="true" />;
  if (name === "JWT") return <KeyRound size={size} className={className} aria-hidden="true" />;
  if (name === "HTML & CSS") return <PanelsTopLeft size={size} className={className} aria-hidden="true" />;
  return <Braces size={size} className={className} aria-hidden="true" />;
}
