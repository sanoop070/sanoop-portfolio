"use client";

import Link from "next/link";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialIcons";
import KineticScrambleTitle from "@/components/KineticScrambleTitle";
import { ALL_PROJECTS } from "@/data/projects";

export default function WorksPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
      {/* Header with Kinetic Scramble */}
      <div className="mb-14 pb-8 border-b-2 border-[#111111]">
        <div className="flex items-center space-x-2 font-mono text-xs font-bold text-[#52525B] uppercase tracking-widest mb-2">
          <FolderGit2 className="w-4 h-4 text-[#2563EB]" />
          <span>INDEX // ENGINEERING CASE STUDIES</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <KineticScrambleTitle
            text="WORKS"
            className="text-6xl sm:text-8xl md:text-9xl font-black leading-none tracking-tight"
          />
          <p
            className="font-handwriting text-2xl text-[#52525B] max-w-md -rotate-1"
            style={{ fontFamily: "var(--font-handwriting), cursive" }}
          >
            Tactile records of deployed machine learning models, distributed privacy frameworks, and intelligent platforms.
          </p>
        </div>
      </div>

      {/* 2-Column Chamfered Manila Folder Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {ALL_PROJECTS.map((project) => (
          <div
            key={project.id}
            className="relative flex flex-col justify-between rounded-2xl border-2 border-[#111111] bg-white hard-shadow-lg overflow-hidden group hover:-translate-y-1 transition-all duration-200"
            style={{ boxShadow: "6px 6px 0px #111111" }}
          >
            {/* Top Tape Strip */}
            <div
              className="absolute -top-3 left-10 w-24 h-5 tape-strip z-20 pointer-events-none"
              style={{ transform: `rotate(${project.tapeRotation}deg)` }}
            />

            {/* Folder Tab & Header */}
            <div className="p-6 sm:p-8 pb-4">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span
                  className="px-3 py-1 rounded-full font-mono text-xs font-black border border-[#111111] hard-shadow-sm"
                  style={{
                    backgroundColor: project.accentColor,
                    color: project.textColor,
                  }}
                >
                  PROJECT {project.number}
                </span>

                <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-400">
                  {project.status}
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl tracking-wide text-[#111111] leading-tight mb-2">
                {project.title}
              </h2>
              <p className="font-mono text-xs text-[#52525B] uppercase tracking-wider mb-4 font-bold">
                {project.subtitle}
              </p>

              {/* Taped Sticky-Note Metadata */}
              <div className="bg-[#FAF9F6] border-2 border-[#111111] rounded-xl p-4 my-4 hard-shadow-sm space-y-2">
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div>
                    <span className="text-[#52525B] block text-[10px]">ROLE:</span>
                    <strong className="text-[#111111]">{project.role}</strong>
                  </div>
                  <div>
                    <span className="text-[#52525B] block text-[10px]">TIMELINE:</span>
                    <strong className="text-[#111111]">{project.timeline}</strong>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#111111]/20">
                  <span className="text-[#52525B] block text-[10px] font-mono mb-1">
                    PRIMARY STACK:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="bg-white px-2 py-0.5 rounded border border-[#111111] font-mono text-[10px] font-bold text-[#111111]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="font-mono text-[10px] text-[#52525B] py-0.5">
                        +{project.stack.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Summary */}
              <p className="text-sm text-[#52525B] leading-relaxed line-clamp-3">
                {project.summary}
              </p>
            </div>

            {/* Bottom Metric & Actions Bar */}
            <div className="p-6 sm:p-8 pt-4 bg-[#FAF9F6] border-t-2 border-[#111111] flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#52525B] block font-bold">
                  {project.metricLabel}
                </span>
                <span className="font-display text-xl font-black text-[#111111]">
                  {project.metric}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white hover:bg-neutral-100 border-2 border-[#111111] hard-shadow-sm text-[#111111] transition-all"
                  aria-label="View on GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>

                <Link
                  href={`/works/${project.slug}`}
                  className="inline-flex items-center space-x-1.5 bg-[#FFD43B] hover:bg-[#FACC15] text-[#111111] px-4 py-2.5 rounded-xl border-2 border-[#111111] font-mono text-xs font-black hard-shadow-sm transition-all"
                >
                  <span>CASE STUDY</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
