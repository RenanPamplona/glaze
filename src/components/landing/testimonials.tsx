"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Kim",
    title: "Bridal MUA, Los Angeles",
    initials: "SK",
    color:
      "bg-rose-100 text-rose-600 dark:bg-rose-900/50 dark:text-rose-300",
    quote:
      "I used to screenshot my own notes from WhatsApp before every wedding. Now I just open Glaze and everything's there. The skin prep card blew my bride's mind.",
  },
  {
    name: "Alexis Johnson",
    title: "Freelance Makeup Artist, NYC",
    initials: "AJ",
    color:
      "bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-300",
    quote:
      "My brides used to ask if I had a website. Now I send them my Glaze booking link and they can pick a date, pay the deposit, and fill out the intake form — all before we've even spoken.",
  },
  {
    name: "Maya Torres",
    title: "Bridal Beauty Studio, Miami",
    initials: "MT",
    color:
      "bg-violet-100 text-violet-600 dark:bg-violet-900/50 dark:text-violet-300",
    quote:
      "The day-of dashboard is a game changer. I had 4 brides on a Saturday and knew every single shade, allergy, and arrival time without flipping through notebooks.",
  },
];

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: (typeof testimonials)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="flex flex-col rounded-2xl border border-border border-l-[3px] border-l-glaze-primary bg-card p-6 transition-all hover:shadow-md hover:border-glaze-primary/15 hover:border-l-glaze-primary"
    >
      {/* Quote icon */}
      <Quote className="h-6 w-6 text-glaze-primary/60" />

      {/* Quote text */}
      <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground italic">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      {/* Stars */}
      <div className="mt-4 flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className="h-3.5 w-3.5 fill-glaze-primary text-glaze-primary"
          />
        ))}
      </div>

      {/* Author */}
      <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold ${testimonial.color}`}
        >
          {testimonial.initials}
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">
            {testimonial.name}
          </p>
          <p className="text-xs text-muted-foreground">{testimonial.title}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section className="relative py-28 md:py-36" ref={sectionRef}>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-glaze-accent/[0.03] to-transparent" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-xl text-center"
        >
          <h2 className="font-heading text-3xl font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Loved by bridal artists
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Hear from MUAs who traded chaos for confidence
          </p>
        </motion.div>

        {/* Cards grid — horizontal scroll on mobile */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
