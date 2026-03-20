import { BookingCalendar } from '@/components/booking/booking-calendar'

export default function CalendarPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-semibold text-foreground">Calendar</h1>
        <p className="text-sm text-muted-foreground mt-1">
          View and manage your bookings by month.
        </p>
      </div>
      <BookingCalendar />
    </div>
  )
}
