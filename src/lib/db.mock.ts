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

// ─── Utilities ────────────────────────────────────────────────────────────────

let idCounter = 1000
function nextId(): string {
  return `id_${++idCounter}`
}

function isoDate(daysFromNow: number): string {
  const d = new Date('2026-03-19T00:00:00.000Z')
  d.setDate(d.getDate() + daysFromNow)
  return d.toISOString().split('T')[0]
}

// ─── Seed Data ────────────────────────────────────────────────────────────────

const DEMO_USER_ID = 'user_demo'

// ── Services ──────────────────────────────────────────────────────────────────

const services: Service[] = [
  {
    id: 'svc_1',
    userId: DEMO_USER_ID,
    name: 'Bridal Glam',
    description: 'Full glam for the big day. Includes airbrush, lashes, and touch-up kit.',
    duration: 120,
    price: 450,
    depositAmount: 150,
    isActive: true,
    category: 'bridal',
  },
  {
    id: 'svc_2',
    userId: DEMO_USER_ID,
    name: 'Bridal Trial',
    description: 'Test run of your wedding day look. Fully customizable.',
    duration: 90,
    price: 150,
    depositAmount: 50,
    isActive: true,
    category: 'bridal',
  },
  {
    id: 'svc_3',
    userId: DEMO_USER_ID,
    name: 'Bridesmaid Makeup',
    description: 'Fresh, coordinated looks for the entire bridal party.',
    duration: 60,
    price: 120,
    depositAmount: 40,
    isActive: true,
    category: 'bridal',
  },
  {
    id: 'svc_4',
    userId: DEMO_USER_ID,
    name: 'Special Event Glam',
    description: 'Polished, camera-ready look for galas, anniversary dinners, and more.',
    duration: 90,
    price: 200,
    depositAmount: 75,
    isActive: true,
    category: 'special_event',
  },
  {
    id: 'svc_5',
    userId: DEMO_USER_ID,
    name: 'Editorial / Photoshoot',
    description: 'High-fashion or natural editorial looks for print, digital, and campaigns.',
    duration: 120,
    price: 350,
    depositAmount: 100,
    isActive: true,
    category: 'editorial',
  },
]

// ── Clients ───────────────────────────────────────────────────────────────────

