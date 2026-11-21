"use client";

import { useState } from "react";
import { GraduationCap, Award, Users, BookOpen, Download, ArrowUpRight, Sparkles } from "lucide-react";
import KineticScrambleTitle from "@/components/KineticScrambleTitle";
import Polaroid from "@/components/Polaroid";

const SECTIONS = [
  { id: "bio", label: "BIO // PHILOSOPHY", icon: BookOpen },
  { id: "education", label: "EDUCATION", icon: GraduationCap },
  { id: "certifications", label: "CERTIFICATIONS", icon: Award },
  { id: "leadership", label: "LEADERSHIP & FESTS", icon: Users },
];

export default function AboutPage() {
  const [activeSection, setActiveSection] = useState("bio");

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -100;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
      {/* Header */}
      <div className="mb-14 pb-8 border-b-2 border-[#111111]">
        <div className="flex items-center space-x-2 font-mono text-xs font-bold text-[#52525B] uppercase tracking-widest mb-2">
          <Sparkles className="w-4 h-4 text-[#FF5500]" />
          <span>DOSSIER // CREDENTIALS &amp; BACKGROUND</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <KineticScrambleTitle
            text="ABOUT"
            className="text-6xl sm:text-8xl md:text-9xl font-black leading-none tracking-tight"
          />
          <p
            className="font-handwriting text-2xl text-[#2563EB] max-w-md -rotate-1"
            style={{ fontFamily: "var(--font-handwriting), cursive" }}
          >
            Engineering notebook pages detailing academic foundations, industry accreditations, and leadership.
          </p>
        </div>
      </div>

      {/* Main Layout: Sticky Left Section Pills & Right Content Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Sticky Navigation Column */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28 space-y-6">
            <div className="bg-white border-2 border-[#111111] rounded-2xl p-4 hard-shadow space-y-2">
              <span className="font-mono text-[10px] font-black uppercase tracking-wider text-[#52525B] block px-3 py-1">
                SECTIONS
              </span>
              <nav className="space-y-1.5">
                {SECTIONS.map((sec) => {
                  const Icon = sec.icon;
                  const isActive = activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      onClick={() => scrollToSection(sec.id)}
                      className={`w-full flex items-center space-x-2.5 px-3.5 py-2.5 rounded-xl font-mono text-xs font-bold text-left transition-all border-2 ${
                        isActive
                          ? "bg-[#FFD43B] border-[#111111] text-[#111111] hard-shadow-sm"
                          : "border-transparent text-[#52525B] hover:bg-[#FAF9F6] hover:text-[#111111]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{sec.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Polaroid Snapshot in Sidebar */}
            <div className="flex justify-center pt-2">
              <Polaroid
                caption="Bengaluru, KA // 2026"
                subcaption="Sanoop K Vinu"
                angle={-2}
                tapeColor="yellow"
              >
                <div className="w-full h-full p-4 flex flex-col justify-between bg-[#FEE2E2] border border-[#111111]">
                  <span className="font-mono text-[9px] font-bold text-[#DC2626]">
                    ENGINEER IDENTITY
                  </span>
                  <div className="text-center font-display text-2xl text-[#111111]">
                    AI/ML &amp; SYSTEMS
                  </div>
                  <span className="font-mono text-[8px] text-[#52525B]">EAST POINT // VTU</span>
                </div>
              </Polaroid>
            </div>

            {/* Quick Resume Download Action */}
            <div className="pt-2">
              <a
                href="mailto:sanoopkvinu@gmail.com?subject=Resume%20Request%20for%20Sanoop%20K%20Vinu"
                className="w-full bg-[#111111] hover:bg-neutral-800 text-white p-3.5 rounded-xl border-2 border-[#111111] font-mono text-xs font-bold hard-shadow flex items-center justify-center space-x-2 transition-all"
              >
                <Download className="w-4 h-4 text-[#FFD43B]" />
                <span>REQUEST COMPLETE CV / RESUME</span>
              </a>
            </div>
          </div>
        </aside>

        {/* Right Content Stream */}
        <div className="lg:col-span-8 space-y-16">
          {/* 1. BIO & PHILOSOPHY */}
          <section id="bio" className="scroll-mt-28 space-y-6">
            <div className="relative">
              <h2 className="font-display text-4xl sm:text-5xl text-[#111111] tracking-wide inline-block">
                BIO &amp; SYSTEMS PHILOSOPHY
              </h2>
              {/* Hand-drawn SVG marker underline */}
              <svg
                className="w-48 h-3 text-[#FF5500] mt-1"
                viewBox="0 0 200 9"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2.5 6.5C45.5 2.5 120.5 1.5 197.5 6.5"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="bg-white border-2 border-[#111111] rounded-2xl p-6 sm:p-8 hard-shadow space-y-4 text-base sm:text-lg text-[#52525B] leading-relaxed relative">
              <div className="absolute -top-3 left-10 w-24 h-5 tape-strip pointer-events-none -rotate-1" />
              <p>
                I am an applied AI/ML Engineer based in Bengaluru, Karnataka. My engineering focus is centered on{" "}
                <strong className="text-[#111111]">privacy-preserving decentralized machine learning</strong> (Federated Learning), high-accuracy natural language matching pipelines, and pragmatic systems architecture.
              </p>
              <p>
                My philosophy is that AI belongs directly where decisions are made—with minimal latency, strict data confidentiality, and transparent explainability. Rather than treating deep networks as magical black boxes, I build pipelines with verifiable metrics, rigorous unit tests, and telemetry dashboards.
              </p>
              <p>
                When I am not training models or optimizing FastAPI endpoints, I explore retro vector game mechanics, capture street photography, and mentor junior developers in local tech circles.
              </p>
            </div>
          </section>

          {/* 2. EDUCATION */}
          <section id="education" className="scroll-mt-28 space-y-6">
            <div className="relative">
              <h2 className="font-display text-4xl sm:text-5xl text-[#111111] tracking-wide inline-block">
                ACADEMIC FOUNDATION
              </h2>
              {/* Hand-drawn SVG marker underline */}
              <svg
                className="w-44 h-3 text-[#2563EB] mt-1"
                viewBox="0 0 200 9"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3 5.5C50 2 130 3 197 7"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="bg-white border-2 border-[#111111] rounded-2xl p-6 sm:p-8 hard-shadow relative">
              <div className="absolute -top-3 right-12 w-20 h-5 tape-strip-clear pointer-events-none rotate-2" />
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b-2 border-[#111111]">
                <div>
                  <span className="font-mono text-xs font-black text-[#2563EB] uppercase tracking-wider block mb-1">
                    UNDERGRADUATE DEGREE
                  </span>
                  <h3 className="font-display text-3xl text-[#111111]">
                    BACHELOR OF ENGINEERING (B.E.)
                  </h3>
                  <p className="font-bold text-base text-[#111111]">
                    Computer Science &amp; Engineering (CSE)
                  </p>
                </div>
                <div className="sm:text-right font-mono text-xs text-[#52525B]">
                  <span className="bg-[#FAF9F6] border border-[#111111] px-2.5 py-1 rounded-md inline-block font-bold">
                    Bengaluru, India
                  </span>
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <p className="font-medium text-[#111111]">
                  East Point College of Engineering and Technology (EPCET)
                </p>
                <p className="font-mono text-xs text-[#52525B]">
                  Affiliated with Visvesvaraya Technological University (VTU)
                </p>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  Rigorous coursework covering Data Structures &amp; Algorithms, Operating Systems, Database Management Systems, Computer Networks, Machine Learning Foundations, and Distributed Systems.
                </p>
              </div>
            </div>
          </section>

          {/* 3. CERTIFICATIONS */}
          <section id="certifications" className="scroll-mt-28 space-y-6">
            <div className="relative">
              <h2 className="font-display text-4xl sm:text-5xl text-[#111111] tracking-wide inline-block">
                INDUSTRY &amp; UNIVERSITY CERTIFICATIONS
              </h2>
              {/* Hand-drawn SVG marker underline */}
              <svg
                className="w-56 h-3 text-[#FFD43B] mt-1"
                viewBox="0 0 200 9"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 6C60 2.5 140 3 198 6.5"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Columbia University Certification */}
              <div className="bg-[#FAF9F6] border-2 border-[#111111] rounded-2xl p-6 hard-shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-black text-[#2563EB] uppercase">
                    ACADEMIC CERTIFICATE
                  </span>
                  <Award className="w-5 h-5 text-[#2563EB]" />
                </div>
                <h3 className="font-display text-2xl text-[#111111] leading-tight">
                  COLUMBIA UNIVERSITY
                </h3>
                <p className="font-mono text-xs font-bold text-[#52525B]">
                  Applied Machine Learning &amp; Artificial Intelligence
                </p>
                <p className="text-xs text-[#52525B] leading-relaxed">
                  Comprehensive study of mathematical modeling, supervised &amp; unsupervised learning algorithms, reinforcement learning foundations, and ethical AI development.
                </p>
                <div className="pt-2">
                  <span className="inline-block bg-white px-2 py-0.5 rounded border border-[#111111] font-mono text-[10px] font-bold">
                    VERIFIED CREDENTIAL
                  </span>
                </div>
              </div>

              {/* IBM Certification */}
              <div className="bg-[#FAF9F6] border-2 border-[#111111] rounded-2xl p-6 hard-shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-black text-[#FF5500] uppercase">
                    INDUSTRY SPECIALIZATION
                  </span>
                  <Award className="w-5 h-5 text-[#FF5500]" />
                </div>
                <h3 className="font-display text-2xl text-[#111111] leading-tight">
                  IBM PROFESSIONAL CERTIFICATION
                </h3>
                <p className="font-mono text-xs font-bold text-[#52525B]">
                  AI Engineering &amp; Applied Deep Learning
                </p>
                <p className="text-xs text-[#52525B] leading-relaxed">
                  Hands-on engineering in deep neural networks, computer vision, natural language processing with PyTorch, model deployment, and cloud containerization.
                </p>
                <div className="pt-2">
                  <span className="inline-block bg-white px-2 py-0.5 rounded border border-[#111111] font-mono text-[10px] font-bold">
                    VERIFIED CREDENTIAL
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* 4. LEADERSHIP & FESTS */}
          <section id="leadership" className="scroll-mt-28 space-y-6">
            <div className="relative">
              <h2 className="font-display text-4xl sm:text-5xl text-[#111111] tracking-wide inline-block">
                LEADERSHIP &amp; COMMUNITY
              </h2>
              {/* Hand-drawn SVG marker underline */}
              <svg
                className="w-52 h-3 text-[#A7F3D0] mt-1"
                viewBox="0 0 200 9"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 6.5C55 2 135 2 196 6"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="space-y-6">
              {/* Hackathon Organizer Card */}
              <div className="bg-white border-2 border-[#111111] rounded-2xl p-6 hard-shadow relative">
                <div className="absolute -top-3 left-8 w-20 h-5 tape-strip pointer-events-none -rotate-2" />
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
                  <h3 className="font-display text-2xl text-[#111111]">
                    HACKATHON ORGANIZER &amp; TECHNICAL COMMITTEE
                  </h3>
                  <span className="font-mono text-xs font-bold bg-[#FFD43B] px-2.5 py-0.5 rounded-full border border-[#111111]">
                    LEADERSHIP
                  </span>
                </div>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  Spearheaded the technical roadmap, problem statement formulation, and judging evaluation metrics for inter-collegiate 24-hour hackathons. Mentored participating teams on API integration, model optimization, and presentation pitch craft.
                </p>
              </div>

              {/* College Fest Photography Head Card */}
              <div className="bg-white border-2 border-[#111111] rounded-2xl p-6 hard-shadow relative">
                <div className="absolute -top-3 right-8 w-20 h-5 tape-strip-clear pointer-events-none rotate-2" />
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
                  <h3 className="font-display text-2xl text-[#111111]">
                    COLLEGE FEST PHOTOGRAPHY HEAD &amp; MEDIA LEAD
                  </h3>
                  <span className="font-mono text-xs font-bold bg-[#FBCFE8] px-2.5 py-0.5 rounded-full border border-[#111111]">
                    CREATIVE DIRECTION
                  </span>
                </div>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  Directed the student media crew for flagship university cultural and technical festivals. Managed event coverage schedules, photo shoots, post-production color grading, and social storytelling seen by thousands of attendees.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
