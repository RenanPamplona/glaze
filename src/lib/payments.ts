import { mockPayments } from './payments.mock'
import { realPayments } from './payments.real'

const isMock = process.env.NEXT_PUBLIC_MOCK_SERVICES === 'true'
const provider = isMock ? mockPayments : realPayments

export const createCheckoutSession = provider.createCheckoutSession
export const createBalancePaymentLink = provider.createBalancePaymentLink
export const handleWebhook = provider.handleWebhook

export type { CheckoutSessionResult, PaymentLinkResult } from './payments.mock'
