// Platform pages: what is true across every module. Claims come from the home page (live status link, WhatsApp
// flows, server-side role checks, multi-company) and the module data. No hosting, uptime or certification claims.

const P = '<a href="/pricing">Contact us for pricing</a>';

export const platformIndex = {
  title: 'Qelvix Platform: Cloud ERP with WhatsApp & Multi-Branch Support',
  description: 'The Qelvix platform: cloud access on any device, WhatsApp customer updates, live status links, multi-branch and multi-company accounts, role-based security.',
  eyebrow: 'The Qelvix platform', h1Lead: 'Built for owners,', h1Accent: 'not IT departments.',
  lede: 'One cloud platform under every module: it runs in the browser on any device, keeps customers informed on WhatsApp, handles many branches, and lets each person see only what their role allows.',
  answerTitle: 'What makes Qelvix a platform?',
  answer: 'Every Qelvix module shares the same customers, staff, stock and accounts. Switch modules on as you need them, without new software or retyping. The same platform serves a one-bay garage and a business with many branches.',
  answerPoints: ['Runs in any browser: phone, tablet, computer', 'WhatsApp updates and no-login status links', 'Role-based access enforced on the server'],
  cardsTitle: 'Four things every module gets',
  rowsTitle: 'Why this matters to an owner',
  rows: [
    { title: 'Customers stop calling for updates', text: 'Every customer gets a live status link and WhatsApp messages as their job moves.', points: ['No login, no app', 'Feedback after delivery', 'Service-due reminders that turn into bookings'] },
    { title: 'Every role sees only what it should', text: 'Access is enforced on the server, not just hidden on screen.', points: ['Roles scoped to a branch or the company', 'Audit log of changes', 'Separate data per company'] },
    { title: 'Every rupee reaches the books', text: 'Invoices and payroll post to the general ledger.', points: ['Shop floor and accounts agree', 'Trial balance any day', 'Reports from live data'] },
  ],
  faqs: [
    { q: 'Is Qelvix cloud-based?', a: 'Yes. Qelvix runs in a web browser at app.qelvix.in, so you can use it from the shop, home or on the move, on a phone, tablet or computer.' },
    { q: 'Can I start with a few modules and add more later?', a: 'Yes. Switch on what you need today and add modules or branches any time; the data is already shared.' },
    { q: 'How much does Qelvix cost?', a: `Pricing is quoted for the modules and branches you use. ${P}, and start with a 30-day free trial.` },
  ],
};

