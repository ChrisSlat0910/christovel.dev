import { FaJava } from 'react-icons/fa';
import { FiDatabase } from 'react-icons/fi';
import {
  SiAndroid, SiBootstrap, SiCss, SiDocker, SiExpress, SiFirebase, SiFlyway,
  SiGit, SiGithub, SiGooglegemini, SiHtml5, SiJavascript, SiJsonwebtokens, SiLaravel,
  SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiNuxt, SiPhp, SiPostgresql, SiRailway,
  SiReact, SiRedis, SiSpringboot, SiSpringsecurity, SiTailwindcss, SiTypescript,
  SiVercel, SiVuedotjs, SiWordpress,
} from 'react-icons/si';
import type { IconType } from 'react-icons';

const logos: Record<string, { icon: IconType; color: string }> = {
  'Android SDK': { icon: SiAndroid, color: '#3ddc84' },
  Bootstrap: { icon: SiBootstrap, color: '#a482ff' },
  CSS3: { icon: SiCss, color: '#a78bfa' },
  Docker: { icon: SiDocker, color: '#49a7ff' },
  'Express.js': { icon: SiExpress, color: '#e5e7eb' },
  Firebase: { icon: SiFirebase, color: '#ffca28' },
  Flyway: { icon: SiFlyway, color: '#ff6761' },
  Git: { icon: SiGit, color: '#f36e56' },
  GitHub: { icon: SiGithub, color: '#e5e7eb' },
  'Google Gemini API': { icon: SiGooglegemini, color: '#8eacff' },
  HTML5: { icon: SiHtml5, color: '#ff784f' },
  Java: { icon: FaJava, color: '#f8a256' },
  JavaScript: { icon: SiJavascript, color: '#f7df1e' },
  JWT: { icon: SiJsonwebtokens, color: '#ef8ee3' },
  Laravel: { icon: SiLaravel, color: '#ff7266' },
  MongoDB: { icon: SiMongodb, color: '#47ce7a' },
  MySQL: { icon: SiMysql, color: '#71b8e1' },
  'Next.js': { icon: SiNextdotjs, color: '#f5f5f5' },
  'Node.js': { icon: SiNodedotjs, color: '#83cd66' },
  Nuxt: { icon: SiNuxt, color: '#4ade80' },
  PHP: { icon: SiPhp, color: '#aba5e9' },
  PostgreSQL: { icon: SiPostgresql, color: '#79afd5' },
  Railway: { icon: SiRailway, color: '#c9acff' },
  React: { icon: SiReact, color: '#61dafb' },
  Redis: { icon: SiRedis, color: '#ff6961' },
  'Spring Boot': { icon: SiSpringboot, color: '#83cf60' },
  'Spring Security': { icon: SiSpringsecurity, color: '#83cf60' },
  SQL: { icon: FiDatabase, color: '#8dbafa' },
  'Tailwind CSS': { icon: SiTailwindcss, color: '#38bdf8' },
  TypeScript: { icon: SiTypescript, color: '#60a5fa' },
  Vercel: { icon: SiVercel, color: '#f5f5f5' },
  'Vue.js': { icon: SiVuedotjs, color: '#42d392' },
  WordPress: { icon: SiWordpress, color: '#69b7db' },
};

export default function TechnologyBadge({ name }: { name: string }) {
  const logo = logos[name];

  return (
    <li className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs text-white/85">
      {logo && <logo.icon aria-hidden="true" className="size-3.5 shrink-0" style={{ color: logo.color }} />}
      {name}
    </li>
  );
}