const clients: Client[] = [
  // ── CONTACTED (3) ──────────────────────────────────────────────────────────
  {
    id: 'cli_01',
    userId: DEMO_USER_ID,
    firstName: 'Mia',
    lastName: 'Thompson',
    email: 'mia.thompson@email.com',
    phone: '(310) 555-0192',
    eventDate: isoDate(52),
    eventType: 'wedding',
    venue: 'The Beverly Wilshire Hotel, Beverly Hills',
    eventTime: '14:00',
    status: 'contacted',
    skinType: null,
    skinConcerns: [],
    allergies: '',
    notes: 'Found me via Instagram. Wants a soft glam look. Budget TBD.',
    howFound: 'Instagram (@sophiariveraartistry)',
    intakeFormCompleted: false,
    intakeFormData: null,
    intakeToken: generateToken(),
    createdAt: '2026-03-10T14:30:00.000Z',
    updatedAt: '2026-03-10T14:30:00.000Z',
  },
  {
    id: 'cli_02',
    userId: DEMO_USER_ID,
    firstName: 'Destiny',
    lastName: 'Okafor',
    email: 'destiny.okafor@gmail.com',
    phone: '(424) 555-0743',
    eventDate: isoDate(65),
    eventType: 'wedding',
    venue: 'Rancho Las Lomas, Silverado',
    eventTime: '11:00',
    status: 'contacted',
    skinType: null,
    skinConcerns: [],
    allergies: '',
    notes: 'Referred by Ashley Chen. Looking for a natural bridal look.',
    howFound: 'Friend referral (Ashley Chen)',
    intakeFormCompleted: false,
    intakeFormData: null,
    intakeToken: generateToken(),
    createdAt: '2026-03-14T09:15:00.000Z',
    updatedAt: '2026-03-14T09:15:00.000Z',
  },
  {
    id: 'cli_03',
    userId: DEMO_USER_ID,
    firstName: 'Jordan',
    lastName: 'Park',
    email: 'jordan.park@outlook.com',
    phone: '(818) 555-0284',
    eventDate: isoDate(78),
    eventType: 'event',
    venue: 'Hammer Museum, Westwood',
    eventTime: '19:00',
    status: 'contacted',
    skinType: null,
    skinConcerns: [],
    allergies: '',
    notes: 'Corporate gala. Wants something elegant and editorial.',
    howFound: 'Google Search',
    intakeFormCompleted: false,
    intakeFormData: null,
    intakeToken: generateToken(),
    createdAt: '2026-03-17T16:45:00.000Z',
    updatedAt: '2026-03-17T16:45:00.000Z',
  },

  // ── TRIAL SCHEDULED (2) ────────────────────────────────────────────────────
  {
    id: 'cli_04',
    userId: DEMO_USER_ID,
    firstName: 'Brianna',
    lastName: 'Washington',
    email: 'brianna.washington@icloud.com',
    phone: '(213) 555-0819',
    eventDate: isoDate(42),
    eventType: 'wedding',
    venue: 'Vibiana, Downtown LA',
    eventTime: '15:00',
    status: 'trial_scheduled',
    skinType: 'oily',
    skinConcerns: ['large pores', 'oily t-zone'],
    allergies: '',
    notes: 'Loves bold eyes but wants natural skin. Very particular about foundation shade match.',
    howFound: 'Instagram (@sophiariveraartistry)',
    intakeFormCompleted: true,
    intakeFormData: {
      currentFoundation: 'NARS Natural Radiant',
      skinRoutine: 'Cleanser, toner, moisturizer, SPF 50',
      inspirations: 'Hailey Bieber, Beyoncé Oscars 2023',
      dietaryRestrictions: 'None',
    },
    intakeToken: generateToken(),
    createdAt: '2026-02-20T11:00:00.000Z',
    updatedAt: '2026-03-10T11:00:00.000Z',
  },
  {
    id: 'cli_05',
    userId: DEMO_USER_ID,
    firstName: 'Sofia',
    lastName: 'Hernandez',
    email: 'sofia.hernandez@gmail.com',
    phone: '(626) 555-0377',
    eventDate: isoDate(35),
    eventType: 'wedding',
    venue: 'Greystone Mansion, Beverly Hills',
    eventTime: '10:30',
    status: 'trial_scheduled',
    skinType: 'dry',
    skinConcerns: ['fine lines', 'dryness'],
    allergies: 'Fragrance — breaks out with scented products',
    notes: 'Wants dewy, glowy skin. Prefers lighter coverage that looks like skin.',
    howFound: 'The Knot profile',
    intakeFormCompleted: true,
    intakeFormData: {
      currentFoundation: 'Charlotte Tilbury Flawless Filter',
      skinRoutine: 'Cleanser, Vitamin C serum, hyaluronic acid, heavy cream, SPF',
      inspirations: 'Margot Robbie, Zendaya Oscars 2022',
      dietaryRestrictions: 'None',
    },
    intakeToken: generateToken(),
    createdAt: '2026-02-15T14:20:00.000Z',
    updatedAt: '2026-03-08T14:20:00.000Z',
  },

  // ── TRIAL DONE (3) ─────────────────────────────────────────────────────────
  {
    id: 'cli_06',
    userId: DEMO_USER_ID,
    firstName: 'Ashley',
    lastName: 'Chen',
    email: 'ashley.chen@gmail.com',
    phone: '(323) 555-0612',
    eventDate: isoDate(28),
    eventType: 'wedding',
    venue: 'Terranea Resort, Rancho Palos Verdes',
    eventTime: '13:00',
    status: 'trial_done',
    skinType: 'combination',
    skinConcerns: ['hyperpigmentation', 'acne'],
    allergies: '',
    notes: 'Trial went beautifully. Full glam with soft pink smokey eye. Bride cried happy tears. Wanted lashes slightly longer for the wedding day.',
    howFound: 'Instagram (@sophiariveraartistry)',
    intakeFormCompleted: true,
    intakeFormData: {
      currentFoundation: 'Fenty Beauty Pro Filt\'r Soft Matte 230',
      skinRoutine: 'Double cleanse, niacinamide serum, lightweight moisturizer, SPF 40',
      inspirations: 'Kim K Met Gala 2019, soft glam Pinterest board',
      dietaryRestrictions: 'None',
    },
    intakeToken: generateToken(),
    createdAt: '2026-01-30T10:00:00.000Z',
    updatedAt: '2026-03-05T10:00:00.000Z',
  },
  {
    id: 'cli_07',
    userId: DEMO_USER_ID,
    firstName: 'Naomi',
    lastName: 'Evans',
    email: 'naomi.evans@yahoo.com',
    phone: '(562) 555-0934',
    eventDate: isoDate(22),
    eventType: 'wedding',
    venue: 'Adamson House, Malibu',
    eventTime: '09:00',
    status: 'trial_done',
    skinType: 'sensitive',
    skinConcerns: ['rosacea', 'acne'],
    allergies: 'Shellfish extract (in some foundations) — must check formulas',
    notes: 'Needs hypoallergenic products only. Trial looked stunning — went for a romantic rose gold eye with peachy cheeks.',
    howFound: 'WeddingWire',
    intakeFormCompleted: true,
    intakeFormData: {
      currentFoundation: 'bareMinerals COMPLEXION RESCUE',
      skinRoutine: 'Gentle cleanser, calamine lotion, sensitive moisturizer, mineral SPF',
      inspirations: 'Grace Kelly, Florence Pugh',
      dietaryRestrictions: 'None',
    },
    intakeToken: generateToken(),
    createdAt: '2026-01-20T15:30:00.000Z',
    updatedAt: '2026-02-28T15:30:00.000Z',
  },
  {
    id: 'cli_08',
    userId: DEMO_USER_ID,
    firstName: 'Priya',
    lastName: 'Sharma',
    email: 'priya.sharma@gmail.com',
    phone: '(714) 555-0241',
    eventDate: isoDate(19),
    eventType: 'wedding',
    venue: 'Four Seasons Los Angeles at Beverly Hills',
    eventTime: '14:30',
    status: 'trial_done',
    skinType: 'normal',
    skinConcerns: ['dark circles', 'hyperpigmentation'],
    allergies: '',
    notes: 'South Asian wedding. Discussed mixing traditional bold eye with modern skin finish. Trial was a success — going brighter on the red eye shadow for the real day.',
    howFound: 'Desi Weddings LA Facebook group',
    intakeFormCompleted: true,
    intakeFormData: {
      currentFoundation: 'MAC Studio Fix Fluid NC42',
      skinRoutine: 'Cleanser, Vitamin C, eye cream, SPF 30',
      inspirations: 'Sonam Kapoor, Deepika Padukone Cannes look',
      dietaryRestrictions: 'None',
    },
    intakeToken: generateToken(),
    createdAt: '2026-01-25T12:00:00.000Z',
    updatedAt: '2026-03-01T12:00:00.000Z',
  },

  // ── CONTRACT SIGNED (2) ────────────────────────────────────────────────────
  {
    id: 'cli_09',
    userId: DEMO_USER_ID,
    firstName: 'Emma',
    lastName: 'Rodriguez',
    email: 'emma.rodriguez@icloud.com',
    phone: '(310) 555-0456',
    eventDate: isoDate(14),
    eventType: 'wedding',
    venue: 'Calamigos Ranch, Malibu',
    eventTime: '12:00',
    status: 'contract_signed',
    skinType: 'combination',
    skinConcerns: ['oily t-zone', 'acne'],
    allergies: '',
    notes: 'Boho glam with earthy tones. Contract signed and deposit received. Balance due 7 days before event.',
    howFound: 'Instagram (@sophiariveraartistry)',
    intakeFormCompleted: true,
    intakeFormData: {
      currentFoundation: 'ILIA Super Serum Skin Tint SF40 ST12',
      skinRoutine: 'Oil cleanser, glycolic toner, niacinamide, SPF 50',
      inspirations: 'Vanessa Hudgens Coachella, bohemian bridal Pinterest',
      dietaryRestrictions: 'Vegan — all products must be vegan',
    },
    intakeToken: generateToken(),
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-02-20T09:00:00.000Z',
  },
  {
    id: 'cli_10',
    userId: DEMO_USER_ID,
    firstName: 'Taylor',
    lastName: 'Mitchell',
    email: 'taylor.mitchell@gmail.com',
    phone: '(424) 555-0782',
    eventDate: isoDate(10),
    eventType: 'prom',
    venue: 'Hotel Bel-Air, Los Angeles',
    eventTime: '18:00',
    status: 'contract_signed',
    skinType: 'oily',
    skinConcerns: ['acne', 'large pores'],
    allergies: '',
    notes: 'Senior prom. Mom also booked for the evening. Wants full glam, heavy coverage for acne. Obsessed with Euphoria makeup references.',
    howFound: 'Mom\'s referral',
    intakeFormCompleted: true,
    intakeFormData: {
      currentFoundation: 'Estée Lauder Double Wear 3N1',
      skinRoutine: 'Salicylic cleanser, benzoyl peroxide, light moisturizer, SPF',
      inspirations: 'Euphoria Season 2, Zendaya\'s Valentino look',
      dietaryRestrictions: 'None',
    },
    intakeToken: generateToken(),
    createdAt: '2026-02-01T14:00:00.000Z',
    updatedAt: '2026-03-05T14:00:00.000Z',
  },

  // ── CONFIRMED (3) ──────────────────────────────────────────────────────────
  {
    id: 'cli_11',
    userId: DEMO_USER_ID,
    firstName: 'Jasmine',
    lastName: 'Williams',
    email: 'jasmine.williams@gmail.com',
    phone: '(213) 555-0127',
    eventDate: isoDate(7),
    eventType: 'wedding',
    venue: 'The Ebell of Los Angeles',
    eventTime: '11:00',
    status: 'confirmed',
    skinType: 'dry',
    skinConcerns: ['fine lines', 'dryness', 'dark circles'],
    allergies: '',
    notes: 'Everything confirmed. Classic Hollywood glam. She wants to look like old Hollywood for her retro-themed wedding.',
    howFound: 'The Knot',
    intakeFormCompleted: true,
    intakeFormData: {
      currentFoundation: 'Giorgio Armani Luminous Silk 5',
      skinRoutine: 'Cleansing oil, retinol, peptide serum, heavy cream, SPF 30',
      inspirations: 'Audrey Hepburn, Grace Kelly, Marilyn Monroe',
      dietaryRestrictions: 'None',
    },
    intakeToken: generateToken(),
    createdAt: '2025-12-15T10:00:00.000Z',
    updatedAt: '2026-03-10T10:00:00.000Z',
  },
  {
    id: 'cli_12',
    userId: DEMO_USER_ID,
    firstName: 'Camille',
    lastName: 'Dupont',
    email: 'camille.dupont@gmail.com',
    phone: '(310) 555-0893',
    eventDate: isoDate(5),
    eventType: 'editorial',
    venue: 'Milk Studios, Hollywood',
    eventTime: '08:00',
    status: 'confirmed',
    skinType: 'normal',
    skinConcerns: ['texture'],
    allergies: '',
    notes: 'Fashion editorial for Vogue.com. High fashion editorial look — skin as canvas, bold monochromatic moment.',
    howFound: 'Photographer referral (James Whitfield)',
    intakeFormCompleted: true,
    intakeFormData: {
      currentFoundation: 'La Mer The Luminous Lifting Cushion',
      skinRoutine: 'La Mer cleanser, essence, moisturizing cream',
      inspirations: 'Margiela SS23, Pat McGrath editorial 2025',
      dietaryRestrictions: 'None',
    },
    intakeToken: generateToken(),
    createdAt: '2026-01-05T16:00:00.000Z',
    updatedAt: '2026-02-28T16:00:00.000Z',
  },
  {
    id: 'cli_13',
    userId: DEMO_USER_ID,
    firstName: 'Lauren',
    lastName: 'Brooks',
    email: 'lauren.brooks@icloud.com',
    phone: '(818) 555-0554',
    eventDate: isoDate(1),
    eventType: 'wedding',
    venue: 'Parker Palm Springs',
    eventTime: '13:00',
    status: 'confirmed',
    skinType: 'combination',
    skinConcerns: ['rosacea', 'sensitive'],
    allergies: 'Bismuth oxychloride (in some setting powders) — must avoid',
    notes: 'All confirmed. Wants a romantic outdoor-friendly look. Checked all products for allergens.',
    howFound: 'WeddingWire',
    intakeFormCompleted: true,
    intakeFormData: {
      currentFoundation: 'It Cosmetics Your Skin But Better CC+ SPF 50+',
      skinRoutine: 'Gentle cleanser, green tea serum, mineral sunscreen',
      inspirations: 'Julia Roberts bridal, ethereal garden party',
      dietaryRestrictions: 'None',
    },
    intakeToken: generateToken(),
    createdAt: '2025-11-20T09:00:00.000Z',
    updatedAt: '2026-03-15T09:00:00.000Z',
  },

  // ── COMPLETED (2 older + 1 recent) ────────────────────────────────────────
  {
    id: 'cli_14',
    userId: DEMO_USER_ID,
    firstName: 'Isabelle',
    lastName: 'Fontaine',
    email: 'isabelle.fontaine@gmail.com',
    phone: '(323) 555-0661',
    eventDate: isoDate(-21),
    eventType: 'wedding',
    venue: 'Chateau Marmont, Hollywood',
    eventTime: '14:00',
    status: 'completed',
    skinType: 'normal',
    skinConcerns: [],
    allergies: '',
    notes: 'Spectacular day. Bride was glowing. Look held for 12 hours. Left a 5-star review on The Knot.',
    howFound: 'The Knot',
    intakeFormCompleted: true,
    intakeFormData: {
      currentFoundation: 'Bobbi Brown Skin Longwear Weightless N-032',
      skinRoutine: 'Cleanser, hyaluronic acid, SPF 50',
      inspirations: 'Romantic Parisian wedding',
      dietaryRestrictions: 'None',
    },
    intakeToken: generateToken(),
    createdAt: '2025-12-01T08:00:00.000Z',
    updatedAt: '2026-02-27T08:00:00.000Z',
  },
  {
    id: 'cli_15',
    userId: DEMO_USER_ID,
    firstName: 'Rachel',
    lastName: 'Kim',
    email: 'rachel.kim@gmail.com',
    phone: '(310) 555-0339',
    eventDate: isoDate(-35),
    eventType: 'prom',
    venue: 'SLS Hotel Beverly Hills',
    eventTime: '17:00',
    status: 'completed',
    skinType: 'oily',
    skinConcerns: ['acne', 'large pores'],
    allergies: '',
    notes: 'Perfect glam for prom. Products stayed all night according to follow-up text from mom.',
    howFound: 'Mom\'s referral',
    intakeFormCompleted: true,
    intakeFormData: {
      currentFoundation: 'Maybelline Fit Me Matte 110',
      skinRoutine: 'CeraVe foaming cleanser, benzoyl peroxide, Oil-free moisturizer',
      inspirations: 'Euphoria, Ariana Grande',
      dietaryRestrictions: 'None',
    },
    intakeToken: generateToken(),
    createdAt: '2025-12-20T10:00:00.000Z',
    updatedAt: '2026-02-13T10:00:00.000Z',
  },
  // Completed yesterday (for day-of dashboard demo)
  {
    id: 'cli_16',
    userId: DEMO_USER_ID,
    firstName: 'Valentina',
    lastName: 'Cruz',
    email: 'valentina.cruz@icloud.com',
    phone: '(714) 555-0918',
    eventDate: isoDate(-1), // yesterday
    eventType: 'wedding',
    venue: 'The Ritz-Carlton, Marina del Rey',
    eventTime: '10:00',
    status: 'completed',
    skinType: 'dry',
    skinConcerns: ['fine lines', 'dryness'],
    allergies: '',
    notes: 'Beautiful coastal wedding. Bride wanted sun-kissed and luminous. Everything flawless — 6 people in bridal party.',
    howFound: 'Instagram (@sophiariveraartistry)',
    intakeFormCompleted: true,
    intakeFormData: {
      currentFoundation: 'NARS Sheer Glow Barcelona',
      skinRoutine: 'Cleanser, facial oil, rich moisturizer, SPF 30',
      inspirations: 'Beach bridal, Pamela Anderson minimal makeup',
      dietaryRestrictions: 'None',
    },
    intakeToken: generateToken(),
    createdAt: '2025-11-15T09:00:00.000Z',
    updatedAt: '2026-03-18T09:00:00.000Z',
  },
]

