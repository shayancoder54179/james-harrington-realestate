"use client";

import { useInView } from "react-intersection-observer";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const blurDataURL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBEQACEQADAP/Z";

const specialties = [
  "Palm Jumeirah villas & penthouses",
  "Downtown Dubai luxury apartments",
  "Dubai Marina waterfront properties",
  "Off-plan & ready investments",
];

export function About() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });
  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [80, 0, 0, -80]);

  return (
    <section id="about" ref={ref} className="bg-[var(--page-bg)] py-24">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <h2 className="font-serif text-4xl font-semibold text-[var(--text-primary)]">
              8 Years Navigating Dubai&apos;s Luxury Market
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              James Harrington is a trusted advisor to high-net-worth clients seeking exceptional
              properties in Dubai. With deep expertise in Palm Jumeirah, Downtown Dubai, and Dubai
              Marina, he delivers tailored solutions for primary homes, investments, and holiday
              residences.
            </p>
            <ul className="mt-6 space-y-3">
              {specialties.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -12 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="flex items-center gap-2 text-[var(--text-primary)]"
                >
                  <Check className="size-5 shrink-0 text-[var(--accent-dark)]" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
            <Button
              asChild
              size="lg"
              className="mt-8 w-fit rounded-full bg-[var(--accent-dark)] text-white hover:bg-[var(--accent-dark)]/90"
            >
              <a href="#contact">Schedule a Consultation</a>
            </Button>
          </motion.div>

          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative aspect-[3/4] min-h-[400px] overflow-hidden rounded-2xl"
          >
            <motion.div style={{ y: imageParallaxY }} className="relative h-full w-full">
              <Image
                src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80"
                alt="Dubai skyline"
                fill
                className="object-cover"
                placeholder="blur"
                blurDataURL={blurDataURL}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
