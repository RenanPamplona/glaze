"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { format, isToday } from "date-fns";
import { ArrowRight, RefreshCw, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { EVENT_TYPES } from "@/lib/constants";
import type { UpcomingEvent } from "@/types";

function formatEventDate(dateStr: string): string {
  const d = new Date(dateStr + "T12:00:00");
  if (isToday(d)) return "Today";
  return format(d, "MMM d");
}

function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const displayH = h > 12 ? h - 12 : h === 0 ? 12 : h;
  return `${displayH}:${m.toString().padStart(2, "0")} ${period}`;
}

export function UpcomingEvents() {
  const [events, setEvents] = useState<UpcomingEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchEvents = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/dashboard/upcoming?days=7");
      if (!res.ok) throw new Error("Failed");
      const json = await res.json();
      setEvents(json.data ?? []);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div className="rounded-xl border border-border bg-card">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-muted-foreground" />
          <h2 className="text-sm font-semibold text-foreground">Coming Up</h2>
          <span className="text-xs text-muted-foreground">· next 7 days</span>
        </div>
        <Link
          href="/calendar"
          className="text-xs text-glaze-primary hover:text-glaze-primary-dark font-medium transition-colors flex items-center gap-1"
        >
          View calendar
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      {/* Content */}
      <div>
        {loading ? (
          <div className="divide-y divide-border">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3">
                <Skeleton className="h-4 w-12 shrink-0" />
                <Skeleton className="h-4 flex-1" />
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-4 w-12" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="p-8 text-center">
            <p className="text-sm text-muted-foreground mb-3">Failed to load upcoming events.</p>
            <Button variant="outline" size="sm" onClick={fetchEvents}>
              <RefreshCw className="mr-2 h-3.5 w-3.5" />
              Try again
            </Button>
          </div>
        ) : events.length === 0 ? (
          <div className="p-8 text-center">
            <CalendarDays className="mx-auto h-8 w-8 text-muted-foreground/40 mb-2" />
            <p className="text-sm text-muted-foreground">No events in the next 7 days</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {events.slice(0, 5).map((event) => {
              const eventIsToday = isToday(new Date(event.booking.date + "T12:00:00"));
              return (
                <Link
                  key={event.booking.id}
                  href={`/clients/${event.client.id}`}
                  className={cn(
                    "flex items-center gap-3 px-5 py-3 transition-colors hover:bg-muted/30 group",
                    eventIsToday && "bg-glaze-primary/5"
                  )}
                >
                  {/* Date */}
                  <span
                    className={cn(
                      "font-mono text-xs shrink-0 w-12",
                      eventIsToday ? "text-glaze-primary font-semibold" : "text-muted-foreground"
                    )}
                  >
                    {formatEventDate(event.booking.date)}
                  </span>

                  {/* Name */}
                  <span className="text-sm font-medium text-foreground flex-1 truncate group-hover:text-glaze-primary transition-colors">
                    {event.client.firstName} {event.client.lastName}
                  </span>

                  {/* Today badge */}
                  {eventIsToday && (
                    <Badge className="text-[10px] bg-glaze-primary text-white border-0 shrink-0">
                      TODAY
                    </Badge>
                  )}

                  {/* Service */}
                  <span className="text-xs text-muted-foreground hidden sm:block shrink-0 max-w-[100px] truncate">
                    {event.service.name}
                  </span>

                  {/* Time */}
                  <span className="font-mono text-xs text-muted-foreground shrink-0">
                    {formatTime(event.booking.startTime)}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
