import { mockDb } from './db.mock'
import { realDb } from './db.real'

const isMock = process.env.NEXT_PUBLIC_MOCK_SERVICES === 'true'
const db = isMock ? mockDb : realDb

// ── User ───────────────────────────────────────────────────────────────────────
export const getCurrentUser = db.getCurrentUser
export const updateUser = db.updateUser
export const updateUserSettings = db.updateUserSettings

// ── Services ──────────────────────────────────────────────────────────────────
export const getServices = db.getServices
export const getService = db.getService
export const createService = db.createService
export const updateService = db.updateService
export const deleteService = db.deleteService

// ── Clients ───────────────────────────────────────────────────────────────────
export const getClients = db.getClients
export const getClient = db.getClient
export const createClient = db.createClient
export const updateClient = db.updateClient
export const updateClientStatus = db.updateClientStatus
export const deleteClient = db.deleteClient
export const getClientsByDate = db.getClientsByDate
export const searchClients = db.searchClients

// ── Bookings ──────────────────────────────────────────────────────────────────
export const getBookings = db.getBookings
export const getBooking = db.getBooking
export const createBooking = db.createBooking
export const updateBooking = db.updateBooking
export const getBookingsByDate = db.getBookingsByDate
export const getAvailableSlots = db.getAvailableSlots
export const linkTrialToEvent = db.linkTrialToEvent

// ── Contracts ─────────────────────────────────────────────────────────────────
export const getContract = db.getContract
export const getContractById = db.getContractById
export const createContract = db.createContract
export const signContract = db.signContract

// ── Products ──────────────────────────────────────────────────────────────────
export const getProducts = db.getProducts
export const addProduct = db.addProduct
export const updateProduct = db.updateProduct
export const deleteProduct = db.deleteProduct
export const reorderProducts = db.reorderProducts
export const copyProductsToEvent = db.copyProductsToEvent

// ── Photos ────────────────────────────────────────────────────────────────────
export const getPhotos = db.getPhotos
export const addPhoto = db.addPhoto
export const updatePhoto = db.updatePhoto
export const deletePhoto = db.deletePhoto
export const reorderPhotos = db.reorderPhotos

// ── Intake ────────────────────────────────────────────────────────────────────
export const getIntakeForm = db.getIntakeForm
export const submitIntakeForm = db.submitIntakeForm
export const getIntakeFormConfig = db.getIntakeFormConfig
export const updateIntakeFormConfig = db.updateIntakeFormConfig

// ── Reminders ─────────────────────────────────────────────────────────────────
export const getPendingReminders = db.getPendingReminders
export const markReminderSent = db.markReminderSent
export const createRemindersForBooking = db.createRemindersForBooking

// ── Dashboard ─────────────────────────────────────────────────────────────────
export const getDashboardStats = db.getDashboardStats
export const getUpcomingEvents = db.getUpcomingEvents
export const getRecentClients = db.getRecentClients
export const getDayOfClients = db.getDayOfClients
