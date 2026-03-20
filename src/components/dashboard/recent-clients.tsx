"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { ArrowRight, RefreshCw, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { StatusPipeline } from "@/components/clients/status-pipeline";
import { EVENT_TYPES } from "@/lib/constants";
import type { Client } from "@/types";

function getInitials(firstName: string, lastName: string): string {
  return `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase();
}

function formatEventDate(dateStr: string): string {
  const d = new Date(dateStr + "T12:00:00");
  return format(d, "MMM d, yyyy");
}

export function RecentClients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchClients = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/clients");
      if (!res.ok) throw new Error("Failed");
      const json = await res.json();
      // Sort by createdAt desc and take top 5
      const sorted = (json.data as Client[])
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 5);
      setClients(sorted);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  return (
    <div className="rounded-xl border border-border bg-card">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-muted-foreground" />
          <h2 className="text-sm font-semibold text-foreground">Recent Clients</h2>
        </div>
        <Link
          href="/clients"
          className="text-xs text-glaze-primary hover:text-glaze-primary-dark font-medium transition-colors flex items-center gap-1"
        >
          View all
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      {/* Content */}
      <div>
        {loading ? (
          <div className="divide-y divide-border">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3">
                <Skeleton className="h-8 w-8 rounded-full shrink-0" />
                <div className="flex-1 min-w-0 space-y-1">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-20" />
                </div>
                <div className="flex gap-0.5">
                  {[0, 1, 2, 3, 4, 5].map((j) => (
                    <Skeleton key={j} className="h-2 w-2 rounded-full" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="p-8 text-center">
            <p className="text-sm text-muted-foreground mb-3">Failed to load clients.</p>
            <Button variant="outline" size="sm" onClick={fetchClients}>
              <RefreshCw className="mr-2 h-3.5 w-3.5" />
              Try again
            </Button>
          </div>
        ) : clients.length === 0 ? (
          <div className="p-8 text-center">
            <Users className="mx-auto h-8 w-8 text-muted-foreground/40 mb-2" />
            <p className="text-sm text-muted-foreground">No clients yet</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {clients.map((client) => (
              <Link
                key={client.id}
                href={`/clients/${client.id}`}
                className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-muted/30 group"
              >
                {/* Avatar */}
                <Avatar className="h-8 w-8 shrink-0">
                  <AvatarFallback className="bg-glaze-primary/10 text-glaze-primary text-xs font-medium">
                    {getInitials(client.firstName, client.lastName)}
                  </AvatarFallback>
                </Avatar>

                {/* Name + date */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate group-hover:text-glaze-primary transition-colors">
                    {client.firstName} {client.lastName}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {EVENT_TYPES[client.eventType]} · {formatEventDate(client.eventDate)}
                  </p>
                </div>

                {/* Mini pipeline */}
                <StatusPipeline
                  currentStatus={client.status}
                  onStatusChange={() => {}}
                  variant="mini"
                  className="shrink-0"
                />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
