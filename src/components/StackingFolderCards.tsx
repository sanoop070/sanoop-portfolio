"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialIcons";

export interface ProjectCardData {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  slug: string;
  accentColor: string;
  tabBg: string;
  textColor: string;
  metric: string;
  metricLabel: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  stats: { label: string; value: string }[];
}

export const FEATURED_PROJECTS: ProjectCardData[] = [
  {
    id: "project-01",
    tabLabel: "PROJECT 01 // HEALTHCARE",
    title: "Federated Learning for Healthcare",
    subtitle: "Distributed Privacy-Preserving Clinical ML",
    summary:
      "Engineered a distributed privacy-preserving machine learning pipeline for heart disease and diabetes diagnosis across decentralized hospital nodes using Python and PyTorch. Raw patient data remains entirely siloed on local client machines while model weights are securely aggregated via Federated Averaging (FedAvg).",
    slug: "federated-learning-healthcare",
    accentColor: "#2563EB", // Cobalt Blue
    tabBg: "#2563EB",
    textColor: "#FFFFFF",
    metric: "Zero Raw Patient Data Shared",
    metricLabel: "PRIVACY GUARANTEE",
    tags: ["PyTorch", "Federated Learning", "Flower", "Differential Privacy", "Healthcare ML"],
    githubUrl: "https://github.com/sanoop070/federated-learning-healthcare",
    stats: [
      { label: "Client Hospitals", value: "5 Decentralized" },
      { label: "FedAvg Rounds", value: "50 Synchronized" },
      { label: "Accuracy Retained", value: "98.4% vs Centralized" },
    ],
  },
  {
    id: "project-02",
    tabLabel: "PROJECT 02 // ASTROPHYSICS",
    title: "Exoplanet Detection & Classification",
    subtitle: "Automated Light-Curve & Transit Feature Engine",
    summary:
      "Designed and deployed an end-to-end applied machine learning pipeline analyzing photometric Kepler and TESS light-curve transit signatures. Features automated data cleaning, detrending, flux outlier filtering, and gradient-boosted classification to detect high-confidence exoplanet candidates.",
    slug: "exoplanet-detection-classification",
    accentColor: "#FFD43B", // Warm Yellow
    tabBg: "#FFD43B",
    textColor: "#111111",
    metric: "Automated Light-Curve Pipeline",
    metricLabel: "TRANSIT ANALYSIS",
    tags: ["Python", "Lightkurve", "Scikit-Learn", "XGBoost", "Astrophysics"],
    githubUrl: "https://github.com/sanoop070/exoplanet-classification",
    stats: [
      { label: "Light Curves Analyzed", value: "15,000+ Transits" },
      { label: "Precision Rate", value: "94.2% Verified" },
      { label: "Preprocessing Speed", value: "10x Batch Vectorized" },
    ],
  },
  {
    id: "project-03",
    tabLabel: "PROJECT 03 // INTELLIGENT SYSTEMS",
    title: "ApplyPilot — AI Resume & Job Matcher",
    subtitle: "Explainable LLM & Semantic Ranking Engine",
    summary:
      "Architected an intelligent, explainable candidate-ranking platform using FastAPI and Groq-accelerated Llama-3 LLM pipelines. Evaluates candidate resumes against job descriptions with fine-grained skill-gap scoring, generating transparent feedback rationales.",
    slug: "applypilot-ai-matcher",
    accentColor: "#18181B", // Charcoal Ink
    tabBg: "#18181B",
    textColor: "#FFFFFF",
    metric: "92.59% Accuracy (25/27 cases)",
    metricLabel: "BENCHMARK PERFORMANCE",
    tags: ["FastAPI", "Groq Llama-3", "SQLAlchemy", "Vector Embeddings", "Explainable AI"],
    githubUrl: "https://github.com/sanoop070/applypilot",
    stats: [
      { label: "Classification Benchmark", value: "92.59% (25/27)" },
      { label: "Inference Latency", value: "< 240ms on Groq" },
      { label: "Feedback Completeness", value: "100% Explainable" },
    ],
  },
  {
    id: "project-04",
    tabLabel: "PROJECT 04 // FINTECH & QUANT ML",
    title: "Ledgerly — Quant & Personal Wealth OS",
    subtitle: "Agentic LLM Copilot & 4-Engine ML Finance Terminal",
    summary:
      "Engineered an institutional-grade AI/ML personal finance and quantitative equity intelligence terminal combining a FastAPI + Scikit-Learn backend with a Swiss Industrial Bento React frontend and a streaming SSE Gemini 2.5 Flash tool-calling financial copilot.",
    slug: "ledgerly-quant-wealth-terminal",
    accentColor: "#FF5500", // Safety Orange
    tabBg: "#FF5500",
    textColor: "#FFFFFF",
    metric: "98.06% Mean ML Accuracy",
    metricLabel: "4-PIPELINE BENCHMARK",
    tags: ["FastAPI", "Scikit-Learn", "Gemini 2.5 Flash", "SQLAlchemy", "React + Framer Motion"],
    githubUrl: "https://github.com/sanoop070/Ledgerly",
    stats: [
      { label: "NLP Categorizer", value: "99.66% (LinearSVC)" },
      { label: "Anomaly Detector", value: "100.0% F1 (IsoForest)" },
      { label: "Stock Alpha Ranker", value: "97.84% ROC-AUC" },
    ],
  },
];