export const platform = [
  {
    slug: 'whatsapp-updates', short: 'WhatsApp customer updates', icon: 'chat',
    card: 'Job status, feedback and service reminders on WhatsApp.',
    title: 'WhatsApp Customer Updates for Garages & Service Businesses',
    description: 'Send customers WhatsApp job status updates, one-tap feedback requests and service-due reminders with booking buttons, straight from Qelvix ERP.',
    eyebrow: 'WhatsApp customer updates', h1Lead: 'Updates, feedback and reminders,', h1Accent: 'right in WhatsApp.',
    lede: 'Customers get a message when their job moves, a one-tap way to rate the service, and a reminder with a Book button when the next visit is due. No app to install.',
    answerTitle: 'What does Qelvix send on WhatsApp?',
    answer: 'Three kinds of messages: job status updates with a live tracking link, a feedback request after delivery with one-tap answers, and service-due reminders with Book, Remind me later and Not now buttons so a reminder becomes a booking.',
    answerPoints: ['Status updates with a tracking link', 'One-tap feedback after delivery', 'Reminders with booking buttons'],
    rowsTitle: 'Three messages that change a service business',
    rows: [
      { title: 'Job status', text: 'Every time the job card moves, the customer hears about it.', points: ['Received, in progress, quality check, ready', 'Live tracking link in the message', 'No calls to the front desk'] },
      { title: 'Feedback', text: 'Ask how it went the moment the vehicle is delivered.', points: ['One-tap answers', 'Follow-up question when the answer is "okay"', 'Unhappy customers flagged for a call'] },
      { title: 'Reminders', text: 'The next visit, booked from the chat.', points: ['Service due, PPF renewal, insurance', 'Book a slot from the reminder', 'Remind me later and Not now'] },
    ],
    faqs: [
      { q: 'Do customers need an app?', a: 'No. Messages arrive in WhatsApp, and the tracking link opens in the phone browser.' },
      { q: 'Is WhatsApp included or a paid add-on?', a: `WhatsApp updates are part of Qelvix. ${P} for your setup. <!-- VERIFY: WhatsApp Business API message charges, if any, passed on to the customer -->` },
      { q: 'Which businesses use WhatsApp updates?', a: 'Garages, two-wheeler service centres, car washes and detailing studios use all three. Salons and clinics use reminders and feedback.' },
    ],
    related: [['Vehicle service reminders', '/vehicle-service-reminder-software'], ['Live vehicle tracking', '/modules/tracking'], ['WhatsApp reminders guide', '/blog/whatsapp-service-reminders-for-garages']],
  },
  {
    slug: 'multi-branch', short: 'Multi-branch management', icon: 'grid',
    card: 'Many branches and companies in one account.',
    title: 'Multi-Branch Business Management Software | Qelvix ERP',
    description: 'Run many branches or companies from one Qelvix account: staff scoped to their branch, owners see everything, branch check-in radius, consolidated accounts.',
    eyebrow: 'Multi-branch and multi-company', h1Lead: 'One account,', h1Accent: 'every branch.',
    lede: 'Open a second workshop, clinic or showroom without new software. Staff work in their branch; owners see every branch from one login.',
    answerTitle: 'How do branches work?',
    answer: 'Each branch has its own staff, bays and check-in radius, and roles can be limited to one branch or cover the whole company. Separate businesses can sit in one account as separate companies with their own data.',
    answerPoints: ['Roles scoped to a branch or company', 'Check-in geofence per branch', 'Multi-company in one account'],
    rowsTitle: 'Grow without the chaos',
    rows: [
      { title: 'Branches', text: 'Each location runs its own day.', points: ['Branch staff and bays', 'Branch-level roles', 'Check-in radius per branch'] },
      { title: 'Owner view', text: 'Everything from one login.', points: ['Company-wide roles', 'Reports across branches', 'One customer list'] },
      { title: 'Many companies', text: 'Different businesses, one account.', points: ['Separate data per company', 'Different business types', 'One owner login'] },
    ],
    faqs: [
      { q: 'Can I run a garage and a car wash as separate businesses?', a: 'Yes. Create them as separate companies in one account, or as branches of one company, depending on how you bill and keep accounts.' },
      { q: 'Does pricing change with branches?', a: `Pricing depends on modules and branches. ${P}.` },
    ],
    related: [['Security and multi-tenancy module', '/modules/security'], ['Payroll and HR', '/modules/payroll']],
  },
  {
    slug: 'cloud-and-mobile', short: 'Cloud and mobile access', icon: 'phone',
    card: 'Runs in the browser on any phone, tablet or computer.',
    title: 'Cloud ERP You Can Use on Your Phone | Qelvix ERP',
    description: 'Qelvix is cloud ERP that runs in any browser: manage job cards, billing and staff from a phone, tablet or computer, with nothing to install or back up.',
    eyebrow: 'Cloud and mobile access', h1Lead: 'Your business,', h1Accent: 'on any screen.',
    lede: 'Qelvix runs in the browser, so the counter PC, the owner\'s phone and the technician\'s tablet all see the same live data. Nothing to install.',
    answerTitle: 'Do I need to install anything?',
    answer: 'No. Qelvix is cloud software at app.qelvix.in. Open it in Chrome, Safari or any modern browser on a phone, tablet or computer. Employees use a mobile-friendly self-service portal.',
    answerPoints: ['Nothing to install or update', 'Same data on every device', 'Mobile-friendly employee portal'],
    rowsTitle: 'Why cloud beats desktop software',
    rows: [
      { title: 'Check the shop from anywhere', text: 'Owners do not need to be at the counter.', points: ['Live job status', 'Today\'s revenue and outstanding', 'Staff attendance'] },
      { title: 'No installs, no upgrades', text: 'You always have the latest version.', points: ['Runs in the browser', 'No server in the shop', 'Works on Android, iPhone, Windows and Mac'] },
      { title: 'Staff on their phones', text: 'Technicians and staff self-serve.', points: ['Clock in', 'Assigned jobs', 'Payslips and leave'] },
    ],
    faqs: [
      { q: 'Is there a mobile app?', a: 'Qelvix runs in the phone browser with no install. You can add it to your home screen like an app. <!-- VERIFY: native app availability -->' },
      { q: 'Does it work offline?', a: 'Qelvix needs an internet connection. A mobile data connection is enough.' },
    ],
    related: [['Employee self-service', '/modules/employeeportal'], ['ERP for small business', '/erp-for-small-business']],
  },
  {
    slug: 'security', short: 'Security and access control', icon: 'checks',
    card: 'Server-side role checks, branch scoping and audit logs.',
    title: 'ERP Data Security & Role-Based Access | Qelvix ERP',
    description: 'How Qelvix protects your business data: role-based access enforced on the server, branch-level scoping, separate data per company and full audit logs.',
    eyebrow: 'Security and access control', h1Lead: 'Your data,', h1Accent: 'seen only by the right people.',
    lede: 'Roles decide what each person can open, checks run on the server, every company\'s data is kept separate, and changes are recorded in an audit log.',
    answerTitle: 'How does Qelvix keep data safe?',
    answer: 'Access is role-based and enforced on the server, so hiding a button is never the only protection. Each company\'s data is separate, roles can be limited to a branch, and an audit log records status changes, edits and role updates.',
    answerPoints: ['Server-side permission checks', 'Separate data per company', 'Audit log of changes'],
    rowsTitle: 'Security you can explain to your team',
    rows: [
      { title: 'Roles', text: 'Least access by default.', points: ['Admin, advisor, technician roles', 'Branch or company scope', 'Custom roles'] },
      { title: 'Audit', text: 'A record of every important change.', points: ['Who, what, when', 'Job card and invoice changes', 'Role and user changes'] },
      { title: 'Privacy', text: 'Your customer data is yours.', points: ['We do not sell your data', 'Read our <a href="/privacy-policy">privacy policy</a>', 'Ask us for data export'] },
    ],
    faqs: [
      { q: 'Who can see my customer data?', a: 'Only users in your company, according to their role. Read our <a href="/privacy-policy">privacy policy</a> for how Qelvix handles data.' },
      { q: 'Where is the data hosted?', a: 'Ask us during the trial and we will share hosting and backup details. <!-- VERIFY: hosting region and backups -->' },
    ],
    related: [['Security module', '/modules/security'], ['Multi-branch management', '/platform/multi-branch'], ['Privacy policy', '/privacy-policy']],
  },
];
