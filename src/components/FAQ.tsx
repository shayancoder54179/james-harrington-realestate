"use client";

import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What areas in Dubai do you specialize in?",
    a: "I specialize in Palm Jumeirah, Downtown Dubai, and Dubai Marina — Dubai's most sought-after addresses for luxury living and investment. I also assist with off-plan and ready properties across these areas.",
  },
  {
    q: "How do I start the property buying process in Dubai?",
    a: "We begin with a consultation to understand your budget, preferences, and goals (primary residence, investment, or holiday home). From there I curate listings, arrange viewings, and guide you through offers, due diligence, and transfer.",
  },
  {
    q: "Can foreigners buy property in Dubai?",
    a: "Yes. Foreign nationals can buy freehold property in designated areas, including Palm Jumeirah, Downtown Dubai, and Dubai Marina. You can obtain a residence visa linked to your property under certain conditions.",
  },
  {
    q: "What is off-plan property and is it a good investment?",
    a: "Off-plan means buying from the developer before the project is completed. It can offer attractive payment plans and potential capital appreciation. I help you evaluate developers, payment schedules, and projected returns so you can decide if it fits your goals.",
  },
  {
    q: "What fees should I expect when buying property in Dubai?",
    a: "You should budget for Dubai Land Department transfer fee (typically 4% of purchase price), agent commission (often paid by the seller), and optional costs like valuation and mortgage arrangement. I provide a clear fee breakdown for every transaction.",
  },
  {
    q: "How long does a property transaction take in Dubai?",
    a: "For ready property, from offer to handover typically takes 4–8 weeks, depending on financing and due diligence. Off-plan purchases are quicker to sign; completion is tied to the project's delivery date.",
  },
];

export function FAQ() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section ref={ref} className="bg-[var(--page-bg)] py-24">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-serif text-3xl font-semibold text-[var(--text-primary)] md:text-4xl lg:max-w-md"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q} className="border-[var(--border)]">
                <AccordionTrigger className="text-left font-medium text-[var(--text-primary)] hover:no-underline [&[data-state=open]]:text-[var(--accent-dark)]">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-[var(--text-secondary)]">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
