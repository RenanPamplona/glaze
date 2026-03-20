export const CLIENT_STATUSES = {
  contacted: { label: "Contacted", color: "info" },
  trial_scheduled: { label: "Trial Scheduled", color: "warning" },
  trial_done: { label: "Trial Done", color: "accent" },
  contract_signed: { label: "Contract Signed", color: "primary" },
  confirmed: { label: "Confirmed", color: "success" },
  completed: { label: "Completed", color: "muted" },
} as const;

export type ClientStatus = keyof typeof CLIENT_STATUSES;

export const CLIENT_STATUS_ORDER: ClientStatus[] = [
  "contacted",
  "trial_scheduled",
  "trial_done",
  "contract_signed",
  "confirmed",
  "completed",
];

export const SKIN_TYPES = {
  dry: "Dry",
  oily: "Oily",
  combination: "Combination",
  normal: "Normal",
  sensitive: "Sensitive",
} as const;

export type SkinType = keyof typeof SKIN_TYPES;

export const SKIN_CONCERNS = [
  "Acne",
  "Rosacea",
  "Hyperpigmentation",
  "Fine lines",
  "Dark circles",
  "Eczema",
  "Large pores",
  "Dryness",
  "Texture",
  "Scarring",
] as const;

export const PRODUCT_CATEGORIES = {
  foundation: "Foundation",
  primer: "Primer",
  blush: "Blush",
  lip: "Lip",
  eye: "Eye",
  brow: "Brow",
  setting: "Setting",
  other: "Other",
} as const;

export type ProductCategory = keyof typeof PRODUCT_CATEGORIES;

export const EVENT_TYPES = {
  wedding: "Wedding",
  prom: "Prom",
  editorial: "Editorial",
  event: "Special Event",
  other: "Other",
} as const;

export type EventType = keyof typeof EVENT_TYPES;

export const SERVICE_CATEGORIES = {
  bridal: "Bridal",
  editorial: "Editorial",
  prom: "Prom",
  special_event: "Special Event",
  other: "Other",
} as const;

export type ServiceCategory = keyof typeof SERVICE_CATEGORIES;

export const BOOKING_STATUSES = {
  pending: "Pending",
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
} as const;

export type BookingStatus = keyof typeof BOOKING_STATUSES;

export const PHOTO_TYPES = {
  reference: "Reference",
  trial: "Trial",
  day_of: "Day-of",
} as const;

export type PhotoType = keyof typeof PHOTO_TYPES;

export const PRODUCT_USAGE = {
  trial: "Trial",
  event: "Event",
  both: "Both",
} as const;

export type ProductUsage = keyof typeof PRODUCT_USAGE;

export const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" as const },
  { label: "Clients", href: "/clients", icon: "Users" as const },
  { label: "Calendar", href: "/calendar", icon: "CalendarDays" as const },
  { label: "Day-of", href: "/day-of", icon: "Sparkles" as const },
] as const;

export const NAV_BOTTOM_ITEMS = [
  { label: "Settings", href: "/settings", icon: "Settings" as const },
] as const;
