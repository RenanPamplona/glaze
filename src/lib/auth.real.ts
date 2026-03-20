import { auth, currentUser } from '@clerk/nextjs/server'
import type { User } from '@/types'

export const realAuth = {
  getCurrentUser: async (): Promise<User | null> => {
    const clerkUser = await currentUser()
    if (!clerkUser) return null

    // In production, fetch the full user record from Supabase using clerkId
    // For now, map basic Clerk data
    return {
      id: clerkUser.id,
      clerkId: clerkUser.id,
      name: `${clerkUser.firstName ?? ''} ${clerkUser.lastName ?? ''}`.trim(),
      email: clerkUser.emailAddresses[0]?.emailAddress ?? '',
      businessName: '',
      bio: '',
      profileSlug: clerkUser.username ?? clerkUser.id,
      avatarUrl: clerkUser.imageUrl ?? null,
      plan: 'free',
      stripeCustomerId: null,
      stripeSubscriptionId: null,
      settings: {
        timezone: 'America/New_York',
        currency: 'USD',
        cancellationPolicy: 'Deposits are non-refundable.',
        defaultDepositPercent: 33,
      },
      createdAt: new Date(clerkUser.createdAt).toISOString(),
      updatedAt: new Date(clerkUser.updatedAt).toISOString(),
    }
  },

  requireAuth: async (): Promise<User> => {
    const { userId } = await auth()
    if (!userId) {
      throw new Error('Unauthorized')
    }

    const clerkUser = await currentUser()
    if (!clerkUser) throw new Error('Unauthorized')

    return {
      id: clerkUser.id,
      clerkId: clerkUser.id,
      name: `${clerkUser.firstName ?? ''} ${clerkUser.lastName ?? ''}`.trim(),
      email: clerkUser.emailAddresses[0]?.emailAddress ?? '',
      businessName: '',
      bio: '',
      profileSlug: clerkUser.username ?? clerkUser.id,
      avatarUrl: clerkUser.imageUrl ?? null,
      plan: 'free',
      stripeCustomerId: null,
      stripeSubscriptionId: null,
      settings: {
        timezone: 'America/New_York',
        currency: 'USD',
        cancellationPolicy: 'Deposits are non-refundable.',
        defaultDepositPercent: 33,
      },
      createdAt: new Date(clerkUser.createdAt).toISOString(),
      updatedAt: new Date(clerkUser.updatedAt).toISOString(),
    }
  },

  signOut: async (): Promise<void> => {
    // Clerk sign out is handled client-side via <SignOutButton /> or useClerk().signOut()
    console.log('[REAL AUTH] Sign out triggered')
  },
}
