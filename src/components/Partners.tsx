"use client";

import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

const partners = ["EMAAR", "DAMAC", "NAKHEEL", "SOBHA", "MERAAS", "ALDAR"];

function PartnerStrip() {
  return (
    <div className="flex shrink-0 gap-12 pr-12">
      {partners.map((name) => (
        <span
          key={name}
          className="text-xl font-semibold text-[var(--text-secondary)] md:text-2xl"
        >
          {name}
        </span>
      ))}
    </div>
  );
}

export function Partners() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const marqueeOffset = (partners.length * 100) + 12 * partners.length;

  return (
    <section ref={ref} className="overflow-hidden border-y border-[var(--border)] bg-white py-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="flex w-max"
          animate={{ x: [0, -marqueeOffset] }}
          transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
        >
          <PartnerStrip />
          <PartnerStrip />
        </motion.div>
      </motion.div>
    </section>
  );
}
