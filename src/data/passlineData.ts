export type HeroScenarioId = 'rush' | 'closed'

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
    label: 'Friday Rush Order',
    storeStatus: 'open',
    storeStatusLabel: 'Store Open',
    callerTag: 'Returning Caller · Sam K.',
    callerMeta: '420 pts · Gold Regular · +61 4•• ••• 819',
    pickupLatency: '0.6s',
    callDuration: '00:44',
    connectorLabel: 'Live menu verified · Order #4092 created',
    turns: [
      {
        id: 't1',
        speaker: 'Caller',
        timestamp: '00:02',
        text: '“Hey, can I grab two lamb souvlaki wraps and a large chips for pickup?”',
      },
      {
        id: 't2',
        speaker: 'Passline AI',
        timestamp: '00:07',
        text: '“Welcome back, Sam. For the two lamb wraps—garlic or tzatziki sauce, and any kitchen notes?”',
        annotation: 'Required modifier enforced: sauce_choice',
      },
      {
        id: 't3',
        speaker: 'Caller',
        timestamp: '00:16',
        text: '“Garlic on both, no onion on one. Same mobile for the SMS link?”',
      },
      {
        id: 't4',
        speaker: 'Passline AI',
        timestamp: '00:22',
        text: '“Got it—2 lamb wraps with garlic, one no onion, and large chips. Total is $36.50, ready at 6:45 PM. Texting your live tracker now.”',
        annotation: 'Live stock verified · Exact subtotal readback',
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
          price: '$29.00',
          modifiers: ['+ Garlic Sauce (x2)'],
          note: '** NO ONION (x1) **',
        },
        {
          qty: 1,
          name: 'Large Seasoned Chips',
          price: '$7.50',
          modifiers: ['+ Chicken Salt'],
        },
      ],
      subtotal: '$33.18',
      gst: '$3.32',
      total: '$36.50',
      loyaltyEarned: '+36 PTS → 456 PTS',
      stamps: ['Printed to kitchen', 'SMS tracking sent'],
    },
  },
  closed: {
    id: 'closed',
    label: 'After-Hours Gate',
    storeStatus: 'closed',
    storeStatusLabel: 'Store Closed',
    callerTag: 'Incoming Call · +61 4•• ••• 204',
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
      timestamp: 'FRI 23:18:04 AEST',
      rule: 'Trading hours check: Closed',
      kitchenHours: '11:30 AM – 10:30 PM',
      reopensAt: 'Tomorrow 11:30 AM',
      outcome: 'Order blocked · 0 tickets printed · 0 refunds needed',
    },
  },
}

export const REALITY_CONTRAST = {
  without: [
    'Phone rings off the hook while three walk-in guests wait at the register',
    'Cashier mishears “no onion” or forgets to ask garlic vs tzatziki',
    'Handwritten ticket gets lost or re-entered into the POS between pans',
    'Six callbacks in twenty minutes asking whether order 4092 is ready',
  ],
  with: [
    'Every inbound call answered in 0.6s even when four callers ring at once',
    'Required modifiers, 86’d items, and trading hours enforced from live store state',
    'Order lands on the kitchen board and prints an 80mm ticket in under 2 seconds',
    'Customer receives a live SMS link showing New, Preparing, and Ready',
  ],
}

export const REALITY_LEDGER = [
  { metric: '100%', label: 'Calls answered during peak service' },
  { metric: '0', label: 'Manual POS ticket re-entries' },
  { metric: '100%', label: 'Live menu & 86’d accuracy' },
  { metric: '<2s', label: 'Call confirmation to thermal printer' },
]

export interface AnatomyStep {
  id: string
  stepNumber: string
  timestamp: string
  title: string
  shortLabel: string
  summary: string
  callerBadge: string
  callerQuote: string
  callerNote: string
  systemTitle: string
  systemBadge: string
  systemRows: { key: string; value: string; highlight?: 'sage' | 'ember' }[]
  trackerPreview?: ('New' | 'Preparing' | 'Ready')[]
}

