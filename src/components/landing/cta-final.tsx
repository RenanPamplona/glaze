"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTAFinal() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section className="relative py-28 md:py-36" ref={sectionRef}>
      {/* Gradient background */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: "linear-gradient(135deg, #C9A96E, #E8A8B8)",
        }}
      />
      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-heading text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-6xl">
            Ready to run your bridal business like a pro?
          </h2>
          <p className="mt-4 text-base text-white/80 sm:text-lg">
            Join hundreds of makeup artists who&apos;ve traded chaos for
            confidence.
          </p>
          <div className="mt-8">
            <Link href="/sign-up">
              <Button
                size="lg"
                className="bg-white px-10 py-6 text-base font-semibold text-glaze-primary shadow-xl transition-all hover:bg-white/90 hover:shadow-2xl"
              >
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <p className="mt-3 text-xs text-white/60">
              No credit card required
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
