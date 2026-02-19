"use client";

import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah & Michael Thompson",
    nationality: "British couple",
    property: "Penthouse in Downtown Dubai",
    quote:
      "James made our move to Dubai seamless. His knowledge of the market and attention to detail helped us find our dream penthouse. We couldn't be happier.",
  },
  {
    name: "Ahmed Al Rashidi",
    nationality: "UAE national",
    property: "Off-plan Villa on Palm Jumeirah",
    quote:
      "Professional, responsive, and truly understands off-plan investments. James guided us through every step of our Villa purchase on the Palm.",
  },
  {
    name: "Priya Sharma",
    nationality: "Indian investor",
    property: "Marina apartment (investment)",
    quote:
      "I was looking for a solid investment property. James found us a Marina apartment with excellent rental potential. The process was transparent and efficient.",
  },
];

export function Testimonials() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="testimonials" className="bg-[var(--page-bg)] py-24">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-3xl font-semibold text-[var(--text-primary)] md:text-4xl"
        >
          What My Clients Say
        </motion.h2>

        <div ref={ref} className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm"
            >
              <p className="text-[var(--text-secondary)]">&ldquo;{t.quote}&rdquo;</p>
              <p className="mt-4 font-semibold text-[var(--text-primary)]">{t.name}</p>
              <p className="text-sm text-[var(--text-secondary)]">{t.nationality}</p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Purchased: {t.property}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
