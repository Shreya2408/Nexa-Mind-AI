export type ServiceCategory =
  | 'Website Builds'
  | 'Business Automation'
  | 'Optimization & Launch';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: ServiceCategory;
  summary: string;
  bestFor: string;
  timeline: string;
  deliverables: string[];
}

export interface AutomationNode {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  trigger: string;
  latency: string;
  actions: string[];
  payloadExample: Record<string, string>;
}

export const BRAND = {
  name: 'Nexamind',
  email: 'team.nexamindai@gmail.com',
  tagline: 'Tell us what you want to build — we build it for you.',
};

export const SERVICE_CATEGORIES: Array<'All Services' | ServiceCategory> = [
  'All Services',
  'Website Builds',
  'Business Automation',
  'Optimization & Launch',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'local-service-sites',
    number: '01',
    title: 'Local Service & Brochure Sites',
    category: 'Website Builds',
    summary:
      '3–7 page mobile-responsive websites structured around service menus, photo galleries, contact forms, click-to-call/WhatsApp actions, and embedded Google Maps.',
    bestFor:
      'Clinics, dental practices, salons, restaurants, law firms, and local trades.',
    timeline: '2–3 days',
    deliverables: [
      '3–7 custom-coded responsive pages with local schema markup',
      'Direct click-to-call and pre-filled WhatsApp inquiry buttons',
      'Service catalog, practitioner or team grid, and photo gallery',
      'Embedded Google Maps pin with hours and parking directions',
      'Lead capture form routed directly to email and WhatsApp',
    ],
  },
  {
    id: 'high-converting-landing',
    number: '02',
    title: 'High-Converting Landing Pages',
    category: 'Website Builds',
    summary:
      'Focused single-page builds engineered for paid ad campaigns, product launches, webinar registrations, and qualified lead capture.',
    bestFor:
      'Small businesses running Meta or Google Ads, seasonal offers, and B2B workshops.',
    timeline: '1–2 days',
    deliverables: [
      'Single-goal conversion layout with above-the-fold inquiry capture',
      'UTM parameter tracking wired into hidden form fields',
      'Sub-1.5s first contentful paint with zero render-blocking bloat',
      'A/B-ready hero headline and offer block architecture',
      'Pixel, GA4, and webhook event verification before launch',
    ],
  },
  {
    id: 'corporate-b2b-websites',
    number: '03',
    title: 'Corporate & B2B Websites',
    category: 'Website Builds',
    summary:
      'Multi-page architectural websites featuring case studies, investor and press rooms, team directories, and gated downloadable resources—plus optional interactive 3D showcase sections.',
    bestFor:
      'Growing agencies, B2B SaaS teams, consultancies, and multi-office operators.',
    timeline: '2–6 days',
    deliverables: [
      'Modular CMS-backed case studies, press, and resource library',
      'Interactive 3D product or spatial portal sections via HTML5 Canvas / WebGL',
      'Department directory and role-based inquiry routing',
      'Downloadable PDF whitepapers with automated email delivery',
      'Technical SEO architecture and multi-region performance tuning',
    ],
  },
  {
    id: 'portfolios-personal-brands',
    number: '04',
    title: 'Portfolios & Personal Brands',
    category: 'Website Builds',
    summary:
      'Visual-first editorial sites and interactive 3D web experiences built for high-contrast work presentation and direct client booking.',
    bestFor:
      'Photographers, executive coaches, independent consultants, creators, and studios.',
    timeline: '1 week',
    deliverables: [
      'Full-bleed media framing with keyboard-accessible lightbox inspection',
      'Optional custom 3D canvas portal or motion-choreographed landing sequence',
      'Press bio, speaking kit, and client testimonial ledger',
      'Direct consultation scheduler tied to calendar availability',
    ],
  },
  {
    id: 'erp-crm-automation',
    number: '05',
    title: 'ERP & CRM Services Automation',
    category: 'Business Automation',
    summary:
      'Custom ERP and CRM implementation for small-scale businesses: automated lead routing, pipeline stage triggers, invoicing sync, and unified operational dashboards.',
    bestFor:
      'Small businesses replacing scattered spreadsheets with structured daily workflows.',
    timeline: '2–4 weeks',
    deliverables: [
      'Custom CRM/ERP pipeline stages mapped to your actual sales and ops steps',
      'Automated lead assignment by service type, budget, or territory',
      'Invoice generation and payment status sync with accounting tools',
      'Unified operations dashboard showing active jobs, SLAs, and bottlenecks',
      'Role permissions and staff SOP documentation',
    ],
  },
  {
    id: 'whatsapp-automation',
    number: '06',
    title: 'WhatsApp Automation',
    category: 'Business Automation',
    summary:
      'Official WhatsApp Business API workflows that send instant lead acknowledgments, appointment reminders, and interactive catalog or status updates.',
    bestFor:
      'Service providers, clinics, retail stores, and field teams whose customers message first.',
    timeline: '1 week',
    deliverables: [
      'Official WhatsApp Business API verification and template approval',
      'Two-way WhatsApp API sync with your CRM contact records',
      'Automated 24-hour and 2-hour appointment reminder dispatches',
      'Structured intake bot capturing name, service needed, and preferred slot',
      'Human handoff alerts when a prospect asks a custom question',
    ],
  },
  {
    id: 'email-automation',
    number: '07',
    title: 'Email Automation',
    category: 'Business Automation',
    summary:
      'Behavioral onboarding sequences, CRM-triggered follow-ups, quote reminders, and recurring client newsletters built with verified deliverability.',
    bestFor:
      'B2B teams, SaaS products, agencies, and subscription businesses.',
    timeline: '1 week',
    deliverables: [
      'SPF, DKIM, and DMARC DNS authentication setup',
      'Multi-step onboarding and post-inquiry follow-up sequences',
      'CRM deal-stage triggers for proposals, renewals, and check-ins',
      'Plain-text and editorial HTML email templates tested across clients',
    ],
  },
  {
    id: 'booking-appointment-systems',
    number: '08',
    title: 'Booking & Appointment Systems',
    category: 'Business Automation',
    summary:
      'Self-serve scheduling with two-way Google/Outlook calendar sync, buffer rules, staff round-robin routing, and upfront deposit collection.',
    bestFor:
      'Consultants, fitness studios, clinics, salons, and discovery-call sales teams.',
    timeline: '1–2 weeks',
    deliverables: [
      'Real-time availability calendar embedded directly on your website',
      'Two-way sync preventing double-bookings across staff calendars',
      'Stripe or Razorpay upfront deposit collection at booking time',
      'Automated reschedule links and no-show reduction reminders',
    ],
  },
  {
    id: 'ui-ux-redesign-audits',
    number: '09',
    title: 'UI/UX Redesign & Audits',
    category: 'Optimization & Launch',
    summary:
      'Line-by-line usability, Core Web Vitals, and mobile layout overhaul for outdated or slow websites losing qualified inquiries.',
    bestFor:
      'Established businesses with legacy sites that fail mobile speed or clarity checks.',
    timeline: '1–3 weeks',
    deliverables: [
      'Annotated UX friction audit across desktop and 375px mobile viewports',
      'Core Web Vitals remediation (LCP, CLS, image compression, font loading)',
      'Clearer service hierarchy and simplified quote/contact pathways',
      'Accessibility contrast and keyboard navigation compliance check',
    ],
  },
  {
    id: 'domain-hosting-ssl',
    number: '10',
    title: 'Domain, Hosting & SSL Setup',
    category: 'Optimization & Launch',
    summary:
      'End-to-end domain registration, DNS record configuration, edge cloud hosting deployment, and automated SSL certificate renewal.',
    bestFor:
      'New launches, domain migrations, and teams consolidating scattered DNS providers.',
    timeline: '2–4 days',
    deliverables: [
      'Domain availability check, registration, and registrar lock setup',
      'Clean DNS zone migration (A, CNAME, MX, TXT) with zero email downtime',
      'Global edge CDN hosting with automatic HTTPS / TLS 1.3 SSL',
      'Uptime monitoring alerts routed to your operations team',
    ],
  },
];

