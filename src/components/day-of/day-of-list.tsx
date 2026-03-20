"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Sparkles, RefreshCw } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { DayOfCard } from "./day-of-card";
import type { DayOfClient } from "@/types";

interface DayOfListProps {
  date: string; // YYYY-MM-DD
}

function parseTimeMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function formatBreak(prevEnd: string, nextStart: string): string {
  const diff = parseTimeMinutes(nextStart) - parseTimeMinutes(prevEnd);
  if (diff <= 0) return "";
  const hours = Math.floor(diff / 60);
  const minutes = diff % 60;
  if (hours === 0) return `${minutes}min break`;
  if (minutes === 0) return `${hours}h break`;
  return `${hours}h ${minutes}min break`;
}

function SkeletonCard() {
  return (
    <div className="rounded-xl border border-border bg-card p-5 space-y-4">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <div className="space-y-1.5">
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-4 w-14" />
          </div>
          <div className="space-y-1.5">
            <Skeleton className="h-6 w-36" />
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
      <Skeleton className="h-4 w-48" />
      <div className="rounded-lg bg-muted/40 p-3 space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
      <div className="flex justify-between">
        <Skeleton className="h-5 w-24 rounded-full" />
        <div className="flex gap-1">
          <Skeleton className="h-8 w-8 rounded" />
          <Skeleton className="h-8 w-8 rounded" />
          <Skeleton className="h-8 w-8 rounded" />
        </div>
      </div>
    </div>
  );
}

export function DayOfList({ date }: DayOfListProps) {
  const [entries, setEntries] = useState<DayOfClient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchEntries = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(`/api/day-of?date=${date}`);
      if (!res.ok) throw new Error("Failed");
      const json = await res.json();
      setEntries(json.data ?? []);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [date]);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  if (loading) {
    return (
      <div className="space-y-6">
        {/* Timeline skeleton */}
        <div className="relative pl-8">
          <div className="absolute left-2.5 top-0 bottom-0 w-px bg-border" />
          <div className="space-y-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="relative">
                <div className="absolute -left-6 top-5 h-3 w-3 rounded-full border-2 border-border bg-background" />
                <SkeletonCard />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-border bg-card p-10 text-center">
        <p className="text-sm text-muted-foreground mb-4">
          Failed to load today&apos;s appointments.
        </p>
        <Button variant="outline" size="sm" onClick={fetchEntries}>
          <RefreshCw className="mr-2 h-3.5 w-3.5" />
          Try again
        </Button>
      </div>
    );
  }

  if (entries.length === 0) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split("T")[0];
    const isToday = date === new Date().toISOString().split("T")[0];

    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-border bg-card p-12 text-center"
      >
        <Sparkles className="mx-auto h-14 w-14 text-glaze-primary-light mb-4" />
        <h3 className="text-xl font-semibold text-foreground mb-1">
          No appointments {isToday ? "today" : "on this day"}
        </h3>
        <p className="text-muted-foreground mb-6">
          {isToday ? "Enjoy your day off! ✨" : "Nothing scheduled for this date."}
        </p>
        {isToday && (
          <Button
            variant="ghost"
            onClick={() => {
              window.dispatchEvent(new CustomEvent("glaze:switchToTomorrow"));
            }}
          >
            Check tomorrow →
          </Button>
        )}
      </motion.div>
    );
  }

  return (
    <div className="relative pl-8">
      {/* Vertical timeline line */}
      <div className="absolute left-2.5 top-0 bottom-0 w-px bg-border" />

      <div className="space-y-6">
        {entries.map((entry, idx) => {
          const prevEntry = idx > 0 ? entries[idx - 1] : null;
          const breakLabel =
            prevEntry ? formatBreak(prevEntry.booking.endTime, entry.booking.startTime) : "";

          return (
            <div key={entry.booking.id}>
              {/* Break indicator */}
              {breakLabel && (
                <div className="flex items-center gap-3 mb-4 ml-[-2rem] pl-10">
                  <div className="h-px flex-1 bg-border" />
                  <span className="text-xs text-muted-foreground shrink-0 font-mono">
                    {breakLabel}
                  </span>
                  <div className="h-px flex-1 bg-border" />
                </div>
              )}

              {/* Timeline dot */}
              <div className="relative">
                <div className="absolute -left-6 top-5 h-3 w-3 rounded-full bg-glaze-primary border-2 border-background shadow-sm" />
                <DayOfCard entry={entry} isFirst={idx === 0} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
