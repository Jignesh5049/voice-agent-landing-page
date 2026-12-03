export type HeroScenarioId = 'rush' | 'booking' | 'closed'

export type PlanOptionId = 'voice-only' | 'voice-qr-billing' | 'custom'

export type ScrollChapterId = 'voice' | 'qr' | 'kitchen' | 'billing'

export interface TranscriptTurn {
  id: string
  speaker: 'Caller' | 'Passline AI'
  timestamp: string
  text: string
  annotation?: string
}

export interface TicketItem {
  qty: number
  name: string
  price: string
  modifiers: string[]
  note?: string
}

export interface HeroScenario {
  id: HeroScenarioId
  shortLabel: string
  label: string
  storeStatus: 'open' | 'closed'
  storeStatusLabel: string
  callerTag: string
  callerMeta: string
  pickupLatency: string
  callDuration: string
  connectorLabel: string
  turns: TranscriptTurn[]
  ticket?: {
    orderNumber: string
    channel: string
    pickupTime: string
    items: TicketItem[]
    subtotal: string
    gst: string
    total: string
    loyaltyEarned: string
    stamps: string[]
  }
  bookingCard?: {
    reservationId: string
    tableLabel: string
    partySize: string
    timeSlot: string
    guestNote: string
    smsStatus: string
  }
  closedGate?: {
    timestamp: string
    rule: string
    kitchenHours: string
    reopensAt: string
    outcome: string
  }
}

export const HERO_SCENARIOS: Record<HeroScenarioId, HeroScenario> = {
  rush: {
    id: 'rush',
    shortLabel: 'Rush Order',
    label: 'Friday Rush Takeaway',
    storeStatus: 'open',
    storeStatusLabel: 'Store Open',
    callerTag: 'Returning Caller · Sam K.',
    callerMeta: '420 pts · Gold Regular · +91 98••• ••819',
    pickupLatency: '0.6s',
    callDuration: '00:44',
    connectorLabel: 'Live Menu verified · Order #4092 created',
    turns: [
      {
        id: 't1',
        speaker: 'Caller',
        timestamp: '00:02',
        text: '“Two lamb souvlaki wraps and a large chips for pickup, please.”',
      },
      {
        id: 't2',
        speaker: 'Passline AI',
        timestamp: '00:07',
        text: '“Welcome back, Sam. Garlic or tzatziki on the wraps, and any kitchen notes?”',
        annotation: 'Required modifier enforced: sauce_choice',
      },
      {
        id: 't3',
        speaker: 'Caller',
        timestamp: '00:15',
        text: '“Garlic on both, no onion on one. Same mobile for the text link.”',
        annotation: 'Verified ₹861 · Pickup 6:45 PM · SMS tracker queued',
      },
    ],
    ticket: {
      orderNumber: 'ORDER #4092',
      channel: 'PHONE AI',
      pickupTime: 'PICKUP 6:45 PM',
      items: [
        {
          qty: 2,
          name: 'Lamb Souvlaki Wrap',
          price: '₹640',
          modifiers: ['+ Garlic Sauce (x2)'],
          note: '** NO ONION (x1) **',
        },
        {
          qty: 1,
          name: 'Large Seasoned Chips',
          price: '₹180',
          modifiers: ['+ Chicken Salt'],
        },
      ],
      subtotal: '₹820',
      gst: '₹41',
      total: '₹861',
      loyaltyEarned: '+36 PTS → 456 PTS',
      stamps: ['Printed to kitchen', 'SMS tracking sent'],
    },
  },
  booking: {
    id: 'booking',
    shortLabel: 'Table Booking',
    label: 'Dine-In Table Reservation',
    storeStatus: 'open',
    storeStatusLabel: 'Floor Live',
    callerTag: 'Incoming Call · Ananya R.',
    callerMeta: 'Dine-in Inquiry · +91 99••• ••412',
    pickupLatency: '0.5s',
    callDuration: '00:31',
    connectorLabel: 'Floor map checked · Table 06 locked for 8:30 PM',
    turns: [
      {
        id: 'b1',
        speaker: 'Caller',
        timestamp: '00:02',
        text: '“Hey, can we get a corner table for six tonight around 8:30?”',
      },
      {
        id: 'b2',
        speaker: 'Passline AI',
        timestamp: '00:06',
        text: '“Table 06 is open at 8:30 PM for six guests. Would you need a high chair or allergy note?”',
        annotation: 'Live floor capacity verified · 8:30 PM slot held',
      },
      {
        id: 'b3',
        speaker: 'Caller',
        timestamp: '00:14',
        text: '“Yes, one high chair please, and we’re celebrating a birthday.”',
        annotation: 'Reservation #RSV-814 confirmed · SMS card dispatched',
      },
    ],
    bookingCard: {
      reservationId: 'RSV-814',
      tableLabel: 'Table 06 · Corner Booth',
      partySize: '6 Guests (+1 High Chair)',
      timeSlot: 'Tonight · 8:30 PM IST',
      guestNote: 'Birthday table · Welcome note flagged to host stand',
      smsStatus: 'WhatsApp & SMS confirmation delivered',
    },
  },
  closed: {
    id: 'closed',
    shortLabel: 'After-Hours',
    label: 'After-Hours Trading Gate',
    storeStatus: 'closed',
    storeStatusLabel: 'Store Closed',
    callerTag: 'Incoming Call · +91 98••• ••204',
    callerMeta: 'Called Fri 11:18 PM · Outside Kitchen Hours',
    pickupLatency: '0.5s',
    callDuration: '00:19',
    connectorLabel: 'Trading hours gate · Store closed · 0 ghost orders',
    turns: [
      {
        id: 'c1',
        speaker: 'Caller',
        timestamp: '00:02',
        text: '“Hi, are you guys still doing pickup orders tonight? Just wanted a family grill pack.”',
      },
      {
        id: 'c2',
        speaker: 'Passline AI',
        timestamp: '00:05',
        text: '“Our kitchen closed at 10:30 PM tonight, so I can’t send an order through right now. We reopen tomorrow at 11:30 AM—would you like me to text you our hours and menu link?”',
        annotation: 'Blocked order intake from live trading hours',
      },
    ],
    closedGate: {
      timestamp: 'FRI 23:18:04 IST',
      rule: 'Trading hours check: Closed',
      kitchenHours: '11:30 AM – 10:30 PM',
      reopensAt: 'Tomorrow 11:30 AM',
      outcome: 'Order blocked · 0 tickets printed · 0 refunds needed',
    },
  },
}

