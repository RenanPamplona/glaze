"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Settings, BookOpen } from "lucide-react";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { UpcomingEvents } from "@/components/dashboard/upcoming-events";
import { RecentClients } from "@/components/dashboard/recent-clients";
import type { User } from "@/types";

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function formatTodayDate(): string {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

function OnboardingChecklist() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-xl border border-border bg-card p-10 text-center"
    >
      <Sparkles className="mx-auto h-14 w-14 text-glaze-primary mb-4" />
      <h2 className="font-heading text-3xl font-semibold text-foreground mb-2">
        Welcome to Glaze!
      </h2>
      <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
        Let&apos;s get your workspace set up so you&apos;re ready to manage your first client.
      </p>
      <div className="max-w-xs mx-auto space-y-3 text-left">
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-lg border border-border bg-muted/30 px-4 py-3 text-sm text-foreground hover:bg-muted/60 transition-colors group"
        >
          <Settings className="h-4 w-4 text-muted-foreground group-hover:text-glaze-primary transition-colors shrink-0" />
          <div>
            <p className="font-medium">Add your first service</p>
            <p className="text-xs text-muted-foreground">Set pricing and duration</p>
          </div>
        </Link>
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-lg border border-border bg-muted/30 px-4 py-3 text-sm text-foreground hover:bg-muted/60 transition-colors group"
        >
          <BookOpen className="h-4 w-4 text-muted-foreground group-hover:text-glaze-primary transition-colors shrink-0" />
          <div>
            <p className="font-medium">Set up your booking page</p>
            <p className="text-xs text-muted-foreground">Share your public link</p>
          </div>
        </Link>
        <Link
          href="/clients"
          className="flex items-center gap-3 rounded-lg border border-glaze-primary/30 bg-glaze-primary/5 px-4 py-3 text-sm text-foreground hover:bg-glaze-primary/10 transition-colors group"
        >
          <Sparkles className="h-4 w-4 text-glaze-primary shrink-0" />
          <div>
            <p className="font-medium text-glaze-primary">Add your first client</p>
            <p className="text-xs text-muted-foreground">Start building your roster</p>
          </div>
        </Link>
      </div>
    </motion.div>
  );
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [hasClients, setHasClients] = useState<boolean | null>(null);

  useEffect(() => {
    fetch("/api/user")
      .then((r) => r.ok ? r.json() : null)
      .then((json) => { if (json?.data) setUser(json.data); })
      .catch(() => {});

    fetch("/api/clients")
      .then((r) => r.ok ? r.json() : null)
      .then((json) => { setHasClients((json?.data?.length ?? 0) > 0); })
      .catch(() => setHasClients(false));
  }, []);

  const firstName = user?.name?.split(" ")[0] ?? "there";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Greeting */}
      <div>
        <h1 className="font-heading text-3xl font-light text-foreground">
          {getGreeting()},{" "}
          <span className="font-semibold text-glaze-primary">{firstName}</span>
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{formatTodayDate()}</p>
      </div>

      {hasClients === false ? (
        <OnboardingChecklist />
      ) : (
        <>
          {/* Stats */}
          <StatsCards />

          {/* Two-column layout */}
          <div className="grid gap-6 lg:grid-cols-5">
            {/* Upcoming events (wider) */}
            <div className="lg:col-span-3">
              <UpcomingEvents />
            </div>

            {/* Recent clients (narrower) */}
            <div className="lg:col-span-2">
              <RecentClients />
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
}
