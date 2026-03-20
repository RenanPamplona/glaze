import type { Client, Booking, Service, User } from '@/types'

interface ContractTemplateData {
  client: Client
  booking: Booking
  service: Service
  mua: Pick<User, 'businessName' | 'settings'>
}

export function generateContractContent(data: ContractTemplateData): string {
  const { client, booking, service, mua } = data
  const today = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  const eventDate = new Date(booking.date + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
  })
  const balance = service.price - booking.depositAmount
  const balanceDue = balance > 0
    ? `$${balance.toFixed(2)} — payable 7 days before event`
    : 'Included in deposit'

  return `MAKEUP ARTIST SERVICE AGREEMENT

This agreement is entered into between ${mua.businessName} ("Artist")
and ${client.firstName} ${client.lastName} ("Client") on ${today}.

EVENT DETAILS
- Event Type: ${client.eventType.charAt(0).toUpperCase() + client.eventType.slice(1)}
- Event Date: ${eventDate}
- Venue: ${client.venue || 'TBD'}
- Start Time: ${booking.startTime}

SERVICES
${service.name} — ${service.duration} minutes
Total Fee: $${service.price.toFixed(2)}
Deposit Due: $${booking.depositAmount.toFixed(2)} (non-refundable)
Balance Due: ${balanceDue}

CANCELLATION POLICY
${mua.settings.cancellationPolicy || `- Cancellations made 30+ days before the event: Full refund minus deposit.
- Cancellations made 14-29 days before: 50% refund minus deposit.
- Cancellations made less than 14 days before: No refund.
- The Artist reserves the right to cancel with full refund if unable to
  perform services due to illness or emergency.`}

TERMS
- Client agrees to complete the intake questionnaire prior to the trial.
- A trial session is recommended and can be scheduled separately.
- The Artist will arrive 30 minutes before the scheduled start time.
- Additional touch-ups during the event are included in the service fee.
- Client is responsible for disclosing any known allergies or sensitivities.
- The Artist reserves the right to photograph the Client for portfolio and
  promotional purposes unless the Client opts out in writing.
- Late arrival of more than 15 minutes may result in a shortened appointment.
  Full fees still apply.

By signing below, the Client acknowledges they have read, understood,
and agree to all terms of this agreement.`
}

export function ContractTemplate({ content }: { content: string }) {
  return (
    <div className="font-mono text-sm text-foreground whitespace-pre-wrap leading-relaxed">
      {content}
    </div>
  )
}
