"use client";
import { useEffect, useRef } from "react";

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Respect reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ctx.fillStyle = "radial-gradient(ellipse at 30% 50%, rgba(0,40,60,0.4), transparent)";
      return;
    }

    const isMobile = window.innerWidth < 768;
    const PARTICLE_COUNT = isMobile ? 35 : 80;
    let W = 0, H = 0;
    let animId: number;

    interface Particle {
      x: number; y: number;
      vx: number; vy: number;
      r: number; alpha: number;
      color: string;
      reset(): void;
      update(): void;
      draw(): void;
    }

    const createParticle = (): Particle => ({
      x: 0, y: 0, vx: 0, vy: 0, r: 0, alpha: 0, color: "",
      reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.vx = (Math.random() - 0.5) * 0.25;
        this.vy = (Math.random() - 0.5) * 0.25;
        this.r = Math.random() * 1.4 + 0.3;
        this.alpha = Math.random() * 0.35 + 0.08;
        this.color = Math.random() > 0.5 ? "0,210,255" : "0,255,157";
      },
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < -10 || this.x > W + 10 || this.y < -10 || this.y > H + 10) this.reset();
      },
      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
        ctx.fill();
      },
    });

    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => {
      const p = createParticle();
      p.reset();
      return p;
    });

    const CONN_DIST = isMobile ? 70 : 110;

    function resize() {
      W = canvas!.width = window.innerWidth;
      H = canvas!.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    let t = 0;
    function loop() {
      ctx!.clearRect(0, 0, W, H);

      // Soft drifting gradient mesh
      t += 0.0004;
      const gx = W * 0.5 + Math.sin(t) * W * 0.18;
      const gy = H * 0.5 + Math.cos(t * 0.8) * H * 0.18;
      const gr1 = ctx!.createRadialGradient(gx, gy, 0, gx, gy, W * 0.65);
      gr1.addColorStop(0, "rgba(0,60,100,0.12)");
      gr1.addColorStop(0.5, "rgba(0,20,50,0.06)");
      gr1.addColorStop(1, "rgba(5,8,16,0)");
      ctx!.fillStyle = gr1;
      ctx!.fillRect(0, 0, W, H);

      // Secondary gradient pulse (green tint bottom-right)
      const gx2 = W * 0.85 + Math.cos(t * 1.3) * W * 0.1;
      const gy2 = H * 0.8 + Math.sin(t * 1.1) * H * 0.1;
      const gr2 = ctx!.createRadialGradient(gx2, gy2, 0, gx2, gy2, W * 0.4);
      gr2.addColorStop(0, "rgba(0,80,60,0.08)");
      gr2.addColorStop(1, "rgba(5,8,16,0)");
      ctx!.fillStyle = gr2;
      ctx!.fillRect(0, 0, W, H);

      // Connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONN_DIST) {
            ctx!.beginPath();
            ctx!.moveTo(particles[i].x, particles[i].y);
            ctx!.lineTo(particles[j].x, particles[j].y);
            ctx!.strokeStyle = `rgba(0,210,255,${0.055 * (1 - dist / CONN_DIST)})`;
            ctx!.lineWidth = 0.4;
            ctx!.stroke();
          }
        }
      }

      // Particles
      particles.forEach((p) => { p.update(); p.draw(); });
      animId = requestAnimationFrame(loop);
    }

    loop();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}
