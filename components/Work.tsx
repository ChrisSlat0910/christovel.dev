import TechnologyBadge from '@/components/TechnologyBadge';
import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { projects } from '@/lib/projects';
import styles from './Work.module.css';

const coverSizes = '(min-width: 1280px) 588px, (min-width: 768px) 45vw, 100vw';

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="section-work relative overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <h2 id="work-title" className="mb-10 text-4xl font-bold tracking-tight md:text-5xl">Selected work</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => {
            const featured = index === 0;
            const verticalPan = featured || project.slug === 'spiritkawanua' || project.slug === 'aegis';
            const { props: hoverCover } = getImageProps({
              src: project.gallery[0] ?? project.thumbnail,
              alt: '',
              fill: true,
              sizes: coverSizes,
            });

            return (
              <article
                key={project.slug}
                className={['group relative flex flex-col rounded-3xl border border-white/10 bg-[#111] focus-within:border-white/50', styles.card, verticalPan && styles.vertical, featured && 'md:col-span-2 md:grid md:grid-cols-2'].filter(Boolean).join(' ')}
              >
                <div className={'relative aspect-[21/13] overflow-hidden rounded-t-3xl bg-black' + (featured ? ' md:aspect-auto md:rounded-tr-none md:rounded-bl-3xl' : '')}>
                  <picture className="absolute inset-0">
                    <source
                      media="(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
                      srcSet={hoverCover.srcSet}
                      sizes={hoverCover.sizes}
                    />
                    <Image
                      src={project.thumbnail}
                      alt=""
                      fill
                      sizes={coverSizes}
                      className={'object-cover ' + styles.cover}
                      loading="lazy"
                    />
                  </picture>
                  <span
                    aria-hidden="true"
                    className={'pointer-events-none absolute right-4 top-4 hidden size-9 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-xl md:flex ' + styles.arrow}
                  >
                    <FiArrowUpRight size={16} />
                  </span>
                </div>
                <div className={'flex flex-1 flex-col p-6' + (featured ? ' lg:p-9' : '')}>
                  <p className="mb-2 text-sm text-white/65">{project.category}{project.year && <> · {project.year}</>}</p>
                  <h3 className={'mb-3 text-2xl font-bold' + (featured ? ' md:text-3xl' : '')}>{project.title}</h3>
                  <p className="mb-5 text-sm leading-relaxed text-white/70">{project.overview}</p>
                  <ul aria-label="Technology stack" className="mb-5 flex flex-wrap gap-2 text-xs text-white/75">
                    {project.stack.map((technology) => (
                      <TechnologyBadge key={technology} name={technology} />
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
