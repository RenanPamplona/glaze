export type EmailTemplate =
  | 'booking-confirmation'
  | 'intake-invite'
  | 'reminder-d7'
  | 'reminder-d1-client'
  | 'reminder-d1-mua'
  | 'contract-signed'
  | 'prep-card'

export interface SendEmailResult {
  id: string
}

export const mockEmail = {
  sendEmail: async (
    template: EmailTemplate,
    to: string,
    data: Record<string, unknown>
  ): Promise<SendEmailResult> => {
    console.log(`[MOCK EMAIL] ─────────────────────────────────`)
    console.log(`[MOCK EMAIL] Template : ${template}`)
    console.log(`[MOCK EMAIL] To       : ${to}`)
    console.log(`[MOCK EMAIL] Data     :`, JSON.stringify(data, null, 2))
    console.log(`[MOCK EMAIL] ─────────────────────────────────`)
    return { id: `mock_email_${Date.now()}` }
  },
}
