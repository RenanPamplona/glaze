"use client";

import { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import type { User } from "@/types";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
const DAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;

const HOURS = Array.from({ length: 24 }, (_, i) => {
  const period = i >= 12 ? "PM" : "AM";
  const h = i === 0 ? 12 : i > 12 ? i - 12 : i;
  return { value: `${i.toString().padStart(2, "0")}:00`, label: `${h}:00 ${period}` };
});

const TIMEZONES = [
  { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
  { value: "America/Denver", label: "Mountain Time (MT)" },
  { value: "America/Chicago", label: "Central Time (CT)" },
  { value: "America/New_York", label: "Eastern Time (ET)" },
  { value: "America/Anchorage", label: "Alaska Time (AKT)" },
  { value: "Pacific/Honolulu", label: "Hawaii Time (HT)" },
];

const DEFAULT_WORKING_DAYS = { mon: true, tue: true, wed: true, thu: true, fri: true, sat: true, sun: false };

export function BookingSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    timezone: "America/Los_Angeles",
    cancellationPolicy: "",
    defaultDepositPercent: 33,
    workingDays: DEFAULT_WORKING_DAYS as Record<string, boolean>,
    workingHoursStart: "09:00",
    workingHoursEnd: "18:00",
  });

  useEffect(() => {
    fetch("/api/user")
      .then((r) => r.ok ? r.json() : null)
      .then((json) => {
        if (json?.data) {
          const u = json.data as User;
          setSettings((prev) => ({
            ...prev,
            timezone: u.settings.timezone || "America/Los_Angeles",
            cancellationPolicy: u.settings.cancellationPolicy || "",
            defaultDepositPercent: u.settings.defaultDepositPercent || 33,
          }));
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/user", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          settings: {
            timezone: settings.timezone,
            cancellationPolicy: settings.cancellationPolicy,
            defaultDepositPercent: settings.defaultDepositPercent,
            currency: "USD",
          },
        }),
      });
      if (!res.ok) throw new Error("Failed");
      toast.success("Booking settings saved");
    } catch {
      toast.error("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 max-w-lg">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-full" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-lg">
      {/* Timezone */}
      <div className="space-y-1.5">
        <Label>Timezone</Label>
        <Select
          value={settings.timezone}
          onValueChange={(v) => { if (v) setSettings({ ...settings, timezone: v }); }}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {TIMEZONES.map((tz) => (
              <SelectItem key={tz.value} value={tz.value}>
                {tz.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Working days */}
      <div className="space-y-2">
        <Label>Working days</Label>
        <div className="flex flex-wrap gap-2">
          {DAYS.map((day, i) => {
            const key = DAY_KEYS[i];
            const active = settings.workingDays[key] ?? false;
            return (
              <button
                key={day}
                type="button"
                onClick={() =>
                  setSettings({
                    ...settings,
                    workingDays: { ...settings.workingDays, [key]: !active },
                  })
                }
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-all border ${
                  active
                    ? "bg-glaze-primary text-white border-glaze-primary"
                    : "bg-background text-muted-foreground border-border hover:border-glaze-primary/50"
                }`}
              >
                {day.slice(0, 3)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Working hours */}
      <div className="space-y-2">
        <Label>Working hours</Label>
        <div className="flex items-center gap-3">
          <Select
            value={settings.workingHoursStart}
            onValueChange={(v) => { if (v) setSettings({ ...settings, workingHoursStart: v }); }}
          >
            <SelectTrigger className="flex-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {HOURS.map((h) => (
                <SelectItem key={h.value} value={h.value}>
                  {h.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <span className="text-muted-foreground text-sm shrink-0">to</span>
          <Select
            value={settings.workingHoursEnd}
            onValueChange={(v) => { if (v) setSettings({ ...settings, workingHoursEnd: v }); }}
          >
            <SelectTrigger className="flex-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {HOURS.map((h) => (
                <SelectItem key={h.value} value={h.value}>
                  {h.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Default deposit */}
      <div className="space-y-1.5">
        <Label htmlFor="depositPercent">Default deposit (%)</Label>
        <div className="flex items-center gap-2">
          <Input
            id="depositPercent"
            type="number"
            min="0"
            max="100"
            value={settings.defaultDepositPercent}
            onChange={(e) =>
              setSettings({ ...settings, defaultDepositPercent: Number(e.target.value) })
            }
            className="w-24"
          />
          <span className="text-sm text-muted-foreground">% of service price</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Used when creating bookings. Can be overridden per service.
        </p>
      </div>

      {/* Cancellation policy */}
      <div className="space-y-1.5">
        <Label htmlFor="cancelPolicy">Cancellation policy</Label>
        <Textarea
          id="cancelPolicy"
          value={settings.cancellationPolicy}
          onChange={(e) => setSettings({ ...settings, cancellationPolicy: e.target.value })}
          rows={4}
          placeholder="Describe your cancellation and refund policy…"
          className="resize-none"
        />
        <p className="text-xs text-muted-foreground">
          Included in client contracts and booking confirmation emails.
        </p>
      </div>

      <Button
        onClick={handleSave}
        disabled={saving}
        className="bg-glaze-primary text-white hover:bg-glaze-primary-dark"
      >
        {saving ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Saving…
          </>
        ) : (
          <>
            <Save className="mr-2 h-4 w-4" />
            Save Settings
          </>
        )}
      </Button>
    </div>
  );
}
