"use client";

import { ArrowRight } from "lucide-react";
import { motion, Variants } from "framer-motion";
import Logo from "./Logo";

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as any } }
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-cream-50 pt-32 pb-20 md:pt-40 md:pb-32 grain min-h-[90vh] flex items-center"
    >
      {/* Decorative orbs */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        aria-hidden
        className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-terracotta-400/20 blur-3xl"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-saffron-400/15 blur-3xl"
      />

      <div className="container-narrow relative">
        <div className="grid items-center gap-16 md:grid-cols-12">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="md:col-span-7"
          >
            <motion.div variants={fadeUp} className="mb-6 text-terracotta-600">
              <Logo className="w-16 h-16 drop-shadow-sm" />
            </motion.div>
            <motion.p variants={fadeUp} className="eyebrow bg-cream-100 inline-block px-4 py-1.5 rounded-full shadow-sm text-terracotta-700">
              Est. 2024 · Slow Kitchen
            </motion.p>
            <motion.h1 variants={fadeUp} className="mt-6 font-display text-5xl leading-[1.05] tracking-tight text-ink-900 md:text-7xl lg:text-[5.5rem]">
              One dish.
              <br />
              <span className="italic text-terracotta-600 relative inline-block">
                Done right.
                <motion.span 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.8, delay: 0.8, ease: "easeInOut" }}
                  className="absolute bottom-1 left-0 h-2 bg-saffron-300/40 -z-10 rounded-sm" 
                />
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-7 max-w-xl text-lg leading-relaxed text-ink-800/80">
              Every day we cook one meal — slow, soulful, and complete on its
              own plate. No menus to scroll. No decisions to make. Just dinner,
              the way grandma meant it.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#order" className="btn-primary group relative overflow-hidden">
                <span className="relative z-10 flex items-center gap-2">
                  Order on WhatsApp
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full transition-transform duration-300 group-hover:translate-y-0" />
              </a>
              <a href="#menu" className="btn-secondary transition-colors hover:bg-cream-200">
                Today&apos;s Dish
              </a>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-14 flex items-center gap-6 sm:gap-8 bg-cream-100/50 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-cream-200/50 inline-flex shadow-sm">
              <Stat value="1" label="Dish Daily" />
              <Divider />
              <Stat value="100%" label="Made Fresh" />
              <Divider />
              <Stat value="45m" label="To Your Door" />
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
            className="md:col-span-5"
          >
            <PlateCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl sm:text-3xl font-bold text-ink-900 tracking-tight">
        {value}
      </div>
      <div className="mt-1 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-ink-800/60">
        {label}
      </div>
    </div>
  );
}

function Divider() {
  return <span className="h-10 sm:h-12 w-px bg-ink-900/10" />;
}

function PlateCard() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      {/* Outer ring */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cream-200 to-cream-300 shadow-[0_30px_80px_-20px_rgba(168,73,47,0.35)]" />
      {/* Inner plate */}
      <div className="absolute inset-6 rounded-full bg-gradient-to-br from-cream-100 to-cream-200 shadow-inner" />
      {/* Food (artistic CSS only) */}
      <div className="absolute inset-16 rounded-full bg-gradient-to-br from-saffron-400 via-terracotta-400 to-terracotta-600 shadow-[inset_-12px_-12px_30px_rgba(130,54,33,0.4),inset_8px_8px_20px_rgba(255,251,245,0.25)] relative overflow-hidden group">
         <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
        {/* Garnish dots */}
        <span className="absolute left-[28%] top-[22%] h-3 w-3 rounded-full bg-cream-100 shadow-sm" />
        <span className="absolute right-[30%] top-[35%] h-2 w-2 rounded-full bg-ink-900/40" />
        <span className="absolute left-[40%] bottom-[25%] h-2.5 w-2.5 rounded-full bg-cream-50 shadow-sm" />
        <span className="absolute right-[24%] bottom-[35%] h-1.5 w-1.5 rounded-full bg-ink-900/30" />
      </div>
      {/* Steam wisps */}
      <Steam />
      {/* Rotating mark */}
      <div className="absolute -bottom-4 -right-4 h-24 w-24 sm:h-32 sm:w-32 animate-slow-spin bg-cream-50 rounded-full shadow-lg border border-cream-200 p-2">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <defs>
            <path
              id="circle"
              d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
            />
          </defs>
          <text className="fill-ink-900 text-[10px] uppercase font-bold tracking-[0.25em]" fontFamily="sans-serif">
            <textPath href="#circle">
              One · Dish · Meal · Co · Est 2024 ·
            </textPath>
          </text>
        </svg>
      </div>
    </div>
  );
}

function Steam() {
  return (
    <svg
      aria-hidden
      className="absolute -top-8 sm:-top-12 left-1/2 -translate-x-1/2 opacity-60 w-20 sm:w-24 pointer-events-none"
      viewBox="0 0 80 60"
      fill="none"
    >
      <motion.path
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ 
          pathLength: [0, 1, 1], 
          opacity: [0, 0.4, 0],
          y: [0, -10, -20]
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        d="M20 55 C 14 40, 28 32, 22 18 C 18 8, 26 2, 26 2"
        stroke="#823621"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <motion.path
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ 
          pathLength: [0, 1, 1], 
          opacity: [0, 0.5, 0],
          y: [0, -15, -25]
        }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        d="M40 55 C 34 40, 48 32, 42 18 C 38 8, 46 2, 46 2"
        stroke="#823621"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <motion.path
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ 
          pathLength: [0, 1, 1], 
          opacity: [0, 0.4, 0],
          y: [0, -10, -20]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        d="M60 55 C 54 40, 68 32, 62 18 C 58 8, 66 2, 66 2"
        stroke="#823621"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
