"use client";

import { Clock, Utensils } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const week = [
  { day: "Mon", dish: "Dal Bukhara & Burnt Garlic Rice", note: "slow black dal, smoked overnight", image: "/images/dish_monday_1777876692296.png" },
  { day: "Tue", dish: "Kashmiri Rajma Chawal", note: "soft kidney beans, kashmiri chillies", image: "/images/dish_tuesday_1777876706205.png" },
  { day: "Wed", dish: "Mutton Yakhni Pulao", note: "fragrant, gentle, never heavy", image: "/images/dish_wednesday_1777876834300.png" },
  { day: "Thu", dish: "Paneer Lababdar with Roomali", note: "tomato-cashew gravy, hand-stretched roti", image: "/images/dish_thursday_1777876919818.png" },
  { day: "Fri", dish: "Chicken Chettinad with Appam", note: "fresh-ground spices, lacy appams", image: "/images/dish_friday_1777876997092.png" },
  { day: "Sat", dish: "Bhuna Khichuri & Begun Bhaja", done: true, note: "monsoon comfort, the bengali way", image: "/images/dish_saturday_1777877162777.png" },
  { day: "Sun", dish: "Hyderabadi Dum Biryani", note: "kacchi style, sealed and slow-cooked", image: "/images/dish_wednesday_1777876834300.png" },
];

export default function Menu() {
  const containerRef = useRef(null);
  
  return (
    <section id="menu" className="bg-cream-50 py-24 md:py-32 overflow-hidden">
      <div className="container-narrow" ref={containerRef}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center"
        >
          <p className="eyebrow">This Week</p>
          <h2 className="mt-5 font-display text-4xl leading-tight tracking-tight text-ink-900 md:text-5xl">
            Seven days.
            <span className="italic text-terracotta-600"> Seven dishes.</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg text-ink-800/75">
            We rotate one carefully chosen meal each day. No surprises — just
            something to look forward to.
          </p>
        </motion.div>

        <div className="grid gap-6 mt-16 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 place-items-stretch">
          {week.map((w, i) => (
            <motion.div
              key={w.day}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative overflow-hidden flex flex-col rounded-3xl bg-cream-100 shadow-sm transition-all hover:shadow-[0_20px_50px_-20px_rgba(168,73,47,0.25)] hover:-translate-y-1 ${i === 6 ? 'md:col-span-2 lg:col-span-3 xl:col-auto xl:col-start-auto lg:col-start-1 md:col-start-1' : ''}`}
            >
              <div className={`relative w-full overflow-hidden bg-cream-200 ${i === 6 ? 'aspect-[21/9] xl:aspect-[4/3]' : 'aspect-[4/3]'}`}>
                <Image
                  src={w.image}
                  alt={w.dish}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 via-ink-900/0 to-transparent opacity-60 transition-opacity group-hover:opacity-40" />
                <div className="absolute top-4 left-4 rounded-full bg-cream-50/90 backdrop-blur-sm px-4 py-1.5 font-display text-sm font-semibold uppercase tracking-wider text-terracotta-600 shadow-sm">
                  {w.day}
                </div>
              </div>
              
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink-900">
                    {w.dish}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-800/70 italic">
                    {w.note}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <span className="rounded-full border border-ink-900/15 px-3 py-1 text-xs font-medium uppercase tracking-wider text-ink-800/70 group-hover:border-terracotta-400/30 group-hover:bg-terracotta-50 group-hover:text-terracotta-700 transition-colors">
                    Single Plate
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-6 text-sm text-ink-800/70"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-cream-100 px-4 py-2">
            <Clock size={16} className="text-terracotta-500" />
            Daily orders close at 6:30 PM
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-cream-100 px-4 py-2">
            <Utensils size={16} className="text-terracotta-500" />
            Vegetarian variant available
          </span>
        </motion.div>
      </div>
    </section>
  );
}
