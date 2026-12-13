'use client';

import dynamic from 'next/dynamic';
import { useRef, useState, type MouseEvent, type ReactNode } from 'react';

const ProjectPreview = dynamic(() => import('./ProjectPreview'), { ssr: false });

export default function WorkPreview({ children }: { children: ReactNode }) {
  const [slug, setSlug] = useState<string | null>(null);
  const opener = useRef<HTMLAnchorElement>(null);

  function openPreview(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest<HTMLAnchorElement>('a[data-project-preview]');
    const projectSlug = link?.dataset.projectPreview;
    if (!link || !projectSlug || !event.currentTarget.contains(link)) return;

    event.preventDefault();
    opener.current = link;
    setSlug(projectSlug);
  }

  function closePreview() {
    setSlug(null);
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  }

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6" onClickCapture={openPreview}>
        {children}
      </div>
      {slug && <ProjectPreview key={slug} slug={slug} onClose={closePreview} />}
    </>
  );
}
