import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { getCurrentUser, updateUser, updateUserSettings } from '@/lib/db'

export async function GET() {
  try {
    await requireAuth()
    const user = await getCurrentUser()
    return NextResponse.json({ data: user })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch user' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    await requireAuth()
    const body = await req.json()

    let user
    if (body.settings) {
      // Update only settings
      user = await updateUserSettings(body.settings)
    } else {
      // Update profile fields
      const { settings: _settings, ...profileUpdates } = body
      user = await updateUser(profileUpdates)
    }

    return NextResponse.json({ data: user })
  } catch {
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 })
  }
}
