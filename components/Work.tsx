import TechnologyBadge from '@/components/TechnologyBadge';
import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { projects } from '@/lib/projects';
import styles from './Work.module.css';
import WorkPreview from './WorkPreview';

const coverSizes = '(min-width: 1152px) 530px, (min-width: 768px) 45vw, 100vw';

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="section-work relative overflow-hidden py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <h2 id="work-title" className="mb-7 text-4xl font-bold tracking-tight md:text-5xl">Selected work</h2>
        <WorkPreview>
          {projects.map((project, index) => {
            const firstRow = index < 2;
            const lastCard = index === projects.length - 1;
            const verticalPan = index === 0 || project.slug === 'spiritkawanua' || project.slug === 'aegis';
            const { props: hoverCover } = getImageProps({
              src: project.gallery[0] ?? project.thumbnail,
              alt: '',
              fill: true,
              sizes: coverSizes,
            });

            return (
              <article
                key={project.slug}
                className={['group relative flex flex-col rounded-2xl border border-white/10 bg-[#111] focus-within:border-white/50', styles.card, verticalPan && styles.vertical, firstRow ? 'lg:col-span-3' : 'lg:col-span-2', lastCard && 'md:max-lg:col-span-2 md:max-lg:grid md:max-lg:grid-cols-2'].filter(Boolean).join(' ')}
              >
                <div className={styles.media + ' relative h-36 overflow-hidden rounded-t-2xl bg-black sm:h-40' + (lastCard ? ' md:max-lg:h-auto md:max-lg:rounded-tr-none md:max-lg:rounded-bl-2xl' : '')}>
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
                <div className="flex flex-1 flex-col p-4">
                  <p className="mb-1 text-xs text-white/65">{project.category}{project.year && <> · {project.year}</>}</p>
                  <h3 className="mb-2 text-xl font-bold">{project.title}</h3>
                  <p className="mb-3 line-clamp-2 text-sm leading-relaxed text-white/70">{project.description}</p>
                  <ul aria-label="Technology stack" className="mb-2 flex flex-wrap gap-1.5 text-xs text-white/75">
                    {project.stack.slice(0, 3).map((technology) => (
                      <TechnologyBadge key={technology} name={technology} />
                    ))}
                  </ul>
                  <Link
                    href={'/projects/' + project.slug}
                    data-project-preview={project.slug}
                    aria-haspopup="dialog"
                    aria-label={'Preview ' + project.title}
                    className="mt-auto inline-flex w-fit items-center gap-2 rounded-md min-h-11 text-sm font-semibold after:absolute after:inset-0 after:rounded-3xl group-hover:underline"
                  >
                    Preview project <FiArrowUpRight aria-hidden="true" className={styles.ctaArrow} />
                  </Link>
                </div>
              </article>
            );
          })}
        </WorkPreview>
      </div>
    </section>
  );
}
