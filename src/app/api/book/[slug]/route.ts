import { NextRequest, NextResponse } from 'next/server'
import { getServices, getService, getCurrentUser, createBooking, updateBooking } from '@/lib/db'
import { createCheckoutSession } from '@/lib/payments'
import { sendEmail } from '@/lib/email'
import type { EventType } from '@/types'

// Public route — no auth required

async function getMuaBySlug(slug: string) {
  const user = await getCurrentUser()
  if (user.profileSlug !== slug) return null
  return user
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params
    const user = await getMuaBySlug(slug)
    if (!user) {
      return NextResponse.json({ error: 'Artist not found' }, { status: 404 })
    }
    const services = await getServices()
    const activeServices = services.filter(s => s.isActive)
    return NextResponse.json({
      data: {
        user: {
          id: user.id,
          name: user.name,
          businessName: user.businessName,
          bio: user.bio,
          avatarUrl: user.avatarUrl,
          plan: user.plan,
          profileSlug: user.profileSlug,
          settings: user.settings,
        },
        services: activeServices,
      },
    })
  } catch {
    return NextResponse.json({ error: 'Failed to load booking page' }, { status: 500 })
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params
    const user = await getMuaBySlug(slug)
    if (!user) {
      return NextResponse.json({ error: 'Artist not found' }, { status: 404 })
    }

    const body = await req.json()
    const { serviceId, date, startTime, firstName, lastName, email, phone, agreedToPolicy } = body

    if (!serviceId || !date || !startTime || !firstName || !lastName || !email) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }
    if (!agreedToPolicy) {
      return NextResponse.json({ error: 'You must agree to the cancellation policy' }, { status: 400 })
    }

    // Import db directly from mock to create client without auth
    // We create a minimal client record from the public booking
    const { mockDb } = await import('@/lib/db.mock')
    const { realDb } = await import('@/lib/db.real')
    const isMock = process.env.NEXT_PUBLIC_MOCK_SERVICES === 'true'
    const db = isMock ? mockDb : realDb

    const newClient = await db.createClient({
      firstName,
      lastName,
      email,
      phone: phone ?? '',
      eventDate: date,
      eventType: 'wedding' as EventType,
      howFound: 'Online booking',
    })

    // Create booking
    const booking = await createBooking({
      clientId: newClient.id,
      serviceId,
      date,
      startTime,
      type: 'trial',
    })

    // Build success redirect URL
    const origin = req.headers.get('origin') ?? 'http://localhost:3000'
    const successUrl = `${origin}/book/${slug}?step=success&bookingId=${booking.id}`
    const cancelUrl = `${origin}/book/${slug}`

    // Create Stripe checkout session
    const checkout = await createCheckoutSession({
      bookingId: booking.id,
      amount: booking.depositAmount,
      description: `Deposit for booking with ${user.businessName}`,
      successUrl,
      cancelUrl,
    })

    // Update booking with payment intent (optimistic)
    await updateBooking(booking.id, { status: 'confirmed' })

    const service = await getService(serviceId)
    const serviceName = service?.name ?? 'Makeup Service'

    const eventDateFormatted = new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })

    // Send confirmation email
    await sendEmail('booking-confirmation', email, {
      clientName: `${firstName} ${lastName}`,
      serviceName,
      eventDate: eventDateFormatted,
      eventTime: startTime,
      depositAmount: booking.depositAmount ?? 0,
      totalAmount: booking.totalAmount ?? booking.depositAmount ?? 0,
      intakeUrl: newClient.intakeToken
        ? `${origin}/intake/${newClient.intakeToken}`
        : undefined,
    })

    // Send intake invite email
    if (newClient.intakeToken) {
      await sendEmail('intake-invite', email, {
        clientName: `${firstName} ${lastName}`,
        muaName: user.businessName ?? user.name,
        eventDate: eventDateFormatted,
        intakeUrl: `${origin}/intake/${newClient.intakeToken}`,
      })
    }

    return NextResponse.json({
      data: {
        checkoutUrl: checkout.url,
        bookingId: booking.id,
        clientId: newClient.id,
      },
    })
  } catch (err) {
    console.error('[/api/book] POST error:', err)
    return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 })
  }
}
