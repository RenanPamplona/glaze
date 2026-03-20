import { mockEmail } from './email.mock'
import { realEmail } from './email.real'

const isMock = process.env.NEXT_PUBLIC_MOCK_SERVICES === 'true'
const provider = isMock ? mockEmail : realEmail

export const sendEmail = provider.sendEmail

export type { EmailTemplate, SendEmailResult } from './email.mock'
