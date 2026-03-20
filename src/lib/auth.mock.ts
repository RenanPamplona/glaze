import type { User } from '@/types'

const DEMO_USER: User = {
  id: 'user_demo',
  clerkId: 'clerk_demo',
  name: 'Sophia Rivera',
  email: 'sophia@glazeapp.com',
  businessName: 'Sophia Rivera Artistry',
  bio: 'Bridal and editorial makeup artist based in Los Angeles. Specializing in luminous, skin-first looks for your most important moments.',
  profileSlug: 'sophia-rivera',
  avatarUrl: null,
  plan: 'pro',
  stripeCustomerId: null,
  stripeSubscriptionId: null,
  settings: {
    timezone: 'America/Los_Angeles',
    currency: 'USD',
    cancellationPolicy:
      'Deposits are non-refundable. Cancellations within 14 days of the event will be charged 50% of the remaining balance.',
    defaultDepositPercent: 33,
  },
  createdAt: '2025-09-01T10:00:00.000Z',
  updatedAt: '2026-03-01T10:00:00.000Z',
}

export const mockAuth = {
  getCurrentUser: async (): Promise<User> => {
    return DEMO_USER
  },

  requireAuth: async (): Promise<User> => {
    return DEMO_USER
  },

  signOut: async (): Promise<void> => {
    console.log('[MOCK AUTH] Sign out')
  },
}
