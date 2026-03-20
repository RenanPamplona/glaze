'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft } from 'lucide-react'
import { Calendar } from '@/components/ui/calendar'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import type { Service, TimeSlot } from '@/types'

interface TimeSlotPickerProps {
  service: Service
  onBack: () => void
  onSelect: (date: string, slot: TimeSlot) => void
}

function formatTime12h(time: string): string {
  const [h, m] = time.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour12 = h === 0 ? 12 : h > 12 ? h - 12 : h
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`
}

function toDateString(d: Date): string {
  const y = d.getFullYear()
  const mo = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${mo}-${day}`
}

export function TimeSlotPicker({ service, onBack, onSelect }: TimeSlotPickerProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [slots, setSlots] = useState<TimeSlot[]>([])
  const [slotsLoading, setSlotsLoading] = useState(false)
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null)

  // Disable past dates + today (no same-day booking)
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  tomorrow.setHours(0, 0, 0, 0)

  useEffect(() => {
    if (!selectedDate) return
    setSlotsLoading(true)
    setSelectedSlot(null)
    setSlots([])
    const dateStr = toDateString(selectedDate)
    fetch(`/api/bookings/available-slots?date=${dateStr}&serviceId=${service.id}`)
      .then(r => r.json())
      .then(json => setSlots(json.data ?? []))
      .catch(() => setSlots([]))
      .finally(() => setSlotsLoading(false))
  }, [selectedDate, service.id])

  const availableSlots = slots.filter(s => s.available)

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to services
      </button>

      <div>
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Selected service</p>
        <p className="font-medium text-foreground">{service.name}</p>
        <p className="text-sm text-muted-foreground">{service.duration} min · ${service.price}</p>
      </div>

      <div>
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Choose a date</p>
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={setSelectedDate}
          disabled={date => date < tomorrow}
          className="rounded-xl border border-border p-3 w-full"
        />
      </div>

      {selectedDate && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
            Available times
          </p>
          {slotsLoading ? (
            <div className="grid grid-cols-3 gap-2">
              {[...Array(9)].map((_, i) => (
                <Skeleton key={i} className="h-9 rounded-lg" />
              ))}
            </div>
          ) : availableSlots.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              No available times on this date. Please choose another day.
            </p>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {availableSlots.map(slot => (
                <button
                  key={slot.startTime}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={cn(
                    'rounded-lg border px-2 py-2 text-sm font-medium transition-all duration-150',
                    selectedSlot?.startTime === slot.startTime
                      ? 'bg-glaze-primary text-white border-glaze-primary'
                      : 'border-border text-foreground hover:border-glaze-primary/50 hover:bg-glaze-primary/5'
                  )}
                >
                  {formatTime12h(slot.startTime)}
                </button>
              ))}
            </div>
          )}

          {selectedSlot && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4"
            >
              <Button
                className="w-full bg-glaze-primary hover:bg-glaze-primary-dark text-white"
                onClick={() => onSelect(toDateString(selectedDate), selectedSlot)}
              >
                Continue
              </Button>
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  )
}
