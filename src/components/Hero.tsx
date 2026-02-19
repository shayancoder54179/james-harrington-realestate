"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

const headlineWords = "Your Gateway To Dubai's Most Exclusive Addresses".split(" ");

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const wordItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

// Blur placeholder for next/image
const blurDataURL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBEQACEQADAP/Z";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  // Parallax: broker image moves with scroll
  const imageY = useTransform(scrollYProgress, [0, 0.6], [0, 100]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.05]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-[var(--page-bg)] pt-24 pb-16 md:pt-28"
    >
      <div className="relative z-10 mx-auto grid max-w-[1280px] gap-8 px-4 md:grid-cols-2 md:gap-12 md:px-6 lg:gap-16 lg:px-8 lg:pt-8">
        {/* Left: copy */}
        <div className="flex flex-col justify-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-2 text-sm font-medium uppercase tracking-wider text-[var(--text-secondary)]"
          >
            Dubai Luxury Real Estate
          </motion.p>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="show"
            className="font-serif text-4xl font-semibold leading-tight text-[var(--text-primary)] md:text-5xl lg:text-6xl"
          >
            {headlineWords.map((word, i) => (
              <motion.span key={i} variants={wordItem} className="mr-[0.25em] inline-block">
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="mt-4 max-w-lg text-[var(--text-secondary)] md:text-lg"
          >
            Specializing in Palm Jumeirah, Downtown Dubai and Dubai Marina — where luxury meets
            lifestyle.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button
              asChild
              size="lg"
              className="rounded-full bg-[var(--accent-dark)] px-6 text-white hover:bg-[var(--accent-dark)]/90"
            >
              <a href="#properties" className="inline-flex items-center gap-2">
                View Properties
                <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full border-2 border-[var(--accent-dark)] bg-transparent text-[var(--text-primary)] hover:bg-[var(--accent-dark)]/5"
            >
              <a href="#contact" className="inline-flex items-center gap-2">
                <Phone className="size-4" />
                Book a Call
              </a>
            </Button>
          </motion.div>
        </div>

        {/* Right: broker photo with parallax */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center"
        >
          <motion.div
            style={{ y: imageY, scale: imageScale }}
            className="relative w-full overflow-hidden rounded-2xl bg-[var(--accent-dark)]/10 aspect-[4/5] max-h-[560px]"
          >
            <Image
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80"
              alt="James Harrington - Luxury Real Estate Broker Dubai"
              fill
              className="object-cover object-top"
              placeholder="blur"
              blurDataURL={blurDataURL}
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[var(--accent-dark)]/10 to-transparent" />
          </motion.div>

          {/* Floating stat chips - staggered pop in */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.4, type: "spring", stiffness: 200 }}
            className="absolute bottom-6 left-4 rounded-full bg-white/90 px-4 py-2 shadow-lg backdrop-blur-sm md:bottom-8 md:left-6"
          >
            <span className="text-sm font-semibold text-[var(--text-primary)]">200+ Deals</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.4, type: "spring", stiffness: 200 }}
            className="absolute right-4 top-8 rounded-full bg-white/90 px-4 py-2 shadow-lg backdrop-blur-sm md:right-8 md:top-12"
          >
            <span className="text-sm font-semibold text-[var(--text-primary)]">AED 2.5B Sold</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
