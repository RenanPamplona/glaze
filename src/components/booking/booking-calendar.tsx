'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import {
  ChevronLeft, ChevronRight, CalendarDays, Clock, User,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Skeleton } from '@/components/ui/skeleton'
import { cn, formatDate } from '@/lib/utils'
import type { Booking, Client, Service } from '@/types'

interface BookingWithDetails {
  booking: Booking
  client?: Client
  service?: Service
}

function formatTime12h(time: string): string {
  const [h, m] = time.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour12 = h === 0 ? 12 : h > 12 ? h - 12 : h
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`
}

function getStatusColor(status: string): string {
  const map: Record<string, string> = {
    pending: 'bg-glaze-warning/10 text-glaze-warning border-glaze-warning/30',
    confirmed: 'bg-glaze-success/10 text-glaze-success border-glaze-success/30',
    completed: 'bg-muted text-muted-foreground border-border',
    cancelled: 'bg-destructive/10 text-destructive border-destructive/30',
  }
  return map[status] ?? 'bg-muted text-muted-foreground border-border'
}

const DOT_COLORS: Record<string, string> = {
  trial: 'bg-glaze-accent',
  event: 'bg-glaze-primary',
}

interface BookingCalendarProps {
  className?: string
}

export function BookingCalendar({ className }: BookingCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [bookings, setBookings] = useState<Booking[]>([])
  const [clients, setClients] = useState<Client[]>([])
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDay, setSelectedDay] = useState<Date | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const monthStr = `${year}-${String(month + 1).padStart(2, '0')}`
      const [bRes, cRes, sRes] = await Promise.all([
        fetch(`/api/bookings?month=${monthStr}`),
        fetch('/api/clients'),
        fetch('/api/services'),
      ])
      const [bJson, cJson, sJson] = await Promise.all([bRes.json(), cRes.json(), sRes.json()])
      setBookings(bJson.data ?? [])
      setClients(cJson.data ?? [])
      setServices(sJson.data ?? [])
    } catch {
      // silent
    } finally {
      setLoading(false)
    }
  }, [year, month])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  // Build calendar grid
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const startDow = firstDay.getDay() // 0 = Sunday
  const daysInMonth = lastDay.getDate()

  // Grid cells: leading empty + day cells
  const cells: (number | null)[] = [
    ...Array(startDow).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]
  // Pad to full weeks
  while (cells.length % 7 !== 0) cells.push(null)

  function toDateStr(day: number): string {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  }

  function getBookingsForDay(day: number): Booking[] {
    const ds = toDateStr(day)
    return bookings.filter(b => b.date === ds && b.status !== 'cancelled')
  }

  const today = new Date()
  const isToday = (day: number) =>
    today.getFullYear() === year && today.getMonth() === month && today.getDate() === day

  const selectedDayBookings: BookingWithDetails[] = selectedDay
    ? getBookingsForDay(selectedDay.getDate()).map(b => ({
        booking: b,
        client: clients.find(c => c.id === b.clientId),
        service: services.find(s => s.id === b.serviceId),
      }))
    : []

  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  if (loading) {
    return (
      <div className={cn('space-y-4', className)}>
        <div className="flex items-center justify-between">
          <Skeleton className="h-7 w-48 font-heading" />
          <div className="flex gap-2">
            <Skeleton className="h-8 w-8 rounded-lg" />
            <Skeleton className="h-8 w-16 rounded-lg" />
            <Skeleton className="h-8 w-8 rounded-lg" />
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {[...Array(35)].map((_, i) => (
            <Skeleton key={i} className="aspect-square rounded-lg" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className={cn('space-y-4', className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-2xl font-semibold text-foreground">{monthName}</h2>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="text-xs h-7"
            onClick={() => setCurrentDate(new Date())}
          >
            Today
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Day of week headers */}
      <div className="grid grid-cols-7 gap-1">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
          <div key={d} className="text-center text-xs font-medium text-muted-foreground py-1.5">
            {d}
          </div>
        ))}

        {/* Day cells */}
        {cells.map((day, i) => {
          if (!day) return <div key={`empty-${i}`} />
          const dayBookings = getBookingsForDay(day)
          const hasBookings = dayBookings.length > 0
          const isTodayCell = isToday(day)

          return (
            <motion.button
              key={day}
              type="button"
              onClick={() => {
                if (hasBookings) {
                  setSelectedDay(new Date(year, month, day))
                  setSheetOpen(true)
                }
              }}
              whileHover={hasBookings ? { scale: 1.03 } : {}}
              className={cn(
                'relative flex flex-col items-center justify-start rounded-lg p-1.5 min-h-[56px] transition-colors',
                hasBookings ? 'cursor-pointer hover:bg-muted' : 'cursor-default',
                isTodayCell && 'ring-1 ring-glaze-primary'
              )}
            >
              <span className={cn(
                'text-sm w-6 h-6 flex items-center justify-center rounded-full font-medium',
                isTodayCell && 'bg-glaze-primary text-white',
                !isTodayCell && 'text-foreground'
              )}>
                {day}
              </span>
              {/* Booking dots */}
              {hasBookings && (
                <div className="flex gap-0.5 mt-1 flex-wrap justify-center">
                  {dayBookings.slice(0, 3).map(b => (
                    <div
                      key={b.id}
                      className={cn('h-1.5 w-1.5 rounded-full', DOT_COLORS[b.type] ?? 'bg-muted-foreground')}
                    />
                  ))}
                  {dayBookings.length > 3 && (
                    <span className="text-[9px] text-muted-foreground">+{dayBookings.length - 3}</span>
                  )}
                </div>
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1">
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-2 rounded-full bg-glaze-accent" />
          <span>Trial</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-2 rounded-full bg-glaze-primary" />
          <span>Event</span>
        </div>
      </div>

      {/* No bookings this month */}
      {bookings.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center gap-3">
          <CalendarDays className="h-10 w-10 text-muted-foreground/40" />
          <div>
            <p className="text-sm font-medium text-foreground">No bookings this month</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Bookings will appear here once clients schedule with you.
            </p>
          </div>
        </div>
      )}

      {/* Day detail sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="right" className="w-[340px] sm:w-[400px]">
          <SheetHeader>
            <SheetTitle className="font-heading text-xl">
              {selectedDay
                ? selectedDay.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
                : ''}
            </SheetTitle>
          </SheetHeader>
          <div className="mt-6 space-y-3">
            {selectedDayBookings.length === 0 ? (
              <p className="text-sm text-muted-foreground">No bookings on this day.</p>
            ) : (
              selectedDayBookings.map(({ booking, client, service }) => (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-border p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-sm font-medium">
                        {formatTime12h(booking.startTime)} – {formatTime12h(booking.endTime)}
                      </span>
                    </div>
                    <Badge variant="outline" className={cn('text-xs border', getStatusColor(booking.status))}>
                      {booking.status}
                    </Badge>
                  </div>
                  {client && (
                    <div className="flex items-center gap-2 text-sm">
                      <User className="h-3.5 w-3.5 text-muted-foreground" />
                      <span>{client.firstName} {client.lastName}</span>
                    </div>
                  )}
                  {service && (
                    <p className="text-xs text-muted-foreground">{service.name}</p>
                  )}
                  <div className="flex gap-2">
                    <div className={cn(
                      'h-1.5 w-4 rounded-full self-center',
                      DOT_COLORS[booking.type] ?? 'bg-muted-foreground'
                    )} />
                    <span className="text-xs text-muted-foreground capitalize">{booking.type}</span>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
