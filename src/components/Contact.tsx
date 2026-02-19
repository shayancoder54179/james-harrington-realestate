"use client";

import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, Mail, Check } from "lucide-react";

const WHY_ME = [
  "8 years in Dubai luxury market",
  "200+ deals closed, AED 2.5B+ sold",
  "Palm Jumeirah, Downtown & Marina specialist",
  "Transparent process, no hidden fees",
];

const WHATSAPP_LINK = "https://wa.me/971501234567";
const EMAIL = "james@harrington-dubai.com";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.08, triggerOnce: true });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" ref={ref} className="bg-white py-24">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)] md:text-4xl">
              Let&apos;s Find Your Dream Property
            </h2>
            <p className="mt-3 text-[var(--text-secondary)]">
              Share your requirements and I&apos;ll get back to you within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div>
                <Label htmlFor="name" className="text-[var(--text-primary)]">
                  Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  required
                  className="mt-1 rounded-xl border-[var(--border)] bg-white"
                  placeholder="Your name"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-[var(--text-primary)]">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-1 rounded-xl border-[var(--border)] bg-white"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <Label htmlFor="phone" className="text-[var(--text-primary)]">
                  Phone
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="mt-1 rounded-xl border-[var(--border)] bg-white"
                  placeholder="+971 50 123 4567"
                />
              </div>
              <div>
                <Label htmlFor="message" className="text-[var(--text-primary)]">
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="mt-1 rounded-xl border-[var(--border)] bg-white"
                  placeholder="Tell me about your property goals..."
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full rounded-full bg-[var(--accent-dark)] text-white hover:bg-[var(--accent-dark)]/90 md:w-auto"
              >
                {submitted ? (
                  <span className="inline-flex items-center gap-2">
                    <Check className="size-4" /> Sent
                  </span>
                ) : (
                  "Submit"
                )}
              </Button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--page-bg)] p-8"
          >
            <p className="font-semibold text-[var(--text-primary)]">James Harrington</p>
            <p className="text-sm text-[var(--text-secondary)]">Luxury Real Estate Broker</p>
            <div className="mt-6 space-y-4">
              <Button
                asChild
                size="lg"
                className="w-full rounded-full bg-[var(--accent-dark)] text-white hover:bg-[var(--accent-dark)]/90"
              >
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="size-5" />
                  WhatsApp
                </a>
              </Button>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-2 text-[var(--text-primary)] hover:underline"
              >
                <Mail className="size-4" />
                {EMAIL}
              </a>
            </div>
            <div className="mt-8">
              <p className="font-medium text-[var(--text-primary)]">Why work with me</p>
              <ul className="mt-2 space-y-2">
                {WHY_ME.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                    <Check className="size-4 shrink-0 text-[var(--accent-dark)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