// ── Products ──────────────────────────────────────────────────────────────────

const products: Product[] = [
  // Ashley Chen (cli_06) - trial_done
  { id: 'prod_01', clientId: 'cli_06', category: 'primer', brand: 'Tatcha', productName: 'Silk Canvas Protective Primer', shade: '', notes: 'Apply after skincare, before foundation', usedIn: 'both', order: 0 },
  { id: 'prod_02', clientId: 'cli_06', category: 'foundation', brand: 'Fenty Beauty', productName: 'Pro Filt\'r Soft Matte', shade: '230', notes: 'Build coverage on chin and forehead', usedIn: 'both', order: 1 },
  { id: 'prod_03', clientId: 'cli_06', category: 'blush', brand: 'NARS', productName: 'Blush', shade: 'Orgasm', notes: 'Dust on apples and temple for warmth', usedIn: 'both', order: 2 },
  { id: 'prod_04', clientId: 'cli_06', category: 'eye', brand: 'Charlotte Tilbury', productName: 'Luxury Palette', shade: 'The Golden Goddess', notes: 'Champagne lid, bronze outer V, pink highlight', usedIn: 'both', order: 3 },
  { id: 'prod_05', clientId: 'cli_06', category: 'lip', brand: 'MAC', productName: 'Lipstick', shade: 'Velvet Teddy', notes: 'Client loved this on trial — going darker for event (add Whirl on outer edges)', usedIn: 'trial', order: 4 },
  { id: 'prod_06', clientId: 'cli_06', category: 'setting', brand: 'Laura Mercier', productName: 'Translucent Loose Powder', shade: 'Classic', notes: 'Bake under eyes, light dust overall', usedIn: 'both', order: 5 },

  // Naomi Evans (cli_07) - trial_done
  { id: 'prod_07', clientId: 'cli_07', category: 'primer', brand: 'Smashbox', productName: 'Photo Finish Foundation Primer Sensitive', shade: '', notes: 'Hypoallergenic — confirmed safe for rosacea', usedIn: 'both', order: 0 },
  { id: 'prod_08', clientId: 'cli_07', category: 'foundation', brand: 'bareMinerals', productName: 'COMPLEXION RESCUE Tinted Hydrating Gel Cream', shade: 'Opal 01', notes: 'Light coverage, buildable. Second layer under eyes only', usedIn: 'both', order: 1 },
  { id: 'prod_09', clientId: 'cli_07', category: 'blush', brand: 'Rare Beauty', productName: 'Soft Pinch Liquid Blush', shade: 'Joy', notes: 'Tiny amount — blend quickly, very pigmented', usedIn: 'both', order: 2 },
  { id: 'prod_10', clientId: 'cli_07', category: 'eye', brand: 'Pat McGrath', productName: 'Mothership VI Palette', shade: 'Midnight Sun', notes: 'Rose gold shimmer lid, soft mauve lower lash line', usedIn: 'both', order: 3 },
  { id: 'prod_11', clientId: 'cli_07', category: 'lip', brand: 'Charlotte Tilbury', productName: 'Matte Revolution Lipstick', shade: 'Pinkgasm', notes: 'Perfect rose tone for her complexion', usedIn: 'both', order: 4 },

  // Priya Sharma (cli_08) - trial_done
  { id: 'prod_12', clientId: 'cli_08', category: 'primer', brand: 'Make Up For Ever', productName: 'Step 1 Skin Equalizer Primer', shade: 'Smoothing', notes: 'Focus on forehead and nose', usedIn: 'both', order: 0 },
  { id: 'prod_13', clientId: 'cli_08', category: 'foundation', brand: 'MAC', productName: 'Studio Fix Fluid SPF 15', shade: 'NC42', notes: 'Full coverage, long-wear formula — will not budge', usedIn: 'both', order: 1 },
  { id: 'prod_14', clientId: 'cli_08', category: 'eye', brand: 'Huda Beauty', productName: 'Rose Gold Remastered Palette', shade: 'Rose Gold', notes: 'Bold red on lid, rose gold crease, inner corner highlight', usedIn: 'both', order: 2 },
  { id: 'prod_15', clientId: 'cli_08', category: 'blush', brand: 'NARS', productName: 'Powder Blush', shade: 'Deep Throat', notes: 'Contour cheeks subtly, bright flush for day-of', usedIn: 'both', order: 3 },
  { id: 'prod_16', clientId: 'cli_08', category: 'lip', brand: 'MAC', productName: 'Lipstick', shade: 'Ruby Woo', notes: 'Classic red requested for the actual day', usedIn: 'event', order: 4 },
  { id: 'prod_17', clientId: 'cli_08', category: 'setting', brand: 'Urban Decay', productName: 'All Nighter Setting Spray', shade: '', notes: 'Must finish with this — she dances a lot', usedIn: 'both', order: 5 },

  // Emma Rodriguez (cli_09) - contract_signed
  { id: 'prod_18', clientId: 'cli_09', category: 'primer', brand: 'ILIA', productName: 'Prep & Glow Tonic', shade: '', notes: 'Apply as skin prep 30min before makeup', usedIn: 'both', order: 0 },
  { id: 'prod_19', clientId: 'cli_09', category: 'foundation', brand: 'ILIA', productName: 'Super Serum Skin Tint SPF 40', shade: 'ST12 Anzio', notes: 'Vegan-confirmed formula. Layer with Dew Works for glow', usedIn: 'both', order: 1 },
  { id: 'prod_20', clientId: 'cli_09', category: 'blush', brand: 'RMS Beauty', productName: 'Luminizer', shade: 'Living Luminizer', notes: 'Apply to cheekbones and inner corner for boho glow', usedIn: 'both', order: 2 },
  { id: 'prod_21', clientId: 'cli_09', category: 'eye', brand: 'Natasha Denona', productName: 'Bronze Palette', shade: 'Bronze', notes: 'Earthy tones — terracotta, bronze, gold', usedIn: 'both', order: 3 },
  { id: 'prod_22', clientId: 'cli_09', category: 'lip', brand: 'ILIA', productName: 'Balmy Gloss Tinted Lip Oil', shade: 'Midnight Train', notes: 'Vegan + glossy finish she loves', usedIn: 'both', order: 4 },

  // Jasmine Williams (cli_11) - confirmed
  { id: 'prod_23', clientId: 'cli_11', category: 'primer', brand: 'Giorgio Armani', productName: 'Luminous Silk Primer', shade: '', notes: 'Essential for the luminous skin finish', usedIn: 'both', order: 0 },
  { id: 'prod_24', clientId: 'cli_11', category: 'foundation', brand: 'Giorgio Armani', productName: 'Luminous Silk Foundation', shade: '5', notes: 'Her shade match — perfect undertone. Medium buildable.', usedIn: 'both', order: 1 },
  { id: 'prod_25', clientId: 'cli_11', category: 'eye', brand: 'Charlotte Tilbury', productName: 'Pillow Talk Palette', shade: 'Original', notes: 'Perfect old Hollywood look', usedIn: 'both', order: 2 },
  { id: 'prod_26', clientId: 'cli_11', category: 'blush', brand: 'Charlotte Tilbury', productName: 'Cheek to Chic Blush', shade: 'Pillow Talk', notes: 'Blend to temples for classic cheek', usedIn: 'both', order: 3 },
  { id: 'prod_27', clientId: 'cli_11', category: 'lip', brand: 'Charlotte Tilbury', productName: 'Matte Revolution Lipstick', shade: 'Pillow Talk', notes: 'Pillow Talk moment — full Charlotte Tilbury', usedIn: 'both', order: 4 },
  { id: 'prod_28', clientId: 'cli_11', category: 'setting', brand: 'Charlotte Tilbury', productName: 'Airbrush Brightening Flawless Finish Powder', shade: '1 Fair', notes: 'Very light dusting only', usedIn: 'both', order: 5 },
]