export const AUTOMATION_NODES: AutomationNode[] = [
  {
    id: 'capture',
    step: 'Node 01',
    title: 'Custom Website / Landing Page',
    subtitle: 'Structured inquiry & booking capture',
    trigger: 'Form submit or booking slot confirmed',
    latency: '< 180 ms',
    actions: [
      'Validates phone format, service selection, and UTM campaign tags',
      'Deduplicates returning contacts against existing client records',
      'Dispatches signed webhook payload to the automation router',
    ],
    payloadExample: {
      event: 'inquiry.created',
      source: 'nexamind-web/clinic-booking',
      contact: '+1-555-0194',
      service: 'WhatsApp Automation + Booking',
      utm_campaign: 'local_search_q4',
    },
  },
  {
    id: 'followup',
    step: 'Node 02',
    title: 'WhatsApp & Email Instant Follow-Up',
    subtitle: 'Two-way API confirmation within seconds',
    trigger: 'Webhook event: inquiry.created',
    latency: '1.4 sec',
    actions: [
      'Sends approved WhatsApp Business API confirmation with calendar link',
      'Delivers itemized scope summary via SPF/DKIM-authenticated email',
      'Logs inbound WhatsApp replies directly to the prospect thread',
    ],
    payloadExample: {
      channel: 'whatsapp_business_api',
      template: 'scope_acknowledgment_v2',
      status: 'delivered',
      reply_window: '24h_session_open',
      email_sequence: 'onboarding_day_0',
    },
  },
  {
    id: 'sync',
    step: 'Node 03',
    title: 'CRM & ERP Pipeline Sync',
    subtitle: 'Deal creation, task routing & invoicing prep',
    trigger: 'Contact verified & scope tagged',
    latency: '2.1 sec',
    actions: [
      'Creates deal card in CRM under "Qualified — Ready for Scope Call"',
      'Assigns follow-up task and SLA timer to the responsible team member',
      'Prepares draft invoice / deposit link in ERP upon stage advance',
    ],
    payloadExample: {
      pipeline: 'Small_Business_Ops',
      stage: 'qualified_inquiry',
      erp_invoice_draft: 'INV-2026-0418',
      assigned_owner: 'ops_lead',
      sla_deadline: '15_minutes',
    },
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Process Audit & Scope Lock',
    duration: 'Days 1–3',
    detail:
      'We map how inquiries, bookings, invoices, and customer updates currently move through your business, then lock exact deliverables before writing code.',
  },
  {
    step: '02',
    title: 'Editorial UI & 3D Architecture',
    duration: 'Days 4–10',
    detail:
      'We design and prototype responsive page layouts, interactive 3D canvas portals where needed, and exact database/API schemas in staging.',
  },
  {
    step: '03',
    title: 'Engineering & Workflow Wiring',
    duration: 'Weeks 2–4',
    detail:
      'We build the React or self-contained web frontend, connect WhatsApp Business API, email sequences, booking calendars, and CRM/ERP webhooks.',
  },
  {
    step: '04',
    title: 'Domain, SSL & Live Handover',
    duration: 'Launch Week',
    detail:
      'We verify DNS, TLS 1.3 SSL, Core Web Vitals, and live webhook retries, then hand over clean documentation and direct support via team.nexamindai@gmail.com.',
  },
];