export const ANATOMY_STEPS: AnatomyStep[] = [
  {
    id: 'hours',
    stepNumber: '01',
    timestamp: '00:01',
    title: 'Checks Live Trading Hours',
    shortLabel: 'Trading Hours',
    summary:
      'Before quoting a pickup window, Passline checks the venue’s real-time trading hours and kitchen cutoff. If the pass is closed, it never accepts an order.',
    callerBadge: '0.6s answer · Live schedule gate',
    callerQuote:
      '“Thanks for calling Athena Grill. We’re open for pickup until 10:30 PM—what can I get started for you?”',
    callerNote: 'Instant pickup with natural pacing instead of voicemail trees',
    systemTitle: 'Venue Hours & Kitchen Cutoff Check',
    systemBadge: 'Store Open',
    systemRows: [
      { key: 'Venue ID', value: 'athena-grill-fitzroy' },
      { key: 'Local time', value: 'Fri 18:24:11 AEST' },
      { key: 'Kitchen window', value: '11:30 – 22:30 (Open)', highlight: 'sage' },
      { key: 'Prep lead time', value: '20 min · Pickup 6:45 PM' },
      { key: 'Guardrail', value: 'Closed-store order block armed' },
    ],
  },
  {
    id: 'menu',
    stepNumber: '02',
    timestamp: '00:11',
    title: 'Queries Live Menu & Required Modifiers',
    shortLabel: 'Live Menu',
    summary:
      'Zero static PDFs. Passline queries your live menu graph via MCP, blocks 86’d items instantly, enforces every required modifier, and reads back the exact subtotal.',
    callerBadge: 'Live menu query · Modifier enforcement',
    callerQuote:
      '“For the two lamb wraps—garlic or tzatziki sauce? And any kitchen notes before I lock in $36.50?”',
    callerNote: 'Never guesses a price or skips a mandatory meat, sauce, or spice prompt',
    systemTitle: 'MCP Live Menu & Stock Verification',
    systemBadge: 'Menu Synced',
    systemRows: [
      { key: 'Line item', value: 'Lamb Souvlaki Wrap ×2 ($29.00)' },
      { key: 'Required modifier', value: 'Sauce: Garlic Sauce (Verified)', highlight: 'sage' },
      { key: 'Kitchen note', value: 'Wrap #1: No onion' },
      { key: 'Stock check', value: 'Halloumi Fries: 86’d · Lamb: In stock' },
      { key: 'Exact total', value: '$36.50 (incl. $3.32 GST)', highlight: 'ember' },
    ],
  },
  {
    id: 'caller',
    stepNumber: '03',
    timestamp: '00:26',
    title: 'Recognizes Caller & Loyalty',
    shortLabel: 'Caller ID & CRM',
    summary:
      'Returning callers are recognized by caller ID before they spell their name. Passline pulls past preferences, loyalty tier, and points balance automatically.',
    callerBadge: 'Caller ID matched · Gold Regular',
    callerQuote:
      '“Welcome back, Sam—you’ve got 420 points on file. Shall I text the order tracker to this same mobile?”',
    callerNote: 'Eliminates spelling names over kitchen noise and recognizes repeat guests',
    systemTitle: 'Customer CRM & Loyalty Match',
    systemBadge: 'CRM Linked',
    systemRows: [
      { key: 'Caller ID', value: '+61 4•• ••• 819 (Sam K.)' },
      { key: 'Order history', value: '14 prior orders · Avg $34.80' },
      { key: 'Loyalty tier', value: 'Gold Regular · 420 pts (+36 pending)', highlight: 'sage' },
      { key: 'Saved preference', value: 'Garlic sauce, no onion' },
      { key: 'SMS opt-in', value: 'Confirmed for live tracking link' },
    ],
  },
  {
    id: 'kitchen',
    stepNumber: '04',
    timestamp: '00:38',
    title: 'Fires Straight to Kitchen & Printer',
    shortLabel: 'KDS & Thermal Print',
    summary:
      'The moment the caller confirms, Passline creates the order over WebSocket on the kitchen display and spools a formatted 80mm thermal ticket with automatic retry.',
    callerBadge: 'Order #4092 confirmed · 1.4s to pass',
    callerQuote:
      '“That’s locked in for 6:45 PM pickup at the counter, Sam.”',
    callerNote: 'Zero counter re-entry so staff keep cooking and packing',
    systemTitle: 'WebSocket KDS & Thermal Print Queue',
    systemBadge: 'Printed to Kitchen',
    systemRows: [
      { key: 'Order ID', value: '#4092 · Phone AI' },
      { key: 'KDS push', value: 'WebSocket ACK 48ms → Column: New', highlight: 'sage' },
      { key: 'Printer 01', value: 'Epson TM-T88VII (Hot Pass) · 80mm' },
      { key: 'Print status', value: 'Spooling complete · 0 retries', highlight: 'sage' },
      { key: 'Failsafe', value: 'Auto-retry 3× + counter alert on paper out' },
    ],
  },
  {
    id: 'sms',
    stepNumber: '05',
    timestamp: '00:44',
    title: 'Texts Live Order Tracker',
    shortLabel: 'Live SMS Tracker',
    summary:
      'Passline sends an automated SMS confirmation with a live order-tracking link so customers watch progress without calling the counter back.',
    callerBadge: 'Call ended · SMS dispatched',
    callerQuote:
      '[SMS] Athena Grill: Order #4092 confirmed ($36.50). Ready ~6:45 PM. Track live: passline.link/o/4092',
    callerNote: 'Stops “is my food ready yet” callback loops during peak service',
    systemTitle: 'Twilio SMS & Real-Time Status Link',
    systemBadge: 'SMS Sent',
    systemRows: [
      { key: 'Dispatch', value: 'Twilio SMS · Delivered in 0.9s', highlight: 'sage' },
      { key: 'Tracking URL', value: 'passline.link/o/4092' },
      { key: 'Sync source', value: 'Kitchen Board tap → instant customer view' },
      { key: 'Callback load', value: 'Status check calls eliminated' },
    ],
    trackerPreview: ['New', 'Preparing', 'Ready'],
  },
]

