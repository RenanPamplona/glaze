"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { DateSelector } from "@/components/day-of/date-selector";
import { DayOfList } from "@/components/day-of/day-of-list";

export default function DayOfPage() {
  const [selectedDate, setSelectedDate] = useState(() => {
    return new Date().toISOString().split("T")[0];
  });

  const [clientCount, setClientCount] = useState<number | null>(null);

  // Listen for "switch to tomorrow" event from empty state
  useEffect(() => {
    const handler = () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setSelectedDate(tomorrow.toISOString().split("T")[0]);
    };
    window.addEventListener("glaze:switchToTomorrow", handler);
    return () => window.removeEventListener("glaze:switchToTomorrow", handler);
  }, []);

  // Fetch count for subtitle
  useEffect(() => {
    setClientCount(null);
    fetch(`/api/day-of?date=${selectedDate}`)
      .then((r) => r.ok ? r.json() : { data: [] })
      .then((json) => setClientCount(json.data?.length ?? 0))
      .catch(() => setClientCount(0));
  }, [selectedDate]);

  const isToday = selectedDate === new Date().toISOString().split("T")[0];
  const displayDateLabel = isToday
    ? "Today"
    : format(new Date(selectedDate + "T12:00:00"), "EEEE, MMMM d");

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-foreground">
            Your Day
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {displayDateLabel}
            {clientCount !== null && clientCount > 0 && (
              <span className="ml-2 font-medium text-foreground">
                · {clientCount} {clientCount === 1 ? "client" : "clients"}
              </span>
            )}
          </p>
        </div>
        <DateSelector selectedDate={selectedDate} onDateChange={setSelectedDate} />
      </div>

      {/* Day-of list */}
      <DayOfList date={selectedDate} />
    </motion.div>
  );
}
