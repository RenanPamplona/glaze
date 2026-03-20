'use client'

import { useState, useEffect, useCallback } from 'react'
import { Brush, Heart, ArrowRight, Calendar, Clock, MapPin, ExternalLink, Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { cn, formatDate } from '@/lib/utils'
import type { Booking, BookingStatus } from '@/types'

interface TrialEventLinkProps {
  clientId: string
  eventDate?: string
}

function getDaysUntil(dateStr: string): number {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const event = new Date(dateStr)
  event.setHours(0, 0, 0, 0)
  return Math.round((event.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
}

function getBookingStatusStyle(status: BookingStatus): string {
  switch (status) {
    case 'pending': return 'bg-glaze-warning/10 text-glaze-warning border-glaze-warning/30'
    case 'confirmed': return 'bg-glaze-success/10 text-glaze-success border-glaze-success/30'
    case 'completed': return 'bg-glaze-primary/10 text-glaze-primary border-glaze-primary/30'
    case 'cancelled': return 'bg-destructive/10 text-destructive border-destructive/30'
    default: return 'bg-muted text-muted-foreground border-border'
  }
}

function BookingCard({
  booking,
  type,
}: {
  booking: Booking
  type: 'trial' | 'event'
}) {
  const Icon = type === 'trial' ? Brush : Heart
  const daysUntil = getDaysUntil(booking.date)
  const isToday = daysUntil === 0
  const isPast = daysUntil < 0

  return (
    <div className={cn(
      'flex-1 rounded-xl border p-4 space-y-3 transition-all',
      booking.status === 'completed'
        ? 'border-border bg-muted/30 opacity-75'
        : 'border-border bg-card'
    )}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={cn(
            'h-7 w-7 rounded-full flex items-center justify-center',
            type === 'trial' ? 'bg-glaze-accent/10' : 'bg-glaze-primary/10'
          )}>
            <Icon className={cn(
              'h-3.5 w-3.5',
              type === 'trial' ? 'text-glaze-accent' : 'text-glaze-primary'
            )} />
          </div>
          <span className="text-sm font-medium text-foreground capitalize">
            {type === 'trial' ? 'Trial' : 'Wedding Day'}
          </span>
        </div>
        <Badge
          variant="outline"
          className={cn('text-xs border', getBookingStatusStyle(booking.status))}
        >
          {booking.status}
        </Badge>
      </div>

      {/* Details */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-sm">
          <Calendar className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          <span className="text-foreground">{formatDate(booking.date)}</span>
          {isToday && (
            <Badge className="text-[10px] h-4 bg-glaze-primary text-white animate-pulse px-1.5">
              TODAY
            </Badge>
          )}
          {!isPast && !isToday && daysUntil > 0 && (
            <Badge variant="secondary" className="text-[10px] h-4 px-1.5">
              in {daysUntil}d
            </Badge>
          )}
        </div>
        {booking.startTime && (
          <div className="flex items-center gap-1.5 text-sm">
            <Clock className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            <span className="text-muted-foreground">{booking.startTime}</span>
            {booking.endTime && <span className="text-muted-foreground">— {booking.endTime}</span>}
          </div>
        )}
      </div>

      {/* Completed tag */}
      {booking.status === 'completed' && (
        <div className="flex items-center gap-1.5 text-xs text-glaze-success font-medium">
          <span>✓ Completed</span>
          {type === 'trial' && (
            <span className="text-muted-foreground font-normal">· see trial photos →</span>
          )}
        </div>
      )}
    </div>
  )
}

function EmptyBookingCard({ type, clientId }: { type: 'trial' | 'event'; clientId: string }) {
  const Icon = type === 'trial' ? Brush : Heart
  return (
    <div className="flex-1 rounded-xl border border-dashed border-border p-4 flex flex-col items-center justify-center gap-2 text-center min-h-[120px]">
      <Icon className="h-6 w-6 text-muted-foreground/40" />
      <p className="text-xs text-muted-foreground">
        No {type === 'trial' ? 'trial' : 'event'} booking yet
      </p>
      <Button
        variant="outline"
        size="sm"
        className="text-xs h-7"
        onClick={() => {
          // Navigate to calendar or booking flow
          window.location.href = `/calendar?clientId=${clientId}&type=${type}`
        }}
      >
        <Plus className="h-3 w-3 mr-1" />
        Schedule {type === 'trial' ? 'Trial' : 'Event'}
      </Button>
    </div>
  )
}

export function TrialEventLink({ clientId, eventDate }: TrialEventLinkProps) {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)

  const fetchBookings = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/bookings?clientId=${clientId}`)
      if (res.ok) {
        const json = await res.json()
        setBookings(json.data ?? [])
      }
    } finally {
      setLoading(false)
    }
  }, [clientId])

  useEffect(() => {
    fetchBookings()
  }, [fetchBookings])

  const trialBooking = bookings.find(b => b.type === 'trial')
  const eventBooking = bookings.find(b => b.type === 'event')
  const isLinked = trialBooking && eventBooking && trialBooking.linkedBookingId === eventBooking.id

  // Event countdown
  const eventDays = eventDate ? getDaysUntil(eventDate) : null

  if (loading) {
    return (
      <div className="flex items-stretch gap-3">
        <Skeleton className="flex-1 h-[120px] rounded-xl" />
        <Skeleton className="w-10 h-[120px] rounded-xl" />
        <Skeleton className="flex-1 h-[120px] rounded-xl" />
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {/* Countdown badge */}
      {eventDays !== null && eventDays >= 0 && (
        <div className="flex items-center gap-2">
          <Badge
            variant="secondary"
            className={cn(
              'text-xs',
              eventDays === 0 && 'bg-glaze-primary text-white animate-pulse'
            )}
          >
            {eventDays === 0 ? 'Event is TODAY!' : `${eventDays} days until the event`}
          </Badge>
        </div>
      )}

      {/* Bookings connector */}
      <div className="flex items-stretch gap-2">
        {trialBooking ? (
          <BookingCard booking={trialBooking} type="trial" />
        ) : (
          <EmptyBookingCard type="trial" clientId={clientId} />
        )}

        {/* Connector */}
        <div className="flex flex-col items-center justify-center gap-1 py-4">
          <div className={cn(
            'flex items-center justify-center h-8 w-8 rounded-full border-2',
            isLinked
              ? 'border-glaze-primary bg-glaze-primary/10'
              : 'border-dashed border-border bg-muted/30'
          )}>
            <ArrowRight className={cn(
              'h-4 w-4',
              isLinked ? 'text-glaze-primary' : 'text-muted-foreground/40'
            )} />
          </div>
          {isLinked && (
            <span className="text-[9px] text-glaze-primary font-medium tracking-widest uppercase">
              linked
            </span>
          )}
        </div>

        {eventBooking ? (
          <BookingCard booking={eventBooking} type="event" />
        ) : (
          <EmptyBookingCard type="event" clientId={clientId} />
        )}
      </div>
    </div>
  )
}
