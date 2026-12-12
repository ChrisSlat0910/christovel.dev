import Image from 'next/image';
import { contactEmail, socialLinks } from '@/lib/profile';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import TechnologyBadge from '@/components/TechnologyBadge';

const socials = [
  { icon: FaLinkedin, href: socialLinks.LinkedIn, label: 'LinkedIn' },
  { icon: FaGithub, href: socialLinks.GitHub, label: 'GitHub' },
];

const featuredSkills = ['React', 'Next.js', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL', 'Docker'];

const experienceList = [
  { role: 'Freelance Web Developer', company: 'Self-employed', period: '2021 – 2023', note: 'Built responsive client websites and handled requirements, wireframes, deployment, and handover.' },
  { role: 'Project-Based Web Developer', company: 'Ministry of Tourism and Creative Economy', period: 'Oct 2022 – Dec 2022', note: 'Developed a 360° tour for eight destinations in two months and integrated a catalog across three categories.' },
  { role: 'Mobile Application Developer', company: 'SpiritKawanua News', period: 'Mar 2022 – Aug 2022', note: 'Developed the Java Android app with REST APIs, WebView article rendering, and push notifications.' },
];

const education = [
  { qualification: 'MSc in Informatics Engineering', institution: 'Universitas Hasanuddin', period: '2024 – 2026' },
  { qualification: 'Bachelor of Applied Science (D4) in Informatics Engineering', institution: 'Politeknik Negeri Manado', period: '2019 – 2023', detail: 'GPA 3.55 / 4.00' },
];

export default function About() {
  return (
    <section id="about" className="section-about py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 md:px-10">

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-semibold text-white mb-4 tracking-tight">
            About Christovel
          </h2>
          <p className="text-white/70 text-base md:text-lg max-w-xl mx-auto">
            Based in Manado, Indonesia.
          </p>
        </div>

        {/* 2-Column layout */}
        <div className="grid md:grid-cols-12 gap-5">
          
          {/* Left Column - Profile Card */}
          <div
            className="md:col-span-5 flex flex-col p-5 rounded-[1.5rem]"
            style={{ background: '#0D0D0D', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/4.5] mb-6 border border-white/5">
              <Image
                fill
                sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 90vw"
                src="/Profesional_1.jpeg"
                alt="Christovel Slat"
                className="w-full h-full object-cover object-top opacity-90 mix-blend-lighten"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 inset-x-0 flex justify-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-black/60 backdrop-blur text-white text-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  Available for work
                </div>
              </div>
            </div>

            <div className="px-1">
              <h3 className="text-2xl font-semibold text-white mb-2">Christovel Clever Slat</h3>
              <p className="text-white/50 text-base mb-6">Software engineer and full-stack developer.</p>
              
              <div className="flex gap-3 mb-8">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} aria-label={s.label} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors">
                    <s.icon size={16} />
                  </a>
                ))}
              </div>

              <div className="flex flex-col gap-4 pt-6 border-t border-white/[0.05]">
                 <div className="flex items-center gap-4 text-white/60 text-sm">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40">📍</div> 
                    Manado, Indonesia
                 </div>
                 <div className="flex items-center gap-4 text-white/60 text-sm">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40">✉️</div> 
                    <a href={'mailto:' + contactEmail} className="rounded-sm hover:text-white">{contactEmail}</a>
                 </div>
                 <div className="flex items-center gap-4 text-white/60 text-sm">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40">🗣️</div> 
                    Indonesian (native), English (intermediate)
                 </div>
              </div>
            </div>
          </div>

          {/* Right Column - Info Card */}
          <div
            className="md:col-span-7 flex flex-col p-8 rounded-[1.5rem]"
            style={{ background: '#0D0D0D', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-10">
              I have a master’s degree in Informatics Engineering and build full-stack web and mobile applications. My work includes an interactive tourism site, a community marketplace prototype, and an Android news app.
            </p>

            <ul aria-label="Core technologies" className="mb-10 flex flex-wrap gap-2 border-b border-white/10 pb-8">
              {featuredSkills.map((skill) => <TechnologyBadge key={skill} name={skill} />)}
            </ul>

            <h3 className="mb-6 text-xl font-semibold">Work experience</h3>
            <div className="flex flex-col gap-6 relative">
              {/* Vertical line marker for timeline */}
              <div className="absolute left-1.5 top-2 bottom-2 w-px bg-white/10" />

              {experienceList.map((exp, i) => (
                <div key={i} className="relative pl-8 group">
                  {/* Dot marker */}
                  <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full border-2 border-[#0D0D0D] bg-white/20 group-hover:bg-white/60 transition-colors z-10" />
                  
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-1">
                    <span className="text-white text-base font-semibold">{exp.role}</span>
                    <span className="text-white/65 text-xs md:text-sm font-mono mt-1 md:mt-0">{exp.period}</span>
                  </div>
                  <div className="text-white/60 text-sm mb-1">{exp.company}</div>
                  <div className="text-white/65 text-xs">{exp.note}</div>
                </div>
              ))}
            </div>
            <div className="mt-10 border-t border-white/10 pt-8">
              <h3 className="mb-5 text-xl font-semibold">Education</h3>
              <ul className="space-y-5">
                {education.map(({ qualification, institution, period, detail }) => (
                  <li key={qualification}>
                    <p className="font-semibold">{qualification}</p>
                    <p className="mt-1 text-sm text-white/70">{institution} · {period}</p>
                    {detail && <p className="mt-1 text-sm text-white/70">{detail}</p>}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
