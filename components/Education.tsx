"use client";
import { motion } from "framer-motion";
import { GraduationCap, Award, CheckCircle, ExternalLink } from "lucide-react";
import { resumeData } from "@/lib/resumeData";
import { RevealOnScroll } from "./ScrollUtils";

const issuerColor: Record<string, string> = {
  HackerRank: "#00d2ff",
  ExcelR: "#f0c040",
  IBM: "#00ff9d",
  Google: "#f0c040",
};

export default function Education() {
  const { education, certifications } = resumeData;

  return (
    <section id="education" className="relative z-10 py-28 px-6 md:px-10 max-w-6xl mx-auto">
      <RevealOnScroll>
        <p className="font-mono text-[11px] text-[#00d2ff] tracking-[4px] uppercase mb-3 opacity-80">Background</p>
        <h2 className="font-display text-[clamp(48px,7vw,80px)] leading-none tracking-wide mb-16">
          EDUCATION &amp; <span style={{ WebkitTextStroke: "1px #00d2ff", color: "transparent" }}>CERTS</span>
        </h2>
      </RevealOnScroll>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Education */}
        <RevealOnScroll>
          <div className="space-y-5">
            <p className="font-mono text-[11px] text-[#6b7a96] tracking-[3px] uppercase mb-6">
              Academic Qualification
            </p>
            {education.map((edu, i) => (
              <motion.div
                key={i}
                whileHover={{ borderColor: "rgba(0,210,255,0.3)", y: -4 }}
                className="glass rounded-2xl p-8 border border-white/[0.06] transition-all hover:shadow-[0_8px_40px_rgba(0,210,255,0.08)]"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#00d2ff]/10 border border-[#00d2ff]/20 flex items-center justify-center flex-shrink-0">
                    <GraduationCap size={20} className="text-[#00d2ff]" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl leading-tight tracking-wide text-[#e8edf5] mb-2">
                      {edu.degree}
                    </h3>
                    <p className="text-[14px] text-[#00d2ff] font-semibold mb-1">{edu.institution}</p>
                    <p className="font-mono text-[12px] text-[#6b7a96]">{edu.dates}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </RevealOnScroll>

        {/* Certifications */}
        <RevealOnScroll delay={0.1}>
          <div>
            <p className="font-mono text-[11px] text-[#6b7a96] tracking-[3px] uppercase mb-6">
              Certifications — {certifications.length} Earned
            </p>
            <div className="space-y-3">
              {certifications.map((cert, i) => (
   <motion.a
    key={i}
    href={cert.link}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: i * 0.06, duration: 0.5 }}
    whileHover={{ x: 5, borderColor: "rgba(0,210,255,0.3)" }}
    className="glass rounded-xl px-5 py-4 border border-white/[0.06] flex items-center gap-4 transition-all group cursor-pointer"
  >
    <div
      className="w-2 h-2 rounded-full flex-shrink-0 shadow-[0_0_8px_currentColor]"
      style={{
        background: issuerColor[cert.issuer] || "#00ff9d",
        color: issuerColor[cert.issuer] || "#00ff9d",
      }}
    />
    <div className="flex-1">
      <p className="text-[14px] font-semibold text-[#e8edf5] group-hover:text-[#00d2ff] transition-colors">
        {cert.name}
      </p>
      <p className="font-mono text-[11px] text-[#6b7a96] mt-0.5">{cert.issuer}</p>
    </div>
    <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#6b7a96] group-hover:text-[#00d2ff] transition-colors">
      <ExternalLink size={13} /> View
    </div>
  </motion.a>
))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