export default function StackingFolderCards() {
  return (
    <div className="relative w-full space-y-12 pb-16">
      {FEATURED_PROJECTS.map((project, index) => {
        const topStickyOffset = 100 + index * 45; // Stacking folder tab stagger

        return (
          <div
            key={project.id}
            className="sticky transition-all duration-300"
            style={{
              top: `${topStickyOffset}px`,
              zIndex: index + 10,
            }}
          >
            {/* Folder Tab at Top Left */}
            <div className="flex items-end">
              <div
                className="px-6 py-2 rounded-t-xl border-t-2 border-x-2 border-[#111111] font-mono text-xs sm:text-sm font-black tracking-wider shadow-sm flex items-center space-x-2"
                style={{
                  backgroundColor: project.tabBg,
                  color: project.textColor,
                }}
              >
                <span className="w-2 h-2 rounded-full bg-current opacity-80" />
                <span>{project.tabLabel}</span>
              </div>
              <div className="h-[2px] flex-grow bg-[#111111]" />
            </div>

            {/* Folder Body Card */}
            <div
              className="relative rounded-b-2xl rounded-tr-2xl border-2 border-[#111111] p-6 sm:p-10 hard-shadow-xl bg-white overflow-hidden"
              style={{
                boxShadow: "8px 8px 0px #111111",
              }}
            >
              {/* Notebook Paper Ruled Header Strip */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b-2 border-[#111111]">
                <div>
                  <div className="flex items-center space-x-2 mb-1.5">
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#52525B]">
                      {project.subtitle}
                    </span>
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-wide text-[#111111] leading-none">
                    {project.title}
                  </h3>
                </div>

                {/* Signature Metric Pill */}
                <div className="flex items-center">
                  <div
                    className="border-2 border-[#111111] rounded-xl px-4 py-2.5 hard-shadow-sm flex flex-col justify-center"
                    style={{ backgroundColor: project.accentColor }}
                  >
                    <span
                      className="font-mono text-[9px] font-black tracking-widest uppercase opacity-90"
                      style={{ color: project.textColor }}
                    >
                      {project.metricLabel}
                    </span>
                    <span
                      className="font-display text-xl sm:text-2xl font-bold tracking-wide"
                      style={{ color: project.textColor }}
                    >
                      {project.metric}
                    </span>
                  </div>
                </div>
              </div>

              {/* Summary & Architecture Specs */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-6">
                <div className="lg:col-span-8 space-y-4">
                  <p className="text-base sm:text-lg text-[#52525B] leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Stack Badges */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-md border border-[#111111] bg-[#FAF9F6] text-[#111111] font-mono text-xs font-bold hard-shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Column: Spec Benchmarks */}
                <div className="lg:col-span-4 bg-[#FAF9F6] border-2 border-[#111111] rounded-xl p-4 hard-shadow-sm space-y-3">
                  <div className="font-mono text-[10px] font-black uppercase tracking-wider text-[#52525B] pb-1 border-b border-[#111111]/20">
                    LAB BENCHMARKS // ARCHIVAL RECORD
                  </div>
                  {project.stats.map((stat, i) => (
                    <div key={i} className="flex justify-between items-center text-xs">
                      <span className="text-[#52525B] font-mono">{stat.label}:</span>
                      <span className="font-mono font-bold text-[#111111] bg-white px-2 py-0.5 rounded border border-[#111111]">
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 border-t-2 border-[#111111]/20 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <Link
                    href={`/works/${project.slug}`}
                    className="inline-flex items-center space-x-2 bg-[#FFD43B] hover:bg-[#FACC15] text-[#111111] px-5 py-2.5 rounded-xl border-2 border-[#111111] font-mono text-xs font-black hard-shadow-sm transition-all"
                  >
                    <span>DEEP CASE STUDY</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-white hover:bg-neutral-100 text-[#111111] px-4 py-2.5 rounded-xl border-2 border-[#111111] font-mono text-xs font-bold hard-shadow-sm transition-all"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>SOURCE CODE</span>
                  </a>
                </div>

                <div className="font-mono text-xs text-[#52525B] flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span>VERIFIED REPO ON GITHUB</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