export interface ProofMetric {
  value: string
  label: string
  detail: string
}

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '0.6s',
    label: 'Average pickup latency',
    detail: 'Answers on first ring with zero IVR hold music',
  },
  {
    value: '99.4%',
    label: 'Modifier accuracy',
    detail: 'Enforces required sauces, allergies & kitchen notes',
  },
  {
    value: '48ms',
    label: 'Kitchen & thermal push',
    detail: 'WebSocket dispatch straight to KDS & 80mm Epson pass',
  },
  {
    value: '0%',
    label: 'Per-order commission',
    detail: 'Flat monthly INR software rate — keep 100% of margins',
  },
]

export const REALITY_CONTRAST = {
  without: [
    'Phone rings off the hook while walk-in guests wait at the register',
    'Cashier mishears modifiers or forgets to check sold-out dishes',
    'Callbacks pile up asking whether takeaway or table orders are ready',
  ],
  with: [
    'Concurrent calls answered in 0.6s for takeaway and table bookings',
    'Walk-in guests scan a table QR to order straight from your Live Menu',
    'Phone and table tickets route to the kitchen with automated billing',
  ],
}

export interface ScrollChapter {
  id: ScrollChapterId
  eyebrow: string
  title: string
  summary: string
  badge: string
  coreCapability: string
}

