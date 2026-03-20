import { NextRequest, NextResponse } from 'next/server'
import { handleWebhook } from '@/lib/payments'
import { updateBooking } from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const body = await req.text()
    const signature = req.headers.get('stripe-signature') ?? ''

    await handleWebhook(body, signature)

    // In mock mode, the body is not a real Stripe event.
    // In production, parse the Stripe event and dispatch.
    if (process.env.NEXT_PUBLIC_MOCK_SERVICES !== 'true') {
      const event = JSON.parse(body)
      if (event.type === 'checkout.session.completed') {
        const session = event.data.object
        const bookingId = session.metadata?.bookingId
        if (bookingId) {
          await updateBooking(bookingId, {
            depositPaid: true,
            stripePaymentIntentId: session.payment_intent,
            status: 'confirmed',
          })
        }
      }
    }

    return NextResponse.json({ received: true })
  } catch {
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 400 })
  }
}
