"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, Check, Droplets, Heart, Palette, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";

function MockClientCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40, rotateY: -5 }}
      animate={{ opacity: 1, x: 0, rotateY: 0 }}
      transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
      className="relative"
    >
      {/* Main card */}
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-5 shadow-2xl shadow-glaze-primary/10">
        {/* Client header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-glaze-primary/10 font-heading text-sm font-semibold text-glaze-primary">
              ER
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground">
                Emma Rodriguez
              </h4>
              <p className="text-xs text-muted-foreground">June 14, 2026</p>
            </div>
          </div>
          <Badge className="bg-glaze-success/10 text-glaze-success border-glaze-success/20 text-[10px]">
            Confirmed
          </Badge>
        </div>

        {/* Status pipeline mini */}
        <div className="mt-4 flex items-center gap-1">
          {["Contacted", "Trial", "Contract", "Confirmed"].map((step, i) => (
            <div key={step} className="flex items-center gap-1">
              <div
                className={`h-1.5 flex-1 rounded-full ${
                  i <= 3 ? "bg-glaze-primary" : "bg-border"
                }`}
                style={{ width: i <= 3 ? "100%" : "100%", minWidth: 28 }}
              />
            </div>
          ))}
        </div>

        {/* Skin notes */}
        <div className="mt-4 rounded-lg border border-border/60 bg-muted/30 p-3">
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Droplets className="h-3 w-3" />
            Skin Notes
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="rounded-md bg-glaze-primary-light/60 px-2 py-0.5 text-[10px] font-medium text-glaze-primary-dark dark:bg-glaze-primary/20 dark:text-glaze-primary">
              Combination
            </span>
            <span className="rounded-md bg-glaze-primary-light/60 px-2 py-0.5 text-[10px] font-medium text-glaze-primary-dark dark:bg-glaze-primary/20 dark:text-glaze-primary">
              Sensitive
            </span>
            <span className="rounded-md bg-glaze-primary-light/60 px-2 py-0.5 text-[10px] font-medium text-glaze-primary-dark dark:bg-glaze-primary/20 dark:text-glaze-primary">
              Rosacea
            </span>
          </div>
        </div>

        {/* Look photos mini */}
        <div className="mt-3 flex gap-2">
          {[
            "bg-gradient-to-br from-rose-200 to-pink-100 dark:from-rose-900 dark:to-pink-800",
            "bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900 dark:to-orange-800",
            "bg-gradient-to-br from-stone-200 to-stone-100 dark:from-stone-800 dark:to-stone-700",
          ].map((bg, i) => (
            <div
              key={i}
              className={`h-12 w-12 rounded-lg ${bg} flex items-center justify-center`}
            >
              <Heart className="h-3 w-3 text-foreground/20" />
            </div>
          ))}
          <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-dashed border-border text-xs text-muted-foreground">
            +4
          </div>
        </div>
      </div>

      {/* Floating badge — deposit paid */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-4 -top-3 rounded-lg border border-border bg-card px-3 py-1.5 shadow-lg"
      >
        <div className="flex items-center gap-1.5 text-xs font-medium">
          <Check className="h-3 w-3 text-glaze-success" />
          <span className="text-foreground">Deposit Paid</span>
        </div>
      </motion.div>

      {/* Floating badge — product shade */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
        className="absolute -left-6 bottom-8 rounded-lg border border-border bg-card px-3 py-1.5 shadow-lg"
      >
        <div className="flex items-center gap-1.5 text-xs font-medium">
          <Palette className="h-3 w-3 text-glaze-accent" />
          <span className="text-foreground">Fenty 240</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

function AvatarStack() {
  const initials = ["SK", "AJ", "MT", "LR", "CB"];
  const colors = [
    "bg-rose-100 text-rose-600 dark:bg-rose-900 dark:text-rose-300",
    "bg-amber-100 text-amber-600 dark:bg-amber-900 dark:text-amber-300",
    "bg-violet-100 text-violet-600 dark:bg-violet-900 dark:text-violet-300",
    "bg-teal-100 text-teal-600 dark:bg-teal-900 dark:text-teal-300",
    "bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300",
  ];

  return (
    <div className="flex items-center gap-3">
      <div className="flex -space-x-2">
        {initials.map((init, i) => (
          <div
            key={init}
            className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-background text-[10px] font-semibold ${colors[i]}`}
          >
            {init}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1">
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="h-3 w-3 fill-glaze-primary text-glaze-primary"
            />
          ))}
        </div>
        <span className="text-xs text-muted-foreground">
          Trusted by 200+ bridal artists
        </span>
      </div>
    </div>
  );
}

export function Hero() {
  const words = [
    "From",
    "trial",
    "to",
    "wedding\u00A0day,",
    "all",
    "in",
    "one",
    "place.",
  ];

  return (
    <section className="relative overflow-hidden pt-32 pb-24 md:pt-44 md:pb-36">
      {/* Subtle background gradient */}
      <div
        className="absolute inset-0 -z-10 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, var(--glaze-primary-light) 0%, transparent 70%)",
        }}
      />
      {/* Decorative dots */}
      <div className="absolute right-0 top-20 -z-10 h-64 w-64 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, var(--glaze-primary) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
      <div className="absolute left-0 bottom-20 -z-10 h-48 w-48 rounded-full bg-glaze-accent/8 blur-3xl" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-16">
          {/* Left side — copy */}
          <div className="flex-1 text-center lg:text-left">
            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-glaze-accent"
            >
              Built for bridal makeup artists
            </motion.p>

            {/* Headline — word-by-word stagger */}
            <h1 className="mt-5 font-heading text-5xl font-light leading-[1.1] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.15 + i * 0.07,
                    ease: "easeOut",
                  }}
                  className={i === 3 ? "inline-block mr-[0.25em] bg-gradient-to-r from-[#C9A96E] to-[#E8A8B8] bg-clip-text text-transparent" : "inline-block mr-[0.25em]"}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="mt-8 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0 mx-auto"
            >
              The first app designed specifically for freelance MUAs. Manage
              every bride — skin notes, look boards, contracts, and payments —
              without juggling 5 apps.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.85 }}
              className="mt-10 flex flex-col items-center gap-3 sm:flex-row lg:justify-start justify-center"
            >
              <Link href="/sign-up">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-glaze-primary to-[#E8A8B8] px-8 py-5 text-sm font-semibold text-white shadow-lg shadow-glaze-primary/25 transition-all hover:shadow-xl hover:shadow-glaze-primary/35 hover:brightness-110"
                >
                  Start Free — No Credit Card
                </Button>
              </Link>
              <button
                onClick={() => {
                  document
                    .querySelector("#how-it-works")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <Button variant="ghost" size="lg" className="gap-2 text-sm">
                  See how it works
                  <ArrowDown className="h-3.5 w-3.5" />
                </Button>
              </button>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="mt-10 flex justify-center lg:justify-start"
            >
              <AvatarStack />
            </motion.div>
          </div>

          {/* Right side — mock client card */}
          <div className="relative flex flex-1 items-center justify-center lg:justify-end">
            <MockClientCard />
          </div>
        </div>
      </div>
    </section>
  );
}