export const SCROLL_CHAPTERS: ScrollChapter[] = [
  {
    id: 'voice',
    eyebrow: 'Takeaway & table booking',
    title: 'Voice Agent answers calls and books tables',
    summary:
      'Passline checks live kitchen hours, picks up in 0.6s, recognizes repeat callers by +91 number, and books takeaway slots or dine-in tables without holding.',
    badge: 'Table for 4 · 8:00 PM IST',
    coreCapability: 'Table Booking & Billing',
  },
  {
    id: 'qr',
    eyebrow: 'Walk-in QR experience',
    title: 'Walk-in guests scan table QR for the Live Menu',
    summary:
      'Every table has a QR menu synced to the exact same Live Menu as your phone line. Sold-out items hide instantly so guests never order what the kitchen ran out of.',
    badge: 'Zero app download · Live Menu',
    coreCapability: 'Live Menu',
  },
  {
    id: 'kitchen',
    eyebrow: 'Unified kitchen dispatch',
    title: 'Orders go straight to kitchen and thermal pass',
    summary:
      'Phone takeaway orders and walk-in QR dine-in orders land together on your Kitchen Display and print automatically on 80mm thermal dockets with zero re-entry.',
    badge: 'WebSocket 48ms · Auto-retry print',
    coreCapability: 'Kitchen & Thermal Queue',
  },
  {
    id: 'billing',
    eyebrow: 'Billing & nightly close',
    title: 'Automated table bills, GST & Z-Reports',
    summary:
      'Each table bill updates live as guests add dishes, calculates 5% GST in ₹, settles via UPI or card, and rolls every rupee into your nightly Z-Report.',
    badge: 'Subtotal + 5% GST · UPI ready',
    coreCapability: 'Customer CRM & Z-Reports',
  },
]

export interface KdsOrder {
  id: string
  customer: string
  channel: 'Phone AI' | 'Walk-in QR'
  time: string
  summary: string
  note?: string
  status: 'New' | 'Preparing' | 'Ready'
  printed: boolean
}

export const INITIAL_KDS_ORDERS: KdsOrder[] = [
  {
    id: '#4092',
    customer: 'Sam K.',
    channel: 'Phone AI',
    time: '18:24',
    summary: '2× Lamb Wrap (Garlic), 1× Lrg Chips',
    note: 'No onion (x1)',
    status: 'New',
    printed: true,
  },
  {
    id: '#4091',
    customer: 'Table 04',
    channel: 'Walk-in QR',
    time: '18:19',
    summary: '1× Chicken Plate, 2× Pita, Baklava',
    status: 'Preparing',
    printed: true,
  },
  {
    id: '#4090',
    customer: 'Liam T.',
    channel: 'Phone AI',
    time: '18:11',
    summary: '1× Mixed Grill Box, 1× Greek Salad',
    note: 'Extra lemon',
    status: 'Ready',
    printed: true,
  },
]

export interface MenuSyncItem {
  id: string
  name: string
  category: string
  price: string
  modifiers: string
  inStock: boolean
}

export const INITIAL_MENU_ITEMS: MenuSyncItem[] = [
  {
    id: 'm1',
    name: 'Lamb Souvlaki Wrap',
    category: 'Wraps',
    price: '₹320',
    modifiers: 'Required · Sauce, Salad, Extra',
    inStock: true,
  },
  {
    id: 'm2',
    name: 'Charcoal Chicken Plate',
    category: 'Mains',
    price: '₹490',
    modifiers: 'Required · Side, Sauce',
    inStock: true,
  },
  {
    id: 'm3',
    name: 'Crispy Halloumi Fries',
    category: 'Sides',
    price: '₹260',
    modifiers: 'Required · Dip',
    inStock: false,
  },
  {
    id: 'm4',
    name: 'Large Seasoned Chips',
    category: 'Sides',
    price: '₹180',
    modifiers: 'Required · Salt',
    inStock: true,
  },
]

export interface TableBillItem {
  id: string
  name: string
  qty: number
  unitPrice: number
}

export const INITIAL_TABLE_BILL_ITEMS: TableBillItem[] = [
  { id: 'b1', name: 'Charcoal Chicken Plate', qty: 1, unitPrice: 490 },
  { id: 'b2', name: 'Lamb Souvlaki Wrap', qty: 2, unitPrice: 320 },
  { id: 'b3', name: 'Baklava Dessert', qty: 1, unitPrice: 130 },
]

