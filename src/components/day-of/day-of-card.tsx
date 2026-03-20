"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  AlertTriangle,
  Phone,
  Mail,
  ExternalLink,
  Droplets,
  ChevronDown,
  ChevronUp,
  ImageIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { SKIN_TYPES, PRODUCT_CATEGORIES, EVENT_TYPES } from "@/lib/constants";
import type { DayOfClient } from "@/types";

interface DayOfCardProps {
  entry: DayOfClient;
  isFirst: boolean;
}

const EVENT_TYPE_COLORS: Record<string, string> = {
  wedding: "bg-glaze-primary/10 text-glaze-primary border-glaze-primary/20",
  prom: "bg-glaze-accent/10 text-glaze-accent border-glaze-accent/20",
  editorial: "bg-glaze-info/10 text-glaze-info border-glaze-info/20",
  event: "bg-glaze-secondary text-foreground border-border",
  other: "bg-muted text-muted-foreground border-border",
};

export function DayOfCard({ entry, isFirst }: DayOfCardProps) {
  const { client, booking, service, products, lookPhoto } = entry;
  const [notesExpanded, setNotesExpanded] = useState(false);

  const foundationFirst = [...products].sort((a, b) =>
    a.category === "foundation" ? -1 : b.category === "foundation" ? 1 : 0
  );
  const topProducts = foundationFirst.slice(0, 3);
  const remainingCount = products.length - topProducts.length;

  const hasAllergies = client.allergies && client.allergies.trim().length > 0;
  const skinTypeLabel = client.skinType ? SKIN_TYPES[client.skinType] : null;
  const eventTypeLabel = EVENT_TYPES[client.eventType] || client.eventType;

  const formatTime = (time: string) => {
    const [h, m] = time.split(":").map(Number);
    const period = h >= 12 ? "PM" : "AM";
    const displayH = h > 12 ? h - 12 : h === 0 ? 12 : h;
    return `${displayH}:${m.toString().padStart(2, "0")} ${period}`;
  };

  const notes = client.notes || "";
  const notesTruncated = notes.length > 120;
  const notesDisplay = notesExpanded ? notes : notes.slice(0, 120) + (notesTruncated ? "…" : "");

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: isFirst ? 0 : 0.05 }}
      className="relative rounded-xl border border-border bg-card shadow-sm hover:shadow-md transition-shadow duration-200"
    >
      {/* Header Row */}
      <div className="flex items-start justify-between gap-4 p-5 pb-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          {/* Time */}
          <div className="shrink-0 pt-0.5">
            <span className="font-mono text-lg font-bold text-glaze-primary leading-none">
              {formatTime(booking.startTime)}
            </span>
            <p className="text-xs text-muted-foreground mt-0.5">
              → {formatTime(booking.endTime)}
            </p>
          </div>

          {/* Name + badge */}
          <div className="min-w-0">
            <h3 className="text-xl font-medium text-foreground leading-tight truncate">
              {client.firstName} {client.lastName}
            </h3>
            <p className="text-sm text-muted-foreground mt-0.5 truncate">{service.name}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Badge
            variant="outline"
            className={cn("text-xs", EVENT_TYPE_COLORS[client.eventType])}
          >
            {eventTypeLabel}
          </Badge>
        </div>
      </div>

      {/* Venue */}
      {client.venue && (
        <div className="flex items-center gap-1.5 px-5 pb-3">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          <span className="text-sm text-muted-foreground truncate">{client.venue}</span>
        </div>
      )}

      {/* Divider */}
      <div className="mx-5 border-t border-border" />

      {/* Main content: skin + photo side by side */}
      <div className="flex gap-4 p-5 pt-4">
        {/* Skin notes */}
        <div className="flex-1 min-w-0">
          <div className="rounded-lg bg-muted/40 p-3 space-y-2.5">
            {/* Skin type */}
            {skinTypeLabel && (
              <div className="flex items-center gap-2 flex-wrap">
                <Droplets className="h-3.5 w-3.5 text-glaze-primary shrink-0" />
                <Badge
                  variant="secondary"
                  className="text-xs bg-glaze-primary/10 text-glaze-primary border-0 font-medium"
                >
                  {skinTypeLabel}
                </Badge>

                {/* Concerns */}
                {client.skinConcerns.slice(0, 3).map((concern) => (
                  <Badge
                    key={concern}
                    variant="outline"
                    className="text-xs capitalize"
                  >
                    {concern}
                  </Badge>
                ))}
                {client.skinConcerns.length > 3 && (
                  <span className="text-xs text-muted-foreground">
                    +{client.skinConcerns.length - 3}
                  </span>
                )}
              </div>
            )}

            {/* Allergies */}
            {hasAllergies && (
              <div className="flex items-start gap-1.5 rounded-md bg-glaze-error/8 border border-glaze-error/15 p-2">
                <AlertTriangle className="h-3.5 w-3.5 text-glaze-error shrink-0 mt-0.5" />
                <span className="text-xs text-glaze-error font-medium">
                  Allergic to: {client.allergies}
                </span>
              </div>
            )}

            {/* Notes */}
            {notes && (
              <div className="text-xs text-muted-foreground leading-relaxed">
                <p>{notesDisplay}</p>
                {notesTruncated && (
                  <button
                    onClick={() => setNotesExpanded(!notesExpanded)}
                    className="flex items-center gap-0.5 mt-1 text-glaze-primary hover:text-glaze-primary-dark font-medium transition-colors"
                  >
                    {notesExpanded ? (
                      <>
                        <ChevronUp className="h-3 w-3" />
                        Show less
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-3 w-3" />
                        Read more
                      </>
                    )}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Products quick list */}
          {topProducts.length > 0 && (
            <div className="mt-3">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
                Products
              </p>
              <div className="space-y-1">
                {topProducts.map((p) => (
                  <div key={p.id} className="flex items-center gap-1.5 text-xs text-foreground">
                    <span className="text-muted-foreground capitalize w-16 shrink-0">
                      {PRODUCT_CATEGORIES[p.category]}
                    </span>
                    <span className="font-medium truncate">
                      {p.brand} {p.productName}
                      {p.shade && (
                        <span className="text-muted-foreground ml-1">— {p.shade}</span>
                      )}
                    </span>
                  </div>
                ))}
              </div>
              {remainingCount > 0 && (
                <Link
                  href={`/clients/${client.id}`}
                  className="mt-1.5 flex items-center gap-1 text-xs text-glaze-primary hover:text-glaze-primary-dark font-medium transition-colors"
                >
                  View all {products.length} products →
                </Link>
              )}
            </div>
          )}
        </div>

        {/* Look reference photo */}
        <div className="shrink-0 w-20 md:w-24">
          {lookPhoto ? (
            <div className="relative rounded-lg overflow-hidden aspect-square bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lookPhoto.url}
                alt={lookPhoto.caption || "Look reference"}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-1">
                <p className="text-[9px] text-white truncate">{lookPhoto.caption || "Trial look"}</p>
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-border bg-muted/30 aspect-square flex flex-col items-center justify-center gap-1">
              <ImageIcon className="h-5 w-5 text-muted-foreground/50" />
              <span className="text-[9px] text-muted-foreground text-center leading-tight px-1">
                No reference
              </span>
            </div>
          )}
          <p className="text-[10px] text-muted-foreground text-center mt-1 leading-tight">
            {lookPhoto?.type === "trial" ? "Trial" : lookPhoto ? "Reference" : ""}
          </p>
        </div>
      </div>

      {/* Footer: payment + quick actions */}
      <div className="flex items-center justify-between gap-3 px-5 pb-4 pt-0">
        {/* Payment status */}
        <div className="flex items-center gap-2 flex-wrap">
          {booking.depositPaid ? (
            <Badge
              variant="outline"
              className="text-xs bg-glaze-success/10 text-glaze-success border-glaze-success/20"
            >
              Deposit ✓
            </Badge>
          ) : (
            <Badge
              variant="outline"
              className="text-xs bg-glaze-warning/10 text-glaze-warning border-glaze-warning/20"
            >
              Deposit due: ${booking.depositAmount}
            </Badge>
          )}
          {!booking.balancePaid && booking.depositPaid && (
            <Badge
              variant="outline"
              className="text-xs bg-glaze-warning/10 text-glaze-warning border-glaze-warning/20"
            >
              Balance: ${booking.totalAmount - booking.depositAmount}
            </Badge>
          )}
          {booking.balancePaid && (
            <Badge
              variant="outline"
              className="text-xs bg-glaze-success/10 text-glaze-success border-glaze-success/20"
            >
              Paid in full ✓
            </Badge>
          )}
        </div>

        {/* Quick actions */}
        <div className="flex items-center gap-1">
          <TooltipProvider>
            {client.phone && (
              <Tooltip>
                <TooltipTrigger render={<span />}>
                  <a href={`tel:${client.phone}`}>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-foreground"
                    >
                      <Phone className="h-3.5 w-3.5" />
                    </Button>
                  </a>
                </TooltipTrigger>
                <TooltipContent>Call {client.firstName}</TooltipContent>
              </Tooltip>
            )}

            <Tooltip>
              <TooltipTrigger render={<span />}>
                <a href={`mailto:${client.email}`}>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                  >
                    <Mail className="h-3.5 w-3.5" />
                  </Button>
                </a>
              </TooltipTrigger>
              <TooltipContent>Email {client.firstName}</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger render={<span />}>
                <Link href={`/clients/${client.id}`}>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </TooltipTrigger>
              <TooltipContent>Open client card</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
    </motion.div>
  );
}
