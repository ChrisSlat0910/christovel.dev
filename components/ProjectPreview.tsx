'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { FiArrowUpRight, FiX } from 'react-icons/fi';
import { projects } from '@/lib/projects';
import TechnologyBadge from './TechnologyBadge';
import styles from './Work.module.css';

export default function ProjectPreview({ slug, onClose }: { slug: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    const preview = dialog.current;
    if (preview && !preview.open) preview.showModal();
  }, []);

  function dismiss() {
    dialog.current?.close();
    onClose();
  }

  if (!project) return null;

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-preview-title"
      className={styles.preview + ' fixed inset-0 m-auto w-[calc(100%-1.5rem)] max-w-6xl max-h-[calc(100dvh-1.5rem)] overflow-hidden rounded-2xl border border-white/15 bg-[#0c0c0c] p-0 text-white shadow-2xl sm:w-[calc(100%-3rem)] sm:rounded-3xl'}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <div className="relative">
        <button
          type="button"
          aria-label="Close project preview"
          className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full border border-white/20 bg-black/90 hover:bg-white/15 sm:right-5 sm:top-5"
          onClick={dismiss}
        >
          <FiX size={20} aria-hidden="true" />
        </button>

        <div className="grid max-h-[calc(100dvh-1.5rem)] overflow-y-auto lg:h-[min(85dvh,52rem)] lg:grid-cols-[2fr_3fr] lg:overflow-hidden">
          <div className="min-w-0 border-b border-white/10 bg-[#080808] px-5 pb-6 pt-7 sm:px-8 lg:overflow-y-auto lg:border-b-0 lg:border-r lg:py-10">
            <p className="mb-3 pr-12 text-sm text-white/70">{[project.category, project.year].filter(Boolean).join(' · ')}</p>
            <h2 id="project-preview-title" className="mb-4 pr-10 text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h2>
            <p className="mb-6 text-sm leading-relaxed text-white/75 sm:text-base">{project.overview}</p>

            <h3 className="mb-3 text-sm font-semibold">Technology stack</h3>
            <ul className="mb-6 flex flex-wrap gap-2">
              {project.stack.map((technology) => <TechnologyBadge key={technology} name={technology} />)}
            </ul>

            <h3 className="mb-3 text-sm font-semibold">Project highlights</h3>
            <ul className="mb-6 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/75">
              {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>

            <div className="flex flex-wrap gap-2">
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer" className="btn-white min-h-11">
                  {project.linkLabel ?? 'View live project'} <FiArrowUpRight aria-hidden="true" />
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="btn-outline min-h-11">
                  Source code <FiArrowUpRight aria-hidden="true" />
                </a>
              )}
              <Link href={'/projects/' + project.slug} className="btn-outline min-h-11" onClick={dismiss}>
                Full case study
              </Link>
            </div>
          </div>

          <div aria-label="Project gallery" className="min-w-0 space-y-5 p-5 sm:p-8 lg:overflow-y-auto lg:pr-16">
            {project.gallery.map((screenshot, index) => {
              const caption = project.galleryCaptions?.[screenshot] ?? project.title + ' · Screenshot ' + (index + 1);
              const tall = project.slug === 'spiritkawanua';

              return (
                <figure key={screenshot} className={tall ? 'mx-auto max-w-xs' : undefined}>
                  <div className={'relative overflow-hidden rounded-xl border border-white/10 bg-black ' + (tall ? 'aspect-[10/17]' : 'aspect-[16/11]')}>
                    <Image src={screenshot} alt={caption} fill sizes={tall ? '320px' : '(min-width: 1024px) 610px, 90vw'} className="object-contain" />
                  </div>
                  {project.galleryCaptions?.[screenshot] && <figcaption className="mt-2 text-xs text-white/65">{caption}</figcaption>}
                </figure>
              );
            })}
          </div>
        </div>
      </div>
    </dialog>
  );
}