export interface ZReportDay {
  day: string
  sales: number
  orders: number
  voiceShare: string
  gst: string
}

export const Z_REPORT_WEEK: ZReportDay[] = [
  { day: 'Mon', sales: 24800, orders: 54, voiceShare: '61%', gst: '₹1,240' },
  { day: 'Tue', sales: 28600, orders: 63, voiceShare: '64%', gst: '₹1,430' },
  { day: 'Wed', sales: 33400, orders: 72, voiceShare: '66%', gst: '₹1,670' },
  { day: 'Thu', sales: 42600, orders: 91, voiceShare: '69%', gst: '₹2,130' },
  { day: 'Fri', sales: 64200, orders: 138, voiceShare: '74%', gst: '₹3,210' },
  { day: 'Sat', sales: 68400, orders: 145, voiceShare: '76%', gst: '₹3,420' },
  { day: 'Sun', sales: 49200, orders: 104, voiceShare: '71%', gst: '₹2,460' },
]

export interface VenuePlaceholder {
  id: string
  title: string
  caption: string
  ratioLabel: string
  iconKey: 'qr' | 'printer' | 'kitchen'
}

export const VENUE_PLACEHOLDERS: VenuePlaceholder[] = [
  {
    id: 'qr-table',
    title: 'Walk-In Table QR Standee',
    caption: 'Guests scan at their table to browse the Live Menu and send orders straight to the kitchen.',
    ratioLabel: '16:10 · 1600×1000',
    iconKey: 'qr',
  },
  {
    id: 'thermal-pass',
    title: '80mm Hot-Pass Thermal Ticket',
    caption: 'Your counter printer spools crisp, itemized phone and QR dockets with bold kitchen notes.',
    ratioLabel: '16:10 · 1600×1000',
    iconKey: 'printer',
  },
  {
    id: 'kitchen-kds',
    title: 'Kitchen Display in Service',
    caption: 'Line cooks clear New, Preparing, and Ready tickets during peak dinner rush with zero re-entry.',
    ratioLabel: '16:10 · 1600×1000',
    iconKey: 'kitchen',
  },
]

export interface PricingTier {
  id: PlanOptionId
  name: string
  audience: string
  price: string
  cadence: string
  shortSummary: string
  description: string
  cta: string
  featured?: boolean
  features: string[]
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'voice-only',
    name: 'Voice Agent',
    audience: 'Takeaway orders & table bookings',
    price: '₹7,999',
    cadence: '/ month per outlet',
    shortSummary: 'AI voice agent to take takeaway orders and book tables',
    description:
      'Dedicated AI voice agent that answers every call, takes accurate takeaway orders against your Live Menu, and books dine-in tables automatically.',
    cta: 'Select Voice Agent',
    features: [
      'AI voice agent for takeaway & pickup orders',
      'Automated dine-in table booking & confirmation',
      'Live Menu, modifier & instant stock sync',
      'Automated trading hours & kitchen cutoff gate',
      'Live Kitchen Display + 80mm thermal auto-print',
      'Caller ID recognition, loyalty & live SMS tracker',
    ],
  },
  {
    id: 'voice-qr-billing',
    name: 'Voice Agent + QR Menu & Billing',
    audience: 'Voice + walk-in QR ordering & bills',
    price: '₹14,999',
    cadence: '/ month per outlet',
    shortSummary: 'Voice agent + walk-in QR online menu, direct kitchen orders & table billing',
    description:
      'Everything in Voice Agent plus an online QR menu for walk-in customers—guests scan at the table, orders go directly to the kitchen, and bills are managed automatically.',
    cta: 'Select Voice + QR System',
    featured: true,
    features: [
      'Everything in Voice Agent (takeaway & table booking)',
      'Walk-in guests scan table QR to browse your Live Menu',
      'QR dine-in orders go directly to kitchen & thermal printer',
      'Automated table bill management, split bills & GST',
      'Single Live Menu synced across phone & QR tables',
      'Unified Z-Reports across takeaway & dine-in sales',
    ],
  },
  {
    id: 'custom',
    name: 'Customize What You Need',
    audience: 'Tailored to your restaurant',
    price: 'Custom',
    cadence: 'built around your workflow',
    shortSummary: 'Pick only the modules you need or request a custom restaurant setup',
    description:
      'Choose the exact combination of voice ordering, table bookings, QR walk-in menus, kitchen routing, billing, or POS integrations your restaurant needs.',
    cta: 'Customize Your Setup',
    features: [
      'Pick only the modules your venue needs',
      'Custom POS, UPI & billing software integrations',
      'Regional Indian languages & custom brand voice',
      'Multi-outlet menu control & shared guest CRM',
      'Custom kitchen station splits & ticket layouts',
      'Dedicated onboarding & tuning by The Velnix',
    ],
  },
]

