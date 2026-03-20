import { mockAuth } from './auth.mock'
import { realAuth } from './auth.real'

const isMock = process.env.NEXT_PUBLIC_MOCK_SERVICES === 'true'
const provider = isMock ? mockAuth : realAuth

export const getCurrentUser = provider.getCurrentUser
export const requireAuth = provider.requireAuth
export const signOut = provider.signOut
