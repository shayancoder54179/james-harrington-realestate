"use client";

import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle } from "lucide-react";

const blurDataURL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBEQACEQADAP/Z";

const navLinks = [
  { href: "#properties", label: "Properties" },
  { href: "#about", label: "About" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  function handleNewsletter(e: React.FormEvent) {
    e.preventDefault();
    if (email) setEmail("");
  }

  return (
    <footer ref={ref} className="bg-[var(--page-bg)] pt-16 pb-8">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="grid gap-10 md:grid-cols-3"
        >
          <div>
            <Link
              href="#"
              className="font-serif text-lg font-semibold text-[var(--text-primary)]"
            >
              James Harrington <span className="text-[var(--text-secondary)]">|</span> Real Estate
            </Link>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Your trusted guide to Dubai&apos;s most exclusive addresses
            </p>
          </div>
          <div className="flex flex-col items-center gap-4 md:items-start">
            <p className="text-sm font-medium text-[var(--text-primary)]">Quick links</p>
            <ul className="flex flex-wrap justify-center gap-6 md:justify-start">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-center md:items-end">
            <div className="relative h-20 w-20 overflow-hidden rounded-2xl bg-[var(--accent-dark)]/10">
              <Image
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=160&q=80"
                alt="James Harrington"
                fill
                className="object-cover"
                placeholder="blur"
                blurDataURL={blurDataURL}
                sizes="80px"
              />
            </div>
            <p className="mt-2 font-semibold text-[var(--text-primary)]">James Harrington</p>
            <p className="text-sm text-[var(--text-secondary)]">Luxury Real Estate Broker</p>
            <Button
              asChild
              size="sm"
              className="mt-3 rounded-full bg-[var(--accent-dark)] text-white hover:bg-[var(--accent-dark)]/90"
            >
              <a
                href="https://wa.me/971501234567"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                <MessageCircle className="size-4" />
                Contact Us
              </a>
            </Button>
            <div className="mt-4 flex gap-4">
              {/* Social placeholders */}
              <a
                href="#"
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                aria-label="LinkedIn"
              >
                <span className="text-sm">in</span>
              </a>
              <a
                href="#"
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                aria-label="Instagram"
              >
                <span className="text-sm">ig</span>
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-12 border-t border-[var(--border)] pt-8"
        >
          <form onSubmit={handleNewsletter} className="flex flex-wrap gap-2 sm:flex-nowrap">
            <Input
              type="email"
              placeholder="Your email for updates"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-w-0 flex-1 rounded-full border-[var(--border)] bg-white"
            />
            <Button
              type="submit"
              className="rounded-full bg-[var(--accent-dark)] text-white hover:bg-[var(--accent-dark)]/90"
            >
              Subscribe
            </Button>
          </form>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[var(--text-secondary)]">
              © {new Date().getFullYear()} James Harrington. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-sm text-[var(--text-secondary)] hover:underline">
                Terms
              </Link>
              <Link href="#" className="text-sm text-[var(--text-secondary)] hover:underline">
                Privacy
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
