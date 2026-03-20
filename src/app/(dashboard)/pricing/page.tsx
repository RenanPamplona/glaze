"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Crown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PricingSection } from "@/components/landing/pricing-section";
import type { User } from "@/types";

export default function PricingPage() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    fetch("/api/user")
      .then((r) => r.ok ? r.json() : null)
      .then((json) => { if (json?.data) setUser(json.data); })
      .catch(() => {});
  }, []);

  const isPro = user?.plan === "pro";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="font-heading text-3xl font-semibold text-foreground">Plans & Pricing</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your subscription and explore what Pro has to offer.
        </p>
      </div>

      {/* Current plan banner */}
      <div
        className={`rounded-xl border p-4 flex items-center gap-3 ${
          isPro
            ? "border-glaze-primary/20 bg-glaze-primary/5"
            : "border-border bg-muted/20"
        }`}
      >
        {isPro && <Crown className="h-5 w-5 text-glaze-primary shrink-0" />}
        <div>
          <p className="text-sm font-semibold text-foreground flex items-center gap-2">
            You&apos;re on the{" "}
            <Badge
              className={
                isPro
                  ? "bg-glaze-primary/10 text-glaze-primary border-glaze-primary/20"
                  : "bg-muted text-muted-foreground"
              }
              variant="outline"
            >
              {isPro ? "Pro" : "Free"}
            </Badge>{" "}
            plan
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {isPro
              ? "You have access to all features. Thank you for being a Pro member!"
              : "Upgrade to Pro to unlock unlimited clients, contracts, payments, and more."}
          </p>
        </div>
      </div>

      {/* Pricing section from landing */}
      <div className="-mx-4 md:-mx-6">
        <PricingSection />
      </div>
    </motion.div>
  );
}
