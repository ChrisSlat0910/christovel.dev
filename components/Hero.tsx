import Image from "next/image";
import { cvFilename, cvPath, portraitPath } from "@/lib/profile";
import { FiArrowRight, FiDownload } from "react-icons/fi";

export default function Hero() {
  return (
    <section id="home" className="section-hero relative min-h-[80svh] lg:min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-7 lg:gap-20">
          
          {/* Left Content */}
          <div
            className="flex-1 text-center lg:text-left"
          >
            <div className="text-4xl lg:text-5xl font-semibold text-white mb-6 tracking-tight">
              Christovel Clever Slat
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-white leading-tight mb-4">
              Software Engineer
            </h1>

            <p className="mb-10 text-lg leading-relaxed text-white/70 sm:text-xl">
              Full-stack web and mobile development with JavaScript, TypeScript, Java, and REST APIs.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-4">
              <a href="#work" className="btn-white px-8 py-3.5 rounded-xl border border-white">
                View My Work <FiArrowRight aria-hidden="true" />
              </a>
              <a href={cvPath} download={cvFilename} className="btn-outline px-8 py-3.5 rounded-xl">
                Download CV <FiDownload aria-hidden="true" />
              </a>
            </div>

          </div>

          <div
            className="order-first relative mx-auto w-32 sm:w-40 lg:order-none lg:ml-auto lg:w-full lg:max-w-[440px] lg:flex-1"
          >
            {/* Background Blob/Shape */}
            <div className="absolute inset-0 bg-white/[0.03] rounded-[3rem] transform rotate-3 scale-105 border border-white/5" />
            
            {/* Main Image */}
            <div className="relative w-full rounded-3xl overflow-hidden aspect-square shadow-2xl border border-white/10 bg-[#111]">
              <Image
                src={portraitPath}
                alt="Christovel Clever Slat"
                fill
                sizes="(min-width: 1024px) 440px, (min-width: 640px) 160px, 128px"
                className="object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
