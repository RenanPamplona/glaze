import Stripe from 'stripe'
import type { CheckoutSessionResult, PaymentLinkResult } from './payments.mock'

let _stripe: Stripe | null = null
function getStripe() {
  if (!_stripe) {
    _stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? 'placeholder', {
      apiVersion: '2026-02-25.clover',
    })
  }
  return _stripe
}

export const realPayments = {
  createCheckoutSession: async (data: {
    bookingId: string
    amount: number
    description: string
    successUrl?: string
    cancelUrl?: string
  }): Promise<CheckoutSessionResult> => {
    const session = await getStripe().checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: data.description,
            },
            unit_amount: Math.round(data.amount * 100),
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url:
        data.successUrl ??
        `${process.env.NEXT_PUBLIC_APP_URL}/booking/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url:
        data.cancelUrl ??
        `${process.env.NEXT_PUBLIC_APP_URL}/booking/cancelled`,
      metadata: {
        bookingId: data.bookingId,
        type: 'deposit',
      },
    })

    return {
      url: session.url ?? '',
      sessionId: session.id,
    }
  },

  createBalancePaymentLink: async (data: {
    bookingId: string
    amount: number
    description: string
  }): Promise<PaymentLinkResult> => {
    const price = await getStripe().prices.create({
      currency: 'usd',
      unit_amount: Math.round(data.amount * 100),
      product_data: {
        name: data.description,
      },
    })

    const paymentLink = await getStripe().paymentLinks.create({
      line_items: [{ price: price.id, quantity: 1 }],
      metadata: {
        bookingId: data.bookingId,
        type: 'balance',
      },
    })

    return { url: paymentLink.url }
  },

  handleWebhook: async (body: string, signature: string): Promise<void> => {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET ?? ''
    const event = getStripe().webhooks.constructEvent(body, signature, webhookSecret)
    console.log('[REAL PAYMENTS] Webhook event:', event.type)
    // Callers handle the event type dispatch
  },
}
