"use client";

import { motion, useReducedMotion } from "motion/react";

const ITEMS = [
  "junior full-stack developer",
  "practical web applications",
  "Python automation & bots",
  "C++ systems projects",
  "programming educator",
  "technology content creator",
  "AI, digital skills & learning",
];

export default function MarqueeSection() {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className="container mt-12 flex flex-wrap gap-x-8 gap-y-2 border-y py-3 select-none">
        {ITEMS.map((item) => (
          <span key={item} className="text-sm">
            {item}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="container mt-12 overflow-hidden border-y select-none">
      <motion.div
        className="flex gap-12"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          x: {
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          },
        }}
      >
        {[...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS].map((item, i) => (
          <div key={i} className="flex items-center gap-12 shrink-0">
            <span className="text-sm ">{item}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
