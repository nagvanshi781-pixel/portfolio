"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone, MapPin, Send, Download, CheckCircle, AlertCircle, Loader } from "lucide-react";
import { resumeData } from "@/lib/resumeData";
import { RevealOnScroll } from "./ScrollUtils";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const { basics } = resumeData;
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errMsg, setErrMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err: unknown) {
      setStatus("error");
      setErrMsg(err instanceof Error ? err.message : "Failed to send message.");
    }
  };

  const inputClass =
    "w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-5 py-3.5 text-[14px] text-[#e8edf5] placeholder-[#3a4258] font-body focus:outline-none focus:border-[#00d2ff]/50 focus:bg-[#00d2ff]/[0.03] transition-all";

  return (
    <section id="contact" className="relative z-10 py-28 px-6 md:px-10 max-w-6xl mx-auto">
      <RevealOnScroll>
        <p className="font-mono text-[11px] text-[#00d2ff] tracking-[4px] uppercase mb-3 opacity-80">Get In Touch</p>
        <h2 className="font-display text-[clamp(48px,7vw,80px)] leading-none tracking-wide mb-4">
          LET&apos;S{" "}
          <span style={{ WebkitTextStroke: "1px #00d2ff", color: "transparent" }}>CONNECT</span>
        </h2>
        <p className="text-[16px] text-[#6b7a96] mb-16 max-w-lg leading-relaxed">
          Open to full-time roles, internships, and freelance data projects. Drop a message — I reply within 24–48 hours.
        </p>
      </RevealOnScroll>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

        {/* Contact info — left panel */}
        <RevealOnScroll className="lg:col-span-2">
          <div className="space-y-5 h-full">

            {/* Info cards */}
            {[
              { icon: <Mail size={18} />, label: "Email", value: basics.email, href: `mailto:${basics.email}` },
              { icon: <Phone size={18} />, label: "Phone", value: basics.phone, href: `tel:${basics.phone}` },
              { icon: <MapPin size={18} />, label: "Location", value: basics.location, href: "#" },
            ].map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                whileHover={{ x: 5, borderColor: "rgba(0,210,255,0.35)" }}
                className="glass rounded-xl px-5 py-4 border border-white/[0.06] flex items-center gap-4 transition-all group block"
              >
                <div className="w-10 h-10 rounded-lg bg-[#00d2ff]/10 border border-[#00d2ff]/20 flex items-center justify-center text-[#00d2ff] flex-shrink-0 group-hover:bg-[#00d2ff]/20 transition-all">
                  {item.icon}
                </div>
                <div>
                  <p className="font-mono text-[10px] text-[#6b7a96] uppercase tracking-[2px]">{item.label}</p>
                  <p className="text-[13px] font-semibold text-[#e8edf5] group-hover:text-[#00d2ff] transition-colors mt-0.5">
                    {item.value}
                  </p>
                </div>
              </motion.a>
            ))}

            {/* Social buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <motion.a
                href={basics.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                className="glass rounded-xl p-4 border border-white/[0.06] hover:border-[#00d2ff]/40 flex items-center justify-center gap-2 text-[12px] font-mono text-[#6b7a96] hover:text-[#00d2ff] transition-all"
              >
                <Linkedin size={15} /> LinkedIn
              </motion.a>
              <motion.a
                href={basics.links.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                className="glass rounded-xl p-4 border border-white/[0.06] hover:border-[#00ff9d]/40 flex items-center justify-center gap-2 text-[12px] font-mono text-[#6b7a96] hover:text-[#00ff9d] transition-all"
              >
                <Github size={15} /> GitHub
              </motion.a>
            </div>

            {/* Resume download */}
            <motion.a
              href="/resume.pdf"
              download
              whileHover={{ y: -3, boxShadow: "0 0 30px rgba(0,210,255,0.25)" }}
              className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-gradient-to-r from-[#00d2ff] to-[#0099cc] text-[#050810] font-bold text-[13px] tracking-[2px] uppercase transition-all"
            >
              <Download size={15} /> Download Resume
            </motion.a>
          </div>
        </RevealOnScroll>

        {/* Form — right panel */}
        <RevealOnScroll delay={0.1} className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 border border-white/[0.06] space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-mono text-[10px] text-[#6b7a96] uppercase tracking-[2px] mb-2 block">Your Name *</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-mono text-[10px] text-[#6b7a96] uppercase tracking-[2px] mb-2 block">Email Address *</label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="you@company.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="font-mono text-[10px] text-[#6b7a96] uppercase tracking-[2px] mb-2 block">Subject</label>
              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Job Opportunity / Collaboration"
                className={inputClass}
              />
            </div>

            <div>
              <label className="font-mono text-[10px] text-[#6b7a96] uppercase tracking-[2px] mb-2 block">Message *</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={6}
                placeholder="Hi Prince, I came across your portfolio and would love to connect..."
                className={`${inputClass} resize-none leading-relaxed`}
              />
            </div>

            {/* Status messages */}
            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-[#00ff9d]/10 border border-[#00ff9d]/30 text-[#00ff9d] text-[13px]"
              >
                <CheckCircle size={16} /> Message sent! I&apos;ll get back to you within 24–48 hours.
              </motion.div>
            )}
            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-[13px]"
              >
                <AlertCircle size={16} /> {errMsg}
              </motion.div>
            )}

            <motion.button
              type="submit"
              disabled={status === "sending"}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00d2ff] to-[#0099cc] text-[#050810] font-bold text-[13px] tracking-[2px] uppercase flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed hover:shadow-[0_0_30px_rgba(0,210,255,0.35)] transition-all"
            >
              {status === "sending" ? (
                <>
                  <Loader size={15} className="animate-spin" /> Sending...
                </>
              ) : (
                <>
                  <Send size={15} /> Send Message
                </>
              )}
            </motion.button>
          </form>
        </RevealOnScroll>
      </div>

      {/* Footer */}
      <div className="mt-20 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row justify-between items-center gap-4">
        <span className="font-display text-3xl text-[#00d2ff] tracking-widest">PS</span>
        <p className="font-mono text-[11px] text-[#3a4258] tracking-[2px] uppercase">
          © 2026 Prince Soni · Data Analyst Portfolio
        </p>
        <div className="flex gap-5">
          <a href={basics.links.linkedin} target="_blank" rel="noopener noreferrer"
            className="text-[#3a4258] hover:text-[#00d2ff] transition-colors"><Linkedin size={16} /></a>
          <a href={basics.links.github} target="_blank" rel="noopener noreferrer"
            className="text-[#3a4258] hover:text-[#00ff9d] transition-colors"><Github size={16} /></a>
          <a href={`mailto:${basics.email}`}
            className="text-[#3a4258] hover:text-[#00d2ff] transition-colors"><Mail size={16} /></a>
        </div>
      </div>
    </section>
  );
}
