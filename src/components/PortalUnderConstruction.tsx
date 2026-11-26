import React from "react";
import CyberScannerBackground from "./CyberScannerBackground";

export interface PortalUnderConstructionProps {
  /** Domain label passed to the background scanner */
  domainLabel?: string;
}

export default function PortalUnderConstruction({
  domainLabel = "amitjoshi.info.np",
}: PortalUnderConstructionProps) {
  return (
    <div className="relative min-h-[100dvh] w-full bg-[#030608] flex items-center justify-center px-4 sm:px-8 py-12 overflow-hidden">
      {/* Continuous Background Cyber-Tech Scanner (no footer text) */}
      <CyberScannerBackground domainLabel={domainLabel} showTelemetry={false} />

      {/* Central Composition Framed by Four Minimal Cyan HUD Corner Brackets */}
      <main className="relative z-10 w-full max-w-[960px] mx-auto px-6 sm:px-14 md:px-20 py-14 sm:py-20 md:py-24 flex flex-col items-center justify-center text-center">
        {/* Four Minimal Cyan Corner Brackets */}
        <span
          aria-hidden="true"
          className="cyber-bracket-pulse pointer-events-none absolute top-0 left-0 w-3.5 h-3.5 sm:w-4 sm:h-4 border-t border-l border-cyan-400/75"
        />
        <span
          aria-hidden="true"
          className="cyber-bracket-pulse pointer-events-none absolute top-0 right-0 w-3.5 h-3.5 sm:w-4 sm:h-4 border-t border-r border-cyan-400/75"
        />
        <span
          aria-hidden="true"
          className="cyber-bracket-pulse pointer-events-none absolute bottom-0 left-0 w-3.5 h-3.5 sm:w-4 sm:h-4 border-b border-l border-cyan-400/75"
        />
        <span
          aria-hidden="true"
          className="cyber-bracket-pulse pointer-events-none absolute bottom-0 right-0 w-3.5 h-3.5 sm:w-4 sm:h-4 border-b border-r border-cyan-400/75"
        />

        {/* Main Heading */}
        <h1
          className="text-[clamp(1.15rem,4vw,3.5rem)] font-bold uppercase text-white tracking-[0.14em] sm:tracking-[0.24em] md:tracking-[0.3em] leading-tight select-text max-w-full"
          style={{
            fontFamily: '"Space Grotesk", "Inter", system-ui, sans-serif',
            textShadow:
              "0 0 18px rgba(34, 211, 238, 0.55), 0 0 42px rgba(6, 182, 212, 0.26)",
          }}
        >
          Amit Joshi Portal
        </h1>

        {/* Status Badge Pill Directly Underneath */}
        <div
          className="cyber-badge-pulse mt-5 sm:mt-6 inline-flex items-center justify-center px-5 sm:px-6 py-1.5 sm:py-2 rounded-full border border-cyan-400/60 bg-cyan-500/[0.06] text-cyan-300 text-[10px] sm:text-xs font-medium uppercase tracking-[0.22em] sm:tracking-[0.28em] whitespace-nowrap"
          style={{
            boxShadow:
              "0 0 20px rgba(34, 211, 238, 0.24), inset 0 0 12px rgba(34, 211, 238, 0.08)",
          }}
        >
          UNDER CONSTRUCTION
        </div>

        {/* Subtitle Below the Badge */}
        <p className="mt-10 sm:mt-14 text-[10px] sm:text-xs uppercase text-slate-400/90 tracking-[0.24em] sm:tracking-[0.38em] font-medium leading-relaxed max-w-full">
          WILL BE LIVE SOON
        </p>

        {/* Thin Cyan Decorative Line Beneath Subtitle */}
        <div
          aria-hidden="true"
          className="mt-4 sm:mt-5 w-7 h-[1px] bg-cyan-400/55 mx-auto"
        />
      </main>
    </div>
  );
}