export const MISSION = {
  headline:
    'Give small-scale businesses the same web craft, 3D presence, and automated operations usually reserved for enterprise teams.',
  body: 'Most small operators lose hours every week to manual WhatsApp replies, missed follow-ups, and disconnected spreadsheets. Our mission at Nexa Mind AI is to build lean websites, custom 3D showcases, and practical ERP/CRM workflows that run reliably from day one—without bloated retainers or unnecessary complexity.',
};

export interface ClientReview {
  id: string;
  quote: string;
  author: string;
  role: string;
  scope: string;
}

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    quote:
      'Our 5-page clinic site and WhatsApp booking reminders went live in 3 days. Front-desk rescheduling calls dropped immediately because patients confirm slots straight on WhatsApp.',
    author: 'Dr. Kavita Nair',
    role: 'Director, Harbour Dental Studio',
    scope: 'Local Service Site + WhatsApp Automation',
  },
  {
    id: 'rev-2',
    quote:
      'We replaced four messy spreadsheets with one CRM and invoicing pipeline. Every website quote request now creates a client record, sends an instant email summary, and assigns follow-up.',
    author: 'Rohan Deshmukh',
    role: 'Founder, Oakwood Contracting',
    scope: 'ERP & CRM Services Automation',
  },
  {
    id: 'rev-3',
    quote:
      'Nexa Mind AI delivered our high-converting campaign landing page in 48 hours and wired our email drip sequence cleanly. Clear deliverables, zero fluff, and fast page load speeds.',
    author: 'Elena Brooks',
    role: 'Head of Ops, Veridian Advisory',
    scope: 'Landing Page + Email Automation',
  },
];

