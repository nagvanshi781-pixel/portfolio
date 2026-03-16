"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Download } from "lucide-react";

const NAV_LINKS = [
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Impact", href: "#achievements" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light", !dark);
  }, [dark]);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-[100] px-6 md:px-10 py-4 flex items-center justify-between transition-all duration-300 ${
          scrolled ? "backdrop-blur-xl bg-[#050810]/80 border-b border-white/[0.07]" : ""
        }`}
      >
        <a
          onClick={() => scrollTo("#hero")}
          className="font-display text-3xl text-[#00d2ff] tracking-widest cursor-pointer select-none hover:glow-cyan transition-all"
        >
          PS
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="font-mono text-[11px] text-[#6b7a96] hover:text-[#00d2ff] uppercase tracking-[2px] transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 right-0 h-px bg-[#00d2ff] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/resume.pdf"
            download
            className="hidden md:flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#00d2ff] border border-[#00d2ff]/30 px-4 py-2 rounded hover:bg-[#00d2ff]/10 transition-all"
          >
            <Download size={12} /> Resume
          </a>
          <button
            onClick={() => setDark(!dark)}
            className="w-9 h-9 rounded-full border border-white/10 bg-white/5 hover:border-[#00d2ff]/50 flex items-center justify-center text-[#6b7a96] hover:text-[#00d2ff] transition-all"
          >
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-9 h-9 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-[#6b7a96] hover:text-[#00d2ff] transition-all"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[90] bg-[#050810]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-10"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => scrollTo(link.href)}
                className="font-display text-5xl tracking-widest text-white hover:text-[#00d2ff] transition-colors"
              >
                {link.label}
              </motion.button>
            ))}
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 text-[12px] font-mono uppercase tracking-widest text-[#00d2ff] border border-[#00d2ff]/40 px-6 py-3 rounded mt-4 hover:bg-[#00d2ff]/10 transition-all"
            >
              <Download size={13} /> Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