// ── Look Photos ───────────────────────────────────────────────────────────────

const lookPhotos: LookPhoto[] = [
  // Ashley Chen (cli_06) - trial_done
  { id: 'photo_01', clientId: 'cli_06', url: '/images/placeholder-look-1.jpg', thumbnailUrl: '/images/placeholder-look-1.jpg', type: 'reference', caption: 'Soft pink smokey eye inspo from Pinterest', order: 0, uploadedAt: '2026-01-30T10:00:00.000Z' },
  { id: 'photo_02', clientId: 'cli_06', url: '/images/placeholder-look-2.jpg', thumbnailUrl: '/images/placeholder-look-2.jpg', type: 'reference', caption: 'Bridal glow — Hailey Bieber glazed skin', order: 1, uploadedAt: '2026-01-30T10:00:00.000Z' },
  { id: 'photo_03', clientId: 'cli_06', url: '/images/placeholder-look-3.jpg', thumbnailUrl: '/images/placeholder-look-3.jpg', type: 'trial', caption: 'Trial result — March 1', order: 2, uploadedAt: '2026-03-01T15:30:00.000Z' },
  { id: 'photo_04', clientId: 'cli_06', url: '/images/placeholder-look-4.jpg', thumbnailUrl: '/images/placeholder-look-4.jpg', type: 'trial', caption: 'Trial — close-up eyes', order: 3, uploadedAt: '2026-03-01T15:32:00.000Z' },

  // Naomi Evans (cli_07) - trial_done
  { id: 'photo_05', clientId: 'cli_07', url: '/images/placeholder-look-2.jpg', thumbnailUrl: '/images/placeholder-look-2.jpg', type: 'reference', caption: 'Rose gold eye inspiration', order: 0, uploadedAt: '2026-01-20T10:00:00.000Z' },
  { id: 'photo_06', clientId: 'cli_07', url: '/images/placeholder-look-5.jpg', thumbnailUrl: '/images/placeholder-look-5.jpg', type: 'trial', caption: 'Trial look — romantic rose gold', order: 1, uploadedAt: '2026-02-25T14:00:00.000Z' },
  { id: 'photo_07', clientId: 'cli_07', url: '/images/placeholder-look-6.jpg', thumbnailUrl: '/images/placeholder-look-6.jpg', type: 'trial', caption: 'Trial — full face', order: 2, uploadedAt: '2026-02-25T14:05:00.000Z' },

  // Priya Sharma (cli_08) - trial_done
  { id: 'photo_08', clientId: 'cli_08', url: '/images/placeholder-look-3.jpg', thumbnailUrl: '/images/placeholder-look-3.jpg', type: 'reference', caption: 'Bold Indian bridal inspo', order: 0, uploadedAt: '2026-01-25T10:00:00.000Z' },
  { id: 'photo_09', clientId: 'cli_08', url: '/images/placeholder-look-4.jpg', thumbnailUrl: '/images/placeholder-look-4.jpg', type: 'trial', caption: 'Trial — rose gold eye', order: 1, uploadedAt: '2026-02-28T13:00:00.000Z' },
  { id: 'photo_10', clientId: 'cli_08', url: '/images/placeholder-look-1.jpg', thumbnailUrl: '/images/placeholder-look-1.jpg', type: 'reference', caption: 'Sonam Kapoor reference', order: 2, uploadedAt: '2026-01-25T10:00:00.000Z' },

  // Emma Rodriguez (cli_09) - contract_signed
  { id: 'photo_11', clientId: 'cli_09', url: '/images/placeholder-look-5.jpg', thumbnailUrl: '/images/placeholder-look-5.jpg', type: 'reference', caption: 'Boho bridal inspo', order: 0, uploadedAt: '2026-01-10T10:00:00.000Z' },
  { id: 'photo_12', clientId: 'cli_09', url: '/images/placeholder-look-6.jpg', thumbnailUrl: '/images/placeholder-look-6.jpg', type: 'trial', caption: 'Trial look — earthy tones', order: 1, uploadedAt: '2026-02-10T11:00:00.000Z' },

  // Jasmine Williams (cli_11) - confirmed
  { id: 'photo_13', clientId: 'cli_11', url: '/images/placeholder-look-2.jpg', thumbnailUrl: '/images/placeholder-look-2.jpg', type: 'reference', caption: 'Audrey Hepburn inspired', order: 0, uploadedAt: '2025-12-15T10:00:00.000Z' },
  { id: 'photo_14', clientId: 'cli_11', url: '/images/placeholder-look-1.jpg', thumbnailUrl: '/images/placeholder-look-1.jpg', type: 'trial', caption: 'Trial — old Hollywood glam', order: 1, uploadedAt: '2026-01-20T15:00:00.000Z' },

  // Valentina Cruz (cli_16) - completed yesterday
  { id: 'photo_15', clientId: 'cli_16', url: '/images/placeholder-look-3.jpg', thumbnailUrl: '/images/placeholder-look-3.jpg', type: 'day_of', caption: 'Wedding day — beachside glow', order: 0, uploadedAt: '2026-03-18T15:00:00.000Z' },
  { id: 'photo_16', clientId: 'cli_16', url: '/images/placeholder-look-4.jpg', thumbnailUrl: '/images/placeholder-look-4.jpg', type: 'day_of', caption: 'Day-of — full face', order: 1, uploadedAt: '2026-03-18T15:05:00.000Z' },
]

