"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const faqItems = [
  {
    question: "Is Glaze really free to start?",
    answer:
      "Yes! You can use Glaze with up to 3 active clients completely free, forever. No credit card required. When you're ready for unlimited clients and all features, upgrade to Pro for $19/month.",
  },
  {
    question: "What makes Glaze different from Dubsado or HoneyBook?",
    answer:
      "Dubsado and HoneyBook are built for all freelancers — photographers, planners, designers. Glaze is built specifically for makeup artists. That means skin notes, look boards, trial-to-event linkage, and a day-of dashboard that no generic CRM offers.",
  },
  {
    question: "Can my brides see their look board?",
    answer:
      "Not yet — for now, the look board is your private workspace. A client portal is on our roadmap for a future update.",
  },
  {
    question: "How do contracts and payments work?",
    answer:
      "You create a contract from our MUA-specific template (or customize your own), send it to your bride with one click, and she signs digitally. Deposits are collected via Stripe at booking time, and you can send a balance payment link before the event.",
  },
  {
    question: "What's a Prep Card?",
    answer:
      "After a trial, Glaze generates a personalized skin prep guide based on your client's skin type and sends it to the bride via email. It tells her exactly how to prepare her skin for the wedding day — hydration, what to avoid, what to do the morning of.",
  },
  {
    question: "Do I need to know anything technical to use Glaze?",
    answer:
      "Not at all. If you can use Instagram, you can use Glaze. Set up takes 5 minutes: add your services, share your booking link, and you're ready to go.",
  },
  {
    question: "Can I use Glaze for non-wedding clients?",
    answer:
      "Absolutely. While we're optimized for bridal workflows, Glaze works great for proms, editorials, special events, and any client you want to manage professionally.",
  },
  {
    question: "How do I get my existing clients into Glaze?",
    answer:
      "Just add them manually — it takes about 2 minutes per client. Enter their details, skin notes, and event date. We're working on a bulk import feature for a future update.",
  },
];

export function FAQ() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="faq"
      className="relative py-28 md:py-36"
      ref={sectionRef}
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-muted/30 via-muted/10 to-transparent" />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-xl text-center"
        >
          <h2 className="font-heading text-3xl font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Questions? We&apos;ve got answers.
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Everything you need to know about Glaze
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-12"
        >
          <Accordion>
            {faqItems.map((item, i) => (
              <AccordionItem key={i} value={i}>
                <AccordionTrigger className="py-5 text-left text-base font-medium text-foreground hover:no-underline hover:text-glaze-primary [&>svg]:text-glaze-primary">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
