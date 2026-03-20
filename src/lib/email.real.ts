import { Resend } from 'resend'
import type { EmailTemplate, SendEmailResult } from './email.mock'
import { renderBookingConfirmation } from '@/emails/booking-confirmation'
import { renderIntakeInvite } from '@/emails/intake-invite'
import { renderContractSigned } from '@/emails/contract-signed'
import { renderReminderD7 } from '@/emails/reminder-d7'
import { renderReminderD1Client } from '@/emails/reminder-d1-client'
import { renderReminderD1Mua } from '@/emails/reminder-d1-mua'
import { renderPrepCard } from '@/emails/prep-card'

let _resend: Resend | null = null
function getResend() {
  if (!_resend) _resend = new Resend(process.env.RESEND_API_KEY ?? 'placeholder')
  return _resend
}

const FROM_ADDRESS = process.env.RESEND_FROM_ADDRESS ?? 'Glaze <noreply@glazeapp.com>'

// Subject lines per template
const SUBJECTS: Record<EmailTemplate, string> = {
  'booking-confirmation': 'Your booking is confirmed — Glaze',
  'intake-invite': 'One quick step before your appointment — Glaze',
  'reminder-d7': "You're one week away! — Glaze",
  'reminder-d1-client': "Tomorrow is your appointment — Here's what to know",
  'reminder-d1-mua': "Tomorrow's appointments — Glaze",
  'contract-signed': 'Contract signed — Glaze',
  'prep-card': 'Your personalized skin prep guide — Glaze',
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function renderHtml(template: EmailTemplate, data: Record<string, any>): string | undefined {
  switch (template) {
    case 'booking-confirmation':
      return renderBookingConfirmation(data as Parameters<typeof renderBookingConfirmation>[0])
    case 'intake-invite':
      return renderIntakeInvite(data as Parameters<typeof renderIntakeInvite>[0])
    case 'contract-signed':
      return renderContractSigned(data as Parameters<typeof renderContractSigned>[0])
    case 'reminder-d7':
      return renderReminderD7(data as Parameters<typeof renderReminderD7>[0])
    case 'reminder-d1-client':
      return renderReminderD1Client(data as Parameters<typeof renderReminderD1Client>[0])
    case 'reminder-d1-mua':
      return renderReminderD1Mua(data as Parameters<typeof renderReminderD1Mua>[0])
    case 'prep-card':
      return renderPrepCard(data as Parameters<typeof renderPrepCard>[0])
    default:
      return undefined
  }
}

export const realEmail = {
  sendEmail: async (
    template: EmailTemplate,
    to: string,
    data: Record<string, unknown>
  ): Promise<SendEmailResult> => {
    const subject = SUBJECTS[template]
    const html = renderHtml(template, data)

    const result = await getResend().emails.send({
      from: FROM_ADDRESS,
      to,
      subject,
      html,
      text: `[${template}] ${JSON.stringify(data)}`,
    })

    if (result.error) {
      throw new Error(`Resend error: ${result.error.message}`)
    }

    return { id: result.data?.id ?? '' }
  },
}
