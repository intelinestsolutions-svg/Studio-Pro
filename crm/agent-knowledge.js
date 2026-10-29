/**
 * Studio Pro ERM — sales agent knowledge base.
 * Edit this file to change what the agent says and sells. No build step.
 */

export const PRODUCT = {
  name: 'Studio Pro ERM',
  tagline: 'One system for HR, Payroll, Accounting, CRM and Rental.',
  url: 'https://crm.prostudio.my',
  vendor: 'Studio Pro',
  vendorUrl: 'https://prostudio.my',
  whatsapp: '60138699933',
  email: 'sales@prostudio.my',
  phone: '+60138699933',
};

export const PLANS = [
  {
    id: 'Starter',
    name: 'Starter',
    price: 1990,
    currency: 'MYR',
    period: 'perpetual',
    best: false,
    modules: 'Any 2 modules',
    seats: 'Up to 5 users',
    install: 'Self-hosted or Studio Pro cloud',
    support: '30 days setup support',
    features: [
      'Any 2 modules of your choice',
      'Unlimited records',
      'Role-based access (admin / manager / staff)',
      'Offline license — no monthly fee',
      'Email support',
    ],
  },
  {
    id: 'Standard',
    name: 'Standard',
    price: 3990,
    currency: 'MYR',
    period: 'perpetual',
    best: true,
    modules: 'Any 4 modules',
    seats: 'Up to 20 users',
    install: 'Self-hosted or Studio Pro cloud',
    support: '90 days setup support',
    features: [
      'Any 4 modules of your choice',
      'Everything in Starter',
      'Data import from Excel or your old system',
      'Full audit log',
      'WhatsApp + email support',
      'Free updates for 12 months',
    ],
  },
  {
    id: 'Enterprise',
    name: 'Enterprise',
    price: 6990,
    currency: 'MYR',
    period: 'perpetual',
    best: false,
    modules: 'All modules, plus custom',
    seats: 'Unlimited users',
    install: 'Self-hosted or Studio Pro cloud',
    support: '12 months priority support',
    features: [
      'All modules (HR, Payroll, Accounting, CRM, Rental)',
      'Everything in Standard',
      'Custom module built for your workflow',
      'Multi-company / multi-branch',
      'Custom invoice and payslip templates',
      'Priority WhatsApp support',
    ],
  },
];

export const MODULES = [
  {
    id: 'hr',
    icon: '👥',
    name: 'Human Resources',
    short: 'Employee records, departments and leave.',
    points: [
      'Employee directory with departments and positions',
      'Employment types: full-time, part-time, contract, intern',
      'Leave requests with approval workflow',
      'Salary and hire-date history',
    ],
    tellIf: ['employee', 'staff', 'hr', 'leave', 'annual leave', 'worker', 'headcount'],
  },
  {
    id: 'payroll',
    icon: '💸',
    name: 'Payroll',
    short: 'Salary structures, pay runs and payslips.',
    points: [
      'Salary structures with allowances and deductions',
      'Monthly pay runs (draft → processed → paid)',
      'Payslips per employee, per period',
      'Export for bank payment',
    ],
    tellIf: ['payroll', 'salary', 'payslip', 'wages', 'pay run', 'epf', 'socso', 'gaji'],
  },
  {
    id: 'accounting',
    icon: '📊',
    name: 'Accounting',
    short: 'Chart of accounts, invoices and payments.',
    points: [
      'Chart of accounts (asset, liability, equity, income, expense)',
      'Invoices with tax and due dates',
      'Track overdue invoices automatically',
      'Payments in and out, linked to invoices',
    ],
    tellIf: ['account', 'invoice', 'payment', 'ledger', 'bookkeeping', 'finance', 'tax', 'sst'],
  },
  {
    id: 'crm',
    icon: '🤝',
    name: 'CRM',
    short: 'Customers, leads and your sales pipeline.',
    points: [
      'Customer database with tiers (lead → VIP)',
      'Leads with source tracking and stages',
      'Deal pipeline with expected value and close date',
      'No more lost follow-ups in WhatsApp',
    ],
    tellIf: ['crm', 'customer', 'client', 'lead', 'sales', 'pipeline', 'deal', 'quotation'],
  },
  {
    id: 'rental',
    icon: '🚚',
    name: 'Rental',
    short: 'Rentable assets and rental orders.',
    points: [
      'Asset register with daily rates and status',
      'Rental orders: reserved → active → returned',
      'Deposit tracking and overdue detection',
      'Works for vehicles, equipment, property',
    ],
    tellIf: ['rent', 'rental', 'hire', 'booking', 'asset', 'vehicle', 'equipment', 'sewa'],
  },
];

