"use client";

import { Leaf, Flame, Heart } from "lucide-react";
import { motion } from "framer-motion";

const pillars = [
  {
    icon: Leaf,
    title: "Sourced That Morning",
    body:
      "Vegetables from the local mandi by 6 AM. Spices ground fresh. Nothing sits overnight.",
  },
  {
    icon: Flame,
    title: "Slow & Soulful",
    body:
      "We give one dish all our heat — no shortcuts, no flame-jugglers, no compromise.",
  },
  {
    icon: Heart,
    title: "Made Like Home",
    body:
      "The kind of meal that reminds you of someone — quiet, comforting, generous.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } }
};

export default function About() {
  return (
    <section id="about" className="bg-cream-100 py-24 md:py-32 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-cream-200/50 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-terracotta-100/30 blur-3xl pointer-events-none" />

      <div className="container-narrow relative">
        <div className="grid gap-16 md:grid-cols-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="md:col-span-5"
          >
            <p className="eyebrow inline-block bg-cream-50 px-3 py-1 rounded-full shadow-sm mb-5">Our Story</p>
            <h2 className="font-display text-4xl leading-tight tracking-tight text-ink-900 md:text-5xl lg:text-6xl">
              We cook one thing.
              <br />
              <span className="italic text-terracotta-600">
                And we cook it well.
              </span>
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="md:col-span-7"
          >
            <div className="bg-cream-50 p-8 md:p-10 rounded-[2rem] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] border border-cream-200/50 relative">
              <span className="text-8xl text-terracotta-200/30 font-serif absolute -top-4 -left-2 tracking-tighter leading-none select-none">"</span>
              <p className="text-xl md:text-2xl font-light leading-relaxed text-ink-900 relative z-10">
                OneDishMealCo was born out of a small frustration with big menus.
                Twenty options means twenty compromises. So we picked the
                opposite path: <strong className="font-semibold text-terracotta-700">one
                dish each day</strong>, made with the kind of attention that only
                fits on a small stove.
              </p>
              <div className="w-12 h-1 bg-terracotta-400 mt-8 mb-6 rounded-full" />
              <p className="text-lg leading-relaxed text-ink-800/80">
                No frozen prep. No reheats. Just a meal cooked when you order it,
                from people who care more about your dinner than their margins.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-24 grid gap-6 md:grid-cols-3"
        >
          {pillars.map((p) => (
            <motion.article
              variants={itemVariants}
              key={p.title}
              className="group relative overflow-hidden rounded-3xl border border-ink-900/5 bg-cream-50/80 backdrop-blur-sm p-8 transition-all hover:bg-cream-50 hover:border-terracotta-300 hover:shadow-[0_20px_50px_-20px_rgba(168,73,47,0.25)] hover:-translate-y-1"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 text-ink-900 group-hover:text-terracotta-600 group-hover:scale-110 transition-all duration-500 ease-out">
                <p.icon size={120} strokeWidth={1} />
              </div>
              <div className="relative z-10 mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-terracotta-100 text-terracotta-600 transition-colors group-hover:bg-terracotta-500 group-hover:text-cream-50 shadow-sm group-hover:shadow-md">
                <p.icon size={24} strokeWidth={2} />
              </div>
              <h3 className="relative z-10 font-display text-2xl font-semibold text-ink-900 mb-3">
                {p.title}
              </h3>
              <p className="relative z-10 text-[16px] leading-relaxed text-ink-800/80">
                {p.body}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
