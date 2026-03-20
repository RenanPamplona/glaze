"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Users,
  Calendar,
  FileSignature,
  CreditCard,
  Image,
  ClipboardList,
  Bell,
  LayoutDashboard,
  Droplets,
  Check,
  Heart,
  Clock,
  Palette,
  Sun,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  index: number;
}

function FeatureCard({
  title,
  description,
  icon,
  children,
  className = "",
  index,
}: FeatureCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      className={`group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:shadow-lg hover:shadow-glaze-primary/5 hover:border-glaze-primary/20 ${className}`}
    >
      <div className="relative z-10">
        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-glaze-primary/10 text-glaze-primary">
          {icon}
        </div>
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
      {children && <div className="relative z-10 mt-4">{children}</div>}
      {/* Subtle hover glow */}
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-glaze-primary/5 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
    </motion.div>
  );
}

/* Mini mock: Client card */
function MiniClientCard() {
  return (
    <div className="rounded-xl border border-border/60 bg-muted/20 p-3">
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-glaze-primary/10 text-xs font-semibold text-glaze-primary">
          ER
        </div>
        <div className="flex-1">
          <p className="text-xs font-semibold text-foreground">
            Emma Rodriguez
          </p>
          <p className="text-[10px] text-muted-foreground">June 14 Wedding</p>
        </div>
        <Badge className="bg-glaze-success/10 text-glaze-success border-glaze-success/20 text-[9px] h-4">
          Confirmed
        </Badge>
      </div>
      <div className="mt-2.5 flex gap-1.5">
        {["Combination", "Sensitive"].map((tag) => (
          <span
            key={tag}
            className="rounded bg-glaze-primary-light/50 px-1.5 py-0.5 text-[9px] font-medium text-glaze-primary-dark dark:bg-glaze-primary/15 dark:text-glaze-primary"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-1 text-[10px] text-muted-foreground">
        <Palette className="h-2.5 w-2.5" />
        Fenty 240 · MAC Spice · NARS Orgasm
      </div>
    </div>
  );
}

/* Mini mock: Day-of dashboard */
function MiniDayOfDashboard() {
  const events = [
    { time: "6:00 AM", name: "Emma R.", note: "Combo skin · Rosacea", icon: <Sun className="h-3 w-3 text-glaze-warning" /> },
    { time: "8:30 AM", name: "Sophia L.", note: "Dry skin · No allergies", icon: <Heart className="h-3 w-3 text-glaze-primary" /> },
    { time: "11:00 AM", name: "Aisha M.", note: "Oily skin · Latex allergy", icon: <Clock className="h-3 w-3 text-glaze-accent" /> },
  ];

  return (
    <div className="space-y-2">
      {events.map((evt) => (
        <div
          key={evt.name}
          className="flex items-center gap-3 rounded-lg border border-border/60 bg-muted/20 px-3 py-2"
        >
          {evt.icon}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-muted-foreground">
                {evt.time}
              </span>
              <span className="text-xs font-medium text-foreground truncate">
                {evt.name}
              </span>
            </div>
            <p className="text-[10px] text-muted-foreground truncate">
              {evt.note}
            </p>
          </div>
          <Check className="h-3 w-3 text-glaze-success" />
        </div>
      ))}
    </div>
  );
}

export function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="features" className="relative py-28 md:py-36" ref={sectionRef}>
      {/* Background */}
      <div className="absolute inset-0 -z-10 dark:opacity-0" style={{ background: 'linear-gradient(180deg, #FDFAF7 0%, #F0E4CE 50%, #FDFAF7 100%)' }} />
      <div className="absolute inset-0 -z-10 hidden dark:block" style={{ background: 'linear-gradient(180deg, rgba(28,23,20,0) 0%, rgba(201,169,110,0.06) 50%, rgba(28,23,20,0) 100%)' }} />
      <div className="absolute left-0 top-24 -z-10 h-48 w-48 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, var(--glaze-accent) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-xl text-center"
        >
          <h2 className="font-heading text-3xl font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Everything your bridal business needs
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Replace 5 apps with one beautiful workspace
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Large card — Client Card (2 cols) */}
          <FeatureCard
            title="Client Cards"
            description="Every detail in one place — skin type, allergies, product notes, and event details."
            icon={<Users className="h-4.5 w-4.5" />}
            className="sm:col-span-2 ring-1 ring-glaze-primary/10"
            index={0}
          >
            <MiniClientCard />
          </FeatureCard>

          {/* Large card — Day-of Dashboard (2 cols) */}
          <FeatureCard
            title="Day-of Dashboard"
            description="Morning of the wedding, you're ready. Every bride, every detail, at a glance."
            icon={<LayoutDashboard className="h-4.5 w-4.5" />}
            className="sm:col-span-2 ring-1 ring-glaze-accent/10"
            index={1}
          >
            <MiniDayOfDashboard />
          </FeatureCard>

          {/* Small cards */}
          <FeatureCard
            title="Look Board"
            description="Reference photos and trial results, organized by client."
            icon={<Image className="h-4.5 w-4.5" />}
            index={2}
          >
            <div className="flex gap-1.5">
              {[
                "bg-gradient-to-br from-rose-200 to-pink-100 dark:from-rose-900 dark:to-pink-800",
                "bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900 dark:to-orange-800",
                "bg-gradient-to-br from-violet-100 to-violet-50 dark:from-violet-900 dark:to-violet-800",
              ].map((bg, i) => (
                <div
                  key={i}
                  className={`h-10 flex-1 rounded-lg ${bg} flex items-center justify-center`}
                >
                  <Heart className="h-3 w-3 text-foreground/15" />
                </div>
              ))}
            </div>
          </FeatureCard>

          <FeatureCard
            title="Digital Contracts"
            description="Digital contracts, signed in seconds. Professional templates built for MUAs."
            icon={<FileSignature className="h-4.5 w-4.5" />}
            index={3}
          >
            <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-muted/20 px-3 py-2">
              <div className="h-5 w-16 rounded border-b border-glaze-primary/40 font-heading text-[10px] italic text-glaze-primary">
                Emma R.
              </div>
              <Check className="ml-auto h-3 w-3 text-glaze-success" />
              <span className="text-[10px] text-glaze-success">Signed</span>
            </div>
          </FeatureCard>

          <FeatureCard
            title="Booking Page"
            description="Your booking page, your brand. Clients pick a service, date, and pay the deposit."
            icon={<Calendar className="h-4.5 w-4.5" />}
            index={4}
          >
            <div className="grid grid-cols-7 gap-0.5">
              {Array.from({ length: 14 }, (_, i) => (
                <div
                  key={i}
                  className={`flex h-5 items-center justify-center rounded text-[8px] ${
                    i === 5
                      ? "bg-glaze-primary text-white font-semibold"
                      : i === 8 || i === 12
                      ? "bg-glaze-primary/10 text-glaze-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  {i + 10}
                </div>
              ))}
            </div>
          </FeatureCard>

          <FeatureCard
            title="Stripe Payments"
            description="Deposits and balances via Stripe. Get paid professionally."
            icon={<CreditCard className="h-4.5 w-4.5" />}
            index={5}
          >
            <div className="flex items-center justify-between rounded-lg border border-border/60 bg-muted/20 px-3 py-2">
              <span className="text-xs text-muted-foreground">Deposit</span>
              <span className="text-sm font-semibold text-glaze-success">$150</span>
            </div>
          </FeatureCard>

          <FeatureCard
            title="Intake Forms"
            description="Automated questionnaires sent after booking. Know your bride before she arrives."
            icon={<ClipboardList className="h-4.5 w-4.5" />}
            index={6}
          >
            <div className="space-y-1.5">
              {["Skin type", "Allergies", "Inspirations"].map((field) => (
                <div
                  key={field}
                  className="flex items-center gap-2 text-[10px]"
                >
                  <Check className="h-2.5 w-2.5 text-glaze-success" />
                  <span className="text-muted-foreground">{field}</span>
                </div>
              ))}
            </div>
          </FeatureCard>

          <FeatureCard
            title="Smart Reminders"
            description="Automatic D-7 and D-1 reminders for you and your brides."
            icon={<Bell className="h-4.5 w-4.5" />}
            index={7}
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 rounded border border-border/60 bg-muted/20 px-2 py-1">
                <div className="h-1.5 w-1.5 rounded-full bg-glaze-warning" />
                <span className="text-[10px] text-muted-foreground">
                  7 days before — Confirm booking
                </span>
              </div>
              <div className="flex items-center gap-2 rounded border border-border/60 bg-muted/20 px-2 py-1">
                <div className="h-1.5 w-1.5 rounded-full bg-glaze-primary" />
                <span className="text-[10px] text-muted-foreground">
                  1 day before — Prep details
                </span>
              </div>
            </div>
          </FeatureCard>
        </div>
      </div>
    </section>
  );
}
