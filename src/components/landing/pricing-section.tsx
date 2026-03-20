"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

const freeFeatures = [
  "Up to 3 active clients",
  "Client cards with skin notes",
  "Look board",
  "Basic booking page",
  "1 service listing",
];

const proFeatures = [
  "Everything in Free, plus:",
  "Unlimited clients",
  "Digital contracts",
  "Stripe payments (deposits + balance)",
  "Automated intake forms",
  "Reminders (D-7, D-1)",
  "Day-of dashboard",
  "Personalized prep cards",
  "Priority support",
];

export function PricingSection() {
  const [annual, setAnnual] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const monthlyPrice = 19;
  const annualPrice = 15;
  const displayPrice = annual ? annualPrice : monthlyPrice;

  return (
    <section
      id="pricing"
      className="relative py-28 md:py-36"
      ref={sectionRef}
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 dark:opacity-0" style={{ background: 'linear-gradient(180deg, rgba(253,250,247,0) 0%, rgba(240,228,206,0.3) 50%, rgba(253,250,247,0) 100%)' }} />
      <div className="absolute inset-0 -z-10 hidden dark:block" style={{ background: 'linear-gradient(180deg, rgba(28,23,20,0) 0%, rgba(201,169,110,0.06) 50%, rgba(28,23,20,0) 100%)' }} />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-xl text-center"
        >
          <h2 className="font-heading text-3xl font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Start free. Upgrade when you grow.
          </p>
        </motion.div>

        {/* Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8 flex items-center justify-center gap-3"
        >
          <span
            className={`text-sm font-medium transition-colors ${
              !annual ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            Monthly
          </span>
          <Switch
            checked={annual}
            onCheckedChange={(checked) => setAnnual(checked)}
          />
          <span
            className={`text-sm font-medium transition-colors ${
              annual ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            Annual
          </span>
          <Badge className="bg-glaze-success/10 text-glaze-success border-glaze-success/20 text-[10px]">
            Save 20%
          </Badge>
        </motion.div>

        {/* Pricing cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Free card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-col rounded-2xl border border-border bg-card p-8 transition-all hover:shadow-md"
          >
            <h3 className="text-xl font-semibold text-foreground">Free</h3>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="font-heading text-5xl font-light text-foreground">
                $0
              </span>
              <span className="text-sm text-muted-foreground">/month</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Perfect for getting started with your first brides.
            </p>

            <ul className="mt-8 flex-1 space-y-3">
              {freeFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-glaze-primary" />
                  <span className="text-sm text-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <Link href="/sign-up" className="mt-8">
              <Button variant="outline" className="w-full">
                Get Started
              </Button>
            </Link>
          </motion.div>

          {/* Pro card (highlighted) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="relative flex flex-col rounded-2xl border-2 border-glaze-primary bg-card p-8 shadow-xl shadow-glaze-primary/10 transition-all hover:shadow-2xl hover:shadow-glaze-primary/15"
          >
            {/* Most popular badge */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <Badge className="bg-glaze-primary text-white px-3 py-0.5 text-xs font-semibold shadow-md">
                Most Popular
              </Badge>
            </div>

            <h3 className="text-xl font-semibold text-foreground">Pro</h3>
            <div className="mt-4 flex items-baseline gap-1">
              <motion.span
                key={displayPrice}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="font-heading text-5xl font-light text-foreground"
              >
                ${displayPrice}
              </motion.span>
              <span className="text-sm text-muted-foreground">/month</span>
              {annual && (
                <span className="ml-2 text-sm text-muted-foreground line-through">
                  ${monthlyPrice}
                </span>
              )}
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              For the working bridal artist with a full calendar.
            </p>

            <ul className="mt-8 flex-1 space-y-3">
              {proFeatures.map((feature, i) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-glaze-primary" />
                  <span
                    className={`text-sm text-foreground ${
                      i === 0 ? "font-medium" : ""
                    }`}
                  >
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <Link href="/sign-up" className="mt-8">
              <Button className="w-full bg-gradient-to-r from-glaze-primary to-[#E8A8B8] text-white shadow-lg shadow-glaze-primary/25 hover:brightness-110 hover:shadow-xl">
                Start Free Trial
              </Button>
            </Link>
            <p className="mt-2 text-center text-xs text-muted-foreground">
              14-day free trial, no credit card required
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
