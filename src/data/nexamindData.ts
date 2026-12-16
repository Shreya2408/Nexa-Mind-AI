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

export type CoreServiceIcon =
  | 'business-automation'
  | '3d-website'
  | 'email-automation'
  | 'whatsapp-automation'
  | 'ai-agents'
  | 'marketing-automation'
  | 'industry-solutions';

export interface CoreServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  tagline: string;
  description: string;
  offers: string[];
  buttonLabel: string;
  icon: CoreServiceIcon;
  scopeServiceId: string;
  visualMetric: string;
  visualNodes: string[];
}

export const CORE_SERVICES: CoreServiceItem[] = [
  {
    id: 'business-automation',
    title: 'Business Automation',
    shortDescription: 'Streamline operations and boost productivity.',
    tagline: 'Make Your Business Work Smarter, Not Harder.',
    description:
      'Streamline your daily operations with intelligent automation systems that eliminate repetitive tasks, reduce manual work, and improve business efficiency.',
    offers: [
      'Automated Lead Capture & Management',
      'CRM & Customer Management Automation',
      'Appointment & Booking Automation',
      'Invoice & Payment Reminder Automation',
      'Business Workflow & Task Automation',
      'Data Synchronisation & App Integration',
    ],
    buttonLabel: 'Explore Business Automation',
    icon: 'business-automation',
    scopeServiceId: 'business-automation',
    visualMetric: '94% Less Manual Entry',
    visualNodes: [
      'Lead Form → CRM Record Sync',
      'Booking Confirmed → Calendar & Invoice',
      'Payment Due → Automated Reminder',
    ],
  },
  {
    id: '3d-website-development',
    title: '3D Website Development',
    shortDescription: 'Create immersive and interactive digital experiences.',
    tagline: 'Turn Your Online Presence Into a Customer-Generating Asset.',
    description:
      'Create extraordinary digital experiences with modern, interactive, and visually immersive websites that capture attention, build credibility, and turn visitors into customers.',
    offers: [
      'Interactive 3D Websites',
      'Conversion-Focused Landing Pages',
      'E-commerce & Portfolio Websites',
      'Custom Website Design & Development',
      'Mobile-Responsive Design',
      'Website Redesign & Optimisation',
    ],
    buttonLabel: 'Explore Website Solutions',
    icon: '3d-website',
    scopeServiceId: '3d-website-development',
    visualMetric: '60 FPS WebGL & Sub-1.5s Load',
    visualNodes: [
      'Interactive 3D Hero & Spatial Canvas',
      'Conversion-First Editorial Architecture',
      'Responsive Desktop, Tablet & Mobile',
    ],
  },
  {
    id: 'email-automation',
    title: 'Email Automation',
    shortDescription: 'Nurture leads and grow customer engagement.',
    tagline: 'Never Let Another Customer Opportunity Go Cold.',
    description:
      'Build stronger customer relationships with intelligent email systems that automatically respond, nurture leads, send reminders, and keep your business connected with customers.',
    offers: [
      'Automated Welcome & Onboarding Emails',
      'Lead Nurturing Email Sequences',
      'Customer Follow-up Campaigns',
      'Appointment & Booking Reminders',
      'Abandoned Cart Email Automation',
      'Customer Re-engagement Campaigns',
    ],
    buttonLabel: 'Explore Email Automation',
    icon: 'email-automation',
    scopeServiceId: 'email-automation',
    visualMetric: 'Instant Welcome & Drip Sequences',
    visualNodes: [
      'Enquiry Received → Instant Reply',
      'Day 2–7 → Tailored Follow-Up Sequence',
      'Dormant Lead → Re-engagement Trigger',
    ],
  },
  {
    id: 'whatsapp-automation',
    title: 'WhatsApp Automation',
    shortDescription: 'Automate conversations and connect with customers faster.',
    tagline: 'Turn Every Conversation Into an Opportunity.',
    description:
      'Connect with customers faster through intelligent WhatsApp automation. Automate conversations, respond to enquiries, manage bookings, and keep customers informed.',
    offers: [
      'Automated WhatsApp Responses',
      'AI-Powered WhatsApp Assistants',
      'Customer Enquiry & Lead Capture',
      'Appointment Booking & Reminders',
      'Order & Payment Notifications',
      'CRM & Customer Support Integration',
    ],
    buttonLabel: 'Explore WhatsApp Solutions',
    icon: 'whatsapp-automation',
    scopeServiceId: 'whatsapp-automation',
    visualMetric: '< 2s Automated WhatsApp Reply',
    visualNodes: [
      'Inbound Message → Instant Qualification',
      'Slot Selected → Booking Confirmation',
      'Status Update → Live Client Alert',
    ],
  },
  {
    id: 'ai-agents-assistants',
    title: 'AI Agents & Assistants',
    shortDescription: 'Build intelligent agents for smarter business operations.',
    tagline: 'Give Your Business an Intelligent Digital Workforce.',
    description:
      'Bring artificial intelligence into your everyday business operations. Deploy intelligent AI agents that assist customers, answer questions, qualify leads, retrieve information, and support your team.',
    offers: [
      'AI Customer Support Agents',
      'Intelligent Website Chatbots',
      'AI Lead Qualification Assistants',
      'AI Sales & Appointment Assistants',
      'Custom Business Knowledge Assistants',
      'AI-Powered Workflow Automation',
    ],
    buttonLabel: 'Explore AI Solutions',
    icon: 'ai-agents',
    scopeServiceId: 'ai-agents-assistants',
    visualMetric: '24/7 Intelligent Triage & Routing',
    visualNodes: [
      'Visitor Question → Knowledge Base Lookup',
      'Lead Qualified → Calendar Slot Offered',
      'Team Escalation → Full Context Brief',
    ],
  },
  {
    id: 'marketing-automation',
    title: 'Marketing Automation',
    shortDescription: 'Reach the right audience at the right time.',
    tagline: 'Attract More Opportunities. Nurture Better Relationships.',
    description:
      'Transform your marketing activities into connected, intelligent systems. Automate lead management, customer engagement, campaign workflows, and follow-ups to help your business grow more efficiently.',
    offers: [
      'Automated Lead Generation Funnels',
      'Lead Scoring & Distribution',
      'Customer Segmentation',
      'Marketing Campaign Automation',
      'Automated Review & Feedback Requests',
      'Marketing Performance Reporting',
    ],
    buttonLabel: 'Explore Marketing Solutions',
    icon: 'marketing-automation',
    scopeServiceId: 'marketing-automation',
    visualMetric: 'Closed-Loop Funnel Attribution',
    visualNodes: [
      'Ad Click → Segmented Landing Funnel',
      'Lead Scored → Priority Routing',
      'Job Complete → Review Request Sent',
    ],
  },
  {
    id: 'industry-solutions',
    title: 'Industry Solutions',
    shortDescription: 'Technology built around the way your business works.',
    tagline: 'Technology Built Around the Way Your Business Works.',
    description:
      'Every industry has different challenges. We create customised digital solutions and intelligent workflows designed around your business processes, customer requirements, and operational goals.',
    offers: [
      'Home Service Business Automation',
      'Real Estate Lead & Enquiry Management',
      'Restaurant & Hospitality Automation',
      'Healthcare Appointment Workflows',
      'E-commerce Business Automation',
      'Professional Services & Agency Solutions',
    ],
    buttonLabel: 'Find Your Industry Solution',
    icon: 'industry-solutions',
    scopeServiceId: 'industry-solutions',
    visualMetric: 'Custom-Fit Vertical Workflows',
    visualNodes: [
      'Industry Intake → Tailored Qualification',
      'Field or Clinic Dispatch → Auto Reminders',
      'Unified Reporting → Clear Growth View',
    ],
  },
];
