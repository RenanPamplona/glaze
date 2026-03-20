// ─── Enums / Union Types ─────────────────────────────────────────────────────

export type ClientStatus =
  | 'contacted'
  | 'trial_scheduled'
  | 'trial_done'
  | 'contract_signed'
  | 'confirmed'
  | 'completed'

export type SkinType = 'dry' | 'oily' | 'combination' | 'normal' | 'sensitive'

export type EventType = 'wedding' | 'prom' | 'editorial' | 'event' | 'other'

export type ProductCategory =
  | 'foundation'
  | 'primer'
  | 'blush'
  | 'lip'
  | 'eye'
  | 'brow'
  | 'setting'
  | 'other'

export type ProductUsage = 'trial' | 'event' | 'both'

export type PhotoType = 'reference' | 'trial' | 'day_of'

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled'

export type BookingType = 'trial' | 'event'

export type ReminderType = 'client_d7' | 'client_d1' | 'mua_d1'

export type ReminderStatus = 'pending' | 'sent' | 'failed'

export type UserPlan = 'free' | 'pro'

export type ServiceCategory =
  | 'bridal'
  | 'editorial'
  | 'prom'
  | 'special_event'
  | 'other'

// ─── Entities ─────────────────────────────────────────────────────────────────

export interface UserSettings {
  timezone: string
  currency: string
  cancellationPolicy: string
  defaultDepositPercent: number
}

export interface User {
  id: string
  clerkId: string
  name: string
  email: string
  businessName: string
  bio: string
  profileSlug: string
  avatarUrl: string | null
  plan: UserPlan
  stripeCustomerId: string | null
  stripeSubscriptionId: string | null
  settings: UserSettings
  createdAt: string
  updatedAt: string
}

export interface Service {
  id: string
  userId: string
  name: string
  description: string
  duration: number // minutes
  price: number
  depositAmount: number
  isActive: boolean
  category: ServiceCategory
}

export interface Client {
  id: string
  userId: string
  firstName: string
  lastName: string
  email: string
  phone: string
  eventDate: string // ISO date string
  eventType: EventType
  venue: string
  eventTime: string
  status: ClientStatus
  skinType: SkinType | null
  skinConcerns: string[]
  allergies: string
  notes: string
  howFound: string
  intakeFormCompleted: boolean
  intakeFormData: Record<string, unknown> | null
  intakeToken: string | null
  createdAt: string
  updatedAt: string
}

export interface Product {
  id: string
  clientId: string
  category: ProductCategory
  brand: string
  productName: string
  shade: string
  notes: string
  usedIn: ProductUsage
  order: number
}

export interface LookPhoto {
  id: string
  clientId: string
  url: string
  thumbnailUrl: string
  type: PhotoType
  caption: string
  order: number
  uploadedAt: string
}

export interface Booking {
  id: string
  userId: string
  clientId: string
  serviceId: string
  date: string // ISO date string
  startTime: string // HH:MM
  endTime: string // HH:MM
  type: BookingType
  linkedBookingId: string | null
  status: BookingStatus
  depositAmount: number
  depositPaid: boolean
  stripePaymentIntentId: string | null
  totalAmount: number
  balancePaid: boolean
  createdAt: string
}

export interface Contract {
  id: string
  userId: string
  clientId: string
  bookingId: string
  content: string
  signedByClient: boolean
  clientSignatureName: string | null
  signedAt: string | null
  pdfUrl: string | null
  createdAt: string
}

export interface IntakeFormField {
  id: string
  type: 'text' | 'select' | 'multiselect' | 'textarea' | 'radio'
  label: string
  placeholder?: string
  required: boolean
  options?: string[]
}

export interface IntakeFormConfig {
  id: string
  userId: string
  fields: IntakeFormField[]
  isDefault: boolean
}

export interface Reminder {
  id: string
  bookingId: string
  type: ReminderType
  scheduledFor: string // ISO datetime
  sentAt: string | null
  status: ReminderStatus
}

// ─── Dashboard / Derived Types ────────────────────────────────────────────────

export interface DashboardStats {
  totalClients: number
  activeClients: number
  upcomingEvents: number
  pendingDeposits: number
  monthlyRevenue: number
  completedThisMonth: number
}

export interface UpcomingEvent {
  booking: Booking
  client: Client
  service: Service
}

export interface DayOfClient {
  client: Client
  booking: Booking
  service: Service
  products: Product[]
  lookPhoto: LookPhoto | null
}

// ─── API Request/Response Types ───────────────────────────────────────────────

export interface CreateClientInput {
  firstName: string
  lastName: string
  email: string
  phone?: string
  eventDate: string
  eventType: EventType
  venue?: string
  eventTime?: string
  howFound?: string
  notes?: string
}

export interface UpdateClientInput extends Partial<CreateClientInput> {
  status?: ClientStatus
  skinType?: SkinType | null
  skinConcerns?: string[]
  allergies?: string
  intakeFormCompleted?: boolean
  intakeFormData?: Record<string, unknown> | null
}

export interface CreateServiceInput {
  name: string
  description?: string
  duration: number
  price: number
  depositAmount: number
  category: ServiceCategory
  isActive?: boolean
}

export interface CreateBookingInput {
  clientId: string
  serviceId: string
  date: string
  startTime: string
  type: BookingType
}

export interface CreateProductInput {
  category: ProductCategory
  brand: string
  productName: string
  shade?: string
  notes?: string
  usedIn: ProductUsage
}

export interface CreatePhotoInput {
  url: string
  thumbnailUrl?: string
  type: PhotoType
  caption?: string
}

export interface TimeSlot {
  startTime: string
  endTime: string
  available: boolean
}