// ── Bookings ──────────────────────────────────────────────────────────────────

const bookings: Booking[] = [
  // Brianna Washington — trial (today) + event (in 42 days)
  {
    id: 'bkg_01',
    userId: DEMO_USER_ID,
    clientId: 'cli_04',
    serviceId: 'svc_2',
    date: isoDate(0), // today
    startTime: '10:00',
    endTime: '11:30',
    type: 'trial',
    linkedBookingId: 'bkg_02',
    status: 'confirmed',
    depositAmount: 50,
    depositPaid: true,
    stripePaymentIntentId: 'pi_mock_001',
    totalAmount: 150,
    balancePaid: false,
    createdAt: '2026-02-20T11:00:00.000Z',
  },
  {
    id: 'bkg_02',
    userId: DEMO_USER_ID,
    clientId: 'cli_04',
    serviceId: 'svc_1',
    date: isoDate(42),
    startTime: '15:00',
    endTime: '17:00',
    type: 'event',
    linkedBookingId: 'bkg_01',
    status: 'confirmed',
    depositAmount: 150,
    depositPaid: true,
    stripePaymentIntentId: 'pi_mock_002',
    totalAmount: 450,
    balancePaid: false,
    createdAt: '2026-02-20T11:00:00.000Z',
  },

  // Sofia Hernandez — trial (tomorrow) + event (in 35 days)
  {
    id: 'bkg_03',
    userId: DEMO_USER_ID,
    clientId: 'cli_05',
    serviceId: 'svc_2',
    date: isoDate(1), // tomorrow
    startTime: '13:00',
    endTime: '14:30',
    type: 'trial',
    linkedBookingId: 'bkg_04',
    status: 'confirmed',
    depositAmount: 50,
    depositPaid: true,
    stripePaymentIntentId: 'pi_mock_003',
    totalAmount: 150,
    balancePaid: false,
    createdAt: '2026-02-15T14:20:00.000Z',
  },
  {
    id: 'bkg_04',
    userId: DEMO_USER_ID,
    clientId: 'cli_05',
    serviceId: 'svc_1',
    date: isoDate(35),
    startTime: '10:30',
    endTime: '12:30',
    type: 'event',
    linkedBookingId: 'bkg_03',
    status: 'confirmed',
    depositAmount: 150,
    depositPaid: true,
    stripePaymentIntentId: 'pi_mock_004',
    totalAmount: 450,
    balancePaid: false,
    createdAt: '2026-02-15T14:20:00.000Z',
  },

  // Camille Dupont — editorial today
  {
    id: 'bkg_05',
    userId: DEMO_USER_ID,
    clientId: 'cli_12',
    serviceId: 'svc_5',
    date: isoDate(0), // today
    startTime: '14:00',
    endTime: '16:00',
    type: 'event',
    linkedBookingId: null,
    status: 'confirmed',
    depositAmount: 100,
    depositPaid: true,
    stripePaymentIntentId: 'pi_mock_005',
    totalAmount: 350,
    balancePaid: false,
    createdAt: '2026-01-05T16:00:00.000Z',
  },

  // Lauren Brooks — event tomorrow
  {
    id: 'bkg_06',
    userId: DEMO_USER_ID,
    clientId: 'cli_13',
    serviceId: 'svc_1',
    date: isoDate(1), // tomorrow
    startTime: '13:00',
    endTime: '15:00',
    type: 'event',
    linkedBookingId: null,
    status: 'confirmed',
    depositAmount: 150,
    depositPaid: true,
    stripePaymentIntentId: 'pi_mock_006',
    totalAmount: 450,
    balancePaid: true,
    createdAt: '2025-11-20T09:00:00.000Z',
  },

  // Emma Rodriguez — event in 14 days
  {
    id: 'bkg_07',
    userId: DEMO_USER_ID,
    clientId: 'cli_09',
    serviceId: 'svc_1',
    date: isoDate(14),
    startTime: '12:00',
    endTime: '14:00',
    type: 'event',
    linkedBookingId: null,
    status: 'confirmed',
    depositAmount: 150,
    depositPaid: true,
    stripePaymentIntentId: 'pi_mock_007',
    totalAmount: 450,
    balancePaid: false,
    createdAt: '2026-01-10T09:00:00.000Z',
  },

  // Valentina Cruz — completed yesterday
  {
    id: 'bkg_08',
    userId: DEMO_USER_ID,
    clientId: 'cli_16',
    serviceId: 'svc_1',
    date: isoDate(-1),
    startTime: '10:00',
    endTime: '12:00',
    type: 'event',
    linkedBookingId: null,
    status: 'completed',
    depositAmount: 150,
    depositPaid: true,
    stripePaymentIntentId: 'pi_mock_008',
    totalAmount: 450,
    balancePaid: true,
    createdAt: '2025-11-15T09:00:00.000Z',
  },

  // Jasmine Williams — event in 7 days
  {
    id: 'bkg_09',
    userId: DEMO_USER_ID,
    clientId: 'cli_11',
    serviceId: 'svc_1',
    date: isoDate(7),
    startTime: '11:00',
    endTime: '13:00',
    type: 'event',
    linkedBookingId: null,
    status: 'confirmed',
    depositAmount: 150,
    depositPaid: true,
    stripePaymentIntentId: 'pi_mock_009',
    totalAmount: 450,
    balancePaid: false,
    createdAt: '2025-12-15T10:00:00.000Z',
  },
]

// ── Contracts ─────────────────────────────────────────────────────────────────

const DEFAULT_CONTRACT_CONTENT = `MAKEUP ARTIST SERVICE AGREEMENT

This agreement is between Sophia Rivera Artistry ("Artist") and the client named above ("Client").

SERVICES
The Artist agrees to provide makeup artistry services as selected by the Client on the event date and location specified.

DEPOSIT & PAYMENT
A non-refundable deposit is required to reserve your date. The remaining balance is due 7 days prior to the event. Failure to pay the balance by the due date may result in cancellation of services.

CANCELLATION POLICY
Deposits are non-refundable. Cancellations made within 14 days of the event will be charged 50% of the remaining balance. Cancellations within 72 hours of the event will be charged the full balance.

RESCHEDULING
Rescheduling is subject to availability. The deposit may be transferred once to a new date within 12 months.

SKIN SENSITIVITIES & ALLERGIES
The Client is responsible for disclosing any known allergies, sensitivities, or skin conditions prior to the appointment. The Artist will not be held liable for any reactions to products used, provided that all disclosures were made prior to application.

PHOTOS & PORTFOLIO
The Artist reserves the right to photograph the Client for portfolio, social media, and promotional purposes unless the Client opts out in writing.

LATE ARRIVAL
Clients arriving more than 15 minutes late may result in a shortened appointment. Full fees still apply.

By signing below, the Client acknowledges they have read, understood, and agree to all terms of this agreement.`

const contracts: Contract[] = [
  {
    id: 'ctr_01',
    userId: DEMO_USER_ID,
    clientId: 'cli_09',
    bookingId: 'bkg_07',
    content: DEFAULT_CONTRACT_CONTENT,
    signedByClient: true,
    clientSignatureName: 'Emma Rodriguez',
    signedAt: '2026-02-15T18:30:00.000Z',
    pdfUrl: '/mock-contract-emma-rodriguez.pdf',
    createdAt: '2026-02-14T10:00:00.000Z',
  },
  {
    id: 'ctr_02',
    userId: DEMO_USER_ID,
    clientId: 'cli_11',
    bookingId: 'bkg_09',
    content: DEFAULT_CONTRACT_CONTENT,
    signedByClient: true,
    clientSignatureName: 'Jasmine Williams',
    signedAt: '2026-01-05T14:20:00.000Z',
    pdfUrl: '/mock-contract-jasmine-williams.pdf',
    createdAt: '2026-01-04T09:00:00.000Z',
  },
  {
    id: 'ctr_03',
    userId: DEMO_USER_ID,
    clientId: 'cli_13',
    bookingId: 'bkg_06',
    content: DEFAULT_CONTRACT_CONTENT,
    signedByClient: true,
    clientSignatureName: 'Lauren Brooks',
    signedAt: '2025-12-01T20:15:00.000Z',
    pdfUrl: '/mock-contract-lauren-brooks.pdf',
    createdAt: '2025-11-28T10:00:00.000Z',
  },
  {
    id: 'ctr_04',
    userId: DEMO_USER_ID,
    clientId: 'cli_10',
    bookingId: 'bkg_07', // placeholder
    content: DEFAULT_CONTRACT_CONTENT,
    signedByClient: false,
    clientSignatureName: null,
    signedAt: null,
    pdfUrl: null,
    createdAt: '2026-03-05T10:00:00.000Z',
  },
]

