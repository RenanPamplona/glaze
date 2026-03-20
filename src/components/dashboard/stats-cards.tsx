"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Users, CalendarDays, DollarSign, TrendingUp, RefreshCw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import type { DashboardStats } from "@/types";

function CountUpNumber({ value, prefix = "" }: { value: number; prefix?: string }) {
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (v) => Math.round(v));
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(motionVal, value, { duration: 0.6, ease: "easeOut" });
    const unsubscribe = rounded.on("change", (v) => setDisplay(v));
    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [value, motionVal, rounded]);

  return (
    <span>
      {prefix}
      {display.toLocaleString()}
    </span>
  );
}

const STAT_CARDS = [
  {
    key: "totalClients" as keyof DashboardStats,
    label: "Total Clients",
    subtitle: "all time",
    icon: Users,
    iconColor: "text-glaze-primary",
    iconBg: "bg-glaze-primary/10",
  },
  {
    key: "upcomingEvents" as keyof DashboardStats,
    label: "Upcoming Events",
    subtitle: "next 30 days",
    icon: CalendarDays,
    iconColor: "text-glaze-info",
    iconBg: "bg-glaze-info/10",
  },
  {
    key: "monthlyRevenue" as keyof DashboardStats,
    label: "Revenue This Month",
    subtitle: "from completed bookings",
    icon: DollarSign,
    iconColor: "text-glaze-success",
    iconBg: "bg-glaze-success/10",
    prefix: "$",
  },
  {
    key: "activeClients" as keyof DashboardStats,
    label: "Pipeline",
    subtitle: "in progress",
    icon: TrendingUp,
    iconColor: "text-glaze-accent",
    iconBg: "bg-glaze-accent/10",
  },
];

export function StatsCards() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchStats = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/dashboard/stats");
      if (!res.ok) throw new Error("Failed");
      const json = await res.json();
      setStats(json.data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {STAT_CARDS.map((card) => (
          <Card key={card.key} className="border-border">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-9 w-9 rounded-lg" />
              </div>
              <Skeleton className="h-8 w-16 mb-1" />
              <Skeleton className="h-3 w-20" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="rounded-xl border border-border bg-card p-6 text-center">
        <p className="text-sm text-muted-foreground mb-3">Failed to load statistics.</p>
        <Button variant="outline" size="sm" onClick={fetchStats}>
          <RefreshCw className="mr-2 h-3.5 w-3.5" />
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
      {STAT_CARDS.map((card, i) => {
        const Icon = card.icon;
        const value = stats[card.key] as number;

        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.06 }}
          >
            <Card className="border-border hover:shadow-sm transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <p className="text-sm font-medium text-muted-foreground leading-tight">
                    {card.label}
                  </p>
                  <div className={`rounded-lg p-2 ${card.iconBg} shrink-0`}>
                    <Icon className={`h-4 w-4 ${card.iconColor}`} />
                  </div>
                </div>
                <p className="text-3xl font-semibold text-foreground leading-none">
                  <CountUpNumber value={value} prefix={card.prefix} />
                </p>
                <p className="mt-1.5 text-xs text-muted-foreground">{card.subtitle}</p>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
