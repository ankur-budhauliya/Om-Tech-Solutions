"use client";

import React from "react";
import { motion } from "motion/react";
import { Layers, Database, Code2, Compass, ShieldCheck } from "lucide-react";

const FLOAT_TRANSITION = (duration: number, delay = 0) => ({
  duration,
  delay,
  repeat: Infinity,
  repeatType: "reverse" as const,
  ease: "easeInOut" as const,
});

export function HeroVisual() {
  return (
    <div
      className="relative mx-auto w-full max-w-[540px] lg:max-w-none sm:aspect-[10/9] select-none"
      aria-hidden="true"
    >
      {/* Subtle architectural frame */}
      <div className="relative sm:absolute sm:inset-0 rounded-2xl border border-hairline bg-surface-subtle overflow-hidden p-5 sm:p-0">
        <div className="absolute inset-0 bg-arch-grid opacity-80" />

        {/* Soft radial wash behind geometry */}
        <div className="absolute -right-24 -top-24 size-[380px] rounded-full bg-radial from-royal/12 via-electric/6 to-transparent" />
        <div className="absolute -left-20 -bottom-24 size-[320px] rounded-full bg-radial from-navy/8 via-transparent to-transparent" />

        {/* Hairline SVG architectural vectors (desktop/tablet orbital backdrop) */}
        <svg
          viewBox="0 0 560 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="hidden sm:block absolute inset-0 h-full w-full"
        >
          {/* Outer concentric geometric rings */}
          <circle
            cx="290"
            cy="255"
            r="175"
            stroke="#101B2D"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
          <circle
            cx="290"
            cy="255"
            r="128"
            stroke="#2563EB"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="290"
            cy="255"
            r="78"
            stroke="#101B2D"
            strokeOpacity="0.1"
            strokeWidth="1"
          />

          {/* Isometric connector paths */}
          <path
            d="M110 155 L290 255 L455 150"
            stroke="#2563EB"
            strokeOpacity="0.28"
            strokeWidth="1.25"
          />
          <path
            d="M115 365 L290 255 L445 365"
            stroke="#101B2D"
            strokeOpacity="0.16"
            strokeWidth="1.25"
          />
          <path
            d="M290 78 L290 422"
            stroke="#101B2D"
            strokeOpacity="0.08"
            strokeWidth="1"
            strokeDasharray="3 5"
          />

          {/* Node anchors */}
          <circle cx="110" cy="155" r="4.5" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
          <circle cx="455" cy="150" r="4.5" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
          <circle cx="115" cy="365" r="4.5" fill="#FFFFFF" stroke="#101B2D" strokeOpacity="0.5" strokeWidth="2" />
          <circle cx="445" cy="365" r="4.5" fill="#FFFFFF" stroke="#101B2D" strokeOpacity="0.5" strokeWidth="2" />
        </svg>

        {/* Central layered Midnight Navy architecture core */}
        <motion.div
          initial={{ opacity: 0.9, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative sm:absolute sm:left-1/2 sm:top-1/2 sm:w-[54%] sm:-translate-x-1/2 sm:-translate-y-1/2 z-10"
        >
          {/* Back stacked plane */}
          <div className="hidden sm:block absolute -bottom-3 -right-3 inset-x-3 top-3 rounded-xl border border-royal/20 bg-royal/10" />
          {/* Main navy core card */}
          <div className="relative rounded-xl border border-white/15 bg-navy p-5 sm:p-6 shadow-[0_24px_60px_-20px_rgba(16,27,45,0.45)]">
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-electric" />
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-white/75">
                  Core Architecture
                </span>
              </div>
              <ShieldCheck className="size-4 text-electric" />
            </div>

            <div className="mt-4 space-y-2.5">
              {[
                { label: "Experience Layer", bar: "w-[88%]", color: "bg-electric" },
                { label: "API & Integration", bar: "w-[74%]", color: "bg-royal" },
                { label: "Data & Governance", bar: "w-[64%]", color: "bg-white/45" },
              ].map((row) => (
                <div key={row.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-white/70">
                    <span>{row.label}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className={`h-full rounded-full ${row.bar} ${row.color}`} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">
              {["PaaS", "API", "BI"].map((tag) => (
                <div
                  key={tag}
                  className="rounded-md border border-white/10 bg-white/[0.05] py-1.5 text-center font-mono text-[10px] font-medium tracking-[0.12em] text-white/80"
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Mobile crisp 2x2 capability grid (prevents overlap on narrow screens) */}
        <div className="relative z-10 mt-4 grid grid-cols-2 gap-2.5 sm:hidden">
          <div className="flex items-center gap-2.5 rounded-xl border border-hairline bg-white/95 p-3 shadow-sm">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-royal/10 text-royal">
              <Layers className="size-4" />
            </span>
            <div className="min-w-0 leading-tight">
              <p className="text-[12px] font-semibold text-navy truncate">Liferay &amp; DXP</p>
              <p className="font-mono text-[10px] text-slate-ink truncate">Portals</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-hairline bg-white/95 p-3 shadow-sm">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-navy text-electric">
              <Database className="size-4" />
            </span>
            <div className="min-w-0 leading-tight">
              <p className="text-[12px] font-semibold text-navy truncate">Data &amp; BI</p>
              <p className="font-mono text-[10px] text-slate-ink truncate">Pipelines</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-hairline bg-white/95 p-3 shadow-sm">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface-muted text-navy">
              <Compass className="size-4" />
            </span>
            <div className="min-w-0 leading-tight">
              <p className="text-[12px] font-semibold text-navy truncate">IT Strategy</p>
              <p className="font-mono text-[10px] text-slate-ink truncate">Architecture</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-royal/20 bg-white/95 p-3 shadow-sm">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-royal text-white">
              <Code2 className="size-4" />
            </span>
            <div className="min-w-0 leading-tight">
              <p className="text-[12px] font-semibold text-navy truncate">Engineering</p>
              <p className="font-mono text-[10px] text-slate-ink truncate">Web · Mobile</p>
            </div>
          </div>
        </div>

        {/* Desktop/Tablet floating modules */}
        <motion.div
          initial={{ opacity: 0, x: -12, y: -10 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="hidden sm:block absolute left-6 top-8 z-20"
        >
          <motion.div
            animate={{ y: [-3, 3] }}
            transition={FLOAT_TRANSITION(5.5)}
            className="flex items-center gap-3 rounded-xl border border-hairline bg-white/95 px-3.5 py-2.5 shadow-[0_12px_28px_-14px_rgba(16,27,45,0.22)] backdrop-blur-sm"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-royal/10 text-royal">
              <Layers className="size-4" />
            </span>
            <div className="leading-tight">
              <p className="text-[12px] font-semibold text-navy">Liferay &amp; DXP</p>
              <p className="font-mono text-[10px] text-slate-ink">Portals · SaaS</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 12, y: -10 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="hidden sm:block absolute right-6 top-10 z-20"
        >
          <motion.div
            animate={{ y: [3, -3] }}
            transition={FLOAT_TRANSITION(6.2, 0.4)}
            className="flex items-center gap-3 rounded-xl border border-hairline bg-white/95 px-3.5 py-2.5 shadow-[0_12px_28px_-14px_rgba(16,27,45,0.22)] backdrop-blur-sm"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-navy text-electric">
              <Database className="size-4" />
            </span>
            <div className="leading-tight">
              <p className="text-[12px] font-semibold text-navy">Data &amp; BI</p>
              <p className="font-mono text-[10px] text-slate-ink">Pipelines · Insight</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -12, y: 10 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="hidden sm:block absolute bottom-10 left-7 z-20"
        >
          <motion.div
            animate={{ y: [2, -4] }}
            transition={FLOAT_TRANSITION(6.8, 0.2)}
            className="flex items-center gap-3 rounded-xl border border-hairline bg-white/95 px-3.5 py-2.5 shadow-[0_12px_28px_-14px_rgba(16,27,45,0.22)] backdrop-blur-sm"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-surface-muted text-navy">
              <Compass className="size-4" />
            </span>
            <div className="leading-tight">
              <p className="text-[12px] font-semibold text-navy">IT Strategy</p>
              <p className="font-mono text-[10px] text-slate-ink">Architecture · Plan</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 12, y: 10 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="hidden sm:block absolute bottom-8 right-6 z-20"
        >
          <motion.div
            animate={{ y: [-3, 3] }}
            transition={FLOAT_TRANSITION(5.8, 0.6)}
            className="flex items-center gap-3 rounded-xl border border-royal/20 bg-white/95 px-3.5 py-2.5 shadow-[0_12px_28px_-14px_rgba(37,99,235,0.25)] backdrop-blur-sm"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-royal text-white">
              <Code2 className="size-4" />
            </span>
            <div className="leading-tight">
              <p className="text-[12px] font-semibold text-navy">Engineering</p>
              <p className="font-mono text-[10px] text-slate-ink">Web · Mobile · API</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Subtle corner frame index */}
        <div className="hidden sm:flex absolute left-4 bottom-2.5 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-ink/60">
          <span>System Diagram</span>
          <span>/</span>
          <span>Modular Enterprise Stack</span>
        </div>
      </div>
    </div>
  );
}
