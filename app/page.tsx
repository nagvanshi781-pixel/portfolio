"use client";
import { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import AnimatedBackground from "@/components/AnimatedBackground";
import Splash from "@/components/Splash";
import Navbar from "@/components/Navbar";
import { SectionDots } from "@/components/ScrollUtils";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

export default function Home() {
  const [ready, setReady] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  return (
    <>
      {/* Splash */}
      <Splash onDone={() => setReady(true)} />

      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX, transformOrigin: "left", background: "linear-gradient(90deg,#00d2ff,#00ff9d,#f0c040)" }}
        className="fixed top-0 left-0 right-0 h-[2px] z-[200]"
      />

      {/* Animated canvas background */}
      <AnimatedBackground />

      {/* Navigation */}
      <Navbar />

      {/* Section spy dots */}
      <SectionDots />

      {/* Main content */}
      <main className="relative z-10">
        <Hero ready={ready} />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Education />
        <Contact />
      </main>
    </>
  );
}
