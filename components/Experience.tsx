const capabilities = [
  {
    title: 'Frontend systems',
    summary: 'React, Next.js, TypeScript',
    detail: 'Responsive interfaces, reusable components, and REST API integration. On Vendly, the listing editor pairs the form with a live preview.',
    project: '/projects/vendly',
  },
  {
    title: 'Backend and data',
    summary: 'Spring Boot, PostgreSQL, Redis',
    detail: 'API development, relational data modeling, and versioned Flyway migrations. Vendly also uses Redis for rate limiting.',
    project: '/projects/vendly',
  },
  {
    title: 'Content and interactive media',
    summary: 'WordPress, JavaScript, Marzipano',
    detail: 'MyLikupang combines a tourism catalog with interactive 360° tours across eight destinations.',
    project: '/projects/mylikupang',
  },
  {
    title: 'Android development',
    summary: 'Java, Android SDK, Firebase',
    detail: 'SpiritKawanua combines a REST API, in-app article browsing, and push notifications for breaking news.',
    project: '/projects/spiritkawanua',
  },
];

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="skills-title" className="section-experience relative overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <h2 id="skills-title" className="mb-10 text-4xl font-bold tracking-tight md:text-5xl">Skills &amp; expertise</h2>
        <div className="grid items-start gap-4 md:grid-cols-2">
          {capabilities.map(({ title, summary, detail, project }) => (
            <details key={title} className="card p-6">
              <summary className="cursor-pointer rounded-md text-lg font-semibold">
                {title}
                <span className="mt-2 block text-sm font-normal text-white/70">{summary}</span>
              </summary>
              <p className="mt-4 leading-relaxed text-white/75">{detail}</p>
              <a href={project} className="mt-4 inline-flex rounded-md text-sm font-medium underline underline-offset-4">
                See an example <span className="sr-only"> of {title.toLowerCase()}</span>
              </a>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
