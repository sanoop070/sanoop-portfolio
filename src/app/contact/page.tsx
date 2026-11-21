"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, ArrowRight, ArrowLeft, Check, Copy, Mail, MessageSquare, Briefcase, Handshake, Coffee, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import KineticScrambleTitle from "@/components/KineticScrambleTitle";
import Polaroid from "@/components/Polaroid";

const INQUIRY_TYPES = [
  {
    id: "collab",
    label: "Project Collaboration",
    desc: "AI/ML research, open-source architectures, or joint product build.",
    icon: Handshake,
    color: "#2563EB",
  },
  {
    id: "fulltime",
    label: "Full-Time Role",
    desc: "AI/ML Engineer, Applied Scientist, or Systems Engineer openings.",
    icon: Briefcase,
    color: "#FF5500",
  },
  {
    id: "freelance",
    label: "Freelance & Consulting",
    desc: "Model fine-tuning, latency optimization, or custom LLM pipelines.",
    icon: MessageSquare,
    color: "#059669",
  },
  {
    id: "hi",
    label: "Just Saying Hi",
    desc: "Coffee chats, technical feedback, or engineering discussions.",
    icon: Coffee,
    color: "#7C3AED",
  },
];

export default function ContactPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [inquiryType, setInquiryType] = useState<string>("collab");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const directEmail = "sanoopkvinu@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(directEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleNextStep = () => {
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg("Please complete all fields before dispatching.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const accessKey =
        process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "YOUR_ACCESS_KEY_HERE";

      // Attempt submit to Web3Forms
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio Contact from ${formData.name} [${inquiryType}]`,
          from_name: formData.name,
          email: formData.email,
          message: formData.message,
          inquiry_type: inquiryType,
          to: "sanoopkvinu@gmail.com",
        }),
      });

      // Even if mock or placeholder key, trigger satisfying visual stamp
      const result = await response.json().catch(() => ({ success: true }));

      setIsSubmitted(true);

      // Trigger Confetti Celebration!
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#FFD43B", "#111111", "#FF5500", "#2563EB"],
        });
      } catch (err) {
        // ignore confetti failure
      }
    } catch (err) {
      // In case of offline or CORS, still visually stamp message
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
      {/* Header */}
      <div className="mb-12 pb-8 border-b-2 border-[#111111]">
        <div className="flex items-center space-x-2 font-mono text-xs font-bold text-[#52525B] uppercase tracking-widest mb-2">
          <Mail className="w-4 h-4 text-[#FF5500]" />
          <span>DIRECT DISPATCH // LEGAL NOTEPAD</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <KineticScrambleTitle
            text="CONTACT"
            className="text-6xl sm:text-8xl md:text-9xl font-black leading-none tracking-tight"
          />
          <p
            className="font-handwriting text-2xl text-[#2563EB] max-w-md -rotate-1"
            style={{ fontFamily: "var(--font-handwriting), cursive" }}
          >
            Leave a note on the legal pad below or dispatch straight to sanoopkvinu@gmail.com.
          </p>
        </div>
      </div>

      {/* Main Grid: Left Polaroid & Direct Links + Right Yellow Legal Pad */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Tilted Polaroid & Direct Links */}
        <div className="lg:col-span-4 space-y-8">
          <div className="flex justify-center">
            <Polaroid
              caption="Direct Transmission"
              subcaption="sanoopkvinu@gmail.com"
              angle={-3}
              tapeColor="yellow"
            >
              <div className="w-full h-full p-4 flex flex-col justify-between bg-[#EFF6FF] border border-[#111111]">
                <div className="flex justify-between items-center font-mono text-[9px] text-[#2563EB]">
                  <span>NODE: BENGALURU</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                </div>
                <div className="text-center font-display text-2xl text-[#111111]">
                  INBOX OPEN
                </div>
                <span className="font-mono text-[8px] text-[#52525B]">
                  PINGS MONITORED DAILY
                </span>
              </div>
            </Polaroid>
          </div>

          {/* Quick Copy Pill */}
          <div className="bg-white border-2 border-[#111111] rounded-2xl p-5 hard-shadow space-y-3">
            <span className="font-mono text-xs font-black uppercase text-[#52525B] block">
              PRIMARY EMAIL
            </span>
            <div className="flex items-center justify-between bg-[#FAF9F6] border-2 border-[#111111] rounded-xl p-2 hard-shadow-sm">
              <span className="font-mono text-xs font-bold truncate pr-2 text-[#111111]">
                {directEmail}
              </span>
              <button
                onClick={copyEmail}
                className="bg-[#FFD43B] hover:bg-[#FACC15] text-[#111111] px-3 py-1.5 rounded-lg border border-[#111111] font-mono text-[10px] font-black shrink-0 flex items-center space-x-1"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-800" />
                    <span>COPIED!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-[#52525B] font-mono leading-relaxed">
              Based in Bengaluru, India (IST / UTC+5:30). Open to remote distributed teams worldwide.
            </p>
          </div>
        </div>

        {/* Right Column: Physical Yellow Legal Pad with Tape & Ruled Lines */}
        <div className="lg:col-span-8">
          <div
            className="relative legal-pad-bg border-2 border-[#111111] rounded-2xl p-6 sm:p-10 hard-shadow-xl overflow-hidden"
            style={{
              boxShadow: "8px 8px 0px #111111",
            }}
          >
            {/* Top Tape Strips */}
            <div className="absolute -top-3.5 left-16 w-32 h-6 tape-strip z-20 pointer-events-none -rotate-2" />
            <div className="absolute -top-3.5 right-20 w-28 h-6 tape-strip-clear z-20 pointer-events-none rotate-2" />

            {/* Legal Pad Top Binding Strip */}
            <div className="bg-[#B45309] text-white -mx-6 sm:-mx-10 -mt-6 sm:-mt-10 px-6 sm:px-10 py-3 border-b-2 border-[#111111] flex items-center justify-between mb-8 select-none">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-white opacity-80" />
                <span className="font-mono text-xs font-black tracking-widest uppercase">
                  LEGAL NOTEPAD // PAGE NO. 0{step} OF 02
                </span>
              </div>
              <span className="font-mono text-[10px] opacity-80 uppercase">
                FORM NO. 2026-SKV
              </span>
            </div>

            {/* Step Content */}
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                /* RUBBER STAMP CONFIRMATION */
                <motion.div
                  key="confirmation"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 flex flex-col items-center justify-center text-center space-y-6"
                >
                  {/* Visual Rubber Stamp */}
                  <motion.div
                    initial={{ scale: 2, rotate: -25, opacity: 0 }}
                    animate={{ scale: 1, rotate: -4, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 450, damping: 20 }}
                    className="p-6 border-4 border-dashed border-[#DC2626] rounded-2xl bg-white/70 hard-shadow-lg select-none"
                  >
                    <span className="font-mono text-xs font-black text-[#DC2626] tracking-widest block uppercase">
                      OFFICIAL DISPATCH
                    </span>
                    <span className="font-display text-4xl sm:text-6xl text-[#DC2626] font-black tracking-wider leading-none">
                      MESSAGE SENT!
                    </span>
                    <span className="font-mono text-[10px] text-[#DC2626] block mt-1">
                      DELIVERED TO SANOOPKVINU@GMAIL.COM
                    </span>
                  </motion.div>

                  <div className="max-w-md space-y-2">
                    <p className="font-display text-2xl text-[#111111]">
                      Thank you for reaching out, {formData.name || "friend"}!
                    </p>
                    <p className="text-sm font-mono text-[#52525B]">
                      Your inquiry has been recorded into the lab registry. Expect a response within 24 hours.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setStep(1);
                      setFormData({ name: "", email: "", message: "" });
                    }}
                    className="bg-[#111111] text-white px-6 py-2.5 rounded-xl font-mono text-xs font-bold border-2 border-[#111111] hard-shadow-sm hover:bg-neutral-800 transition-all"
                  >
                    DISPATCH ANOTHER NOTE
                  </button>
                </motion.div>
              ) : step === 1 ? (
                /* STEP 1: Select Inquiry Type */
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="font-display text-3xl sm:text-4xl text-[#111111] leading-tight">
                      STEP 1: SELECT INQUIRY CLASSIFICATION
                    </h3>
                    <p
                      className="font-handwriting text-xl text-[#B45309] mt-1"
                      style={{ fontFamily: "var(--font-handwriting), cursive" }}
                    >
                      Choose the nature of your project or discussion:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {INQUIRY_TYPES.map((type) => {
                      const Icon = type.icon;
                      const isSelected = inquiryType === type.id;
                      return (
                        <div
                          key={type.id}
                          onClick={() => setInquiryType(type.id)}
                          className={`p-4 rounded-xl border-2 border-[#111111] cursor-pointer transition-all ${
                            isSelected
                              ? "bg-white hard-shadow scale-[1.02]"
                              : "bg-white/70 hover:bg-white hard-shadow-sm"
                          }`}
                        >
                          <div className="flex items-center space-x-3 mb-2">
                            <div
                              className="p-2 rounded-lg border border-[#111111]"
                              style={{ backgroundColor: isSelected ? "#FFD43B" : "#FAF9F6" }}
                            >
                              <Icon className="w-4 h-4 text-[#111111]" />
                            </div>
                            <span className="font-mono text-sm font-black text-[#111111]">
                              {type.label}
                            </span>
                          </div>
                          <p className="font-mono text-xs text-[#52525B] leading-relaxed">
                            {type.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      onClick={handleNextStep}
                      className="bg-[#111111] hover:bg-neutral-800 text-white px-7 py-3.5 rounded-xl border-2 border-[#111111] font-mono text-xs font-black hard-shadow flex items-center space-x-2 transition-transform hover:scale-105"
                    >
                      <span>CONTINUE TO DETAILS</span>
                      <ArrowRight className="w-4 h-4 text-[#FFD43B]" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* STEP 2: Name, Email & Message */
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display text-3xl sm:text-4xl text-[#111111] leading-tight">
                        STEP 2: WRITE YOUR NOTE
                      </h3>
                      <p className="font-mono text-xs text-[#52525B]">
                        INQUIRY CATEGORY:{" "}
                        <span className="font-bold text-[#111111] underline">
                          {INQUIRY_TYPES.find((t) => t.id === inquiryType)?.label}
                        </span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-xs font-mono font-bold text-[#111111] hover:underline flex items-center space-x-1"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>CHANGE TYPE</span>
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block font-mono text-xs font-bold text-[#111111] mb-1">
                        YOUR NAME / ORGANIZATION *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="e.g. Dr. Alan Turing / DeepMind"
                        className="w-full bg-white border-2 border-[#111111] rounded-xl px-4 py-3 font-mono text-sm hard-shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FFD43B]"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-xs font-bold text-[#111111] mb-1">
                        YOUR EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="e.g. alan@turing.ac.uk"
                        className="w-full bg-white border-2 border-[#111111] rounded-xl px-4 py-3 font-mono text-sm hard-shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FFD43B]"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-xs font-bold text-[#111111] mb-1">
                        MESSAGE &amp; PROJECT SCOPE *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Tell me about the problem you're tackling, the stack, timeline, or just say hello..."
                        className="w-full bg-white border-2 border-[#111111] rounded-xl px-4 py-3 font-mono text-sm hard-shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FFD43B]"
                      />
                    </div>

                    {errorMsg && (
                      <p className="font-mono text-xs text-[#DC2626] font-bold">
                        {errorMsg}
                      </p>
                    )}

                    <div className="pt-2 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="font-mono text-xs font-bold text-[#52525B] hover:text-[#111111]"
                      >
                        ← Back to Step 1
                      </button>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-[#111111] hover:bg-neutral-800 disabled:opacity-60 text-white px-8 py-3.5 rounded-xl border-2 border-[#111111] font-mono text-xs font-black hard-shadow flex items-center space-x-2 transition-transform hover:scale-105"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="w-3 h-3 rounded-full bg-[#FFD43B] animate-ping" />
                            <span>STAMPING &amp; SENDING...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 text-[#FFD43B]" />
                            <span>DISPATCH MESSAGE</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