export const CUSTOM_MODULE_OPTIONS: string[] = [
  'Voice Takeaway Orders',
  'Table Booking',
  'Walk-in QR Online Menu',
  'Direct-to-Kitchen Orders',
  'Table Bill & GST Management',
  'POS / Multi-Outlet Sync',
]

/* --- Platform Architecture Datasets --- */

export interface PipelineStage {
  step: string
  name: string
  latencyMs: number
  summary: string
  spec: string
}

export const ARCHITECTURE_PIPELINE: PipelineStage[] = [
  {
    step: '01',
    name: 'SIP Telephony Edge',
    latencyMs: 90,
    summary: 'Picks up inbound calls on your existing +91 landline or Exotel/Knowlarity trunk with zero hold music.',
    spec: 'Concurrent lines · Mumbai & Bengaluru PoPs',
  },
  {
    step: '02',
    name: 'Noise-Resilient Acoustic VAD',
    latencyMs: 180,
    summary: 'Isolates caller speech from street traffic and 90dB kitchen clatter while tuning to Indian accents.',
    spec: 'Barge-in ready · Code-switched ASR',
  },
  {
    step: '03',
    name: 'Live Menu & Hours Grounding',
    latencyMs: 210,
    summary: 'Validates item availability, enforces mandatory modifiers (sauce, spice, size), and checks kitchen cutoff.',
    spec: 'Zero hallucinations · Strict JSON schema',
  },
  {
    step: '04',
    name: 'KDS & 80mm Thermal Dispatch',
    latencyMs: 120,
    summary: 'Pushes formatted dockets over WebSocket to kitchen displays and ESC/POS thermal printers with retry.',
    spec: 'ESC/POS native · SMS tracker webhook',
  },
]

export interface LanguageSample {
  id: 'english-in' | 'hinglish' | 'hindi' | 'tamil'
  label: string
  region: string
  callerLine: string
  aiReply: string
  extractedJson: string
}

