import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { projects } from '@/lib/projects';

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="section-work relative overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <h2 id="work-title" className="mb-10 text-4xl font-bold tracking-tight md:text-5xl">Selected work</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.slug} className="group relative flex flex-col rounded-3xl border border-white/10 bg-[#111] transition-colors hover:border-white/40 focus-within:border-white/50">
              <div className="relative aspect-[21/13] overflow-hidden rounded-t-3xl bg-black">
                <Image
                  src={project.thumbnail}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 384px, (min-width: 1024px) 31vw, (min-width: 768px) 45vw, 100vw"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="mb-2 text-sm text-white/65">{project.category} · {project.year}</p>
                <h3 className="mb-3 text-2xl font-bold">{project.title}</h3>
                <p className="mb-5 text-sm leading-relaxed text-white/70">{project.overview}</p>
                <ul aria-label="Technology stack" className="mb-5 flex flex-wrap gap-2 text-xs text-white/75">
                  {project.stack.map((technology) => (
                    <li key={technology} className="rounded-full border border-white/15 px-2.5 py-1">{technology}</li>
                  ))}
                </ul>
                <Link
                  href={'/projects/' + project.slug}
                  aria-label={'Read case study for ' + project.title}
                  className="mt-auto inline-flex w-fit items-center gap-2 rounded-md py-2 text-sm font-semibold after:absolute after:inset-0 after:rounded-3xl group-hover:underline"
                >
                  Read case study <FiArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
