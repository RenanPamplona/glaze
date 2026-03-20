"use client";

import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

interface DateSelectorProps {
  selectedDate: string; // YYYY-MM-DD
  onDateChange: (date: string) => void;
}

export function DateSelector({ selectedDate, onDateChange }: DateSelectorProps) {
  const [calendarOpen, setCalendarOpen] = useState(false);

  const todayStr = new Date().toISOString().split("T")[0];
  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrowStr = tomorrowDate.toISOString().split("T")[0];

  const isToday = selectedDate === todayStr;
  const isTomorrow = selectedDate === tomorrowStr;
  const isCustom = !isToday && !isTomorrow;

  const handleCalendarSelect = (date: Date | undefined) => {
    if (date) {
      onDateChange(date.toISOString().split("T")[0]);
      setCalendarOpen(false);
    }
  };

  const formatDisplayDate = (dateStr: string) => {
    const d = new Date(dateStr + "T12:00:00");
    return format(d, "MMM d");
  };

  return (
    <div className="flex items-center gap-1 rounded-lg border border-border bg-muted/30 p-1">
      <Button
        variant="ghost"
        size="sm"
        className={cn(
          "h-7 px-3 text-sm font-medium transition-all",
          isToday
            ? "bg-glaze-primary text-white shadow-sm hover:bg-glaze-primary-dark hover:text-white"
            : "hover:bg-muted text-muted-foreground hover:text-foreground"
        )}
        onClick={() => onDateChange(todayStr)}
      >
        Today
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className={cn(
          "h-7 px-3 text-sm font-medium transition-all",
          isTomorrow
            ? "bg-glaze-primary text-white shadow-sm hover:bg-glaze-primary-dark hover:text-white"
            : "hover:bg-muted text-muted-foreground hover:text-foreground"
        )}
        onClick={() => onDateChange(tomorrowStr)}
      >
        Tomorrow
      </Button>
      <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
        <PopoverTrigger
          render={
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "h-7 px-3 text-sm font-medium transition-all",
                isCustom
                  ? "bg-glaze-primary text-white shadow-sm hover:bg-glaze-primary-dark hover:text-white"
                  : "hover:bg-muted text-muted-foreground hover:text-foreground"
              )}
            />
          }
        >
          <CalendarIcon className="mr-1.5 h-3.5 w-3.5" />
          {isCustom ? formatDisplayDate(selectedDate) : "Pick date"}
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="end">
          <Calendar
            mode="single"
            selected={new Date(selectedDate + "T12:00:00")}
            onSelect={handleCalendarSelect}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