// ── Intake Form Config ────────────────────────────────────────────────────────

const intakeFormConfig: IntakeFormConfig = {
  id: 'ifc_01',
  userId: DEMO_USER_ID,
  isDefault: true,
  fields: [
    { id: 'f_01', type: 'text', label: 'Full Name', placeholder: 'Your full name', required: true },
    { id: 'f_02', type: 'text', label: 'Email Address', placeholder: 'your@email.com', required: true },
    { id: 'f_03', type: 'text', label: 'Phone Number', placeholder: '(555) 000-0000', required: true },
    { id: 'f_04', type: 'text', label: 'Event Date', placeholder: 'MM/DD/YYYY', required: true },
    { id: 'f_05', type: 'select', label: 'Event Type', required: true, options: ['Wedding', 'Prom', 'Editorial / Photoshoot', 'Special Event', 'Other'] },
    { id: 'f_06', type: 'select', label: 'Skin Type', required: true, options: ['Dry', 'Oily', 'Combination', 'Normal', 'Sensitive'] },
    { id: 'f_07', type: 'multiselect', label: 'Skin Concerns', required: false, options: ['Acne', 'Rosacea', 'Hyperpigmentation', 'Fine lines', 'Dark circles', 'Eczema', 'Large pores', 'Dryness', 'Texture', 'Scarring'] },
    { id: 'f_08', type: 'textarea', label: 'Known Allergies or Sensitivities', placeholder: 'Please list any known allergies or ingredients you react to. Leave blank if none.', required: false },
    { id: 'f_09', type: 'textarea', label: 'Current Foundation (Brand & Shade)', placeholder: 'e.g., Fenty Beauty Pro Filt\'r Soft Matte, shade 230', required: false },
    { id: 'f_10', type: 'textarea', label: 'Current Skincare Routine', placeholder: 'Brief summary of your AM or PM routine', required: false },
    { id: 'f_11', type: 'textarea', label: 'Look Inspirations', placeholder: 'Describe your dream look or paste links to reference photos', required: false },
    { id: 'f_12', type: 'text', label: 'How did you find Sophia?', placeholder: 'Instagram, wedding planner, friend referral, etc.', required: false },
  ],
}

// ── Reminders ─────────────────────────────────────────────────────────────────

const reminders: Reminder[] = [
  // D-7 for Jasmine Williams' event (bkg_09, in 7 days) - pending
  { id: 'rem_01', bookingId: 'bkg_09', type: 'client_d7', scheduledFor: isoDate(0) + 'T08:00:00.000Z', sentAt: null, status: 'pending' },
  // D-1 reminders for tomorrow's bookings
  { id: 'rem_02', bookingId: 'bkg_03', type: 'client_d1', scheduledFor: isoDate(0) + 'T08:00:00.000Z', sentAt: null, status: 'pending' },
  { id: 'rem_03', bookingId: 'bkg_06', type: 'client_d1', scheduledFor: isoDate(0) + 'T08:00:00.000Z', sentAt: null, status: 'pending' },
  { id: 'rem_04', bookingId: 'bkg_03', type: 'mua_d1', scheduledFor: isoDate(0) + 'T07:00:00.000Z', sentAt: null, status: 'pending' },
  // Sent reminder (historical)
  { id: 'rem_05', bookingId: 'bkg_08', type: 'client_d1', scheduledFor: isoDate(-2) + 'T08:00:00.000Z', sentAt: isoDate(-2) + 'T08:01:00.000Z', status: 'sent' },
]

// ─── In-Memory State (mutable) ────────────────────────────────────────────────

let _clients = [...clients]
let _products = [...products]
let _lookPhotos = [...lookPhotos]
let _bookings = [...bookings]
let _contracts = [...contracts]
let _reminders = [...reminders]
let _services = [...services]

// ─── DB Mock Implementation ───────────────────────────────────────────────────

