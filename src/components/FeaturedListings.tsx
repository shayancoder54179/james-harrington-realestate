"use client";

import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const blurDataURL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBEQACEQADAP/Z";

const listings = [
  {
    name: "Palm Vista Residence",
    location: "Palm Jumeirah",
    price: "AED 12M",
    beds: 4,
    baths: 5,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80",
  },
  {
    name: "Burj View Penthouse",
    location: "Downtown Dubai",
    price: "AED 28M",
    beds: 5,
    baths: 6,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
  },
  {
    name: "Marina Heights",
    location: "Dubai Marina",
    price: "AED 8.5M",
    beds: 3,
    baths: 4,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
  },
];

export function FeaturedListings() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="properties" className="bg-[#0A0A0A] py-24 text-white">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-3xl font-semibold md:text-4xl"
        >
          Exclusive Properties
        </motion.h2>

        <div
          ref={ref}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {listings.map((listing, i) => (
            <motion.article
              key={listing.name}
              initial={{ opacity: 0, y: 36 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl bg-white/5"
            >
              <div className="relative h-[280px] min-h-[280px] w-full overflow-hidden sm:h-[320px] sm:min-h-[320px]">
                <Image
                  src={listing.image}
                  alt={listing.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  placeholder="blur"
                  blurDataURL={blurDataURL}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute right-4 top-4 rounded-full bg-white/20 p-2 backdrop-blur-md">
                  <ArrowUpRight className="size-5" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/20 px-3 py-1.5 text-sm backdrop-blur-md">
                    {listing.name}
                  </span>
                  <span className="rounded-full bg-white/20 px-3 py-1.5 text-sm backdrop-blur-md">
                    {listing.location}
                  </span>
                </div>
              </div>
              <div className="border-t border-white/10 px-6 py-5">
                <p className="font-semibold text-white">From {listing.price}</p>
                <p className="mt-1.5 text-sm text-white/70">
                  {listing.beds} Bed · {listing.baths} Bath
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
