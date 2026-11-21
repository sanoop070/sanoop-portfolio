"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Brain,
  Network,
  Cpu,
  Server,
  Code2,
  Cloud,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

interface SkillItem {
  id: string;
  name: string;
  category: string;
  color: string;
  textColor: string;
  icon: React.ElementType;
  items: string[];
  tabSide: "right" | "left" | "none";
}

const SKILLS_DATA: SkillItem[] = [
  {
    id: "pytorch",
    name: "PyTorch & Deep Learning",
    category: "MODEL ARCHITECTURE",
    color: "#FFD43B", // Accent Yellow
    textColor: "#111111",
    icon: Brain,
    items: ["Neural Networks", "TorchVision", "Loss Optimization", "Model Pruning"],
    tabSide: "right",
  },
  {
    id: "federated",
    name: "Federated Learning",
    category: "DISTRIBUTED PRIVACY",
    color: "#2563EB", // Cobalt Blue
    textColor: "#FFFFFF",
    icon: Network,
    items: ["Flower / PySyft", "Differential Privacy", "Local Gradient Aggregation", "Decentralized Nodes"],
    tabSide: "left",
  },
  {
    id: "llm-nlp",
    name: "NLP & LLM Agents",
    category: "LANGUAGE INTELLIGENCE",
    color: "#A7F3D0", // Soft Mint
    textColor: "#111111",
    icon: Sparkles,
    items: ["Groq Llama-3 API", "Embeddings & Vector RAG", "Prompt Pipelines", "Explainable Ranking"],
    tabSide: "right",
  },
  {
    id: "fastapi",
    name: "FastAPI & SQLAlchemy",
    category: "BACKEND INFRASTRUCTURE",
    color: "#FF5500", // Safety Orange
    textColor: "#FFFFFF",
    icon: Server,
    items: ["Asynchronous Endpoints", "Pydantic Schemas", "PostgreSQL / SQLite", "RESTful Pipelines"],
    tabSide: "left",
  },
  {
    id: "languages",
    name: "Python / Java / JS",
    category: "POLYGLOT CORE",
    color: "#FBCFE8", // Blush Pink
    textColor: "#111111",
    icon: Code2,
    items: ["Python 3.12 (NumPy/Pandas)", "Java OOP Core", "TypeScript & Next.js", "C / C++ Basics"],
    tabSide: "right",
  },
  {
    id: "cloud-devops",
    name: "Docker & AWS",
    category: "DEPLOYMENT & OPS",
    color: "#E2E8F0", // Slate Paper
    textColor: "#111111",
    icon: Cloud,
    items: ["Containerization", "EC2 & S3", "CI/CD Workflows", "Vercel Edge & Netlify"],
    tabSide: "none",
  },
];

export default function JigsawSkills() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILLS_DATA.map((skill, index) => {
          const Icon = skill.icon;
          const isSelected = selectedSkill === skill.id;

          return (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              whileHover={{ y: -4, scale: 1.02 }}
              onClick={() => setSelectedSkill(isSelected ? null : skill.id)}
              className="relative cursor-pointer select-none group"
            >
              {/* Jigsaw Interlocking Pin Visual Details */}
              <div
                className="relative rounded-2xl border-2 border-[#111111] p-5 hard-shadow transition-all duration-200 overflow-hidden"
                style={{ backgroundColor: skill.color }}
              >
                {/* Visual Jigsaw Knob Graphic */}
                <div
                  className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-2 border-[#111111] hidden lg:block z-10"
                  style={{ backgroundColor: skill.color }}
                />

                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="p-2 rounded-xl border-2 border-[#111111] bg-white hard-shadow-sm"
                    style={{ color: "#111111" }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className="font-mono text-[9px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full border border-[#111111] bg-white/80"
                    style={{ color: "#111111" }}
                  >
                    {skill.category}
                  </span>
                </div>

                {/* Skill Name */}
                <h3
                  className="font-display text-2xl tracking-wide mb-3 leading-tight"
                  style={{ color: skill.textColor }}
                >
                  {skill.name}
                </h3>

                {/* Tags / Subskills */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t-2 border-[#111111]/20">
                  {skill.items.map((sub, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center text-[11px] font-mono font-medium px-2 py-0.5 rounded-md border border-[#111111] bg-white/90 text-[#111111]"
                    >
                      <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-600 inline" />
                      {sub}
                    </span>
                  ))}
                </div>

                {/* Corner Stamp */}
                <div className="mt-3 flex justify-between items-center text-[10px] font-mono opacity-70">
                  <span style={{ color: skill.textColor }}>PIECE #0{index + 1}</span>
                  <span style={{ color: skill.textColor }}>STATUS: PRODUCTION-READY</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
