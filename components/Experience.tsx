import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import TechnologyBadge from '@/components/TechnologyBadge';
import styles from './Experience.module.css';

const webProjects = [
  {
    name: 'Aegis',
    href: '/projects/aegis',
    contribution: 'Built the interface for configuring financial scenarios and visualizing the simulation results.',
  },
  {
    name: 'MyLikupang',
    href: '/projects/mylikupang',
    contribution: 'Developed a 360° tour covering eight destinations in two months and integrated a local product catalog.',
  },
];

const technicalStack = [
  { area: 'Web', tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { area: 'Backend', tools: ['Java', 'Spring Boot', 'Spring Security'] },
  { area: 'Data', tools: ['PostgreSQL', 'Redis', 'Flyway'] },
  { area: 'Mobile', tools: ['Android SDK', 'Firebase'] },
  { area: 'Delivery', tools: ['Git', 'Docker', 'Vercel', 'Railway'] },
];

const cardClass = styles.card + ' flex min-w-0 flex-col rounded-3xl border border-white/10 bg-[#111] p-6 sm:p-7';
const projectLinkClass = styles.link + ' inline-flex min-h-11 w-fit items-center gap-2 rounded-md text-sm font-semibold underline decoration-white/40 underline-offset-4 hover:decoration-white';

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="skills-title" className="section-experience relative overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <h2 id="skills-title" className="mb-10 text-4xl font-bold tracking-tight md:text-5xl">Skills &amp; Expertise</h2>

        <div data-layout="skills-bento" className="grid gap-4 md:grid-cols-3">
          <article className={cardClass + ' md:col-span-2'}>
            <h3 className="mb-5 text-2xl font-semibold tracking-tight">Web applications</h3>
            <ul className="grid gap-3 lg:grid-cols-2">
              {webProjects.map(({ name, href, contribution }) => (
                <li key={href} className={styles.example + ' rounded-2xl border border-white/10 bg-white/[0.03] px-4 pb-4 pt-1'}>
                  <Link href={href} className={projectLinkClass}>
                    {name} <FiArrowUpRight aria-hidden="true" />
                  </Link>
                  <p className="text-sm leading-relaxed text-white/75">{contribution}</p>
                </li>
              ))}
            </ul>
          </article>

          <article className={cardClass + ' md:col-start-1 md:row-start-2'}>
            <h3 className="mb-3 text-2xl font-semibold tracking-tight">APIs &amp; data</h3>
            <p className="mb-3 text-sm leading-relaxed text-white/75">
              Built Vendly’s marketplace APIs with role-based access, full-text listing search, and versioned database migrations.
            </p>
            <Link href="/projects/vendly" className={projectLinkClass + ' mt-auto'}>
              View Vendly <FiArrowUpRight aria-hidden="true" />
            </Link>
          </article>

          <article className={cardClass + ' md:col-start-2 md:row-start-2'}>
            <h3 className="mb-3 text-2xl font-semibold tracking-tight">Android development</h3>
            <p className="mb-3 text-sm leading-relaxed text-white/75">
              Built SpiritKawanua’s Android news app with Java and REST APIs, then integrated in-app article viewing and push notifications.
            </p>
            <Link href="/projects/spiritkawanua" className={projectLinkClass + ' mt-auto'}>
              View SpiritKawanua <FiArrowUpRight aria-hidden="true" />
            </Link>
          </article>

          <aside aria-labelledby="stack-title" className={cardClass + ' bg-[#161616] md:col-start-3 md:row-start-1 md:row-span-2'}>
            <h3 id="stack-title" className="mb-5 text-2xl font-semibold tracking-tight">Project stack</h3>
            <dl className={styles.stack + ' grid gap-4 sm:grid-cols-2 md:grid-cols-1'}>
              {technicalStack.map(({ area, tools }) => (
                <div key={area}>
                  <dt className="mb-2 text-sm font-medium text-white/70">{area}</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-2">
                      {tools.map((tool) => <TechnologyBadge key={tool} name={tool} />)}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
