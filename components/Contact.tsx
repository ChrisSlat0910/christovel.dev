import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { FiArrowUpRight, FiMail, FiGitBranch } from 'react-icons/fi';
import { contactEmail, professionalTitle, socialLinks } from '@/lib/profile';
import styles from './Contact.module.css';

const emailLink = 'mailto:' + contactEmail;
const profileLinks = [
  { Icon: FaGithub, href: socialLinks.GitHub, label: 'GitHub' },
  { Icon: FaLinkedin, href: socialLinks.LinkedIn, label: 'LinkedIn' },
];

export default function Contact() {

  return (
    <>
      <section id="contact" className="section-contact relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-24 pb-16">

          {/* Eyebrow */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/[0.04] text-white/50 text-[11px] mb-10"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Let&apos;s Connect
          </div>

          {/* Giant headline */}
          <div className="mb-16">
            <h2
              className="text-[clamp(3rem,9vw,8rem)] font-bold text-white leading-[0.95] tracking-tight"
              style={{ fontFamily: 'var(--font-logo)' }}
            >
              Let&apos;s build<br />
              <span className="text-white/65">something</span><br />
              <span
                className="inline-block"
                style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.35)', color: 'white' }}
              >
                incredible.
              </span>
            </h2>
          </div>

          {/* 3-card info row */}
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16"
          >
            {/* Card 1 — Email + Social links */}
            <div className="flex flex-col gap-4 p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02]">
              <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.07] flex items-center justify-center">
                <FiMail className="text-white" size={15} />
              </div>
              <div className="flex-1">
                <p className="text-xs text-white/65 uppercase tracking-widest mb-3">Contact</p>

                {/* Email */}
                <a
                  href={emailLink}
                  className="group flex items-center gap-2 mb-2.5 hover:opacity-80 transition-opacity min-w-0"
                >
                  <FiMail size={12} className="text-white/30 shrink-0" />
                  <span className="text-sm text-white font-medium truncate">{contactEmail}</span>
                  <FiArrowUpRight size={12} className="text-white/20 group-hover:text-white/50 transition-colors shrink-0" />
                </a>

                {/* LinkedIn */}
                <a
                  href={socialLinks.LinkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 mb-2.5 hover:opacity-80 transition-opacity min-w-0"
                >
                  <FaLinkedin size={12} className="text-[#0A66C2] shrink-0" />
                  <span className="text-sm text-white/70 truncate">linkedin.com/in/christovelslat</span>
                  <FiArrowUpRight size={12} className="text-white/20 group-hover:text-white/50 transition-colors shrink-0" />
                </a>

                {/* GitHub */}
                <a
                  href={socialLinks.GitHub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 hover:opacity-80 transition-opacity min-w-0"
                >
                  <FaGithub size={12} className="text-white/60 shrink-0" />
                  <span className="text-sm text-white/70 truncate">github.com/ChrisSlat0910</span>
                  <FiArrowUpRight size={12} className="text-white/20 group-hover:text-white/50 transition-colors shrink-0" />
                </a>
              </div>
            </div>

            {/* Card 2 — Current Project */}
            <div className="flex flex-col gap-3 p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02]">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.07] flex items-center justify-center">
                  <FiGitBranch className="text-white" size={15} />
                </div>
                <span className="flex items-center gap-1.5 text-[10px] text-green-400/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Active
                </span>
              </div>
              <div className="flex-1">
                <p className="text-xs text-white/65 uppercase tracking-widest mb-2">Current Project</p>
                <p className="text-base font-bold text-white mb-1" style={{ fontFamily: 'var(--font-logo)' }}>
                  Vendly
                </p>
                <p className="text-xs text-white/65 leading-relaxed mb-4">
                  Community-based marketplace built with Spring Boot and Next.js 15.
                </p>
                <a
                  href="https://github.com/ChrisSlat0910/vendly"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors"
                >
                  <FaGithub size={12} />
                  View on GitHub
                  <FiArrowUpRight size={11} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>

            {/* Card 3 — Email action */}
            <a
              href={emailLink}
              className="group flex flex-col gap-4 p-6 rounded-2xl text-left cursor-pointer border border-white/10 bg-white hover:bg-white/90 transition-all duration-300"
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-[10px] uppercase tracking-widest font-semibold text-black/70">
                  Start a project
                </span>
                <FiArrowUpRight
                  size={18}
                  className="text-black/30 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </div>
              <div className="mt-auto">
                <p
                  className="text-3xl font-bold text-black leading-tight"
                  style={{ fontFamily: 'var(--font-logo)' }}
                >
                  Email me.
                </p>
                <p className="text-xs text-black/70 mt-2">Opens your email app</p>
              </div>
            </a>
          </div>

          {/* Divider */}
          <div className="h-px bg-white/[0.05] mb-12" />

          <footer aria-label="Portfolio footer">
            <div
              className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
            >
              {/* Brand */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-md bg-white flex items-center justify-center text-black text-xs font-bold tracking-tighter">
                    CS
                  </div>
                  <span className="text-white font-semibold text-sm" style={{ fontFamily: 'var(--font-logo)' }}>
                    Christovel Slat
                  </span>
                </div>
                <p className="text-white/65 text-xs leading-relaxed">{professionalTitle}<br className="sm:hidden" /> · Manado, North Sulawesi, Indonesia</p>
              </div>

              {/* Nav links */}
              <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-1">
                {[
                  { label: 'About', href: '#about' },
                  { label: 'Projects', href: '#work' },
                  { label: 'Skills', href: '#experience' },
                  { label: 'Contact', href: '#contact' },
                ].map(({ label, href }) => (
                  <a key={label} href={href} className={styles.navigation + ' inline-flex min-h-11 items-center rounded-sm text-sm text-white/75'}>
                    {label}
                  </a>
                ))}
              </nav>

              {/* Socials */}
              <div className="flex items-center gap-3">
                {profileLinks.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    data-network={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.social + ' grid size-11 place-items-center rounded-full border border-white/15 bg-white/[0.03] text-white/75'}
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Copyright */}
            <div className="mt-10 pt-6 border-t border-white/[0.03] flex items-center justify-between">
              <p className="text-white/65 text-xs">&copy; {new Date().getFullYear()} Christovel Slat. All rights reserved.</p>
            </div>
          </footer>

        </div>
      </section>

    </>
  );
}
