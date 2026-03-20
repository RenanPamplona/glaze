export interface CheckoutSessionResult {
  url: string
  sessionId: string
}

export interface PaymentLinkResult {
  url: string
}

export interface WebhookPayload {
  type: string
  data: Record<string, unknown>
}

export const mockPayments = {
  createCheckoutSession: async (data: {
    bookingId: string
    amount: number
    description: string
    successUrl?: string
    cancelUrl?: string
  }): Promise<CheckoutSessionResult> => {
    console.log('[MOCK PAYMENTS] Creating checkout session', data)
    await new Promise((r) => setTimeout(r, 300))
    return {
      url: `http://localhost:3000/mock-checkout?success=true&bookingId=${data.bookingId}`,
      sessionId: `cs_mock_${Date.now()}`,
    }
  },

  createBalancePaymentLink: async (data: {
    bookingId: string
    amount: number
    description: string
  }): Promise<PaymentLinkResult> => {
    console.log('[MOCK PAYMENTS] Creating balance payment link', data)
    await new Promise((r) => setTimeout(r, 200))
    return {
      url: `http://localhost:3000/mock-payment?success=true&bookingId=${data.bookingId}`,
    }
  },

  handleWebhook: async (body: string, signature: string): Promise<void> => {
    console.log('[MOCK PAYMENTS] Webhook received')
    console.log('[MOCK PAYMENTS] Signature:', signature)
    console.log('[MOCK PAYMENTS] Body preview:', body.substring(0, 200))
  },
}
