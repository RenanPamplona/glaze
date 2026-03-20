"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles, FileText, Palette, Heart } from "lucide-react";

const steps = [
  {
    number: 1,
    title: "Set up your profile",
    description:
      "Create your booking page with your services and pricing. Share a single link with brides-to-be.",
    icon: Sparkles,
  },
  {
    number: 2,
    title: "Bride books & fills questionnaire",
    description:
      "Deposit collected automatically, intake form sent right away. You learn about her skin before you ever meet.",
    icon: FileText,
  },
  {
    number: 3,
    title: "You prepare with confidence",
    description:
      "Skin notes, look board, products — everything organized in one client card. Trial results saved for the big day.",
    icon: Palette,
  },
  {
    number: 4,
    title: "Day-of: you're ready",
    description:
      "Open your dashboard and know exactly what each bride needs. Skin prep, shades, timing — all at a glance.",
    icon: Heart,
  },
];

function MobileStepCard({
  step,
  index,
  isLast,
}: {
  step: (typeof steps)[0];
  index: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = step.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
      className="relative flex gap-6"
    >
      {/* Timeline column */}
      <div className="flex flex-col items-center">
        <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-glaze-primary font-heading text-sm font-semibold text-white shadow-md shadow-glaze-primary/20">
          {step.number}
        </div>
        {!isLast && (
          <div className="w-px flex-1 bg-gradient-to-b from-glaze-primary/30 to-border" />
        )}
      </div>

      {/* Content */}
      <div className="pb-12 pt-1">
        <div className="flex items-center gap-2.5">
          <Icon className="h-4 w-4 text-glaze-primary" />
          <h3 className="text-base font-semibold text-foreground">
            {step.title}
          </h3>
        </div>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

function DesktopStepCard({
  step,
  index,
}: {
  step: (typeof steps)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = step.icon;
  const isEven = index % 2 === 1;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? 20 : -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.5,
        delay: index * 0.12,
        ease: "easeOut",
      }}
      className={`relative flex items-start gap-5 py-8 ${
        isEven ? "lg:col-start-2" : "lg:col-start-1"
      }`}
      style={{ gridRow: index + 1 }}
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-glaze-primary/10 text-glaze-primary">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="flex items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-glaze-primary text-[11px] font-semibold text-white">
            {step.number}
          </span>
          <h3 className="text-base font-semibold text-foreground">
            {step.title}
          </h3>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="how-it-works"
      className="relative py-28 md:py-36"
      ref={sectionRef}
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-glaze-primary/[0.02] to-transparent" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-xl text-center"
        >
          <h2 className="font-heading text-3xl font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            How Glaze works
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            From setup to wedding day in four simple steps
          </p>
        </motion.div>

        {/* Desktop: alternating layout */}
        <div className="relative mt-16 hidden lg:grid lg:grid-cols-2 lg:gap-x-16 lg:gap-y-0">
          {steps.map((step, i) => (
            <DesktopStepCard key={step.number} step={step} index={i} />
          ))}
          {/* Vertical center line */}
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-border to-transparent" />
        </div>

        {/* Mobile: vertical timeline */}
        <div className="mt-14 lg:hidden">
          {steps.map((step, i) => (
            <MobileStepCard
              key={step.number}
              step={step}
              index={i}
              isLast={i === steps.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
