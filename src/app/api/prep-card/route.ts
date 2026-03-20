import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { getClient } from '@/lib/db'
import { sendEmail } from '@/lib/email'

// Prep card tips per skin type and concern
const PREP_TIPS: Record<string, string[]> = {
  dry: [
    'Start a rich hydrating moisturizer 2 weeks before your event',
    'Use a gentle exfoliant (enzyme or lactic acid) twice a week — stop 3 days before the event',
    'Apply a hydrating sheet mask the night before',
    'Avoid retinol or any actives the week of your event',
    'On the morning of, layer a hydrating serum under your moisturizer and let it absorb fully before makeup',
  ],
  oily: [
    'Use a gentle salicylic acid cleanser nightly to keep pores clear',
    'Avoid heavy oils and occlusive products the week of your event',
    'Use a light gel moisturizer — no oil-based creams day-of',
    'A clay mask 3-5 days before (not the night before!) helps regulate oil',
    'On the morning of, cleanse, apply a thin layer of gel moisturizer, and let it absorb fully — skip the heavy serums',
  ],
  combination: [
    'Hydrate your cheeks with a richer cream, use lightweight gel on the T-zone',
    'Exfoliate gently once a week — stop 5 days before the event',
    'Use a balancing toner after cleansing',
    'Apply a hydrating mask on dry areas and a clay mask on the T-zone 3-5 days before',
    'On the morning of, apply a lightweight moisturizer and let skin breathe for 20 minutes before makeup',
  ],
  sensitive: [
    'Avoid introducing any new products in the 2 weeks before your event',
    'Use only your tried-and-true gentle cleanser and moisturizer',
    'Skip actives entirely the week of your event',
    'If you use fragrance-free products, continue doing so — do not switch brands',
    'On the morning of, keep it simple: cleanser, gentle moisturizer, and SPF — nothing new',
  ],
  normal: [
    'Maintain your usual skincare routine — consistency is key',
    'Add a hydrating serum or sheet mask the night before for an extra glow',
    'Exfoliate gently 3 days before to smooth skin texture',
    'Apply SPF daily leading up to the event to protect your skin',
    'On the morning of, cleanse, moisturize, and apply SPF at least 30 minutes before makeup',
  ],
}

const CONCERN_TIPS: Record<string, string> = {
  acne: 'If you have active breakouts, do NOT pick or extract — let me work with what\'s there. Spot treat gently with a benzoyl peroxide or salicylic product. Do not try any new spot treatments the week of.',
  rosacea: 'Avoid spicy food, alcohol, and steam the 48 hours before. Keep your routine simple and fragrance-free. Sleep with your head elevated if possible.',
  hyperpigmentation: 'If you use Vitamin C serum, continue — it helps! Avoid direct sun the week before and wear SPF every day.',
  'fine lines': 'Use a richer eye cream the week of. Stay hydrated — drink plenty of water. Avoid too much sodium (it causes puffiness).',
  'dark circles': 'Get 7-8 hours of sleep especially the night before. Stay hydrated. A cool gel eye mask for 10 minutes day-of makes a visible difference.',
  eczema: 'Stick to what you know. If you have any active eczema, let me know before the appointment so I can adjust my product choices.',
  'large pores': 'Use a mild exfoliant twice a week (stop 3 days before). Avoid heavy, pore-clogging oils the week of.',
  dryness: 'Layer your moisturizers — apply a lighter serum first, then a richer cream. A hydrating mist throughout the day helps too.',
  texture: 'A gentle chemical exfoliant (AHA/BHA) 3x per week (stopping 5 days before) does wonders for texture. Don\'t over-exfoliate.',
  scarring: 'Continue any prescribed treatments (with your dermatologist\'s OK). Avoid harsh scrubs the week of. Good hydration helps scars look less pronounced.',
}

export async function POST(req: NextRequest) {
  try {
    const authUser = await requireAuth()
    const body = await req.json()

    if (!body.clientId) {
      return NextResponse.json({ error: 'clientId is required' }, { status: 400 })
    }

    const client = await getClient(body.clientId)
    if (!client) {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 })
    }

    const muaName = authUser.name ?? authUser.businessName ?? 'Your Artist'
    const skinType = client.skinType ?? 'normal'

    const eventDateFormatted = new Date(client.eventDate + 'T00:00:00').toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })

    await sendEmail('prep-card', client.email, {
      clientName: `${client.firstName} ${client.lastName}`,
      muaName,
      eventDate: eventDateFormatted,
      skinType,
      skinConcerns: client.skinConcerns,
    })

    return NextResponse.json({ data: { sent: true, to: client.email } })
  } catch {
    return NextResponse.json({ error: 'Failed to send prep card' }, { status: 500 })
  }
}
