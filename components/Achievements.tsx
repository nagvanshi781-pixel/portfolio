"use client";
import { motion } from "framer-motion";
import { resumeData } from "@/lib/resumeData";
import { RevealOnScroll } from "./ScrollUtils";

export default function Achievements() {
  const { achievements } = resumeData;

  return (
    <section id="achievements" className="relative z-10 py-28 px-6 md:px-10 max-w-6xl mx-auto">
      <RevealOnScroll>
        <p className="font-mono text-[11px] text-[#00d2ff] tracking-[4px] uppercase mb-3 opacity-80">Metrics &amp; Impact</p>
        <h2 className="font-display text-[clamp(48px,7vw,80px)] leading-none tracking-wide mb-16">
          KEY <span style={{ WebkitTextStroke: "1px #f0c040", color: "transparent" }}>ACHIEVEMENTS</span>
        </h2>
      </RevealOnScroll>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
        {achievements.map((item, i) => (
          <RevealOnScroll key={i} delay={i * 0.07}>
            <motion.div
              whileHover={{ y: -8, scale: 1.03 }}
              className="glass rounded-2xl p-7 text-center border border-white/[0.06] hover:border-[#f0c040]/40 transition-all relative overflow-hidden group cursor-default"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Spotlight on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none rounded-2xl"
                style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(240,192,64,0.06), transparent 65%)" }} />

              <span className="text-4xl mb-4 block">{item.icon}</span>
              <div className="font-display text-5xl text-[#f0c040] leading-none mb-2">
                <motion.span
                  onViewportEnter={(entry) => {
                    const el = entry?.target as HTMLElement;
                    if (!el || el.dataset.done) return;
                    el.dataset.done = "1";
                    // Extract numeric portion
                    const raw = item.metric.replace(/[^\d.]/g, "");
                    const target = parseFloat(raw) || 0;
                    if (!target) { el.textContent = item.metric; return; }
                    const suffix = item.metric.replace(/[\d.]/g, "");
                    const dur = 1500;
                    const start = performance.now();
                    const t = (now: number) => {
                      const p = Math.min((now - start) / dur, 1);
                      const v = (1 - Math.pow(1 - p, 3)) * target;
                      el.textContent = (Number.isInteger(target) ? Math.round(v) : v.toFixed(1)) + suffix;
                      if (p < 1) requestAnimationFrame(t);
                    };
                    requestAnimationFrame(t);
                  }}
                  viewport={{ once: true }}
                >
                  {item.metric}
                </motion.span>
              </div>
              <p className="text-[14px] font-semibold text-[#e8edf5] mb-2">{item.label}</p>
              <p className="text-[12px] text-[#6b7a96] leading-relaxed">{item.context}</p>
            </motion.div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