export interface KdsOrder {
  id: string
  customer: string
  channel: 'Phone AI' | 'Walk-in'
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
    customer: 'Maya R.',
    channel: 'Phone AI',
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
    price: '$14.50',
    modifiers: '3 required · Sauce, Salad, Extra',
    inStock: true,
  },
  {
    id: 'm2',
    name: 'Charcoal Chicken Plate',
    category: 'Mains',
    price: '$24.00',
    modifiers: '2 required · Side, Sauce',
    inStock: true,
  },
  {
    id: 'm3',
    name: 'Crispy Halloumi Fries',
    category: 'Sides',
    price: '$11.50',
    modifiers: '1 required · Dip',
    inStock: false,
  },
  {
    id: 'm4',
    name: 'Large Seasoned Chips',
    category: 'Sides',
    price: '$7.50',
    modifiers: '1 required · Salt',
    inStock: true,
  },
]

export interface ZReportDay {
  day: string
  sales: number
  orders: number
  voiceShare: string
  gst: string
}

export const Z_REPORT_WEEK: ZReportDay[] = [
  { day: 'Mon', sales: 1840, orders: 54, voiceShare: '61%', gst: '$167' },
  { day: 'Tue', sales: 2120, orders: 63, voiceShare: '64%', gst: '$193' },
  { day: 'Wed', sales: 2490, orders: 72, voiceShare: '66%', gst: '$226' },
  { day: 'Thu', sales: 3180, orders: 91, voiceShare: '69%', gst: '$289' },
  { day: 'Fri', sales: 4860, orders: 138, voiceShare: '74%', gst: '$442' },
  { day: 'Sat', sales: 5120, orders: 145, voiceShare: '76%', gst: '$465' },
  { day: 'Sun', sales: 3640, orders: 104, voiceShare: '71%', gst: '$331' },
]

export interface PricingTier {
  name: string
  audience: string
  price: string
  cadence: string
  description: string
  cta: string
  featured?: boolean
  features: string[]
}

export const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Single Venue',
    audience: 'Independent takeaways & dine-in kitchens',
    price: '$249',
    cadence: '/ month per venue',
    description:
      'Replace missed dinner-rush calls with one dedicated AI phone cashier connected to your menu and thermal printer.',
    cta: 'Start Pilot',
    features: [
      'Unlimited concurrent inbound voice calls',
      'Live menu, modifier & 86’d instant sync',
      'Automated trading hours gate',
      'Live Kitchen Display + 80mm thermal auto-print',
      'Caller ID recognition, loyalty & live SMS tracker',
      'Daily Z-Report & CSV menu bulk import',
    ],
  },
  {
    name: 'Multi-Location',
    audience: 'Growing hospitality groups (2–15 venues)',
    price: '$599',
    cadence: '/ month · up to 3 venues',
    description:
      'Centralized menu governance, cross-store caller loyalty, and per-venue kitchen routing from one operations workspace.',
    cta: 'Book Group Demo',
    featured: true,
    features: [
      'Everything in Single Venue across all sites',
      'Shared customer loyalty & CRM across locations',
      'Group-wide menu templates with store overrides',
      'Multi-printer routing & offline alert escalation',
      'Targeted SMS re-engagement campaigns',
      'Priority onboarding & voice tuning by The Velnix',
    ],
  },
  {
    name: 'Enterprise & Custom',
    audience: 'Franchises & high-volume restaurant groups',
    price: 'Custom',
    cadence: 'tailored rollout',
    description:
      'Bespoke POS bridges, custom brand voice direction, SLA guarantees, and dedicated engineering support from The Velnix.',
    cta: 'Talk to The Velnix',
    features: [
      'Custom POS & ERP order injection',
      'Dedicated voice persona & dialect tuning',
      'WhatsApp & Walk-in POS early-access rollout',
      'Custom thermal ticket layouts & multi-kitchen splits',
      'Dedicated solutions engineer & rollout playbook',
    ],
  },
]
