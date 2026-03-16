"use client";
import { motion } from "framer-motion";
import { ArrowDown, Mail, Github, Linkedin } from "lucide-react";
import { resumeData } from "@/lib/resumeData";

const stats = [
  { num: 100, suffix: "K+", label: "Records\nAnalyzed" },
  { num: 15, suffix: "+", label: "KPI\nDashboards" },
  { num: 3, suffix: "", label: "Major\nProjects" },
  { num: 6, suffix: "", label: "Certifications\nEarned" },
];

function Counter({ num, suffix }: { num: number; suffix: string }) {
  return (
    <motion.span
      className="font-display text-5xl text-[#00d2ff] leading-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1}}
    >
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        onViewportEnter={(entry) => {
          const el = entry?.target as HTMLElement;
          if (!el || el.dataset.counted) return;
          el.dataset.counted = "1";
          const dur = 1500;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(eased * num) + suffix;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }}
        viewport={{ once: true }}
      >
        0{suffix}
      </motion.span>
    </motion.span>
  );
}

const stagger = {
  container: { animate: { transition: { staggerChildren: 0.1 } } },
  item: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  },
};

export default function Hero({ ready }: { ready: boolean }) {
  const { basics } = resumeData;

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center px-6 md:px-10 pt-20">
      <motion.div
        className="max-w-6xl mx-auto w-full"
        variants={stagger.container}
        initial="initial"
        animate={ready ? "animate" : "initial"}
      >
        {/* Label */}
        <motion.div
          variants={stagger.item}
          className="flex items-center gap-3 font-mono text-[11px] text-[#00d2ff] tracking-[4px] uppercase mb-6"
        >
          <span className="w-10 h-px bg-[#00d2ff]" />
          <span className="animate-[pulse2_2s_ease-in-out_infinite]">Available for Opportunities</span>
        </motion.div>

        {/* Name */}
        <motion.h1 variants={stagger.item} className="font-display leading-[0.88] tracking-wide mb-4">
          <span className="block text-[clamp(72px,12vw,160px)] text-[#e8edf5]">PRINCE</span>
          <span
            className="block text-[clamp(72px,12vw,160px)]"
            style={{ WebkitTextStroke: "2px #00d2ff", color: "transparent" }}
          >
            SONI
          </span>
        </motion.h1>

        {/* Title */}
        <motion.p
          variants={stagger.item}
          className="font-mono text-[clamp(12px,2vw,17px)] text-[#6b7a96] uppercase tracking-[3px] mb-8"
        >
          Data Analyst ·{" "}
          <span className="text-[#00d2ff] font-medium">Power BI</span> · SQL · Python ·{" "}
          <span className="text-[#00d2ff] font-medium">Business Intelligence</span>
        </motion.p>

        {/* Summary */}
        <motion.p
          variants={stagger.item}
          className="max-w-2xl text-[17px] leading-[1.85] text-[#e8edf5]/80 mb-10 pl-5 border-l-2 border-[#00d2ff]"
        >
          Experienced in analyzing{" "}
          <span className="text-[#00d2ff] font-semibold">100K+ structured datasets</span> to uncover user
          behavior patterns and actionable insights. Built{" "}
          <span className="text-[#00d2ff] font-semibold">15+ KPI dashboards</span> using Power BI and
          Tableau — turning raw data into business strategy.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={stagger.item} className="flex flex-wrap gap-4 mb-16">
          <button
            onClick={() => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" })}
            className="px-9 py-4 bg-gradient-to-r from-[#00d2ff] to-[#0099cc] text-[#050810] font-bold text-[13px] tracking-[2px] uppercase rounded hover:scale-105 hover:shadow-[0_0_40px_rgba(0,210,255,0.4)] transition-all"
          >
            View Experience
          </button>
          <a
            href="/resume.pdf"
            download
            className="px-9 py-4 border border-[#00d2ff] text-[#00d2ff] font-semibold text-[13px] tracking-[2px] uppercase rounded hover:bg-[#00d2ff]/10 hover:scale-105 transition-all"
          >
            Download Resume
          </a>
        </motion.div>

        {/* Social quick links */}
        <motion.div variants={stagger.item} className="flex gap-5 mb-16">
          <a
            href={`mailto:${basics.email}`}
            className="flex items-center gap-2 text-[12px] font-mono text-[#6b7a96] hover:text-[#00d2ff] transition-colors"
          >
            <Mail size={14} /> {basics.email}
          </a>
          <a
            href={basics.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[12px] font-mono text-[#6b7a96] hover:text-[#00d2ff] transition-colors"
          >
            <Linkedin size={14} /> LinkedIn
          </a>
          <a
            href={basics.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[12px] font-mono text-[#6b7a96] hover:text-[#00ff9d] transition-colors"
          >
            <Github size={14} /> GitHub
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div variants={stagger.item} className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i}>
              <motion.div
                className="font-display text-5xl text-[#00d2ff] leading-none"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                onViewportEnter={(el) => {
                  const span = (el?.target as HTMLElement)?.querySelector(".counter-num") as HTMLElement;
                  if (!span || span.dataset.done) return;
                  span.dataset.done = "1";
                  const dur = 1600;
                  const st = performance.now();
                  const t = (now: number) => {
                    const p = Math.min((now - st) / dur, 1);
                    span.textContent = Math.round((1 - Math.pow(1 - p, 3)) * s.num) + s.suffix;
                    if (p < 1) requestAnimationFrame(t);
                  };
                  requestAnimationFrame(t);
                }}
              >
                <span className="counter-num">0{s.suffix}</span>
              </motion.div>
              <p
                className="font-mono text-[10px] text-[#6b7a96] uppercase tracking-[2px] mt-2 whitespace-pre-line"
              >
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#6b7a96]"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
      >
        <span className="font-mono text-[10px] tracking-[3px] uppercase">Scroll</span>
        <ArrowDown size={16} />
      </motion.div>
    </section>
  );
}
