"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/SocialIcons";
import { useState } from "react";

const NAV_ITEMS = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "WORKS", href: "/works" },
  { label: "PLAYGROUND", href: "/playground" },
  { label: "CONTACT", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 py-3.5 backdrop-blur-md bg-[#FAF9F6]/85 border-b-2 border-[#111111]/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left: Circular SV Monogram */}
        <Link
          href="/"
          className="group flex items-center space-x-2.5 focus:outline-none"
        >
          <div className="w-10 h-10 rounded-full bg-[#111111] text-[#FFD43B] flex items-center justify-center font-display font-black text-lg border-2 border-[#111111] hard-shadow-sm group-hover:scale-105 group-hover:-rotate-6 transition-transform">
            SV
          </div>
          <div className="hidden md:flex flex-col">
            <span className="font-bold text-sm tracking-tight leading-none text-[#111111]">
              Sanoop K Vinu
            </span>
            <span className="font-mono text-[10px] text-[#52525B] tracking-wider uppercase">
              AI/ML Engineer
            </span>
          </div>
        </Link>

        {/* Center: Floating Pill Nav (Desktop) */}
        <nav className="hidden lg:flex items-center bg-[#FAF9F6] border-2 border-[#111111] rounded-full p-1 hard-shadow-sm shadow-inner">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-1.5 text-xs font-mono font-bold tracking-wider rounded-full transition-colors z-10 ${
                  isActive ? "text-[#111111]" : "text-[#52525B] hover:text-[#111111]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="navbar-active-pill"
                    className="absolute inset-0 bg-[#FFD43B] rounded-full border-[1.5px] border-[#111111] -z-10 shadow-sm"
                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Social Links + Outlined Contact Pill */}
        <div className="hidden sm:flex items-center space-x-3">
          <a
            href="https://github.com/sanoop070"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-white border-2 border-[#111111] flex items-center justify-center text-[#111111] hard-shadow-sm hover:-translate-y-0.5 hover:bg-[#FFD43B] transition-all"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com/in/sanoop-k-vinu"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-white border-2 border-[#111111] flex items-center justify-center text-[#111111] hard-shadow-sm hover:-translate-y-0.5 hover:bg-[#FFD43B] transition-all"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <Link
            href="/contact"
            className="flex items-center space-x-1.5 bg-transparent hover:bg-[#FFD43B] text-[#111111] px-3.5 py-1.5 rounded-full border-2 border-[#111111] font-mono text-xs font-bold tracking-wider hard-shadow-sm hover:-translate-y-0.5 transition-all"
          >
            <span>CONTACT</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg bg-white border-2 border-[#111111] hard-shadow-sm text-[#111111]"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="lg:hidden mt-3 p-4 bg-[#FAF9F6] border-2 border-[#111111] rounded-2xl hard-shadow"
        >
          <div className="flex flex-col space-y-2">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-xl font-mono text-sm font-bold border-2 transition-all ${
                    isActive
                      ? "bg-[#FFD43B] border-[#111111] hard-shadow-sm"
                      : "border-transparent hover:bg-neutral-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-2 border-t-2 border-[#111111]/20 flex items-center justify-between">
              <div className="flex space-x-2">
                <a
                  href="https://github.com/sanoop070"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white border-2 border-[#111111] hard-shadow-sm"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com/in/sanoop-k-vinu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white border-2 border-[#111111] hard-shadow-sm"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="bg-[#FFD43B] border-2 border-[#111111] px-4 py-2 rounded-lg font-mono text-xs font-black hard-shadow-sm"
              >
                GET IN TOUCH
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
}
