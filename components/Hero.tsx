import Image from "next/image";
import { FiArrowRight, FiDownload } from "react-icons/fi";

export default function Hero() {
  return (
    <section id="home" className="section-hero relative min-h-[80svh] lg:min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left Content */}
          <div
            className="flex-1 text-center lg:text-left"
          >
            <div className="text-4xl lg:text-5xl font-semibold text-white mb-6 tracking-tight">
              Christovel Slat
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white leading-tight mb-4">
              Frontend-Focused Developer
            </h1>

            <p className="mb-10 text-lg leading-relaxed text-white/70 sm:text-xl">
              I build web applications with React, Next.js, and TypeScript,
              from marketplace dashboards to interactive tourism experiences.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-4">
              <a href="#work" className="btn-white px-8 py-3.5 rounded-xl border border-white">
                View My Work <FiArrowRight aria-hidden="true" />
              </a>
              <a href="/Christovel_Clever_Slat_Frontend_CV.pdf" download className="btn-outline px-8 py-3.5 rounded-xl">
                Download CV <FiDownload aria-hidden="true" />
              </a>
            </div>

          </div>

          {/* Right Content - Hero Image (hidden on mobile) */}
          <div
            className="hidden lg:flex flex-1 relative w-full max-w-md lg:max-w-[440px] mx-auto lg:ml-auto mt-10 lg:mt-0"
          >
            {/* Background Blob/Shape */}
            <div className="absolute inset-0 bg-white/[0.03] rounded-[3rem] transform rotate-3 scale-105 border border-white/5" />
            
            {/* Main Image */}
            <div className="relative w-full rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl border border-white/10 bg-[#111]">
              <Image
                src="/Profesional_1.jpeg"
                alt="Christovel Slat"
                fill
                sizes="(min-width: 1024px) 440px, 1px"
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
