"use client";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { resumeData } from "@/lib/resumeData";
import { RevealOnScroll } from "./ScrollUtils";

const colors = ["#00d2ff", "#00ff9d", "#f0c040"];

export default function Projects() {
  const { projects } = resumeData;

  return (
    <section id="projects" className="relative z-10 py-28 px-6 md:px-10 max-w-6xl mx-auto">
      <RevealOnScroll>
        <p className="font-mono text-[11px] text-[#00d2ff] tracking-[4px] uppercase mb-3 opacity-80">Portfolio</p>
        <h2 className="font-display text-[clamp(48px,7vw,80px)] leading-none tracking-wide mb-16">
          FEATURED <span style={{ WebkitTextStroke: "1px #00d2ff", color: "transparent" }}>PROJECTS</span>
        </h2>
      </RevealOnScroll>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <RevealOnScroll key={project.title} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -8, rotateX: 2, rotateY: 2 }}
              className="glass rounded-2xl p-7 h-full border border-white/[0.06] hover:border-[#00d2ff]/25 transition-all relative overflow-hidden group cursor-default"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Glow overlay */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at 50% 0%, ${colors[i % 3]}0a, transparent 70%)` }} />

              {/* Number watermark */}
              <span className="absolute top-4 right-5 font-display text-7xl text-[#00d2ff]/06 leading-none pointer-events-none select-none">
                0{i + 1}
              </span>

              <h3 className="font-display text-2xl tracking-wide text-[#e8edf5] mb-3 leading-tight pr-12">
                {project.title}
              </h3>

              {/* Stack tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.stack.map((tech) => (
                  <span key={tech} className="px-2.5 py-1 font-mono text-[10px] font-bold text-[#f0c040] bg-[#f0c040]/10 border border-[#f0c040]/20 rounded tracking-wide">
                    {tech}
                  </span>
                ))}
              </div>

              <p className="font-mono text-[10px] text-[#6b7a96] mb-4 tracking-wide">{project.dates}</p>

              <ul className="space-y-2.5">
                {project.bullets.map((b, j) => (
                  <li key={j} className="flex gap-2.5 text-[13px] leading-relaxed text-[#e8edf5]/75">
                    <span className="text-[#00ff9d] flex-shrink-0 mt-0.5">→</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-white/[0.06] flex gap-4">
                <a href={project.link} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[11px] font-mono text-[#6b7a96] hover:text-[#00d2ff] transition-colors">
                  <Github size={13} /> GitHub
                </a>
                <a href={project.link} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[11px] font-mono text-[#6b7a96] hover:text-[#00ff9d] transition-colors">
                  <ExternalLink size={13} /> View Project
                </a>
              </div>
            </motion.div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
