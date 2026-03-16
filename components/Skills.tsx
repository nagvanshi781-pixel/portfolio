"use client";
import { motion } from "framer-motion";
import { resumeData } from "@/lib/resumeData";
import { RevealOnScroll } from "./ScrollUtils";

export default function Skills() {
  const { skills } = resumeData;

  return (
    <section id="skills" className="relative z-10 py-28 px-6 md:px-10 max-w-6xl mx-auto">
      <RevealOnScroll>
        <p className="font-mono text-[11px] text-[#00d2ff] tracking-[4px] uppercase mb-3 opacity-80">
          Technical Arsenal
        </p>
        <h2 className="font-display text-[clamp(48px,7vw,80px)] leading-none tracking-wide mb-16">
          SKILLS &amp;{" "}
          <span style={{ WebkitTextStroke: "1px #00d2ff", color: "transparent" }}>TOOLS</span>
        </h2>
      </RevealOnScroll>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {skills.map((group, i) => (
          <RevealOnScroll key={group.category} delay={i * 0.07}>
            <motion.div
              whileHover={{ y: -5, borderColor: "rgba(0,210,255,0.3)" }}
              className="gradient-border glass rounded-xl p-6 h-full transition-shadow hover:shadow-[0_8px_40px_rgba(0,210,255,0.08)] relative overflow-hidden group"
            >
              {/* Hover top line */}
              <span className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00d2ff] to-[#00ff9d] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-400" />
              <p className="font-mono text-[10px] text-[#00d2ff] tracking-[3px] uppercase mb-4">
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 text-[11px] font-medium bg-[#00d2ff]/08 border border-[#00d2ff]/15 text-[#e8edf5] rounded hover:bg-[#00d2ff]/15 hover:border-[#00d2ff]/40 hover:text-[#00d2ff] transition-all cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