export const LANGUAGE_SAMPLES: LanguageSample[] = [
  {
    id: 'english-in',
    label: 'Indian English',
    region: 'Bengaluru · Mumbai',
    callerLine: '“Hi, can I place a pickup order for two chicken biryani, less spicy, and one butter naan for 7:30?”',
    aiReply: '“Got it—two Hyderabadi Chicken Biryani made mild, plus one Butter Naan for 7:30 PM pickup. Should I text the tracker to this number?”',
    extractedJson: `{
  "intent": "takeaway_order",
  "pickup_time": "19:30 IST",
  "items": [
    { "sku": "chicken_biryani", "qty": 2, "spice": "mild" },
    { "sku": "butter_naan", "qty": 1 }
  ],
  "total_inr": 765,
  "gst_5pct": 36
}`,
  },
  {
    id: 'hinglish',
    label: 'Hinglish',
    region: 'Delhi NCR · Pune',
    callerLine: '“Bhaiya, ek Paneer Tikka Roll aur do Masala Lemonade pack kar do, 20 minute mein aa raha hoon.”',
    aiReply: '“Bilkul, ek Paneer Tikka Roll aur do Masala Lemonade 20 minute mein ready milenge. Mint chutney extra chahiye ya regular?”',
    extractedJson: `{
  "intent": "takeaway_order",
  "pickup_eta_min": 20,
  "items": [
    { "sku": "paneer_tikka_roll", "qty": 1, "pending_modifier": "chutney" },
    { "sku": "masala_lemonade", "qty": 2 }
  ],
  "caller_lang": "hi-en"
}`,
  },
  {
    id: 'hindi',
    label: 'Hindi',
    region: 'Jaipur · Lucknow',
    callerLine: '“Aaj raat aath baje ke liye chaar logon ki table mil jayegi kya? Bahar seating ho toh achha rahega.”',
    aiReply: '“Ji haan, aaj raat 8:00 PM par chaar logon ke liye patio table available hai. Kya main aapke naam se reserve kar doon?”',
    extractedJson: `{
  "intent": "table_reservation",
  "party_size": 4,
  "time_slot": "20:00 IST",
  "zone_preference": "patio_outdoor",
  "status": "slot_held"
}`,
  },
  {
    id: 'tamil',
    label: 'Tamil / Regional',
    region: 'Chennai · Coimbatore',
    callerLine: '“Two ghee roast, one filter coffee parcel pannunga, naan 8 mani-kku vandhu eduthukaren.”',
    aiReply: '“Sure—two Ghee Roast Dosa and one Filter Coffee packed for 8:00 PM pickup. Sambar and coconut chutney included.”',
    extractedJson: `{
  "intent": "takeaway_order",
  "pickup_time": "20:00 IST",
  "items": [
    { "sku": "ghee_roast_dosa", "qty": 2 },
    { "sku": "filter_coffee_parcel", "qty": 1 }
  ],
  "caller_lang": "ta-en"
}`,
  },
]

export interface HardwareGroup {
  category: string
  items: { name: string; detail: string }[]
}

export const HARDWARE_COMPATIBILITY: HardwareGroup[] = [
  {
    category: '80mm Thermal Printers',
    items: [
      { name: 'Epson TM-T88VII / TM-m30II', detail: 'LAN, USB & Bluetooth ESC/POS' },
      { name: 'Star Micronics TSP143III', detail: 'Auto-cut + kitchen buzzer trigger' },
      { name: 'TVS Electronics RP-3200', detail: 'Direct local print-bridge daemon' },
    ],
  },
  {
    category: 'Kitchen Displays (KDS)',
    items: [
      { name: 'Any iPad / Android Tablet', detail: 'Browser WebSocket app · 48ms push' },
      { name: 'Wall-Mounted Touch Monitors', detail: 'High-contrast dark mode for steam/heat' },
      { name: 'Multi-Station Routing', detail: 'Split Grill, Fry & Bar tickets automatically' },
    ],
  },
  {
    category: 'Indian Telephony & SIP',
    items: [
      { name: 'Keep Your Existing +91 Number', detail: 'Conditional or busy-call forwarding in 5 mins' },
      { name: 'Exotel & Knowlarity Trunks', detail: 'Native concurrent call bursting' },
      { name: 'Tata Tele & Jio SIP PRI', detail: 'Enterprise multi-outlet failover' },
    ],
  },
  {
    category: 'Billing, UPI & POS',
    items: [
      { name: 'Dynamic UPI QR on Table Bills', detail: 'GPay, PhonePe, Paytm instant settle' },
      { name: 'GST 5% & Split-Bill Ready', detail: 'HSN/SAC compliant thermal & SMS receipts' },
      { name: 'Petpooja / Custom POS Webhook', detail: 'Two-way item stock & Z-Report sync' },
    ],
  },
]

/* --- Floor Experience Simulator Data --- */

export interface QrSimulatorDish {
  id: string
  name: string
  category: 'Wraps' | 'Mains' | 'Sides' | 'Desserts'
  price: number
  prepMins: number
  tag: string
  description: string
}

