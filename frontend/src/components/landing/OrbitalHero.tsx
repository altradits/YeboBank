"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { useRate } from "@/lib/rate-context";
import { num } from "@/lib/format";

interface Star { x: number; y: number; r: number; p: number; s: number }
interface Sat { orbit: number; angle: number; speed: number; r: number; gold: boolean }

const ORBITS = [
  { rx: 0.30, ry: 0.115, tilt: -0.16 },
  { rx: 0.42, ry: 0.165, tilt: -0.16 },
  { rx: 0.55, ry: 0.225, tilt: -0.16 },
];

export default function OrbitalHero() {
  const router = useRouter();
  const rate = useRate();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let running = true;
    let t = Math.random() * 1000;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const stars: Star[] = Array.from({ length: 150 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.4 + Math.random() * 1.3,
      p: Math.random() * Math.PI * 2,
      s: 0.4 + Math.random() * 1.2,
    }));
    const sats: Sat[] = [
      { orbit: 0, angle: 0.4, speed: 0.24, r: 3.2, gold: true },
      { orbit: 0, angle: 3.4, speed: 0.24, r: 2.1, gold: false },
      { orbit: 1, angle: 1.8, speed: -0.16, r: 2.6, gold: true },
      { orbit: 1, angle: 5.2, speed: -0.16, r: 1.8, gold: false },
      { orbit: 2, angle: 2.9, speed: 0.1, r: 2.2, gold: false },
    ];

    function resize() {
      const rect = section!.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      canvas!.width = Math.floor(w * dpr);
      canvas!.height = Math.floor(h * dpr);
    }

    function center() {
      // Orbital system sits right of the copy on desktop, centered on mobile.
      const cx = w > 900 ? w * 0.68 : w * 0.5;
      const cy = h * 0.46;
      return { cx, cy };
    }

    function orbitPoint(o: number, a: number, scale: number) {
      const { cx, cy } = center();
      const { rx, ry, tilt } = ORBITS[o];
      const ex = Math.cos(a) * rx * scale;
      const ey = Math.sin(a) * ry * scale;
      const c = Math.cos(tilt);
      const s = Math.sin(tilt);
      return {
        x: cx + (ex * c - ey * s) + mouse.x * 22 * (o + 1),
        y: cy + (ex * s + ey * c) + mouse.y * 14 * (o + 1),
      };
    }

    function draw() {
      const { cx, cy } = center();
      const scale = Math.min(w, 1100);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, w, h);

      // Stars
      for (const st of stars) {
        const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * st.s + st.p));
        ctx!.globalAlpha = tw * 0.7;
        ctx!.fillStyle = "#BFE6CC";
        ctx!.beginPath();
        ctx!.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.globalAlpha = 1;

      // Core glow
      const pulse = 1 + 0.05 * Math.sin(t * 1.4);
      const coreR = 46 * pulse;
      const g = ctx!.createRadialGradient(cx, cy, 0, cx, cy, coreR * 3.2);
      g.addColorStop(0, "rgba(227, 185, 60, 0.5)");
      g.addColorStop(0.35, "rgba(212, 160, 24, 0.16)");
      g.addColorStop(1, "rgba(212, 160, 24, 0)");
      ctx!.fillStyle = g;
      ctx!.beginPath();
      ctx!.arc(cx, cy, coreR * 3.2, 0, Math.PI * 2);
      ctx!.fill();
      ctx!.strokeStyle = "rgba(227, 185, 60, 0.85)";
      ctx!.lineWidth = 1.5;
      ctx!.beginPath();
      ctx!.arc(cx, cy, coreR * 0.62, 0, Math.PI * 2);
      ctx!.stroke();
      ctx!.fillStyle = "#E3B93C";
      ctx!.beginPath();
      ctx!.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx!.fill();

      // Orbit rings (back half, sats, front half for depth)
      for (let o = 0; o < ORBITS.length; o++) {
        ctx!.strokeStyle = o === 1 ? "rgba(74, 222, 128, 0.4)" : "rgba(120, 220, 160, 0.22)";
        ctx!.lineWidth = 1;
        ctx!.beginPath();
        for (let i = 0; i <= 90; i++) {
          const p = orbitPoint(o, (i / 90) * Math.PI * 2, scale);
          if (i === 0) ctx!.moveTo(p.x, p.y);
          else ctx!.lineTo(p.x, p.y);
        }
        ctx!.stroke();
      }
      for (const s of sats) {
        const p = orbitPoint(s.orbit, s.angle, scale);
        if (s.gold) {
          ctx!.shadowColor = "rgba(227, 185, 60, 0.9)";
          ctx!.shadowBlur = 12;
          ctx!.fillStyle = "#F0CC58";
        } else {
          ctx!.shadowColor = "rgba(74, 222, 128, 0.9)";
          ctx!.shadowBlur = 10;
          ctx!.fillStyle = "#4ADE80";
        }
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, s.r, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.shadowBlur = 0;
      }
    }

    function frame() {
      if (!running) return;
      t += 1 / 60;
      mouse.x += (mouse.tx - mouse.x) * 0.045;
      mouse.y += (mouse.ty - mouse.y) * 0.045;
      for (const s of sats) s.angle += s.speed / 60;
      draw();
      raf = requestAnimationFrame(frame);
    }

    function onMouse(e: MouseEvent) {
      const r = section!.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width - 0.5;
      mouse.ty = (e.clientY - r.top) / r.height - 0.5;
    }

    resize();
    window.addEventListener("resize", resize);
    if (reduced) {
      draw();
    } else {
      if (fine) section.addEventListener("mousemove", onMouse);
      const io = new IntersectionObserver(
        ([e]) => {
          const vis = e.isIntersecting && !document.hidden;
          if (vis && !running) {
            running = true;
            raf = requestAnimationFrame(frame);
          } else if (!vis && running) {
            running = false;
            cancelAnimationFrame(raf);
          }
        },
        { threshold: 0.02 }
      );
      io.observe(section);
      raf = requestAnimationFrame(frame);
      const onVis = () => {
        if (document.hidden && running) {
          running = false;
          cancelAnimationFrame(raf);
        } else if (!document.hidden && !running) {
          const r = section.getBoundingClientRect();
          if (r.bottom > 0 && r.top < window.innerHeight) {
            running = true;
            raf = requestAnimationFrame(frame);
          }
        }
      };
      document.addEventListener("visibilitychange", onVis);
      return () => {
        running = false;
        cancelAnimationFrame(raf);
        io.disconnect();
        window.removeEventListener("resize", resize);
        document.removeEventListener("visibilitychange", onVis);
        section.removeEventListener("mousemove", onMouse);
      };
    }
    return () => window.removeEventListener("resize", resize);
  }, []);

  function scrollToInflation() {
    document.getElementById("inflation")?.scrollIntoView({ behavior: "smooth" });
  }

  const satsPerKes = rate.satsPerKes;

  return (
    <header className="orbit-hero" ref={sectionRef}>
      <canvas className="orbit-canvas" ref={canvasRef} aria-hidden="true" />
      <div className="orbit-vignette" aria-hidden="true" />

      <div className="wrap orbit-inner">
        <span className="orbit-kicker">
          <span className="pulse-dot" aria-hidden="true" />
          YeboBank · 2050 vision · live demo
        </span>
        <h1 className="orbit-h">
          Money at <span className="gold">light&nbsp;speed.</span>
        </h1>
        <p className="orbit-sub">
          A Bitcoin savings bank for East Africa, rebuilt for the next twenty-five
          years. <strong>Save in sats, spend in shillings,</strong> settle
          anywhere in seconds — now with test sats only.
        </p>
        <div className="orbit-cta">
          <Button variant="gold" onClick={() => router.push("/register")}>
            Open Account
          </Button>
          <Button variant="ghost" onClick={scrollToInflation}>
            See how it works
          </Button>
        </div>

        <div className="orbit-meta" aria-label="Live market snapshot">
          <div className="orbit-stat">
            <span className="v">${num(rate.btcUsd)}</span>
            <span className="k">BTC / USD</span>
          </div>
          <div className="orbit-stat">
            <span className="v">
              <em>{num(Math.round(satsPerKes))}</em> sats
            </span>
            <span className="k">per KES</span>
          </div>
          <div className="orbit-stat">
            <span className="v">
              <em>0%</em> fee
            </span>
            <span className="k">cross-border</span>
          </div>
          <div className="orbit-stat">
            <span className="v">{rate.source}</span>
            <span className="k">rate feed</span>
          </div>
        </div>
      </div>

      <button type="button" className="orbit-scroll" onClick={scrollToInflation} aria-label="Scroll to content">
        <span>Scroll</span>
        <span className="line" aria-hidden="true" />
      </button>
    </header>
  );
}
