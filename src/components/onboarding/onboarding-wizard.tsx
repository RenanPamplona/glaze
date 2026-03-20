"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, Check, Copy, Loader2, Plus, Trash2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const TOTAL_STEPS = 4;

const SUGGESTED_SERVICES = [
  { name: "Bridal Glam", duration: 120, price: 450, deposit: 150 },
  { name: "Bridal Trial", duration: 90, price: 150, deposit: 50 },
  { name: "Bridesmaid Makeup", duration: 60, price: 120, deposit: 40 },
];

const DURATION_OPTIONS = [30, 45, 60, 90, 120, 150, 180];

function formatDuration(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m}min`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}min`;
}

function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function ProgressBar({ step }: { step: number }) {
  return (
    <div className="flex items-center gap-2 mb-10">
      {Array.from({ length: TOTAL_STEPS }, (_, i) => (
        <div key={i} className="flex items-center gap-2 flex-1 last:flex-none">
          <motion.div
            className={`h-2 w-2 rounded-full shrink-0 transition-colors duration-300 ${
              i < step
                ? "bg-glaze-primary"
                : i === step
                ? "bg-glaze-primary ring-4 ring-glaze-primary/20"
                : "bg-border"
            }`}
            animate={i === step ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.4 }}
          />
          {i < TOTAL_STEPS - 1 && (
            <div
              className={`h-px flex-1 transition-colors duration-300 ${
                i < step ? "bg-glaze-primary" : "bg-border"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

// ── Step 1: Welcome ──────────────────────────────────────────────────────────

interface Step1Data {
  name: string;
  businessName: string;
  slug: string;
}

function Step1({ data, onChange }: { data: Step1Data; onChange: (d: Step1Data) => void }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-4xl font-light text-foreground">
          Welcome to Glaze!
        </h2>
        <p className="mt-3 text-muted-foreground text-lg">
          Let&apos;s set up your bridal beauty business in 2 minutes.
        </p>
      </div>
      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="name">Your name</Label>
          <Input
            id="name"
            value={data.name}
            onChange={(e) => onChange({ ...data, name: e.target.value })}
            placeholder="Sophia Rivera"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="businessName">Business name</Label>
          <Input
            id="businessName"
            value={data.businessName}
            onChange={(e) => {
              const bn = e.target.value;
              onChange({ ...data, businessName: bn, slug: slugify(bn) });
            }}
            placeholder="Sophia Rivera Artistry"
          />
        </div>
        {data.businessName && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg bg-muted/50 border border-border px-4 py-3"
          >
            <p className="text-xs text-muted-foreground mb-1">Your booking URL preview:</p>
            <p className="text-sm font-mono text-glaze-primary font-medium">
              glaze.app/{data.slug || "your-business"}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// ── Step 2: Services ─────────────────────────────────────────────────────────

interface ServiceItem {
  name: string;
  duration: number;
  price: number;
  deposit: number;
  selected: boolean;
}

function Step2({
  services,
  onChange,
}: {
  services: ServiceItem[];
  onChange: (s: ServiceItem[]) => void;
}) {
  const toggleService = (i: number) => {
    const updated = [...services];
    updated[i] = { ...updated[i], selected: !updated[i].selected };
    onChange(updated);
  };

  const updateService = (i: number, field: keyof ServiceItem, value: string | number | boolean) => {
    const updated = [...services];
    updated[i] = { ...updated[i], [field]: value };
    onChange(updated);
  };

  const addCustom = () => {
    onChange([...services, { name: "", duration: 90, price: 150, deposit: 50, selected: true }]);
  };

  const removeCustom = (i: number) => {
    onChange(services.filter((_, idx) => idx !== i));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-4xl font-light text-foreground">Add your services</h2>
        <p className="mt-3 text-muted-foreground">
          We&apos;ve suggested some popular bridal services. Customize or add your own.
        </p>
      </div>
      <div className="space-y-3">
        {services.map((service, i) => (
          <motion.div
            key={i}
            layout
            className={`rounded-lg border p-4 transition-colors ${
              service.selected
                ? "border-glaze-primary/30 bg-glaze-primary/5"
                : "border-border bg-card"
            }`}
          >
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => toggleService(i)}
                className={`mt-0.5 h-4 w-4 rounded flex items-center justify-center shrink-0 border-2 transition-colors ${
                  service.selected
                    ? "bg-glaze-primary border-glaze-primary text-white"
                    : "border-border"
                }`}
              >
                {service.selected && <Check className="h-2.5 w-2.5" />}
              </button>
              <div className="flex-1 space-y-3">
                <Input
                  value={service.name}
                  onChange={(e) => updateService(i, "name", e.target.value)}
                  placeholder="Service name"
                  className="h-8 text-sm font-medium"
                />
                <div className="grid grid-cols-3 gap-2">
                  <div className="space-y-1">
                    <Label className="text-[10px] text-muted-foreground uppercase tracking-wide">Duration</Label>
                    <Select
                      value={String(service.duration)}
                      onValueChange={(v) => { if (v) updateService(i, "duration", Number(v)); }}
                    >
                      <SelectTrigger className="h-7 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {DURATION_OPTIONS.map((d) => (
                          <SelectItem key={d} value={String(d)}>
                            {formatDuration(d)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[10px] text-muted-foreground uppercase tracking-wide">Price ($)</Label>
                    <Input
                      type="number"
                      value={service.price}
                      onChange={(e) => updateService(i, "price", Number(e.target.value))}
                      className="h-7 text-xs"
                      min="0"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[10px] text-muted-foreground uppercase tracking-wide">Deposit ($)</Label>
                    <Input
                      type="number"
                      value={service.deposit}
                      onChange={(e) => updateService(i, "deposit", Number(e.target.value))}
                      className="h-7 text-xs"
                      min="0"
                    />
                  </div>
                </div>
              </div>
              {i >= SUGGESTED_SERVICES.length && (
                <button
                  type="button"
                  onClick={() => removeCustom(i)}
                  className="text-muted-foreground hover:text-destructive transition-colors mt-0.5"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </motion.div>
        ))}
        <button
          type="button"
          onClick={addCustom}
          className="flex w-full items-center gap-2 rounded-lg border border-dashed border-border px-4 py-3 text-sm text-muted-foreground hover:border-glaze-primary/50 hover:text-glaze-primary transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add custom service
        </button>
      </div>
    </div>
  );
}

// ── Step 3: Availability ──────────────────────────────────────────────────────

const DAYS_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DEFAULT_DAYS = [true, true, true, true, true, true, false];

const HOURS = Array.from({ length: 24 }, (_, i) => {
  const period = i >= 12 ? "PM" : "AM";
  const h = i === 0 ? 12 : i > 12 ? i - 12 : i;
  return { value: `${i.toString().padStart(2, "0")}:00`, label: `${h}:00 ${period}` };
});

interface Step3Data {
  workingDays: boolean[];
  startTime: string;
  endTime: string;
  timezone: string;
}

function Step3({ data, onChange }: { data: Step3Data; onChange: (d: Step3Data) => void }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-4xl font-light text-foreground">Set your availability</h2>
        <p className="mt-3 text-muted-foreground">
          When are you available to take bookings? You can adjust this anytime.
        </p>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Working days</Label>
          <div className="flex gap-2 flex-wrap">
            {DAYS_LABELS.map((day, i) => {
              const active = data.workingDays[i];
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => {
                    const updated = [...data.workingDays];
                    updated[i] = !active;
                    onChange({ ...data, workingDays: updated });
                  }}
                  className={`rounded-lg px-3 py-2 text-sm font-medium border transition-all ${
                    active
                      ? "bg-glaze-primary text-white border-glaze-primary"
                      : "bg-background text-muted-foreground border-border hover:border-glaze-primary/40"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <Label>Working hours</Label>
          <div className="flex items-center gap-3">
            <Select value={data.startTime} onValueChange={(v) => { if (v) onChange({ ...data, startTime: v }); }}>
              <SelectTrigger className="flex-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {HOURS.map((h) => (
                  <SelectItem key={h.value} value={h.value}>{h.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span className="text-muted-foreground text-sm shrink-0">to</span>
            <Select value={data.endTime} onValueChange={(v) => { if (v) onChange({ ...data, endTime: v }); }}>
              <SelectTrigger className="flex-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {HOURS.map((h) => (
                  <SelectItem key={h.value} value={h.value}>{h.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Timezone</Label>
          <Select value={data.timezone} onValueChange={(v) => { if (v) onChange({ ...data, timezone: v }); }}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[
                { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
                { value: "America/Denver", label: "Mountain Time (MT)" },
                { value: "America/Chicago", label: "Central Time (CT)" },
                { value: "America/New_York", label: "Eastern Time (ET)" },
              ].map((tz) => (
                <SelectItem key={tz.value} value={tz.value}>{tz.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}

// ── Step 4: All Set! ──────────────────────────────────────────────────────────

function Confetti() {
  const colors = ["#C9A96E", "#E8A8B8", "#7C6B8A", "#F0E4CE", "#4CAF82"];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 18 }, (_, i) => (
        <motion.div
          key={i}
          className="absolute h-2 w-2 rounded-full"
          style={{
            backgroundColor: colors[i % colors.length],
            left: `${Math.random() * 100}%`,
            top: `-10%`,
          }}
          animate={{
            y: ["0%", "110vh"],
            rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
            opacity: [1, 0.5, 0],
          }}
          transition={{
            duration: 2 + Math.random() * 1.5,
            delay: Math.random() * 0.8,
            ease: "easeIn",
          }}
        />
      ))}
    </div>
  );
}

function Step4({ slug }: { slug: string }) {
  const bookingUrl = `glaze.app/${slug || "your-page"}`;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(bookingUrl).then(() => {
      setCopied(true);
      toast.success("Booking link copied!");
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="relative space-y-6 text-center">
      <Confetti />
      <div className="relative z-10">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 0.5 }}
        >
          <Sparkles className="mx-auto h-16 w-16 text-glaze-primary mb-4" />
        </motion.div>
        <h2 className="font-heading text-4xl font-semibold text-foreground">You&apos;re all set!</h2>
        <p className="mt-3 text-muted-foreground text-lg">
          Your Glaze workspace is ready. Time to start managing your brides.
        </p>

        <div className="mt-8 rounded-xl border border-glaze-primary/20 bg-glaze-primary/5 p-5">
          <p className="text-sm font-semibold text-foreground mb-2">Your booking page is live!</p>
          <p className="font-mono text-glaze-primary font-medium mb-4">{bookingUrl}</p>
          <Button
            variant="outline"
            onClick={handleCopy}
            className="border-glaze-primary/30 text-glaze-primary hover:bg-glaze-primary/10"
          >
            {copied ? (
              <>
                <Check className="mr-2 h-4 w-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="mr-2 h-4 w-4" />
                Share booking link
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

// ── Main Wizard ──────────────────────────────────────────────────────────────

export function OnboardingWizard() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);

  const [step1, setStep1] = useState<Step1Data>({ name: "", businessName: "", slug: "" });
  const [services, setServices] = useState<ServiceItem[]>(
    SUGGESTED_SERVICES.map((s) => ({ ...s, deposit: s.deposit, selected: true }))
  );
  const [step3, setStep3] = useState<Step3Data>({
    workingDays: DEFAULT_DAYS,
    startTime: "09:00",
    endTime: "18:00",
    timezone: "America/Los_Angeles",
  });

  const canProceed = () => {
    if (step === 0) return step1.name.trim().length > 0 && step1.businessName.trim().length > 0;
    if (step === 1) return services.filter((s) => s.selected).length > 0;
    return true;
  };

  const handleNext = async () => {
    if (step < TOTAL_STEPS - 1) {
      setStep(step + 1);
    }
  };

  const handleFinish = async () => {
    setSaving(true);
    try {
      // Save user profile
      await fetch("/api/user", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: step1.name,
          businessName: step1.businessName,
          profileSlug: step1.slug || slugify(step1.businessName),
          settings: {
            timezone: step3.timezone,
            currency: "USD",
            cancellationPolicy: "",
            defaultDepositPercent: 33,
          },
        }),
      });

      // Create selected services
      const selectedServices = services.filter((s) => s.selected && s.name.trim());
      await Promise.all(
        selectedServices.map((s) =>
          fetch("/api/services", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: s.name,
              description: "",
              duration: s.duration,
              price: s.price,
              depositAmount: s.deposit,
              category: "bridal",
              isActive: true,
            }),
          })
        )
      );

      router.push("/dashboard");
      toast.success("Welcome to Glaze! 🎉");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-lg">
        <ProgressBar step={step} />

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            {step === 0 && <Step1 data={step1} onChange={setStep1} />}
            {step === 1 && <Step2 services={services} onChange={setServices} />}
            {step === 2 && <Step3 data={step3} onChange={setStep3} />}
            {step === 3 && <Step4 slug={step1.slug || slugify(step1.businessName)} />}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-between">
          {step > 0 ? (
            <Button
              variant="ghost"
              onClick={() => setStep(step - 1)}
              disabled={saving}
            >
              <ChevronLeft className="mr-1 h-4 w-4" />
              Back
            </Button>
          ) : (
            <div />
          )}

          {step < TOTAL_STEPS - 1 ? (
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className="bg-glaze-primary text-white hover:bg-glaze-primary-dark px-6"
            >
              Continue
            </Button>
          ) : (
            <Button
              onClick={handleFinish}
              disabled={saving}
              className="bg-glaze-primary text-white hover:bg-glaze-primary-dark px-6"
            >
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Setting up…
                </>
              ) : (
                "Go to Dashboard"
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
