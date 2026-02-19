"use client";

import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const blurDataURL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBEQACEQADAP/Z";

// Bento layout: DOM order flows into columns. Col1: tall+short, Col2: medium+tall, Col3: short+medium
const types = [
  { number: "01", name: "Luxury Villas", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&q=80", aspect: "aspect-[2/3]" },
  { number: "02", name: "Penthouse Suites", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80", aspect: "aspect-[4/3]" },
  { number: "03", name: "Waterfront Apartments", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80", aspect: "aspect-[1/1]" },
  { number: "04", name: "Off-Plan Investments", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80", aspect: "aspect-[3/4]" },
  { number: "05", name: "Holiday Homes", image: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=400&q=80", aspect: "aspect-[16/9]" },
  { number: "06", name: "Beachfront Residences", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80", aspect: "aspect-[4/5]" },
];

export function PropertyTypes() {
  const { ref, inView } = useInView({ threshold: 0.06, triggerOnce: true });

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-serif text-3xl font-semibold text-[var(--text-primary)] md:text-4xl"
        >
          Discover Your Ideal Property
        </motion.h2>

        {/* Bento/Pinterest: 3 columns on desktop — col1 tall+short, col2 medium+tall, col3 short+medium */}
        <div
          ref={ref}
          className="mt-10 w-full columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid"
        >
          {types.map((item, i) => (
            <motion.article
              key={`${item.name}-${i}`}
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group relative w-full overflow-hidden rounded-2xl"
            >
              <div className={`relative w-full ${item.aspect} min-h-[200px] sm:min-h-0`}>
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  placeholder="blur"
                  blurDataURL={blurDataURL}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute left-4 top-4 text-sm font-medium text-white/90">
                  {item.number}
                </span>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="font-serif text-xl font-semibold text-white">{item.name}</span>
                  <span className="rounded-full bg-white/20 p-2 backdrop-blur-sm">
                    <ArrowUpRight className="size-4 text-white" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
