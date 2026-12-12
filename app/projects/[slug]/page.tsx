import TechnologyBadge from '@/components/TechnologyBadge';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/lib/projects';
import { siteUrl } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  const url = siteUrl ? new URL('/projects/' + project.slug, siteUrl) : undefined;

  return {
    title: project.title + ' | Christovel Slat',
    description: project.description,
    ...(url && {
      alternates: { canonical: url },
      openGraph: {
        title: project.title + ' | Christovel Slat',
        description: project.description,
        url,
        images: [{ url: project.thumbnail, width: 840, height: 520, alt: project.title }],
      },
    }),
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="mx-auto max-w-6xl px-6 py-12 sm:px-10 sm:py-20">
      <Link href="/#work" className="mb-10 inline-flex min-h-11 items-center rounded-md text-sm text-white/75 hover:text-white">
        ← Back to selected work
      </Link>
      <header className="mb-12 max-w-3xl">
        <p className="mb-3 text-sm text-white/65">{project.category}{project.year && <> · {project.year}</>}</p>
        <h1 className="mb-5 text-4xl font-bold tracking-tight sm:text-6xl">{project.title}</h1>
        <p className="text-lg leading-relaxed text-white/75">{project.overview}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {project.link && <a href={project.link} className="btn-white">{project.linkLabel ?? 'View live project'}</a>}
          {project.github && <a href={project.github} className="btn-outline">View source on GitHub</a>}
        </div>
      </header>

      {project.caseStudy && (
        <section aria-labelledby="case-study-title" className="mb-12">
          <h2 id="case-study-title" className="mb-5 text-2xl font-semibold">Case study</h2>
          <dl className="grid gap-4 md:grid-cols-3">
            {([
              ['Project scope', project.caseStudy.scope],
              ['Implementation decision', project.caseStudy.decision],
              ['What shipped', project.caseStudy.delivery],
            ] as const).map(([label, value]) => (
              <div key={label} className="card p-6">
                <dt className="mb-3 font-semibold">{label}</dt>
                <dd className="text-sm leading-relaxed text-white/75">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <div className="mb-12 grid gap-6 md:grid-cols-2">
        <section className="card p-6">
          <h2 className="mb-4 text-xl font-semibold">Project highlights</h2>
          <ul className="list-disc space-y-2 pl-5 text-white/75">
            {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        </section>
        <section className="card p-6">
          <h2 className="mb-4 text-xl font-semibold">Technology stack</h2>
          <ul aria-label="Core technologies" className="mb-5 flex flex-wrap gap-2">
            {project.stack.map((technology) => <TechnologyBadge key={technology} name={technology} />)}
          </ul>
          <ul className="list-disc space-y-2 pl-5 text-white/75">
            {project.techStackText.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </section>
      </div>

      <section aria-labelledby="gallery-title">
        <h2 id="gallery-title" className="mb-6 text-2xl font-semibold">Project gallery</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {project.gallery.map((screenshot, index) => {
            const caption = project.galleryCaptions?.[screenshot] ?? project.title + ' · Screenshot ' + (index + 1);

            return (
              <figure key={screenshot} className="card overflow-hidden">
                <a href={screenshot} className="relative block aspect-[4/3] bg-black" aria-label={'Open full-size screenshot: ' + caption}>
                  <Image src={screenshot} alt="" fill sizes="(min-width: 1152px) 524px, (min-width: 640px) 45vw, 90vw" className="object-contain" />
                </a>
                <figcaption className="px-4 py-3 text-sm text-white/75">{caption}</figcaption>
              </figure>
            );
          })}
        </div>
      </section>
    </main>
  );
}