export const mockDb = {
  // ── User ────────────────────────────────────────────────────────────────────
  getCurrentUser: async (): Promise<User> => {
    const { mockAuth } = await import('./auth.mock')
    return mockAuth.getCurrentUser()
  },

  updateUser: async (updates: Partial<User>): Promise<User> => {
    const { mockAuth } = await import('./auth.mock')
    const base = await mockAuth.getCurrentUser()
    return { ...base, ...updates, updatedAt: new Date().toISOString() }
  },

  updateUserSettings: async (settings: Partial<User['settings']>): Promise<User> => {
    const { mockAuth } = await import('./auth.mock')
    const base = await mockAuth.getCurrentUser()
    return { ...base, settings: { ...base.settings, ...settings }, updatedAt: new Date().toISOString() }
  },

  // ── Services ────────────────────────────────────────────────────────────────
  getServices: async (): Promise<Service[]> => {
    return _services.filter((s) => s.userId === DEMO_USER_ID)
  },

  getService: async (id: string): Promise<Service | null> => {
    return _services.find((s) => s.id === id) ?? null
  },

  createService: async (input: CreateServiceInput): Promise<Service> => {
    const service: Service = {
      id: nextId(),
      userId: DEMO_USER_ID,
      name: input.name,
      description: input.description ?? '',
      duration: input.duration,
      price: input.price,
      depositAmount: input.depositAmount,
      isActive: input.isActive ?? true,
      category: input.category,
    }
    _services.push(service)
    return service
  },

  updateService: async (id: string, updates: Partial<Service>): Promise<Service | null> => {
    const idx = _services.findIndex((s) => s.id === id)
    if (idx === -1) return null
    _services[idx] = { ..._services[idx], ...updates }
    return _services[idx]
  },

  deleteService: async (id: string): Promise<boolean> => {
    const len = _services.length
    _services = _services.filter((s) => s.id !== id)
    return _services.length < len
  },

  // ── Clients ─────────────────────────────────────────────────────────────────
  getClients: async (filters?: { status?: string; search?: string }): Promise<Client[]> => {
    let result = _clients.filter((c) => c.userId === DEMO_USER_ID)
    if (filters?.status) {
      result = result.filter((c) => c.status === filters.status)
    }
    if (filters?.search) {
      const q = filters.search.toLowerCase()
      result = result.filter(
        (c) =>
          c.firstName.toLowerCase().includes(q) ||
          c.lastName.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q)
      )
    }
    return result.sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime())
  },

  getClient: async (id: string): Promise<Client | null> => {
    return _clients.find((c) => c.id === id) ?? null
  },

  createClient: async (input: CreateClientInput): Promise<Client> => {
    const now = new Date().toISOString()
    const client: Client = {
      id: nextId(),
      userId: DEMO_USER_ID,
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email,
      phone: input.phone ?? '',
      eventDate: input.eventDate,
      eventType: input.eventType,
      venue: input.venue ?? '',
      eventTime: input.eventTime ?? '',
      status: 'contacted',
      skinType: null,
      skinConcerns: [],
      allergies: '',
      notes: input.notes ?? '',
      howFound: input.howFound ?? '',
      intakeFormCompleted: false,
      intakeFormData: null,
      intakeToken: generateToken(),
      createdAt: now,
      updatedAt: now,
    }
    _clients.push(client)
    return client
  },

  updateClient: async (id: string, updates: UpdateClientInput): Promise<Client | null> => {
    const idx = _clients.findIndex((c) => c.id === id)
    if (idx === -1) return null
    _clients[idx] = { ..._clients[idx], ...updates, updatedAt: new Date().toISOString() }
    return _clients[idx]
  },

  updateClientStatus: async (id: string, status: Client['status']): Promise<Client | null> => {
    const idx = _clients.findIndex((c) => c.id === id)
    if (idx === -1) return null
    _clients[idx] = { ..._clients[idx], status, updatedAt: new Date().toISOString() }
    return _clients[idx]
  },

  deleteClient: async (id: string): Promise<boolean> => {
    const len = _clients.length
    _clients = _clients.filter((c) => c.id !== id)
    _products = _products.filter((p) => p.clientId !== id)
    _lookPhotos = _lookPhotos.filter((p) => p.clientId !== id)
    return _clients.length < len
  },

  getClientsByDate: async (date: string): Promise<Client[]> => {
    return _clients.filter((c) => c.userId === DEMO_USER_ID && c.eventDate === date)
  },

  searchClients: async (query: string): Promise<Client[]> => {
    const q = query.toLowerCase()
    return _clients.filter(
      (c) =>
        c.userId === DEMO_USER_ID &&
        (c.firstName.toLowerCase().includes(q) ||
          c.lastName.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q))
    )
  },

  // ── Bookings ─────────────────────────────────────────────────────────────────
  getBookings: async (filters?: { date?: string; clientId?: string }): Promise<Booking[]> => {
    let result = _bookings.filter((b) => b.userId === DEMO_USER_ID)
    if (filters?.date) {
      result = result.filter((b) => b.date === filters.date)
    }
    if (filters?.clientId) {
      result = result.filter((b) => b.clientId === filters.clientId)
    }
    return result.sort((a, b) => {
      const dateCompare = a.date.localeCompare(b.date)
      if (dateCompare !== 0) return dateCompare
      return a.startTime.localeCompare(b.startTime)
    })
  },

  getBooking: async (id: string): Promise<Booking | null> => {
    return _bookings.find((b) => b.id === id) ?? null
  },

  createBooking: async (input: CreateBookingInput): Promise<Booking> => {
    const service = _services.find((s) => s.id === input.serviceId)
    const durationMs = (service?.duration ?? 60) * 60 * 1000
    const [hours, mins] = input.startTime.split(':').map(Number)
    const startMs = hours * 60 * 60 * 1000 + mins * 60 * 1000
    const endMs = startMs + durationMs
    const endHours = Math.floor(endMs / 3600000)
    const endMins = Math.floor((endMs % 3600000) / 60000)
    const endTime = `${String(endHours).padStart(2, '0')}:${String(endMins).padStart(2, '0')}`

    const booking: Booking = {
      id: nextId(),
      userId: DEMO_USER_ID,
      clientId: input.clientId,
      serviceId: input.serviceId,
      date: input.date,
      startTime: input.startTime,
      endTime,
      type: input.type,
      linkedBookingId: null,
      status: 'pending',
      depositAmount: service?.depositAmount ?? 0,
      depositPaid: false,
      stripePaymentIntentId: null,
      totalAmount: service?.price ?? 0,
      balancePaid: false,
      createdAt: new Date().toISOString(),
    }
    _bookings.push(booking)
    return booking
  },

  updateBooking: async (id: string, updates: Partial<Booking>): Promise<Booking | null> => {
    const idx = _bookings.findIndex((b) => b.id === id)
    if (idx === -1) return null
    _bookings[idx] = { ..._bookings[idx], ...updates }
    return _bookings[idx]
  },

  getBookingsByDate: async (date: string): Promise<Booking[]> => {
    return _bookings
      .filter((b) => b.userId === DEMO_USER_ID && b.date === date)
      .sort((a, b) => a.startTime.localeCompare(b.startTime))
  },

  getAvailableSlots: async (date: string, serviceId: string): Promise<TimeSlot[]> => {
    const service = _services.find((s) => s.id === serviceId)
    const durationMins = service?.duration ?? 60
    const existing = _bookings.filter(
      (b) => b.date === date && b.userId === DEMO_USER_ID && b.status !== 'cancelled'
    )

    const slots: TimeSlot[] = []
    // Generate slots from 9:00 to 17:00 in 30-min increments
    for (let startMins = 9 * 60; startMins + durationMins <= 17 * 60; startMins += 30) {
      const endMins = startMins + durationMins
      const startTime = `${String(Math.floor(startMins / 60)).padStart(2, '0')}:${String(startMins % 60).padStart(2, '0')}`
      const endTime = `${String(Math.floor(endMins / 60)).padStart(2, '0')}:${String(endMins % 60).padStart(2, '0')}`

      // Check conflicts (with 30-min buffer between bookings)
      const available = !existing.some((b) => {
        const [bStartH, bStartM] = b.startTime.split(':').map(Number)
        const [bEndH, bEndM] = b.endTime.split(':').map(Number)
        const bStartMins = bStartH * 60 + bStartM - 30 // buffer before
        const bEndMins = bEndH * 60 + bEndM + 30 // buffer after
        return startMins < bEndMins && endMins > bStartMins
      })

      slots.push({ startTime, endTime, available })
    }
    return slots
  },

  linkTrialToEvent: async (trialId: string, eventId: string): Promise<boolean> => {
    const trialIdx = _bookings.findIndex((b) => b.id === trialId)
    const eventIdx = _bookings.findIndex((b) => b.id === eventId)
    if (trialIdx === -1 || eventIdx === -1) return false
    _bookings[trialIdx] = { ..._bookings[trialIdx], linkedBookingId: eventId }
    _bookings[eventIdx] = { ..._bookings[eventIdx], linkedBookingId: trialId }
    return true
  },

  // ── Contracts ────────────────────────────────────────────────────────────────
  getContract: async (clientId: string): Promise<Contract | null> => {
    return _contracts.find((c) => c.clientId === clientId) ?? null
  },

  getContractById: async (id: string): Promise<Contract | null> => {
    return _contracts.find((c) => c.id === id) ?? null
  },

  createContract: async (input: {
    clientId: string
    bookingId: string
    content?: string
  }): Promise<Contract> => {
    const contract: Contract = {
      id: nextId(),
      userId: DEMO_USER_ID,
      clientId: input.clientId,
      bookingId: input.bookingId,
      content: input.content ?? DEFAULT_CONTRACT_CONTENT,
      signedByClient: false,
      clientSignatureName: null,
      signedAt: null,
      pdfUrl: null,
      createdAt: new Date().toISOString(),
    }
    _contracts.push(contract)
    return contract
  },

  signContract: async (id: string, signatureName: string): Promise<Contract | null> => {
    const idx = _contracts.findIndex((c) => c.id === id)
    if (idx === -1) return null
    _contracts[idx] = {
      ..._contracts[idx],
      signedByClient: true,
      clientSignatureName: signatureName,
      signedAt: new Date().toISOString(),
      pdfUrl: `/mock-contract-${_contracts[idx].clientId}.pdf`,
    }
    return _contracts[idx]
  },

  // ── Products ─────────────────────────────────────────────────────────────────
  getProducts: async (clientId: string): Promise<Product[]> => {
    return _products
      .filter((p) => p.clientId === clientId)
      .sort((a, b) => a.order - b.order)
  },

  addProduct: async (clientId: string, input: CreateProductInput): Promise<Product> => {
    const existing = _products.filter((p) => p.clientId === clientId)
    const product: Product = {
      id: nextId(),
      clientId,
      category: input.category,
      brand: input.brand,
      productName: input.productName,
      shade: input.shade ?? '',
      notes: input.notes ?? '',
      usedIn: input.usedIn,
      order: existing.length,
    }
    _products.push(product)
    return product
  },

  updateProduct: async (id: string, updates: Partial<Product>): Promise<Product | null> => {
    const idx = _products.findIndex((p) => p.id === id)
    if (idx === -1) return null
    _products[idx] = { ..._products[idx], ...updates }
    return _products[idx]
  },

  deleteProduct: async (id: string): Promise<boolean> => {
    const len = _products.length
    _products = _products.filter((p) => p.id !== id)
    return _products.length < len
  },

  reorderProducts: async (clientId: string, productIds: string[]): Promise<Product[]> => {
    productIds.forEach((id, index) => {
      const idx = _products.findIndex((p) => p.id === id && p.clientId === clientId)
      if (idx !== -1) _products[idx] = { ..._products[idx], order: index }
    })
    return _products.filter((p) => p.clientId === clientId).sort((a, b) => a.order - b.order)
  },

  copyProductsToEvent: async (clientId: string): Promise<Product[]> => {
    const trialProducts = _products.filter(
      (p) => p.clientId === clientId && (p.usedIn === 'trial' || p.usedIn === 'both')
    )
    trialProducts.forEach((p) => {
      const idx = _products.findIndex((x) => x.id === p.id)
      if (idx !== -1) _products[idx] = { ..._products[idx], usedIn: 'both' }
    })
    return _products.filter((p) => p.clientId === clientId).sort((a, b) => a.order - b.order)
  },

  // ── Photos ───────────────────────────────────────────────────────────────────
  getPhotos: async (clientId: string): Promise<LookPhoto[]> => {
    return _lookPhotos
      .filter((p) => p.clientId === clientId)
      .sort((a, b) => a.order - b.order)
  },

  addPhoto: async (clientId: string, input: CreatePhotoInput): Promise<LookPhoto> => {
    const existing = _lookPhotos.filter((p) => p.clientId === clientId)
    const photo: LookPhoto = {
      id: nextId(),
      clientId,
      url: input.url,
      thumbnailUrl: input.thumbnailUrl ?? input.url,
      type: input.type,
      caption: input.caption ?? '',
      order: existing.length,
      uploadedAt: new Date().toISOString(),
    }
    _lookPhotos.push(photo)
    return photo
  },

  updatePhoto: async (id: string, updates: Partial<LookPhoto>): Promise<LookPhoto | null> => {
    const idx = _lookPhotos.findIndex((p) => p.id === id)
    if (idx === -1) return null
    _lookPhotos[idx] = { ..._lookPhotos[idx], ...updates }
    return _lookPhotos[idx]
  },

  deletePhoto: async (id: string): Promise<boolean> => {
    const len = _lookPhotos.length
    _lookPhotos = _lookPhotos.filter((p) => p.id !== id)
    return _lookPhotos.length < len
  },

  reorderPhotos: async (clientId: string, photoIds: string[]): Promise<LookPhoto[]> => {
    photoIds.forEach((id, index) => {
      const idx = _lookPhotos.findIndex((p) => p.id === id && p.clientId === clientId)
      if (idx !== -1) _lookPhotos[idx] = { ..._lookPhotos[idx], order: index }
    })
    return _lookPhotos.filter((p) => p.clientId === clientId).sort((a, b) => a.order - b.order)
  },

  // ── Intake ───────────────────────────────────────────────────────────────────
  getIntakeForm: async (token: string): Promise<{ config: IntakeFormConfig; client: Client | null } | null> => {
    const client = _clients.find((c) => c.intakeToken === token) ?? null
    return { config: intakeFormConfig, client }
  },

  submitIntakeForm: async (token: string, data: Record<string, unknown>): Promise<Client | null> => {
    const idx = _clients.findIndex((c) => c.intakeToken === token)
    if (idx === -1) return null
    _clients[idx] = {
      ..._clients[idx],
      intakeFormCompleted: true,
      intakeFormData: data,
      skinType: (data.skinType as Client['skinType']) ?? _clients[idx].skinType,
      skinConcerns: (data.skinConcerns as string[]) ?? _clients[idx].skinConcerns,
      allergies: (data.allergies as string) ?? _clients[idx].allergies,
      updatedAt: new Date().toISOString(),
    }
    return _clients[idx]
  },

  getIntakeFormConfig: async (): Promise<IntakeFormConfig> => {
    return intakeFormConfig
  },

  updateIntakeFormConfig: async (
    config: Partial<IntakeFormConfig>
  ): Promise<IntakeFormConfig> => {
    return { ...intakeFormConfig, ...config }
  },

  // ── Reminders ────────────────────────────────────────────────────────────────
  getPendingReminders: async (): Promise<Reminder[]> => {
    const now = new Date().toISOString()
    return _reminders.filter(
      (r) => r.status === 'pending' && r.scheduledFor <= now
    )
  },

  markReminderSent: async (id: string): Promise<Reminder | null> => {
    const idx = _reminders.findIndex((r) => r.id === id)
    if (idx === -1) return null
    _reminders[idx] = {
      ..._reminders[idx],
      status: 'sent',
      sentAt: new Date().toISOString(),
    }
    return _reminders[idx]
  },

  createRemindersForBooking: async (bookingId: string): Promise<Reminder[]> => {
    const booking = _bookings.find((b) => b.id === bookingId)
    if (!booking) return []

    const eventDate = new Date(booking.date)
    const d7 = new Date(eventDate)
    d7.setDate(d7.getDate() - 7)
    d7.setHours(8, 0, 0, 0)

    const d1 = new Date(eventDate)
    d1.setDate(d1.getDate() - 1)
    d1.setHours(8, 0, 0, 0)

    const d1mua = new Date(eventDate)
    d1mua.setDate(d1mua.getDate() - 1)
    d1mua.setHours(7, 0, 0, 0)

    const newReminders: Reminder[] = [
      { id: nextId(), bookingId, type: 'client_d7', scheduledFor: d7.toISOString(), sentAt: null, status: 'pending' },
      { id: nextId(), bookingId, type: 'client_d1', scheduledFor: d1.toISOString(), sentAt: null, status: 'pending' },
      { id: nextId(), bookingId, type: 'mua_d1', scheduledFor: d1mua.toISOString(), sentAt: null, status: 'pending' },
    ]

    _reminders.push(...newReminders)
    return newReminders
  },

  // ── Dashboard ────────────────────────────────────────────────────────────────
  getDashboardStats: async (): Promise<DashboardStats> => {
    const allClients = _clients.filter((c) => c.userId === DEMO_USER_ID)
    const activeStatuses = ['trial_scheduled', 'trial_done', 'contract_signed', 'confirmed']
    const activeClients = allClients.filter((c) => activeStatuses.includes(c.status)).length

    const today = isoDate(0)
    const in30 = isoDate(30)
    const upcomingEvents = _bookings.filter(
      (b) => b.userId === DEMO_USER_ID && b.type === 'event' && b.date >= today && b.date <= in30 && b.status !== 'cancelled'
    ).length

    const pendingDeposits = _bookings.filter(
      (b) => b.userId === DEMO_USER_ID && !b.depositPaid && b.status !== 'cancelled'
    ).length

    const monthStart = new Date('2026-03-01').toISOString().split('T')[0]
    const monthEnd = new Date('2026-03-31').toISOString().split('T')[0]
    const monthlyRevenue = _bookings
      .filter(
        (b) =>
          b.userId === DEMO_USER_ID &&
          b.date >= monthStart &&
          b.date <= monthEnd &&
          b.status === 'completed'
      )
      .reduce((sum, b) => sum + b.totalAmount, 0)

    const completedThisMonth = _bookings.filter(
      (b) =>
        b.userId === DEMO_USER_ID &&
        b.date >= monthStart &&
        b.date <= monthEnd &&
        b.status === 'completed'
    ).length

    return {
      totalClients: allClients.length,
      activeClients,
      upcomingEvents,
      pendingDeposits,
      monthlyRevenue,
      completedThisMonth,
    }
  },

  getUpcomingEvents: async (days = 14): Promise<UpcomingEvent[]> => {
    const today = isoDate(0)
    const future = isoDate(days)
    const upcoming = _bookings.filter(
      (b) =>
        b.userId === DEMO_USER_ID &&
        b.type === 'event' &&
        b.date >= today &&
        b.date <= future &&
        b.status !== 'cancelled'
    )
    return upcoming.map((booking) => {
      const client = _clients.find((c) => c.id === booking.clientId)!
      const service = _services.find((s) => s.id === booking.serviceId)!
      return { booking, client, service }
    }).filter((e) => e.client && e.service)
  },

  getRecentClients: async (limit = 5): Promise<Client[]> => {
    return [..._clients]
      .filter((c) => c.userId === DEMO_USER_ID)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit)
  },

  // ── Day-of ───────────────────────────────────────────────────────────────────
  getDayOfClients: async (date: string): Promise<DayOfClient[]> => {
    const dayBookings = _bookings.filter(
      (b) =>
        b.userId === DEMO_USER_ID &&
        b.date === date &&
        b.status !== 'cancelled'
    ).sort((a, b) => a.startTime.localeCompare(b.startTime))

    return dayBookings.map((booking) => {
      const client = _clients.find((c) => c.id === booking.clientId)!
      const service = _services.find((s) => s.id === booking.serviceId)!
      const clientProducts = _products.filter((p) => p.clientId === booking.clientId).sort((a, b) => a.order - b.order)
      const lookPhoto =
        _lookPhotos
          .filter((p) => p.clientId === booking.clientId && p.type === 'trial')
          .sort((a, b) => a.order - b.order)[0] ?? null

      return { client, booking, service, products: clientProducts, lookPhoto }
    }).filter((d) => d.client && d.service)
  },
}
