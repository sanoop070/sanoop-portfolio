"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowUp, Copy, Check, Clock, MapPin, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/SocialIcons";

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [bengaluruTime, setBengaluruTime] = useState("");

  const email = "sanoopkvinu@gmail.com";

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setBengaluruTime(new Intl.DateTimeFormat("en-IN", options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#FAF9F6] border-t-4 border-[#111111] pt-16 pb-12 px-6 sm:px-12 mt-24">
      {/* Tape strip on top border */}
      <div className="absolute -top-3 left-12 w-28 h-6 tape-strip z-10 -rotate-1 pointer-events-none" />
      <div className="absolute -top-3 right-16 w-24 h-6 tape-strip-clear z-10 rotate-2 pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Callout */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-10 border-b-2 border-[#111111]">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono text-xs font-black uppercase tracking-widest text-[#52525B]">
                AVAILABLE FOR FULL-TIME ROLES &amp; COLLABORATIONS
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl text-[#111111] tracking-tight leading-none">
              LET&apos;S BUILD SOMETHING RELIABLE.
            </h2>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 bg-white hover:bg-[#FFD43B] border-2 border-[#111111] px-4 py-2 rounded-xl hard-shadow-sm font-mono text-xs font-bold transition-all"
            aria-label="Back to top"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Middle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Col 1: Bio & Email copy */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-[#111111] text-[#FFD43B] flex items-center justify-center font-display font-black text-sm border border-[#111111]">
                SV
              </div>
              <span className="font-display text-2xl tracking-wide text-[#111111]">
                SANOOP K VINU
              </span>
            </div>
            <p className="text-sm text-[#52525B] leading-relaxed max-w-sm">
              AI/ML Engineer crafting privacy-first federated architectures, applied deep learning pipelines, and tactile human-centric interfaces.
            </p>

            {/* Copy email action pill */}
            <div className="pt-2">
              <div className="inline-flex items-center bg-white border-2 border-[#111111] rounded-xl p-1.5 hard-shadow-sm">
                <span className="font-mono text-xs px-3 font-bold text-[#111111]">
                  {email}
                </span>
                <button
                  onClick={copyToClipboard}
                  className="bg-[#FFD43B] hover:bg-[#FACC15] text-[#111111] p-2 rounded-lg border border-[#111111] transition-all flex items-center space-x-1"
                  aria-label="Copy Email"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span className="font-mono text-[10px] font-bold">COPIED!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="font-mono text-[10px] font-bold">COPY</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-xs font-black uppercase tracking-wider text-[#111111] pb-1 border-b border-[#111111]/30">
              NAVIGATION
            </h4>
            <ul className="space-y-1.5 font-mono text-xs">
              <li>
                <Link href="/" className="hover:text-[#FF5500] hover:underline">
                  01. Home &amp; Hero
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#FF5500] hover:underline">
                  02. About &amp; Credentials
                </Link>
              </li>
              <li>
                <Link href="/works" className="hover:text-[#FF5500] hover:underline">
                  03. Selected Works &amp; Case Studies
                </Link>
              </li>
              <li>
                <Link href="/playground" className="hover:text-[#FF5500] hover:underline">
                  04. 2D Retro Arcade Playground
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FF5500] hover:underline">
                  05. Contact Legal Notepad
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Location & Live Bengaluru Clock + Rubber Stamp */}
          <div className="md:col-span-4 space-y-4">
            <div className="bg-white border-2 border-[#111111] rounded-xl p-4 hard-shadow-sm space-y-2">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold text-[#111111]">
                <MapPin className="w-4 h-4 text-[#FF5500]" />
                <span>BENGALURU, KARNATAKA, INDIA</span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-mono text-[#52525B]">
                <Clock className="w-4 h-4 text-[#2563EB]" />
                <span>LOCAL TIME (IST):</span>
                <span className="font-bold text-[#111111] bg-[#FFD43B] px-1.5 py-0.5 rounded border border-[#111111]">
                  {bengaluruTime || "12:00:00 PM"}
                </span>
              </div>
            </div>

            {/* Official Archival Stamp */}
            <div className="p-3 border-2 border-dashed border-[#DC2626] rounded-xl text-center rotate-1 select-none">
              <span className="font-mono text-[10px] font-black uppercase text-[#DC2626] tracking-widest block">
                OFFICIAL SPECIFICATION // 2026
              </span>
              <span className="font-display text-xl text-[#DC2626] font-black tracking-wider">
                ENGINEERING NOTEBOOK VERIFIED
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t-2 border-[#111111]/20 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-[#52525B]">
          <p>© 2026 Sanoop K Vinu. Handcrafted with Next.js, Tailwind CSS &amp; Framer Motion.</p>
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com/sanoop070"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 hover:text-[#111111]"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/sanoop-k-vinu"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 hover:text-[#111111]"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${email}`}
              className="flex items-center space-x-1 hover:text-[#111111]"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
