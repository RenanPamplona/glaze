import { NextRequest, NextResponse } from 'next/server'
import { getPendingReminders, markReminderSent, getBooking, getClient, getService } from '@/lib/db'
import { getCurrentUser } from '@/lib/auth'
import { sendEmail } from '@/lib/email'

// Called by Vercel Cron or external scheduler
// Protected by a secret token to prevent unauthorized access
export async function GET(req: NextRequest) {
  try {
    const cronSecret = req.headers.get('x-cron-secret')
    if (
      process.env.NEXT_PUBLIC_MOCK_SERVICES !== 'true' &&
      cronSecret !== process.env.CRON_SECRET
    ) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await getCurrentUser()
    const muaName = user?.name ?? user?.businessName ?? 'Your Artist'
    const muaEmail = user?.email ?? 'noreply@glazeapp.com'

    const pending = await getPendingReminders()
    const results: { reminderId: string; status: string }[] = []

    for (const reminder of pending) {
      try {
        const booking = await getBooking(reminder.bookingId)
        if (!booking) {
          await markReminderSent(reminder.id)
          results.push({ reminderId: reminder.id, status: 'skipped_no_booking' })
          continue
        }

        const client = await getClient(booking.clientId)
        if (!client) {
          await markReminderSent(reminder.id)
          results.push({ reminderId: reminder.id, status: 'skipped_no_client' })
          continue
        }

        const service = booking.serviceId ? await getService(booking.serviceId) : null
        const clientName = `${client.firstName} ${client.lastName}`
        const serviceName = service?.name ?? 'Makeup Service'

        const eventDateFormatted = new Date(booking.date + 'T00:00:00').toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        })

        if (reminder.type === 'client_d7') {
          await sendEmail('reminder-d7', client.email, {
            clientName,
            muaName,
            serviceName,
            eventDate: eventDateFormatted,
            eventTime: booking.startTime,
            venueName: client.venue,
            balanceDue: booking.depositPaid && !booking.balancePaid
              ? (booking.totalAmount ?? 0) - (booking.depositAmount ?? 0)
              : 0,
          })
        } else if (reminder.type === 'client_d1') {
          await sendEmail('reminder-d1-client', client.email, {
            clientName,
            muaName,
            serviceName,
            eventDate: eventDateFormatted,
            eventTime: booking.startTime,
            venueName: client.venue,
            balanceDue: booking.depositPaid && !booking.balancePaid
              ? (booking.totalAmount ?? 0) - (booking.depositAmount ?? 0)
              : 0,
          })
        } else if (reminder.type === 'mua_d1') {
          await sendEmail('reminder-d1-mua', muaEmail, {
            muaName,
            eventDate: eventDateFormatted,
            appointments: [
              {
                clientName,
                serviceName,
                eventTime: booking.startTime,
                venueName: client.venue,
                skinType: client.skinType,
                skinConcerns: client.skinConcerns,
                balanceDue: booking.depositPaid && !booking.balancePaid
                  ? (booking.totalAmount ?? 0) - (booking.depositAmount ?? 0)
                  : 0,
                balancePaid: booking.balancePaid,
                notes: undefined,
              },
            ],
          })
        }

        await markReminderSent(reminder.id)
        results.push({ reminderId: reminder.id, status: 'sent' })
      } catch {
        results.push({ reminderId: reminder.id, status: 'failed' })
      }
    }

    return NextResponse.json({
      data: {
        processed: results.length,
        results,
      },
    })
  } catch {
    return NextResponse.json({ error: 'Failed to process reminders' }, { status: 500 })
  }
}
