"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MapPin, Calendar } from "lucide-react";
import { resumeData } from "@/lib/resumeData";
import { RevealOnScroll } from "./ScrollUtils";

// Pulls numbers/metrics from bullet text
function extractMetric(text: string) {
  const match = text.match(/(\d[\d,.K+%M₹]*[K+%M]?)/);
  return match ? match[0] : null;
}

function HighlightBullet({ text }: { text: string }) {
  const metric = extractMetric(text);
  if (!metric) return <span className="text-[#e8edf5]/80">{text}</span>;
  const parts = text.split(metric);
  return (
    <span className="text-[#e8edf5]/80">
      {parts[0]}
      <span className="inline-flex items-center px-2 py-0.5 mx-0.5 font-mono text-[11px] font-bold text-[#00d2ff] bg-[#00d2ff]/10 border border-[#00d2ff]/25 rounded">
        {metric}
      </span>
      {parts.slice(1).join(metric)}
    </span>
  );
}

function ExpCard({ exp, index }: { exp: (typeof resumeData.experience)[0]; index: number }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <motion.div
      className="glass rounded-2xl overflow-hidden border border-white/[0.06] hover:border-[#00d2ff]/25 transition-all ml-8 md:ml-12 relative"
      whileHover={{ boxShadow: "0 8px 40px rgba(0,210,255,0.08)" }}
    >
      {/* Timeline dot */}
      <span className="absolute -left-[42px] top-7 w-3 h-3 rounded-full bg-[#00d2ff] shadow-[0_0_12px_#00d2ff]" />

      {/* Header */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-7 py-6 flex items-start justify-between gap-4 text-left group"
      >
        <div>
          <h3 className="font-display text-3xl tracking-wide text-[#e8edf5] group-hover:text-[#00d2ff] transition-colors">
            {exp.company}
          </h3>
          <p className="text-[13px] font-semibold text-[#00d2ff] tracking-wide mt-1">{exp.role}</p>
          <div className="flex flex-wrap gap-4 mt-2 text-[12px] text-[#6b7a96] font-mono">
            <span className="flex items-center gap-1.5"><MapPin size={11} /> {exp.location}</span>
            <span className="flex items-center gap-1.5"><Calendar size={11} /> {exp.dates}</span>
          </div>
        </div>
        <div className={`w-8 h-8 rounded-full border flex items-center justify-center flex-shrink-0 mt-1 transition-all ${open ? "border-[#00d2ff]/50 bg-[#00d2ff]/10 text-[#00d2ff]" : "border-white/15 text-[#6b7a96]"}`}>
          {open ? <Minus size={14} /> : <Plus size={14} />}
        </div>
      </button>

      {/* Body */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <ul className="px-7 pb-7 space-y-3">
              {exp.bullets.map((bullet, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex gap-3 text-[14px] leading-relaxed"
                >
                  <span className="text-[#00d2ff] mt-1 flex-shrink-0">▸</span>
                  <HighlightBullet text={bullet} />
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Experience() {
  const { experience } = resumeData;

  return (
    <section id="experience" className="relative z-10 py-28 px-6 md:px-10 max-w-6xl mx-auto">
      <RevealOnScroll>
        <p className="font-mono text-[11px] text-[#00d2ff] tracking-[4px] uppercase mb-3 opacity-80">
          Career Journey
        </p>
        <h2 className="font-display text-[clamp(48px,7vw,80px)] leading-none tracking-wide mb-8">
          WORK{" "}
          <span style={{ WebkitTextStroke: "1px #00d2ff", color: "transparent" }}>EXPERIENCE</span>
        </h2>
      </RevealOnScroll>

      {/* Impact strip */}
      <RevealOnScroll delay={0.1}>
        <div className="glass-cyan rounded-xl p-7 grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16 border border-[#00d2ff]/15">
          {[
            { num: "100K+", label: "Structured records\nanalyzed with SQL & Python" },
            { num: "15+", label: "KPI Dashboards\nin Power BI & Tableau" },
            { num: "6+", label: "Months real-world\ndata analyst experience" },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <span className="font-display text-5xl text-[#00d2ff] block">{item.num}</span>
              <span className="font-mono text-[11px] text-[#6b7a96] uppercase tracking-[1px] whitespace-pre-line mt-2 block leading-relaxed">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </RevealOnScroll>

      {/* Timeline */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#00d2ff] via-[#00d2ff]/40 to-transparent ml-0 hidden md:block" />
        <div className="space-y-5">
          {experience.map((exp, i) => (
            <RevealOnScroll key={exp.company} delay={i * 0.1}>
              <ExpCard exp={exp} index={i} />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
