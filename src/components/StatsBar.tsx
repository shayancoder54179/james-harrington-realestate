"use client";

import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

const stats = [
  { value: 200, suffix: "+", label: "Deals Closed" },
  { value: 2.5, suffix: "B", prefix: "AED ", label: "Property Sold" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 8, suffix: " Years", label: "Dubai Experience" },
];

function useCountUp(end: number, inView: boolean, duration = 1800, decimals = 0) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    const step = (t: number) => {
      if (start === null) start = t;
      const elapsed = t - start;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const value = easeOutQuart * end;
      setCount(value);
      if (progress < 1) requestAnimationFrame(step);
    };
    const id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [inView, end, duration]);
  return decimals ? Number(count.toFixed(decimals)) : Math.round(count);
}

function StatItem({
  stat,
  index,
  inView,
}: {
  stat: (typeof stats)[0];
  index: number;
  inView: boolean;
}) {
  const count = useCountUp(stat.value, inView, 1600, stat.value % 1 !== 0 ? 1 : 0);
  const displayValue =
    stat.value % 1 !== 0 ? Number(count).toFixed(1) : Math.round(Number(count));
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center text-center"
    >
      <div className="font-serif text-3xl font-semibold text-[var(--text-primary)] md:text-4xl lg:text-5xl">
        {stat.prefix ?? ""}{displayValue}{stat.suffix}
      </div>
      <p className="mt-1 text-sm text-[var(--text-secondary)] md:text-base">{stat.label}</p>
    </motion.div>
  );
}

export function StatsBar() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section ref={ref} className="border-y border-[var(--border)] bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:divide-x md:divide-[var(--border)] md:gap-0">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
