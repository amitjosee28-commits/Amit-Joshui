import React, { useEffect, useRef, useState } from "react";

export interface CyberScannerBackgroundProps {
  /** Domain label displayed in faint peripheral telemetry */
  domainLabel?: string;
  /** Optional className to extend outer fixed container */
  className?: string;
  /** Whether to show faint technical coordinates & DEMO SCAN / SIMULATION indicator */
  showTelemetry?: boolean;
}

const HEX_CHARS = "0123456789ABCDEF";
const randomHexToken = () => {
  const withPrefix = Math.random() > 0.45;
  let out = withPrefix ? "0x" : "";
  for (let i = 0; i < 2; i++) {
    out += HEX_CHARS[Math.floor(Math.random() * 16)];
  }
  return out;
};

interface NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  pulseOffset: number;
}

interface FloatingParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

interface HexGlyph {
  x: number;
  y: number;
  text: string;
  alpha: number;
  maxAlpha: number;
  phase: "in" | "hold" | "out";
  timer: number;
  holdDuration: number;
}

interface CyanPulse {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export default function CyberScannerBackground({
  domainLabel = "amitjoshi.info.np",
  className = "",
  showTelemetry = false,
}: CyberScannerBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [scanPct, setScanPct] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Detect prefers-reduced-motion accessibility preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Faint sweep percentage sync (zero network calls, lightweight cadence)
  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setScanPct(Math.round(((performance.now() % 8500) / 8500) * 100));
    }, 180);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  // 60 FPS Canvas Engine: Network Nodes, Floating Particles, Random Hex Characters, Cyan Pulses
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animId: number;
    let isTabHidden = document.hidden;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isMobileViewport = () => width < 768;

    const configureCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    configureCanvasSize();

    const mobile = isMobileViewport();
    const nodeCount = mobile ? 14 : Math.min(34, Math.max(20, Math.floor((width * height) / 45000)));
    const particleCount = mobile ? 16 : 36;
    const hexCount = mobile ? 8 : 18;
    const connectionDist = mobile ? 110 : 150;

    const nodes: NetworkNode[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (mobile ? 0.28 : 0.38),
      vy: (Math.random() - 0.5) * (mobile ? 0.28 : 0.38),
      radius: 1.1 + Math.random() * 1.2,
      pulseOffset: Math.random() * Math.PI * 2,
    }));

    const particles: FloatingParticle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32 + 0.08,
      vy: -0.12 - Math.random() * 0.28,
      size: 0.8 + Math.random() * 1.3,
      alpha: 0.14 + Math.random() * 0.34,
    }));

    const createHexGlyph = (): HexGlyph => {
      const snapX = Math.round((Math.random() * width) / 56) * 56 + 10;
      const snapY = Math.round((Math.random() * height) / 56) * 56 + 18;
      return {
        x: Math.min(width - 42, Math.max(12, snapX)),
        y: Math.min(height - 16, Math.max(20, snapY)),
        text: randomHexToken(),
        alpha: 0,
        maxAlpha: 0.14 + Math.random() * 0.14,
        phase: "in",
        timer: 0,
        holdDuration: 1000 + Math.random() * 1800,
      };
    };

    const hexGlyphs: HexGlyph[] = Array.from({ length: hexCount }, () => {
      const g = createHexGlyph();
      g.timer = Math.random() * 900;
      return g;
    });

    const pulses: CyanPulse[] = [];
    let lastPulseTime = performance.now();

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < connectionDist) {
            const lineAlpha = (1 - dist / connectionDist) * 0.1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(34, 211, 238, 0.35)";
        ctx.fill();
      }
    };

    if (prefersReducedMotion) {
      drawStaticFrame();
      const handleReducedResize = () => {
        configureCanvasSize();
        drawStaticFrame();
      };
      window.addEventListener("resize", handleReducedResize);
      return () => window.removeEventListener("resize", handleReducedResize);
    }

    let lastTime = performance.now();

    const render = (now: number) => {
      if (isTabHidden) {
        lastTime = now;
        animId = requestAnimationFrame(render);
        return;
      }

      const dtMs = Math.min(48, now - lastTime);
      const dtFactor = dtMs / 16.667;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle occasional cyan radar-node pulses
      if (now - lastPulseTime > (mobile ? 4600 : 3200)) {
        lastPulseTime = now;
        const anchorNode = nodes[Math.floor(Math.random() * nodes.length)];
        if (anchorNode) {
          pulses.push({
            x: anchorNode.x,
            y: anchorNode.y,
            radius: 3,
            maxRadius: mobile ? 75 : 120,
            alpha: 0.28,
          });
        }
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.radius += 1.2 * dtFactor;
        p.alpha = Math.max(0, 0.28 * (1 - p.radius / p.maxRadius));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(34, 211, 238, ${p.alpha.toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();

        if (p.radius >= p.maxRadius) {
          pulses.splice(i, 1);
        }
      }

      // 2. Faint hexadecimal characters appearing & fading
      ctx.font = '500 10px "JetBrains Mono", ui-monospace, monospace';
      for (let i = 0; i < hexGlyphs.length; i++) {
        const g = hexGlyphs[i];
        g.timer += dtMs;
        if (g.phase === "in") {
          g.alpha = Math.min(g.maxAlpha, (g.timer / 750) * g.maxAlpha);
          if (g.timer >= 750) {
            g.phase = "hold";
            g.timer = 0;
          }
        } else if (g.phase === "hold") {
          g.alpha = g.maxAlpha;
          if (g.timer >= g.holdDuration) {
            g.phase = "out";
            g.timer = 0;
          }
        } else {
          g.alpha = Math.max(0, g.maxAlpha * (1 - g.timer / 800));
          if (g.timer >= 800) {
            hexGlyphs[i] = createHexGlyph();
          }
        }

        if (g.alpha > 0.01) {
          ctx.fillStyle = `rgba(34, 211, 238, ${g.alpha.toFixed(3)})`;
          ctx.fillText(g.text, g.x, g.y);
        }
      }

      // 3. Small floating digital particles
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        pt.x += pt.vx * dtFactor;
        pt.y += pt.vy * dtFactor;

        if (pt.x > width + 8) pt.x = -8;
        if (pt.x < -8) pt.x = width + 8;
        if (pt.y < -8) pt.y = height + 8;
        if (pt.y > height + 8) pt.y = -8;

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34, 211, 238, ${pt.alpha})`;
        ctx.fill();
      }

      // 4. Animated network connection points
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx * dtFactor;
        n.y += n.vy * dtFactor;

        if (n.x <= 0 || n.x >= width) {
          n.vx *= -1;
          n.x = Math.max(0, Math.min(width, n.x));
        }
        if (n.y <= 0 || n.y >= height) {
          n.vy *= -1;
          n.y = Math.max(0, Math.min(height, n.y));
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < connectionDist) {
            const lineAlpha = (1 - dist / connectionDist) * 0.22;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(6, 182, 212, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        const glow = 0.4 + 0.35 * Math.sin(now * 0.0025 + a.pulseOffset);
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34, 211, 238, ${glow.toFixed(3)})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    const handleResize = () => {
      configureCanvasSize();
    };

    const handleVisibility = () => {
      isTabHidden = document.hidden;
    };

    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibility);
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 w-full h-full overflow-hidden pointer-events-none select-none ${className}`}
    >
      {/* LAYER 1: Almost Pure Black (#030608) + Subtle Dark Cyan Ambient Lighting matching reference */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          backgroundColor: "#030608",
          backgroundImage:
            "radial-gradient(circle 420px at 30% 38%, rgba(6, 182, 212, 0.11) 0%, transparent 70%), radial-gradient(circle 360px at 84% 78%, rgba(8, 145, 178, 0.1) 0%, transparent 72%)",
        }}
      />

      {/* Subtle Ambient Cyan Glow Pulse */}
      <div
        className={`absolute inset-0 z-[1] ${prefersReducedMotion ? "" : "cyber-ambient-pulse"}`}
        style={{
          background:
            "radial-gradient(ellipse 55% 40% at 50% 48%, rgba(34, 211, 238, 0.055) 0%, transparent 70%)",
        }}
      />

      {/* LAYER 2: Subtle Animated Digital Grid & Scanning Radar Effect */}
      <div className="absolute inset-0 z-[2] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(34, 211, 238, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(34, 211, 238, 0.045) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 75% 70% at 50% 50%, #000 35%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 75% 70% at 50% 50%, #000 35%, transparent 100%)",
          }}
        />

        {/* Subtle Scanning Radar Rings & Conic Sweep */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-[min(86vw,740px)] h-[min(86vw,740px)] rounded-full opacity-50">
            <div className="absolute inset-[6%] rounded-full border border-cyan-500/15" />
            <div className="absolute inset-[24%] rounded-full border border-dashed border-cyan-400/15" />
            <div className="absolute inset-[42%] rounded-full border border-cyan-500/12" />
            {!prefersReducedMotion && (
              <div
                className="absolute inset-[6%] rounded-full cyber-radar-sweep"
                style={{
                  background:
                    "conic-gradient(from 0deg, rgba(34, 211, 238, 0.16) 0deg, rgba(6, 182, 212, 0.05) 38deg, transparent 78deg, transparent 360deg)",
                }}
              />
            )}
          </div>
        </div>
      </div>

      {/* LAYER 3: Canvas (Nodes, Particles, Hex) + Horizontal Neon-Cyan Scanning Beam & Slow Scanning Lines */}
      <canvas ref={canvasRef} className="absolute inset-0 z-[3] block" />

      {!prefersReducedMotion && (
        <div className="absolute inset-0 z-[3] overflow-hidden">
          {/* Primary horizontal neon-cyan scanning beam */}
          <div className="cyber-laser-beam absolute left-0 right-0 -top-24 h-24">
            <div
              className="w-full h-full"
              style={{
                background:
                  "linear-gradient(to bottom, transparent 0%, rgba(6, 182, 212, 0.06) 55%, rgba(34, 211, 238, 0.24) 97%, rgba(165, 243, 252, 0.8) 100%)",
              }}
            />
            <div
              className="w-full h-[1.5px]"
              style={{
                background:
                  "linear-gradient(90deg, transparent 4%, rgba(34, 211, 238, 0.6) 24%, rgba(165, 243, 252, 0.95) 50%, rgba(34, 211, 238, 0.6) 76%, transparent 96%)",
                boxShadow: "0 0 14px rgba(34, 211, 238, 0.7), 0 0 28px rgba(6, 182, 212, 0.4)",
              }}
            />
          </div>

          {/* Secondary slowly moving fine scanning line */}
          <div className="cyber-secondary-beam absolute left-0 right-0 top-0 h-[1px]">
            <div
              className="w-full h-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent 10%, rgba(34, 211, 238, 0.4) 50%, transparent 90%)",
                boxShadow: "0 0 8px rgba(34, 211, 238, 0.35)",
              }}
            />
          </div>
        </div>
      )}

      {/* Optional faint top coordinates only (no footer text) */}
      {showTelemetry && (
        <div className="absolute top-0 left-0 right-0 z-[4] p-4 sm:p-6 flex items-center justify-between text-[9px] sm:text-[10px] font-mono text-cyan-400/35 tracking-widest tabular-nums">
          <span>{domainLabel}</span>
          <span className="hidden sm:inline">27.7172° N · 85.3240° E · SCAN {String(scanPct).padStart(3, "0")}%</span>
        </div>
      )}
    </div>
  );
}
