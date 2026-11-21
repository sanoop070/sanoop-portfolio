import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ShieldCheck, Cpu } from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialIcons";
import { ALL_PROJECTS } from "@/data/projects";

// Generate static params for all project slugs
export async function generateStaticParams() {
  return ALL_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = ALL_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-8 py-12">
      {/* Back button */}
      <div className="mb-8">
        <Link
          href="/works"
          className="inline-flex items-center space-x-2 bg-white hover:bg-[#FFD43B] text-[#111111] px-4 py-2 rounded-xl border-2 border-[#111111] font-mono text-xs font-bold hard-shadow-sm transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO ALL WORKS</span>
        </Link>
      </div>

      {/* Manila Folder Dossier Container */}
      <div className="relative bg-white border-2 border-[#111111] rounded-3xl p-6 sm:p-12 hard-shadow-xl overflow-hidden">
        {/* Top Tape Strips */}
        <div className="absolute -top-3 left-16 w-32 h-6 tape-strip z-20 pointer-events-none -rotate-2" />
        <div className="absolute -top-3 right-20 w-28 h-6 tape-strip-clear z-20 pointer-events-none rotate-3" />

        {/* Header Section */}
        <div className="border-b-2 border-[#111111] pb-8 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <span
              className="px-3.5 py-1 rounded-full font-mono text-xs font-black border border-[#111111] hard-shadow-sm"
              style={{
                backgroundColor: project.accentColor,
                color: project.textColor,
              }}
            >
              DOSSIER // PROJECT {project.number}
            </span>

            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-400">
                {project.status}
              </span>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 bg-[#FAF9F6] hover:bg-[#FFD43B] border-2 border-[#111111] px-3.5 py-1 rounded-full font-mono text-xs font-bold hard-shadow-sm transition-all"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GITHUB REPO</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl text-[#111111] tracking-tight leading-tight mb-2">
            {project.title}
          </h1>
          <p className="font-mono text-sm sm:text-base text-[#52525B] font-bold">
            {project.subtitle}
          </p>
        </div>

        {/* Taped Sticky-Note Metadata Panel */}
        <div className="relative bg-[#FAF9F6] border-2 border-[#111111] rounded-2xl p-6 hard-shadow-sm mb-10">
          <div className="absolute -top-3 right-10 w-20 h-4 tape-strip pointer-events-none rotate-2" />
          <h3 className="font-mono text-xs font-black uppercase tracking-widest text-[#52525B] mb-4 pb-2 border-b border-[#111111]/20">
            ENGINEERING SPECIFICATION &amp; METADATA
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
            <div>
              <span className="text-[#52525B] block text-[10px]">ROLE:</span>
              <strong className="text-[#111111] text-sm">{project.role}</strong>
            </div>
            <div>
              <span className="text-[#52525B] block text-[10px]">TIMELINE:</span>
              <strong className="text-[#111111] text-sm">{project.timeline}</strong>
            </div>
            <div>
              <span className="text-[#52525B] block text-[10px]">CORE METRIC:</span>
              <strong className="text-[#2563EB] text-sm">{project.metric}</strong>
            </div>
            <div>
              <span className="text-[#52525B] block text-[10px]">STATUS:</span>
              <strong className="text-emerald-700 text-sm">{project.status}</strong>
            </div>
          </div>

          {/* Tech Stack Pills */}
          <div className="mt-4 pt-4 border-t border-[#111111]/20">
            <span className="text-[#52525B] text-[10px] font-mono uppercase block mb-2 font-bold">
              SYSTEM TECHNOLOGIES &amp; LIBRARIES:
            </span>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="bg-white border border-[#111111] px-3 py-1 rounded-md text-xs font-mono font-bold text-[#111111] hard-shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Case Study Core Body */}
        <div className="space-y-10 text-[#111111]">
          {/* Executive Summary */}
          <section className="space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl tracking-wide flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-[#111111]" />
              <span>EXECUTIVE SUMMARY</span>
            </h2>
            <p className="text-base sm:text-lg text-[#52525B] leading-relaxed">
              {project.summary}
            </p>
          </section>

          {/* Challenge & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* The Challenge */}
            <div className="bg-[#FFF1F2] border-2 border-[#111111] rounded-2xl p-6 hard-shadow-sm space-y-3">
              <span className="font-mono text-xs font-black text-[#E11D48] tracking-widest uppercase">
                THE CHALLENGE &amp; BOTTLENECK
              </span>
              <h3 className="font-display text-2xl text-[#111111]">
                WHY CONVENTIONAL APPROACHES FAIL
              </h3>
              <p className="text-sm text-[#52525B] leading-relaxed">
                {project.challenge}
              </p>
            </div>

            {/* The Solution */}
            <div className="bg-[#ECFDF5] border-2 border-[#111111] rounded-2xl p-6 hard-shadow-sm space-y-3">
              <span className="font-mono text-xs font-black text-[#059669] tracking-widest uppercase">
                THE APPLIED SOLUTION
              </span>
              <h3 className="font-display text-2xl text-[#111111]">
                ENGINEERED ARCHITECTURE
              </h3>
              <p className="text-sm text-[#52525B] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Architecture Details Breakdown */}
          <section className="bg-[#FAF9F6] border-2 border-[#111111] rounded-2xl p-6 sm:p-8 hard-shadow-sm space-y-4">
            <div className="flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-[#2563EB]" />
              <h2 className="font-display text-2xl sm:text-3xl tracking-wide">
                DEEP ARCHITECTURAL COMPONENTS
              </h2>
            </div>
            <ul className="space-y-3">
              {project.architectureDetails.map((detail, idx) => (
                <li
                  key={idx}
                  className="flex items-start space-x-3 text-sm sm:text-base text-[#52525B] bg-white p-3.5 rounded-xl border border-[#111111]"
                >
                  <span className="font-mono font-bold text-xs bg-[#FFD43B] text-[#111111] px-2 py-0.5 rounded border border-[#111111] shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Key Empirical Outcomes */}
          <section className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl tracking-wide flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>EMPIRICAL BENCHMARKS &amp; OUTCOMES</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.keyOutcomes.map((outcome, idx) => (
                <div
                  key={idx}
                  className="bg-white border-2 border-[#111111] rounded-xl p-4 hard-shadow-sm flex flex-col justify-between"
                >
                  <div className="flex items-center space-x-1.5 text-emerald-600 font-mono text-xs font-bold mb-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>BENCHMARK 0{idx + 1}</span>
                  </div>
                  <p className="text-sm font-medium text-[#111111] leading-snug">
                    {outcome}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom Actions */}
          <div className="pt-8 border-t-2 border-[#111111] flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/works"
              className="font-mono text-xs font-bold text-[#111111] hover:underline flex items-center space-x-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>BACK TO ALL CASE STUDIES</span>
            </Link>

            <div className="flex items-center space-x-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#111111] hover:bg-neutral-800 text-white px-5 py-3 rounded-xl border-2 border-[#111111] font-mono text-xs font-bold hard-shadow flex items-center space-x-2 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                <span>INSPECT GITHUB CODEBASE</span>
              </a>
              <Link
                href="/contact"
                className="bg-[#FFD43B] hover:bg-[#FACC15] text-[#111111] px-5 py-3 rounded-xl border-2 border-[#111111] font-mono text-xs font-black hard-shadow flex items-center space-x-2 transition-all"
              >
                <span>DISCUSS THIS ARCHITECTURE</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