export const INTERACTIVE_QR_DISHES: QrSimulatorDish[] = [
  {
    id: 'qr-wrap',
    name: 'Lamb Souvlaki Wrap',
    category: 'Wraps',
    price: 320,
    prepMins: 8,
    tag: 'Bestseller',
    description: 'Char-grilled lamb strips, warm pita, roasted garlic toum, crisp greens.',
  },
  {
    id: 'qr-chicken',
    name: 'Charcoal Chicken Plate',
    category: 'Mains',
    price: 490,
    prepMins: 14,
    tag: 'Chef Pass',
    description: 'Half heritage bird over lemon oregano coals with charred sourdough pita.',
  },
  {
    id: 'qr-halloumi',
    name: 'Crispy Halloumi Fries',
    category: 'Sides',
    price: 260,
    prepMins: 6,
    tag: 'Vegetarian',
    description: 'Golden Cypriot cheese batons dusted with za’atar and pomegranate glaze.',
  },
  {
    id: 'qr-chips',
    name: 'Large Seasoned Chips',
    category: 'Sides',
    price: 180,
    prepMins: 5,
    tag: 'Crisp',
    description: 'Hand-cut twice-fried potatoes tossed in house rosemary chicken salt.',
  },
  {
    id: 'qr-pita',
    name: 'Garlic Butter Pita (2 pcs)',
    category: 'Sides',
    price: 90,
    prepMins: 4,
    tag: 'Add-on',
    description: 'Wood-fired blistered flatbread brushed with confit garlic butter.',
  },
  {
    id: 'qr-baklava',
    name: 'Pistachio Baklava',
    category: 'Desserts',
    price: 130,
    prepMins: 2,
    tag: 'Sweet',
    description: 'Forty crisp phyllo layers soaked in wildflower honey and crushed pistachio.',
  },
]

/* --- Pricing FAQs & Contact Onboarding --- */

export interface FaqItem {
  question: string
  answer: string
}

export const PRICING_FAQS: FaqItem[] = [
  {
    question: 'Do we have to change our existing restaurant phone number?',
    answer:
      'No. You keep the exact +91 number printed on your menus, Google Maps profile, and carry bags. You can route all calls to Passline or forward only when your counter line is busy or unanswered after two rings.',
  },
  {
    question: 'How well does Passline handle noisy kitchens and Indian accents?',
    answer:
      'Passline runs custom acoustic voice-activity detection trained on bustling Indian restaurant counters, paired with code-switched Indian English, Hinglish, Hindi, and regional phrasing so callers speak naturally.',
  },
  {
    question: 'What happens when a dish runs out mid-service?',
    answer:
      'Tap the dish once on your Live Menu or Kitchen Display. Within 0.2 seconds it stops being offered on the phone line and automatically hides on every walk-in Table QR menu.',
  },
  {
    question: 'Does Passline charge any commission per order or per table?',
    answer:
      'Zero. You pay a predictable monthly software rate per outlet (₹7,999 for Voice Agent or ₹14,999 for Voice + QR Menu & Billing). Every rupee of revenue stays in your register.',
  },
  {
    question: 'What if our restaurant Wi-Fi drops during dinner rush?',
    answer:
      'Our local thermal print bridge buffers pending tickets and supports 4G LTE dongle failover so phone orders continue landing cleanly on your 80mm Epson pass.',
  },
  {
    question: 'How fast can The Velnix team take our outlet live?',
    answer:
      'Most single-outlet restaurants go live within 48 hours—we ingest your menu PDF/POS items, configure modifiers and trading hours, test thermal dockets, and run live call rehearsals with your manager.',
  },
]

export const ONBOARDING_TIMELINE = [
  {
    window: 'Hour 0 — 4',
    title: 'Menu & Trading Hours Ingestion',
    detail: 'Send us your menu PDF or POS export. We configure items, mandatory modifiers, GST rules, and cutoff times.',
  },
  {
    window: 'Day 1',
    title: 'Accent & Custom Voice Calibration',
    detail: 'We test dish pronunciation (regional dishes, combos, house specials) on a private sandbox phone line.',
  },
  {
    window: 'Day 2',
    title: 'Call Forwarding & 80mm Pass Live',
    detail: 'Pair your thermal printer & Table QR standees, activate call forwarding, and watch Friday rush flow.',
  },
]