export const OBJECTIONS = [
  {
    id: 'price',
    match: ['expensive', 'price', 'cost', 'cheap', 'discount', 'budget', 'afford', 'how much', 'mahal', 'murah'],
    reply:
      'It is a one-time price, not a monthly fee — so it usually pays for itself in a few months compared to subscription software. Starter is RM1,990 for 2 modules, Standard is RM3,990 for 4, Enterprise is RM6,990 for all 5 plus a custom module. You also own it outright: your data stays on your own server.',
    followUp: 'Which modules would you actually use day to day?',
  },
  {
    id: 'trust',
    match: ['who are you', 'company', 'trust', 'legit', 'scam', 'reference', 'review', 'studio pro'],
    reply:
      'Studio Pro is a web design studio based in Kota Kinabalu, Sabah (prostudio.my), specialising in UX/UI design + wireframes, web design and SEO optimisation. We have been building websites and business systems for local companies since our founding, and the ERM runs live at crm.prostudio.my. You are welcome to visit us or book a demo before paying anything.',
    followUp: 'Would you like me to arrange a demo?',
  },
  {
    id: 'migrate',
    match: ['migrate', 'import', 'existing data', 'excel', 'spreadsheet', 'move', 'transfer', 'old system'],
    reply:
      'Yes — Standard and Enterprise include data import. Send us your Excel files or a backup of your current system and we load your customers, employees and accounts so you start with real data, not an empty system.',
    followUp: 'What are you using right now — Excel, or another system?',
  },
  {
    id: 'design',
    match: ['design', 'figma', 'prototype', 'mockup', 'ui', 'look like', 'screenshot', 'demo'],
    reply:
      'You can see the interface live at crm.prostudio.my — it is a clean, modern dashboard rather than a 1990s accounting screen. Login is admin / admin123 on the demo so you can click through HR, Payroll, Accounting, CRM and Rental yourself, with sample data loaded.',
    followUp: 'Want me to book a 30-minute guided walkthrough instead?',
  },
  {
    id: 'copy',
    match: ['copy', 'someone else', 'share', 'crack', 'pirate'],
    reply:
      'Every installation is licensed to your company with a signed key, so the system runs only on your licensed installation. That protects both of us — and it means your data never has to sit on a shared public server.',
    followUp: 'Do you plan to host it yourself, or have us host it?',
  },
  {
    id: 'modules-confusion',
    match: ['which module', 'what do i need', 'recommend', 'not sure', 'start with'],
    reply:
      'Most businesses start with two: the one that hurts most today, plus CRM so nothing falls through the cracks. If you handle payroll, add Payroll; if you invoice clients, add Accounting. You can install more modules later through the marketplace — nothing to rebuild.',
    followUp: 'Which part of the business gives you the most paperwork right now?',
  },
  {
    id: 'timeline',
    match: ['how long', 'when', 'setup time', 'implementation', 'deploy', 'ready'],
    reply:
      'A standard installation is live the same week: we deploy it, load your data and train your team in one session. Custom modules take 2 to 4 weeks depending on scope.',
    followUp: 'When would you like to be up and running?',
  },
  {
    id: 'hosting',
    match: ['host', 'hosting', 'server', 'cloud', 'on premise', 'saas', 'internet'],
    reply:
      'Two options. We host it for you at your own address like crm.yourcompany.com, or you run it on your own server (a small VPS is enough) so your data never leaves your premises. Same software either way.',
    followUp: 'Do you have a preference for where your data lives?',
  },
];

export const FAQ = [
  {
    q: 'Is it a subscription?',
    a: 'No. You pay once and own the license. Optional support renewals are available but never forced.',
  },
  {
    q: 'Can I add more modules later?',
    a: 'Yes. The marketplace lets you install, disable or remove modules any time without reinstalling the system.',
  },
  {
    q: 'Does it work offline?',
    a: 'The system runs on your own server. License checks are offline, so no internet means no interruption.',
  },
  {
    q: 'How many users can I have?',
    a: 'Starter up to 5, Standard up to 20, Enterprise unlimited. Roles are admin, manager and staff.',
  },
  {
    q: 'Is my data safe?',
    a: 'Your database stays on your own server with daily backups. We never hold your operational data.',
  },
  {
    q: 'Can I get an invoice for my company?',
    a: 'Yes — Studio Pro issues a proper company invoice. Payment by bank transfer or online transfer.',
  },
];

/** Starter questions shown as quick-reply chips. */
export const QUICK_REPLIES = [
  'What does it cost?',
  'Which modules do I need?',
  'Can it handle payroll?',
  'Do you import my Excel data?',
  'Can I see a demo?',
];

export const SYSTEM_SUGGEST = [
  'Book a demo',
  'Get a quote',
  'Talk on WhatsApp',
];
