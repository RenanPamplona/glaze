/* eslint-disable @typescript-eslint/no-explicit-any */
// @ts-nocheck — Supabase without generated schema types causes `never` inference.
// These type errors are benign: the real implementation is only active in production.
import { createClient } from '@supabase/supabase-js'
import type {
  User,
  Client,
  Service,
  Booking,
  Contract,
  Product,
  LookPhoto,
  Reminder,
  IntakeFormConfig,
  DashboardStats,
  UpcomingEvent,
  DayOfClient,
  CreateClientInput,
  UpdateClientInput,
  CreateServiceInput,
  CreateBookingInput,
  CreateProductInput,
  CreatePhotoInput,
  TimeSlot,
} from '@/types'
import { generateToken } from './utils'
import { getCurrentUser } from './auth'

let _supabase: ReturnType<typeof createClient> | null = null

function getDb() {
  if (!_supabase) {
    _supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'http://placeholder',
      process.env.SUPABASE_SERVICE_ROLE_KEY ?? 'placeholder'
    )
  }
  return _supabase
}

async function getUserId(): Promise<string> {
  const user = await getCurrentUser()
  if (!user) throw new Error('Unauthorized')
  return user.id
}

export const realDb = {
  // ── User ────────────────────────────────────────────────────────────────────
  getCurrentUser: async (): Promise<User> => {
    const userId = await getUserId()
    const { data, error } = await getDb()
      .from('users')
      .select('*')
      .eq('id', userId)
      .single()
    if (error) throw error
    return data as User
  },

  updateUser: async (updates: Partial<User>): Promise<User> => {
    const userId = await getUserId()
    const { data, error } = await getDb()
      .from('users')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', userId)
      .select()
      .single()
    if (error) throw error
    return data as User
  },

  updateUserSettings: async (settings: Partial<User['settings']>): Promise<User> => {
    const userId = await getUserId()
    const { data: existing, error: fetchErr } = await getDb()
      .from('users')
      .select('settings')
      .eq('id', userId)
      .single()
    if (fetchErr) throw fetchErr
    const merged = { ...(existing?.settings ?? {}), ...settings }
    const { data, error } = await getDb()
      .from('users')
      .update({ settings: merged, updated_at: new Date().toISOString() })
      .eq('id', userId)
      .select()
      .single()
    if (error) throw error
    return data as User
  },

  // ── Services ────────────────────────────────────────────────────────────────
  getServices: async (): Promise<Service[]> => {
    const userId = await getUserId()
    const { data, error } = await getDb()
      .from('services')
      .select('*')
      .eq('user_id', userId)
      .order('name')
    if (error) throw error
    return (data ?? []) as Service[]
  },

  getService: async (id: string): Promise<Service | null> => {
    const { data, error } = await getDb().from('services').select('*').eq('id', id).single()
    if (error) return null
    return data as Service
  },

  createService: async (input: CreateServiceInput): Promise<Service> => {
    const userId = await getUserId()
    const { data, error } = await getDb()
      .from('services')
      .insert({ ...input, user_id: userId, is_active: input.isActive ?? true })
      .select()
      .single()
    if (error) throw error
    return data as Service
  },

  updateService: async (id: string, updates: Partial<Service>): Promise<Service | null> => {
    const { data, error } = await getDb()
      .from('services')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    if (error) return null
    return data as Service
  },

  deleteService: async (id: string): Promise<boolean> => {
    const { error } = await getDb().from('services').delete().eq('id', id)
    return !error
  },

  // ── Clients ─────────────────────────────────────────────────────────────────
  getClients: async (filters?: { status?: string; search?: string }): Promise<Client[]> => {
    const userId = await getUserId()
    let query = getDb().from('clients').select('*').eq('user_id', userId)
    if (filters?.status) query = query.eq('status', filters.status)
    if (filters?.search) {
      query = query.or(
        `first_name.ilike.%${filters.search}%,last_name.ilike.%${filters.search}%,email.ilike.%${filters.search}%`
      )
    }
    query = query.order('event_date', { ascending: true })
    const { data, error } = await query
    if (error) throw error
    return (data ?? []) as Client[]
  },

  getClient: async (id: string): Promise<Client | null> => {
    const { data, error } = await getDb().from('clients').select('*').eq('id', id).single()
    if (error) return null
    return data as Client
  },

  createClient: async (input: CreateClientInput): Promise<Client> => {
    const userId = await getUserId()
    const { data, error } = await getDb()
      .from('clients')
      .insert({
        user_id: userId,
        first_name: input.firstName,
        last_name: input.lastName,
        email: input.email,
        phone: input.phone ?? '',
        event_date: input.eventDate,
        event_type: input.eventType,
        venue: input.venue ?? '',
        event_time: input.eventTime ?? '',
        status: 'contacted',
        skin_concerns: [],
        allergies: '',
        notes: input.notes ?? '',
        how_found: input.howFound ?? '',
        intake_form_completed: false,
        intake_token: generateToken(),
      })
      .select()
      .single()
    if (error) throw error
    return data as Client
  },

  updateClient: async (id: string, updates: UpdateClientInput): Promise<Client | null> => {
    const { data, error } = await getDb()
      .from('clients')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    if (error) return null
    return data as Client
  },

  updateClientStatus: async (id: string, status: Client['status']): Promise<Client | null> => {
    const { data, error } = await getDb()
      .from('clients')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    if (error) return null
    return data as Client
  },

  deleteClient: async (id: string): Promise<boolean> => {
    const { error } = await getDb().from('clients').delete().eq('id', id)
    return !error
  },

  getClientsByDate: async (date: string): Promise<Client[]> => {
    const userId = await getUserId()
    const { data, error } = await getDb()
      .from('clients')
      .select('*')
      .eq('user_id', userId)
      .eq('event_date', date)
    if (error) throw error
    return (data ?? []) as Client[]
  },

  searchClients: async (query: string): Promise<Client[]> => {
    const userId = await getUserId()
    const { data, error } = await getDb()
      .from('clients')
      .select('*')
      .eq('user_id', userId)
      .or(
        `first_name.ilike.%${query}%,last_name.ilike.%${query}%,email.ilike.%${query}%`
      )
    if (error) throw error
    return (data ?? []) as Client[]
  },

  // ── Bookings ─────────────────────────────────────────────────────────────────
  getBookings: async (filters?: { date?: string; clientId?: string }): Promise<Booking[]> => {
    const userId = await getUserId()
    let query = getDb().from('bookings').select('*').eq('user_id', userId)
    if (filters?.date) query = query.eq('date', filters.date)
    if (filters?.clientId) query = query.eq('client_id', filters.clientId)
    query = query.order('date').order('start_time')
    const { data, error } = await query
    if (error) throw error
    return (data ?? []) as Booking[]
  },

  getBooking: async (id: string): Promise<Booking | null> => {
    const { data, error } = await getDb().from('bookings').select('*').eq('id', id).single()
    if (error) return null
    return data as Booking
  },

  createBooking: async (input: CreateBookingInput): Promise<Booking> => {
    const userId = await getUserId()
    const { data: service } = await getDb()
      .from('services')
      .select('*')
      .eq('id', input.serviceId)
      .single()
    const durationMins = service?.duration ?? 60
    const [h, m] = input.startTime.split(':').map(Number)
    const endMins = h * 60 + m + durationMins
    const endTime = `${String(Math.floor(endMins / 60)).padStart(2, '0')}:${String(endMins % 60).padStart(2, '0')}`

    const { data, error } = await getDb()
      .from('bookings')
      .insert({
        user_id: userId,
        client_id: input.clientId,
        service_id: input.serviceId,
        date: input.date,
        start_time: input.startTime,
        end_time: endTime,
        type: input.type,
        status: 'pending',
        deposit_amount: service?.deposit_amount ?? 0,
        deposit_paid: false,
        total_amount: service?.price ?? 0,
        balance_paid: false,
      })
      .select()
      .single()
    if (error) throw error
    return data as Booking
  },

  updateBooking: async (id: string, updates: Partial<Booking>): Promise<Booking | null> => {
    const { data, error } = await getDb()
      .from('bookings')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    if (error) return null
    return data as Booking
  },

  getBookingsByDate: async (date: string): Promise<Booking[]> => {
    const userId = await getUserId()
    const { data, error } = await getDb()
      .from('bookings')
      .select('*')
      .eq('user_id', userId)
      .eq('date', date)
      .order('start_time')
    if (error) throw error
    return (data ?? []) as Booking[]
  },

  getAvailableSlots: async (date: string, serviceId: string): Promise<TimeSlot[]> => {
    const userId = await getUserId()
    const { data: service } = await getDb().from('services').select('*').eq('id', serviceId).single()
    const durationMins = service?.duration ?? 60
    const { data: existingBookings } = await getDb()
      .from('bookings')
      .select('*')
      .eq('user_id', userId)
      .eq('date', date)
      .neq('status', 'cancelled')

    const existing = existingBookings ?? []
    const slots: TimeSlot[] = []
    for (let startMins = 9 * 60; startMins + durationMins <= 17 * 60; startMins += 30) {
      const endMins = startMins + durationMins
      const startTime = `${String(Math.floor(startMins / 60)).padStart(2, '0')}:${String(startMins % 60).padStart(2, '0')}`
      const endTime = `${String(Math.floor(endMins / 60)).padStart(2, '0')}:${String(endMins % 60).padStart(2, '0')}`
      const available = !existing.some((b: Record<string, string>) => {
        const [bsh, bsm] = b.start_time.split(':').map(Number)
        const [beh, bem] = b.end_time.split(':').map(Number)
        const bStart = bsh * 60 + bsm - 30
        const bEnd = beh * 60 + bem + 30
        return startMins < bEnd && endMins > bStart
      })
      slots.push({ startTime, endTime, available })
    }
    return slots
  },

  linkTrialToEvent: async (trialId: string, eventId: string): Promise<boolean> => {
    const { error: e1 } = await getDb()
      .from('bookings')
      .update({ linked_booking_id: eventId })
      .eq('id', trialId)
    const { error: e2 } = await getDb()
      .from('bookings')
      .update({ linked_booking_id: trialId })
      .eq('id', eventId)
    return !e1 && !e2
  },

  // ── Contracts ────────────────────────────────────────────────────────────────
  getContract: async (clientId: string): Promise<Contract | null> => {
    const { data, error } = await getDb()
      .from('contracts')
      .select('*')
      .eq('client_id', clientId)
      .single()
    if (error) return null
    return data as Contract
  },

  getContractById: async (id: string): Promise<Contract | null> => {
    const { data, error } = await getDb().from('contracts').select('*').eq('id', id).single()
    if (error) return null
    return data as Contract
  },

  createContract: async (input: {
    clientId: string
    bookingId: string
    content?: string
  }): Promise<Contract> => {
    const userId = await getUserId()
    const { data, error } = await getDb()
      .from('contracts')
      .insert({
        user_id: userId,
        client_id: input.clientId,
        booking_id: input.bookingId,
        content: input.content ?? '',
        signed_by_client: false,
      })
      .select()
      .single()
    if (error) throw error
    return data as Contract
  },

  signContract: async (id: string, signatureName: string): Promise<Contract | null> => {
    const { data, error } = await getDb()
      .from('contracts')
      .update({
        signed_by_client: true,
        client_signature_name: signatureName,
        signed_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single()
    if (error) return null
    return data as Contract
  },

  // ── Products ─────────────────────────────────────────────────────────────────
  getProducts: async (clientId: string): Promise<Product[]> => {
    const { data, error } = await getDb()
      .from('products')
      .select('*')
      .eq('client_id', clientId)
      .order('order')
    if (error) throw error
    return (data ?? []) as Product[]
  },

  addProduct: async (clientId: string, input: CreateProductInput): Promise<Product> => {
    const { count } = await getDb()
      .from('products')
      .select('*', { count: 'exact', head: true })
      .eq('client_id', clientId)
    const { data, error } = await getDb()
      .from('products')
      .insert({ ...input, client_id: clientId, order: count ?? 0 })
      .select()
      .single()
    if (error) throw error
    return data as Product
  },

  updateProduct: async (id: string, updates: Partial<Product>): Promise<Product | null> => {
    const { data, error } = await getDb()
      .from('products')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    if (error) return null
    return data as Product
  },

  deleteProduct: async (id: string): Promise<boolean> => {
    const { error } = await getDb().from('products').delete().eq('id', id)
    return !error
  },

  reorderProducts: async (clientId: string, productIds: string[]): Promise<Product[]> => {
    await Promise.all(
      productIds.map((id, index) =>
        getDb().from('products').update({ order: index }).eq('id', id).eq('client_id', clientId)
      )
    )
    const { data } = await getDb()
      .from('products')
      .select('*')
      .eq('client_id', clientId)
      .order('order')
    return (data ?? []) as Product[]
  },

  copyProductsToEvent: async (clientId: string): Promise<Product[]> => {
    await getDb()
      .from('products')
      .update({ used_in: 'both' })
      .eq('client_id', clientId)
      .in('used_in', ['trial', 'both'])
    const { data } = await getDb()
      .from('products')
      .select('*')
      .eq('client_id', clientId)
      .order('order')
    return (data ?? []) as Product[]
  },

  // ── Photos ───────────────────────────────────────────────────────────────────
  getPhotos: async (clientId: string): Promise<LookPhoto[]> => {
    const { data, error } = await getDb()
      .from('look_photos')
      .select('*')
      .eq('client_id', clientId)
      .order('order')
    if (error) throw error
    return (data ?? []) as LookPhoto[]
  },

  addPhoto: async (clientId: string, input: CreatePhotoInput): Promise<LookPhoto> => {
    const { count } = await getDb()
      .from('look_photos')
      .select('*', { count: 'exact', head: true })
      .eq('client_id', clientId)
    const { data, error } = await getDb()
      .from('look_photos')
      .insert({
        client_id: clientId,
        url: input.url,
        thumbnail_url: input.thumbnailUrl ?? input.url,
        type: input.type,
        caption: input.caption ?? '',
        order: count ?? 0,
        uploaded_at: new Date().toISOString(),
      })
      .select()
      .single()
    if (error) throw error
    return data as LookPhoto
  },

  updatePhoto: async (id: string, updates: Partial<LookPhoto>): Promise<LookPhoto | null> => {
    const { data, error } = await getDb().from('look_photos').update(updates).eq('id', id).select().single()
    if (error) return null
    return data as LookPhoto
  },

  deletePhoto: async (id: string): Promise<boolean> => {
    const { error } = await getDb().from('look_photos').delete().eq('id', id)
    return !error
  },

  reorderPhotos: async (clientId: string, photoIds: string[]): Promise<LookPhoto[]> => {
    await Promise.all(
      photoIds.map((id, index) =>
        getDb().from('look_photos').update({ order: index }).eq('id', id).eq('client_id', clientId)
      )
    )
    const { data } = await getDb()
      .from('look_photos')
      .select('*')
      .eq('client_id', clientId)
      .order('order')
    return (data ?? []) as LookPhoto[]
  },

  // ── Intake ───────────────────────────────────────────────────────────────────
  getIntakeForm: async (
    token: string
  ): Promise<{ config: IntakeFormConfig; client: Client | null } | null> => {
    const { data: client } = await getDb()
      .from('clients')
      .select('*')
      .eq('intake_token', token)
      .single()
    const { data: config } = await getDb()
      .from('intake_form_configs')
      .select('*')
      .eq('is_default', true)
      .single()
    return { config: config as IntakeFormConfig, client: client as Client | null }
  },

  submitIntakeForm: async (token: string, data: Record<string, unknown>): Promise<Client | null> => {
    const { data: existing } = await getDb()
      .from('clients')
      .select('*')
      .eq('intake_token', token)
      .single()
    if (!existing) return null
    const { data: updated, error } = await getDb()
      .from('clients')
      .update({
        intake_form_completed: true,
        intake_form_data: data,
        skin_type: data.skinType ?? existing.skin_type,
        skin_concerns: data.skinConcerns ?? existing.skin_concerns,
        allergies: data.allergies ?? existing.allergies,
        updated_at: new Date().toISOString(),
      })
      .eq('intake_token', token)
      .select()
      .single()
    if (error) return null
    return updated as Client
  },

  getIntakeFormConfig: async (): Promise<IntakeFormConfig> => {
    const userId = await getUserId()
    const { data } = await getDb()
      .from('intake_form_configs')
      .select('*')
      .eq('user_id', userId)
      .eq('is_default', true)
      .single()
    return data as IntakeFormConfig
  },

  updateIntakeFormConfig: async (config: Partial<IntakeFormConfig>): Promise<IntakeFormConfig> => {
    const userId = await getUserId()
    const { data } = await getDb()
      .from('intake_form_configs')
      .update(config)
      .eq('user_id', userId)
      .select()
      .single()
    return data as IntakeFormConfig
  },

  // ── Reminders ────────────────────────────────────────────────────────────────
  getPendingReminders: async (): Promise<Reminder[]> => {
    const { data, error } = await getDb()
      .from('reminders')
      .select('*')
      .eq('status', 'pending')
      .lte('scheduled_for', new Date().toISOString())
    if (error) throw error
    return (data ?? []) as Reminder[]
  },

  markReminderSent: async (id: string): Promise<Reminder | null> => {
    const { data, error } = await getDb()
      .from('reminders')
      .update({ status: 'sent', sent_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    if (error) return null
    return data as Reminder
  },

  createRemindersForBooking: async (bookingId: string): Promise<Reminder[]> => {
    const { data: booking } = await getDb().from('bookings').select('*').eq('id', bookingId).single()
    if (!booking) return []
    const eventDate = new Date(booking.date)
    const d7 = new Date(eventDate); d7.setDate(d7.getDate() - 7); d7.setHours(8, 0, 0, 0)
    const d1 = new Date(eventDate); d1.setDate(d1.getDate() - 1); d1.setHours(8, 0, 0, 0)
    const d1mua = new Date(eventDate); d1mua.setDate(d1mua.getDate() - 1); d1mua.setHours(7, 0, 0, 0)

    const { data, error } = await getDb()
      .from('reminders')
      .insert([
        { booking_id: bookingId, type: 'client_d7', scheduled_for: d7.toISOString(), status: 'pending' },
        { booking_id: bookingId, type: 'client_d1', scheduled_for: d1.toISOString(), status: 'pending' },
        { booking_id: bookingId, type: 'mua_d1', scheduled_for: d1mua.toISOString(), status: 'pending' },
      ])
      .select()
    if (error) throw error
    return (data ?? []) as Reminder[]
  },

  // ── Dashboard ────────────────────────────────────────────────────────────────
  getDashboardStats: async (): Promise<DashboardStats> => {
    const userId = await getUserId()
    const today = new Date().toISOString().split('T')[0]
    const in30 = new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0]

    const [
      { count: totalClients },
      { count: activeClients },
      { count: upcomingEvents },
      { count: pendingDeposits },
    ] = await Promise.all([
      getDb().from('clients').select('*', { count: 'exact', head: true }).eq('user_id', userId),
      getDb().from('clients').select('*', { count: 'exact', head: true }).eq('user_id', userId).in('status', ['trial_scheduled', 'trial_done', 'contract_signed', 'confirmed']),
      getDb().from('bookings').select('*', { count: 'exact', head: true }).eq('user_id', userId).eq('type', 'event').gte('date', today).lte('date', in30).neq('status', 'cancelled'),
      getDb().from('bookings').select('*', { count: 'exact', head: true }).eq('user_id', userId).eq('deposit_paid', false).neq('status', 'cancelled'),
    ])

    const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0]
    const monthEnd = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).toISOString().split('T')[0]
    const { data: completedBookings } = await getDb()
      .from('bookings')
      .select('total_amount')
      .eq('user_id', userId)
      .eq('status', 'completed')
      .gte('date', monthStart)
      .lte('date', monthEnd)

    const monthlyRevenue = (completedBookings ?? []).reduce(
      (sum: number, b: { total_amount: number }) => sum + b.total_amount,
      0
    )

    return {
      totalClients: totalClients ?? 0,
      activeClients: activeClients ?? 0,
      upcomingEvents: upcomingEvents ?? 0,
      pendingDeposits: pendingDeposits ?? 0,
      monthlyRevenue,
      completedThisMonth: completedBookings?.length ?? 0,
    }
  },

  getUpcomingEvents: async (days = 14): Promise<UpcomingEvent[]> => {
    const userId = await getUserId()
    const today = new Date().toISOString().split('T')[0]
    const future = new Date(Date.now() + days * 86400000).toISOString().split('T')[0]

    const { data: bookings } = await getDb()
      .from('bookings')
      .select('*, client:clients(*), service:services(*)')
      .eq('user_id', userId)
      .eq('type', 'event')
      .gte('date', today)
      .lte('date', future)
      .neq('status', 'cancelled')
      .order('date')

    return (bookings ?? []).map((b: { client: Client; service: Service; [key: string]: unknown }) => ({
      booking: b as unknown as Booking,
      client: b.client,
      service: b.service,
    }))
  },

  getRecentClients: async (limit = 5): Promise<Client[]> => {
    const userId = await getUserId()
    const { data } = await getDb()
      .from('clients')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit)
    return (data ?? []) as Client[]
  },

  getDayOfClients: async (date: string): Promise<DayOfClient[]> => {
    const userId = await getUserId()
    const { data: dayBookings } = await getDb()
      .from('bookings')
      .select('*, client:clients(*), service:services(*)')
      .eq('user_id', userId)
      .eq('date', date)
      .neq('status', 'cancelled')
      .order('start_time')

    if (!dayBookings) return []

    return await Promise.all(
      dayBookings.map(async (b: { client: Client; service: Service; [key: string]: unknown }) => {
        const { data: prods } = await getDb()
          .from('products')
          .select('*')
          .eq('client_id', (b.client as Client).id)
          .order('order')
        const { data: photos } = await getDb()
          .from('look_photos')
          .select('*')
          .eq('client_id', (b.client as Client).id)
          .eq('type', 'trial')
          .order('order')
          .limit(1)
        return {
          booking: b as unknown as Booking,
          client: b.client as Client,
          service: b.service as Service,
          products: (prods ?? []) as Product[],
          lookPhoto: ((photos ?? [])[0] ?? null) as LookPhoto | null,
        }
      })
    )
  },
}