export type SupportedTradeIcon =
  | 'plumbing'
  | 'carpentry'
  | 'faucet'
  | 'roofing'
  | 'landscaping'
  | 'hvac'
  | 'laundry';

export interface SupportedTrade {
  id: string;
  number: string;
  title: string;
  icon: SupportedTradeIcon;
  description: string;
  highlight: string;
}

export const SUPPORTED_TRADES: SupportedTrade[] = [
  {
    id: 'plumbing',
    number: '01',
    title: 'Plumbing',
    icon: 'plumbing',
    description:
      'Emergency dispatch booking, leak & pipe repair quote forms, and automated WhatsApp job confirmations.',
    highlight: '24/7 Dispatch & Quotes',
  },
  {
    id: 'carpentry',
    number: '02',
    title: 'Carpentry',
    icon: 'carpentry',
    description:
      'Custom woodwork portfolios, project estimation intake, and milestone updates synced to your CRM.',
    highlight: 'Project Portfolios & Estimates',
  },
  {
    id: 'faucet-services',
    number: '03',
    title: 'Faucet Services',
    icon: 'faucet',
    description:
      'Fast fixture repair and replacement booking with instant slot scheduling and automated service reminders.',
    highlight: 'Quick Fixture Booking',
  },
  {
    id: 'roofing',
    number: '04',
    title: 'Roofing',
    icon: 'roofing',
    description:
      'Storm inspection requests, before-and-after galleries, and high-converting local lead capture.',
    highlight: 'Inspection Lead Capture',
  },
  {
    id: 'landscaping',
    number: '05',
    title: 'Landscaping',
    icon: 'landscaping',
    description:
      'Recurring lawn care subscriptions, seasonal cleanup booking, and visual showcase galleries.',
    highlight: 'Recurring Maintenance Plans',
  },
  {
    id: 'hvac',
    number: '06',
    title: 'HVAC',
    icon: 'hvac',
    description:
      'Heating & cooling tune-up scheduling, seasonal maintenance alerts, and automated technician routing.',
    highlight: 'Seasonal Tune-Up Routing',
  },
  {
    id: 'laundry-services',
    number: '07',
    title: 'Laundry Services',
    icon: 'laundry',
    description:
      'Pickup & delivery order forms, wash-and-fold pricing menus, and real-time WhatsApp status updates.',
    highlight: 'Pickup & Delivery Automation',
  },
];
