"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Crown, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import type { User } from "@/types";

export function BillingSection() {
  const [user, setUser] = useState<User | null>(null);
  const [clientCount, setClientCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/user").then((r) => r.ok ? r.json() : null),
      fetch("/api/clients").then((r) => r.ok ? r.json() : null),
    ])
      .then(([userJson, clientsJson]) => {
        if (userJson?.data) setUser(userJson.data);
        if (clientsJson?.data) setClientCount(clientsJson.data.length);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-20 w-full rounded-lg" />
        <Skeleton className="h-12 w-48" />
      </div>
    );
  }

  const isPro = user?.plan === "pro";
  const freeLimit = 3;
  const usagePercent = Math.min((clientCount / freeLimit) * 100, 100);

  return (
    <div className="space-y-6 max-w-lg">
      {/* Current plan */}
      <div className="rounded-lg border border-border bg-muted/20 p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            {isPro && <Crown className="h-4 w-4 text-glaze-primary" />}
            <span className="font-semibold text-foreground">
              {isPro ? "Pro Plan" : "Free Plan"}
            </span>
            <Badge
              className={
                isPro
                  ? "bg-glaze-primary/10 text-glaze-primary border-glaze-primary/20 text-xs"
                  : "bg-muted text-muted-foreground border-border text-xs"
              }
              variant="outline"
            >
              {isPro ? "Pro" : "Free"}
            </Badge>
          </div>
          {isPro && (
            <span className="text-sm text-muted-foreground">$19/month</span>
          )}
        </div>

        {!isPro && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Active clients</span>
              <span className="font-medium text-foreground">
                {clientCount} of {freeLimit}
              </span>
            </div>
            <Progress value={usagePercent} className="h-1.5" />
            {clientCount >= freeLimit && (
              <p className="text-xs text-glaze-warning font-medium">
                You&apos;ve reached your free plan limit. Upgrade to add more clients.
              </p>
            )}
          </div>
        )}

        {isPro && (
          <div className="space-y-1 text-sm text-muted-foreground">
            <p>Unlimited clients · All features included</p>
            <p>{clientCount} active clients</p>
          </div>
        )}
      </div>

      {/* Actions */}
      {isPro ? (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Manage your subscription, update payment method, or view invoices.
          </p>
          <Button variant="outline" disabled>
            <ExternalLink className="mr-2 h-4 w-4" />
            Manage Subscription (Stripe portal)
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Upgrade to Pro for unlimited clients, digital contracts, Stripe payments, automated reminders, and your day-of dashboard.
          </p>
          <Link href="/pricing">
            <Button
              className="bg-gradient-to-r from-glaze-primary to-[#E8A8B8] text-white hover:brightness-110"
            >
              <Crown className="mr-2 h-4 w-4" />
              Upgrade to Pro — $19/month
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
