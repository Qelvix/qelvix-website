// Company and legal pages, plus the FAQ lists used on the home page and /faq.
// Rules: never a price, always "contact for pricing"; the 30-day free trial is the offer; no invented facts about the
// company (founding year, team size, customers, address). VERIFY marks text the owner must confirm; the legal pages in
// particular need the registered business name and address and a lawyer's review before they are final.

const P = '<a href="/pricing">Contact us for pricing</a>';

export const homeFaqs = [
  { q: 'What is Qelvix ERP?', a: 'Qelvix ERP is cloud business management software for Indian small businesses. It connects job cards, bookings, GST-ready billing, inventory, purchasing, payroll and accounting, and keeps customers updated with a live status link and WhatsApp messages.' },
  { q: 'Which businesses is Qelvix for?', a: 'Garages and two-wheeler service centres, car washes and detailing studios, car accessories shops, doctor clinics, salons and beauty parlours, restaurants and restaurant chains, retail showrooms and logistics companies. See <a href="/industries">all industries</a>.' },
  { q: 'How much does Qelvix cost?', a: `We do not publish a price list, because every business switches on different modules and branches. ${P} and we will quote for your setup. You can start with a 30-day free trial.` },
  { q: 'Is there a free trial?', a: 'Yes. You get 30 days free with full access. We set up your company for your kind of business and help you load your customers and parts. No card needed. See the <a href="/free-trial">free trial</a>.' },
  { q: 'Does Qelvix make GST invoices?', a: 'Yes. Invoices carry labour, parts and GST tax lines, support e-invoicing (IRN) and e-way bills, track paid and partial payments, and post to your accounts.' },
  { q: 'Can I use Qelvix on my phone?', a: 'Yes. Use the Qelvix mobile app, or open Qelvix in the browser on any phone, tablet or computer. Staff have a mobile-friendly self-service portal.' },
];

export const generalFaqs = [
  ...homeFaqs,
  { q: 'Do my customers need an app to track their vehicle?', a: 'No. Every job has a live status page that opens from a link or QR code with no login, and customers also get WhatsApp updates.' },
  { q: 'Can I manage more than one branch?', a: 'Yes. One account holds many branches, and roles can be limited to one branch while owners see everything. See <a href="/platform/multi-branch">multi-branch management</a>.' },
  { q: 'Can you import my existing data?', a: 'Yes. Bring your customers, vehicles and parts in Excel and we help you load them during your trial. <!-- VERIFY: import process -->' },
  { q: 'Is my data safe?', a: 'Access is role-based and enforced on the server, each company\'s data is separate, and changes are recorded in an audit log. See <a href="/platform/security">security</a> and our <a href="/privacy-policy">privacy policy</a>.' },
  { q: 'Who owns the data I put into Qelvix?', a: 'You do. We process it only to provide the service to you. See our <a href="/privacy-policy">privacy policy</a>.' },
  { q: 'What happens after the 30-day trial?', a: `If Qelvix fits, you move to a monthly subscription for the modules you choose and keep working with your data. If not, you simply stop. ${P}.` },
  { q: 'How do I get support?', a: 'Call or WhatsApp +91 99479 19201 or email hello@qelvix.in.' },
];

const demoFaqs = [
  { q: 'Is the demo free?', a: 'Yes. The demo is free and there is no obligation to buy.' },
  { q: 'Can I try Qelvix myself after the demo?', a: 'Yes. Start the <a href="/free-trial">30-day free trial</a> and run your real work on Qelvix. No card needed.' },
  { q: 'Will you tell me the price in the demo?', a: 'We quote for your setup: the modules you choose and your number of branches. Ask us during the demo or see <a href="/pricing">how pricing works</a>.' },
];

const contactLd = {
  '@type': 'ContactPage',
  name: 'Contact Qelvix',
  url: 'https://www.qelvix.in/contact',
  mainEntity: { '@id': 'https://www.qelvix.in/#organization' },
};

const legalWrap = (b, html) => {
  const toc = [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map((m) => `<li><a href="#${m[1]}">${m[2]}</a></li>`).join('');
  return `  <section class="section section-alt" aria-label="Policy text">
    <div class="wrap layout-aside">
      <div class="prose">${html}</div>
      <aside class="aside-card" aria-label="Contents"><nav class="toc toc-only" aria-label="Contents"><p>Contents</p><ol>${toc}</ol></nav></aside>
    </div>
  </section>`;
};

export const pages = [
  {
    path: 'about', priority: 0.6,
    title: 'About Us | Qelvix Cloud ERP for Indian Businesses',
    description: 'Qelvix builds cloud ERP for Indian small businesses: garages, car washes, clinics, salons and shops. Why we built it, what we believe and how we work.',
    crumbs: [['About', 'about']],
    body: (b) => [
      b.hero({ crumbs: [['About', 'about']], variant: 'center', eyebrow: 'About Qelvix', h1Lead: 'Software for the businesses', h1Accent: 'that keep India moving.', lede: 'Garages, car washes, clinics, salons and shops run on long days and thin margins. Qelvix gives them one connected system that is set up for their trade and simple enough to use on a phone.', note: false, second: { label: 'Contact us', href: '/contact' }, after: b.heroVisual('industries') }),
      b.splitSection({ id: 'why', alt: true, eyebrow: 'Why we built Qelvix', title: 'Small businesses deserve connected software too.', inner: `<div class="prose reveal"><p>Most small service businesses in India run on a mix of paper job cards, a billing app, a spreadsheet for stock, a notebook for salaries and WhatsApp for everything else. Every handover between them loses something: a part not billed, a customer not called back, a salary calculated wrong.</p><p>Large companies solve this with ERP software, but those systems are built for big teams and need consultants to set up. We built Qelvix to give a one-bay garage or a neighbourhood clinic the same connected system, set up for their kind of business, on any device, with a mobile app and browser access.</p><p>Qelvix is one platform with fifteen modules. Each business type switches on the screens it needs and hides the rest, so a salon never sees a bay planner and a garage never sees a stylist calendar.</p></div>` }),
      b.section({ id: 'beliefs', eyebrow: 'What we believe', title: 'How we build and how we work.', inner: b.zigzag([
        { title: 'Built for owners', text: 'Every screen should make sense to a business owner, not just to an accountant or an IT team.', points: ['Set up for your trade', 'Works on a phone', 'Plain words, not jargon'] },
        { title: 'Customers come first', text: 'Live status links and WhatsApp updates exist because your customers should not have to call you to find out what is happening.', points: ['No-login status link', 'WhatsApp updates and reminders', 'Feedback after every job'] },
        { title: 'Honest selling', text: 'Try it free for 30 days on your own work. We quote for the modules you use, with no one-size plans and no lock-in.', points: ['30 days free, no card', 'Monthly subscription by module', 'Your data is yours'] },
      ]) }),
      b.section({ id: 'numbers', alt: true, eyebrow: 'Qelvix at a glance', title: 'What you get.', inner: b.bento([
        { icon: 'grid', title: '15 connected modules', text: 'Job cards to payroll to the general ledger, in one system.', href: '/modules', link: 'See the modules', points: ['Job cards and bookings', 'GST invoices with e-invoice and e-way bill', 'Payroll with PF and ESI'] },
        { icon: 'wrench', title: '8 industry setups', text: 'Garages, automotive, car wash, clinics, salons, restaurants, retail and logistics.', href: '/industries', link: 'See the industries' },
        { icon: 'chat', title: 'WhatsApp built in', text: 'Status updates, feedback and reminders for your customers.', href: '/platform/whatsapp-updates', link: 'See WhatsApp updates' },
      ]) }),
      b.endCta({ title: 'See if Qelvix fits your business.' }),
    ].join('\n\n'),
    extraLd: [{ '@type': 'AboutPage', name: 'About Qelvix', url: 'https://www.qelvix.in/about', mainEntity: { '@id': 'https://www.qelvix.in/#organization' } }],
  },

  {
    path: 'contact', priority: 0.7,
    title: 'Contact Qelvix | WhatsApp, Phone & Email Support',
    description: 'Contact Qelvix on WhatsApp, phone or email for a demo, a 30-day free trial or pricing for your business. +91 99479 19201, hello@qelvix.in.',
    crumbs: [['Contact', 'contact']],
    faqs: [
      { q: 'How quickly will you reply?', a: 'We reply on WhatsApp or email, usually the same working day. <!-- VERIFY: response time -->' },
      { q: 'Can I get pricing without a demo?', a: 'Yes. Tell us your business type, the modules you need and the number of branches, and we will send a quote.' },
    ],
    body: (b) => [
      b.hero({ crumbs: [['Contact', 'contact']], eyebrow: 'Contact', h1Lead: 'Talk to us about', h1Accent: 'your business.', lede: 'Ask for a demo, start your 30-day free trial or get pricing for your setup. WhatsApp is the fastest way to reach us.', note: false, buttons: false,
        aside: `<div class="reveal" data-reveal="right">${b.leadForm({ source: 'contact', title: 'Send us a message', sub: 'Tell us about your business. We reply on WhatsApp or by phone.', button: 'Send on WhatsApp' }).replace('<p class="lead-badge">', '<p class="lead-badge" hidden>')}</div>` }),
      `  <section class="section section-alt section-tight" aria-label="Ways to contact us">
    <div class="wrap">
      <div class="contact-grid reveal-group">
        <div class="contact-card" style="--i:0"><span class="module-icon">${b.icon('chat')}</span><h2>WhatsApp</h2><p>The fastest way to reach us for a demo, trial or price.</p><a class="pill pill-accent" href="https://wa.me/919947919201" target="_blank" rel="noopener">Chat on WhatsApp</a></div>
        <div class="contact-card" style="--i:1"><span class="module-icon">${b.icon('phone')}</span><h2>Phone</h2><p>Call us during business hours.</p><p><a class="text-link" href="tel:+919947919201">+91 99479 19201</a><br><a class="text-link" href="tel:+919744735749">+91 97447 35749</a></p></div>
        <div class="contact-card" style="--i:2"><span class="module-icon">${b.icon('mail')}</span><h2>Email</h2><p>For detailed requirements, documents or billing questions.</p><p><a class="text-link" href="mailto:hello@qelvix.in">hello@qelvix.in</a></p></div>
      </div>
    </div>
  </section>`,
      b.faqSplit([
        { q: 'How quickly will you reply?', a: 'We reply on WhatsApp or email, usually the same working day. <!-- VERIFY: response time -->' },
        { q: 'Can I get pricing without a demo?', a: 'Yes. Tell us your business type, the modules you need and the number of branches, and we will send a quote.' },
      ], 'Before you get in touch'),
    ].join('\n\n'),
    extraLd: [contactLd],
  },

  {
    path: 'demo', priority: 0.8,
    title: 'Book a Free Demo | Qelvix ERP',
    description: 'Book a free demo of Qelvix ERP. We show you job cards, GST billing, stock, payroll and WhatsApp updates set up for your kind of business.',
    crumbs: [['Book a demo', 'demo']],
    faqs: demoFaqs,
    body: (b) => [
      b.hero({ crumbs: [['Book a demo', 'demo']], eyebrow: 'Free demo', h1Lead: 'See Qelvix working', h1Accent: 'for your kind of business.', lede: 'Tell us what you run and we will show you Qelvix set up for it: your job cards or bookings, your bills, your stock and your staff. Ask anything, then decide if you want the 30-day free trial.', note: false, buttons: false,
        aside: `<div class="reveal" data-reveal="right">${b.leadForm({ source: 'demo', title: 'Book your free demo', sub: 'Leave your number. We get back to you on WhatsApp or by phone to fix a time.', button: 'Book my demo' }).replace(/<p class="lead-badge">[\s\S]*?<\/p>/, `<p class="lead-badge">${b.icon('calendar')}Free demo · no obligation</p>`).replace('to set up your trial', 'to fix a time for your demo')}</div>` }),
      b.section({ id: 'video', eyebrow: 'Watch first', title: 'See Qelvix in 80 seconds.', center: true, sub: 'A quick look using a sample workshop. In your own demo we show the setup for your business. <a class="accent" href="/demo-video">Open the video on its own page</a>.', inner: b.videoPlayer({ chapters: true }) }),
      b.section({ id: 'what', alt: true, eyebrow: 'In the demo', title: 'What we show you.', inner: b.cardGrid([
        { icon: 'clipboard', title: 'Your daily work', text: 'Job cards, bookings or orders, set up the way your business runs.', href: '/modules/jobcards' },
        { icon: 'receipt', title: 'GST billing', text: 'Invoices with e-invoice and e-way bill, and payment tracking.', href: '/modules/invoices' },
        { icon: 'package', title: 'Stock and purchasing', text: 'Low-stock alerts, purchase orders and vendors.', href: '/modules/inventory' },
        { icon: 'users', title: 'Staff and payroll', text: 'Attendance, salaries with PF and ESI, and payslips.', href: '/modules/payroll' },
        { icon: 'chat', title: 'WhatsApp updates', text: 'Status links, feedback and reminders for your customers.', href: '/platform/whatsapp-updates' },
        { icon: 'grid', title: 'Reports and branches', text: 'Daily numbers for one shop or many branches.', href: '/platform/multi-branch' },
      ], { linkLabel: 'Learn more' }) }),
      b.section({ id: 'how', eyebrow: 'How it works', title: 'From request to demo.', inner: b.stepList([
        { title: 'Send your details', text: 'Fill in the form or message us on WhatsApp with your business type.' },
        { title: 'We fix a time', text: 'We get back to you on WhatsApp or by phone.' },
        { title: 'See it for your business', text: 'We walk you through Qelvix set up for your trade and answer your questions.' },
        { title: 'Try it or get a quote', text: 'Start the 30-day free trial, or ask us for pricing for the modules you need.' },
      ]) }),
      b.faqSplit(demoFaqs, 'Demo questions'),
      b.endCta({ title: 'Prefer to try it yourself?', second: { label: 'Contact us', href: '/contact' } }),
    ].join('\n\n'),
  },

  // Watch page for the demo video. Google only indexes a video on a page that is mainly that video, so keep this page short.
  {
    path: 'demo-video', priority: 0.7, kind: 'watch',
    title: 'Qelvix ERP Demo Video: See It in 80 Seconds',
    description: 'Watch the 80-second Qelvix ERP demo: job cards, customer tracking, GST invoices, stock, attendance, payroll, accounts and reports in one system.',
    crumbs: [['Demo video', 'demo-video']],
    extraLd: (b) => [b.videoLd()],
    body: (b) => [
      b.hero({ crumbs: [['Demo video', 'demo-video']], variant: 'center', eyebrow: 'Demo video', h1Lead: 'Qelvix ERP demo video,', h1Accent: 'in 80 seconds.', lede: 'One sample workshop, from the job card to the accounts.', note: false, buttons: false,
        after: b.videoPlayer({ chapters: true, after: '<div class="cta-row"><a class="pill pill-accent pill-lg" href="/free-trial">Start 30-day free trial</a><a class="pill pill-outline pill-lg js-open-demo" href="/demo">Book a free demo</a></div>' }) }),
    ].join('\n\n'),
  },

  {
    path: 'pricing', priority: 0.9,
    title: 'Pricing: Get a Quote for Your Business | Qelvix ERP',
    description: 'Qelvix ERP pricing is quoted for the modules and branches you use. Contact us for pricing and start with a 30-day free trial with setup help.',
    crumbs: [['Pricing', 'pricing']],
    faqs: [
      { q: 'Why don\'t you publish prices?', a: 'Every business switches on a different set of modules and branches. A garage with three bays and a clinic with a pharmacy need different things, so we quote for your setup instead of forcing you into a plan.' },
      { q: 'How do I get a price?', a: 'Message us on WhatsApp, call or email with your business type, the modules you need and the number of branches. We send a quote, usually after a short call.' },
      { q: 'Is there a free trial?', a: 'Yes. 30 days free with full access and setup help. No card needed.' },
      { q: 'Are WhatsApp updates extra?', a: 'WhatsApp customer updates are a built-in feature. Meta\'s WhatsApp Business messaging charges apply and are paid directly to Meta.' },
      { q: 'Can I add modules or branches later?', a: 'Yes. Switch on modules or add branches any time; we update your quote.' },
    ],
    body: (b) => [
      b.hero({ crumbs: [['Pricing', 'pricing']], variant: 'center', eyebrow: 'Pricing', h1Lead: 'Pay for what you use.', h1Accent: 'Contact us for pricing.', lede: 'We quote Qelvix for the modules and branches your business needs, so you never pay for screens you will not use. Start with a 30-day free trial, then decide.', second: { label: 'Contact for pricing', href: '/contact' }, note: false, after: b.heroVisual('pricing') }),
      b.offerBand('Get your quote, or start free today.').replace('<section class="section"', '<section class="section section-tight pricing-offer"'),
      b.splitSection({ id: 'how', alt: true, eyebrow: 'How pricing works', title: 'How your price is set.', sub: 'Three things decide your monthly subscription. Tell us about them and we send a quote.', inner: b.timeline([
        { title: 'Your modules', text: 'Start with the few you need, such as job cards and billing, and add payroll or accounting later.' },
        { title: 'Your branches', text: 'One location or many. Every branch shares the same customers, stock and accounts.' },
        { title: 'Monthly subscription', text: 'After the free trial you pay monthly for the modules you choose. Add or drop modules as your needs change.' },
      ]) }),
      b.section({ id: 'included', eyebrow: 'Always included', title: 'What every Qelvix account gets.', inner: b.bento([
        { icon: 'chat', title: 'WhatsApp updates', text: 'Status, feedback and reminders for your customers. Meta messaging charges are paid directly to Meta.', points: ['Job status updates', 'Feedback requests', 'Service-due reminders'] },
        { icon: 'pin', title: 'Live status links', text: 'No-login tracking page for every job.' },
        { icon: 'checks', title: 'Role-based security', text: 'Server-side permissions and audit logs.' },
        { icon: 'phone', title: 'App and browser', text: 'Mobile app, or any browser on a phone, tablet or computer.' },
        { icon: 'replay', title: 'Updates', text: 'New features arrive without installing anything.' },
        { icon: 'users', title: 'Help from people', text: 'Support on WhatsApp, phone and email.' },
      ]) }),
      b.faqSplit([
        { q: 'Why don\'t you publish prices?', a: 'Every business switches on a different set of modules and branches. A garage with three bays and a clinic with a pharmacy need different things, so we quote for your setup instead of forcing you into a plan.' },
        { q: 'How do I get a price?', a: 'Message us on WhatsApp, call or email with your business type, the modules you need and the number of branches. We send a quote, usually after a short call.' },
        { q: 'Is there a free trial?', a: 'Yes. 30 days free with full access and setup help. No card needed.' },
        { q: 'Are WhatsApp updates extra?', a: 'WhatsApp customer updates are a built-in feature. Meta\'s WhatsApp Business messaging charges apply and are paid directly to Meta.' },
        { q: 'Can I add modules or branches later?', a: 'Yes. Switch on modules or add branches any time; we update your quote.' },
      ], 'Pricing questions', { alt: true }),
    ].join('\n\n'),
  },

  {
    path: 'free-trial', priority: 0.9,
    title: 'Start 30-Day Free Trial | Qelvix ERP',
    description: 'Try Qelvix ERP free for 30 days: job cards, GST billing, inventory, payroll and WhatsApp updates, set up for your business. No card needed.',
    crumbs: [['Free trial', 'free-trial']],
    body: (b) => [
      b.hero({ crumbs: [['Free trial', 'free-trial']], eyebrow: '30-day free trial', h1Lead: 'Try Qelvix free', h1Accent: 'for 30 days.', lede: 'Run your real jobs, bills and staff on Qelvix for a month. We set it up for your business and help you load your data. No card needed.', note: false, second: { label: 'Talk to us first', href: '/contact' } }),
      b.section({ id: 'how', alt: true, eyebrow: 'How the trial works', title: 'From sign-up to running in days.', inner: b.stepList([
        { title: 'Request your trial', text: 'Tap Start free trial and send your details on WhatsApp or email.' },
        { title: 'We set it up', text: 'Your company is created with the right business type and the modules you want to test.' },
        { title: 'Load your data', text: 'Bring customers, vehicles and parts in Excel; we help you load them.' },
        { title: 'Decide', text: 'Use it for 30 days. If it fits, we quote for the modules you keep.' },
      ]) }),
      b.section({ id: 'included', eyebrow: 'What you can try', title: 'Everything, for 30 days.', inner: b.cardGrid([
        { icon: 'clipboard', title: 'Job cards and bays', text: 'Intake to delivery with QC and an audit trail.', href: '/modules/jobcards' },
        { icon: 'receipt', title: 'GST billing', text: 'Invoices from job cards with payment tracking.', href: '/modules/invoices' },
        { icon: 'package', title: 'Inventory', text: 'Parts stock, low-stock alerts and warranties.', href: '/modules/inventory' },
        { icon: 'users', title: 'Payroll and HR', text: 'Attendance, payroll runs and payslips.', href: '/modules/payroll' },
        { icon: 'landmark', title: 'Accounting', text: 'Auto-posting and trial balance.', href: '/modules/accounting' },
        { icon: 'chat', title: 'WhatsApp updates', text: 'Status, feedback and reminders.', href: '/platform/whatsapp-updates' },
      ], { linkLabel: 'Learn more' }) }),
      b.section({ id: 'faq', alt: true, eyebrow: 'FAQ', title: 'Free trial questions', inner: b.faqBlock(b.generalFaqs.filter((f) => /trial|cost|import/i.test(f.q))) }),
    ].join('\n\n'),
    faqs: null, // set below
  },

  {
    path: 'faq', priority: 0.7,
    title: 'FAQ: Pricing, Free Trial & Support | Qelvix ERP',
    description: 'Answers to common questions about Qelvix ERP: who it is for, pricing, the 30-day free trial, GST invoices, mobile use, WhatsApp updates, data and support.',
    crumbs: [['FAQ', 'faq']],
    body: (b) => [
      b.hero({ crumbs: [['FAQ', 'faq']], variant: 'center', eyebrow: 'FAQ', h1Lead: 'Questions and', h1Accent: 'straight answers.', lede: 'Everything owners usually ask before they switch to Qelvix. Cannot find yours? Ask us on WhatsApp.', buttons: false, note: false, after: b.heroVisual('faq') }),
      b.faqSplit(b.generalFaqs, 'Frequently asked questions', { alt: true, eyebrow: 'All questions' }),
      b.section({ id: 'more', tight: true, eyebrow: 'By industry', title: 'Questions about your industry', center: true, inner: `<div class="center reveal">${b.chips(b.industries.map((i) => [i.label, `/industries/${i.slug}#faq`])).replace('chip-list', 'chip-list chip-list-center')}</div>` }),
      b.endCta(),
    ].join('\n\n'),
  },

  {
    path: 'privacy-policy', priority: 0.3,
    title: 'Privacy Policy | Qelvix ERP',
    description: 'How Qelvix collects, uses and protects personal data on www.qelvix.in and in the Qelvix ERP service, and your rights under Indian data protection law.',
    crumbs: [['Privacy policy', 'privacy-policy']],
    body: (b) => [
      b.hero({ crumbs: [['Privacy policy', 'privacy-policy']], eyebrow: 'Legal', h1Lead: 'Privacy policy', h1Accent: '', lede: 'Last updated 6 December 2026.', note: false, buttons: false }),
      legalWrap(b, `
<p>This policy explains how Qelvix ERP ("Qelvix", "we", "us") handles personal data when you visit www.qelvix.in (the "website") and when businesses use the Qelvix ERP application at app.qelvix.in (the "service"). We follow the Digital Personal Data Protection Act, 2023 and other applicable Indian law.</p>

<h2 id="website">1. Data we collect on the website</h2>
<ul>
<li><strong>Enquiries you send us.</strong> The demo and free-trial form does not store anything on our website. When you press "Send via WhatsApp" or "Send via Email", it opens WhatsApp or your email app with your name, business name, business type, phone number and message filled in, and you choose whether to send it. If you send it, we receive it like any other message.</li>
<li><strong>Your theme choice.</strong> If you switch between light and dark mode, the choice is saved in your browser's local storage. It never leaves your device.</li>
<li><strong>Fonts.</strong> The website loads fonts from Google Fonts, so your browser connects to Google's servers, which receive your IP address. See Google's privacy policy.</li>
<li><strong>Hosting logs.</strong> Our hosting provider may keep standard server logs (IP address, browser, pages requested) for security and reliability.</li>
</ul>
<p>The website does not use advertising cookies or tracking pixels. <!-- VERIFY: update this if analytics or a chat widget is added. --></p>

<h2 id="service">2. Data in the Qelvix service</h2>
<p>Businesses that use Qelvix ("customers") put data into the service, such as their own customers' names, phone numbers, vehicle details, invoices, and their employees' attendance and payroll. For that data the business is the <strong>data fiduciary</strong> and Qelvix processes it on the business's behalf, only to provide the service. We also keep the account details of the people who log in (name, phone, email, role).</p>

<h2 id="use">3. How we use data</h2>
<ul>
<li>To reply to enquiries, set up trials and provide the service</li>
<li>To send service messages, such as job status updates and reminders that our customers set up for their own customers</li>
<li>To keep the service secure, including access control and audit logs</li>
<li>To meet legal, tax and accounting obligations</li>
</ul>
<p>We do not sell personal data.</p>

<h2 id="sharing">4. Who we share data with</h2>
<p>We use service providers to run Qelvix, such as cloud hosting, email and WhatsApp messaging providers. They process data only on our instructions. We may disclose data where the law requires it.</p>

<h2 id="retention">5. How long we keep data</h2>
<p>Enquiries are kept while we are in conversation with you and for a reasonable period after. Service data is kept while the business's account is active and then deleted or returned as agreed with the business, except where the law requires us to keep it longer.</p>

<h2 id="security">6. Security</h2>
<p>Access to the service is role-based and checked on the server, each business's data is kept separate, and important changes are recorded in audit logs. No system is perfectly secure; if we become aware of a personal data breach we will act and notify as the law requires.</p>

<h2 id="rights">7. Your rights</h2>
<p>You can ask to access, correct or erase your personal data, withdraw consent, and nominate someone to act for you. If your data is in Qelvix because a business uses our service, please contact that business first; we will help them respond. To exercise your rights or raise a grievance, write to <a href="mailto:hello@qelvix.in">hello@qelvix.in</a>. <!-- VERIFY: name a grievance officer if required. --></p>

<h2 id="children">8. Children</h2>
<p>Qelvix is a business service and is not directed at children.</p>

<h2 id="changes">9. Changes</h2>
<p>We may update this policy. The date at the top shows the latest version.</p>

<h2 id="contact">10. Contact</h2>
<p>Qelvix ERP, <a href="mailto:hello@qelvix.in">hello@qelvix.in</a>, +91 99479 19201 or +91 97447 35749.</p>`),
    ].join('\n\n'),
  },

  {
    path: 'terms', priority: 0.3,
    title: 'Terms of Service | Qelvix ERP',
    description: 'The terms for using www.qelvix.in and the Qelvix ERP service, including the 30-day free trial, fees, acceptable use, your data and liability.',
    crumbs: [['Terms of service', 'terms']],
    body: (b) => [
      b.hero({ crumbs: [['Terms of service', 'terms']], eyebrow: 'Legal', h1Lead: 'Terms of service', h1Accent: '', lede: 'Last updated 6 December 2026.', note: false, buttons: false }),
      legalWrap(b, `
<p>These terms apply to your use of www.qelvix.in and the Qelvix ERP service ("service") provided by Qelvix ERP ("Qelvix", "we", "us"). By using the service you agree to them on behalf of your business. Where you have signed an order or agreement with us, that document also applies and prevails if there is a conflict.</p>

<h2 id="service">1. The service</h2>
<p>Qelvix is cloud business software. We provide the modules agreed for your account and may improve or change features over time without reducing the core functions you rely on.</p>

<h2 id="trial">2. Free trial</h2>
<p>New businesses can use the service free for 30 days unless we agree otherwise in writing. The trial is for evaluating the service. At the end of the trial you can move to a monthly subscription for the modules you choose; otherwise access ends.</p>

<h2 id="fees">3. Fees</h2>
<p>The service is a monthly subscription. Fees depend on the modules you choose and are set out in your quote or invoice. Fees are payable monthly as stated there and are exclusive of GST and other taxes unless stated otherwise. We may suspend access for unpaid fees after giving notice.</p>

<h2 id="account">4. Your account</h2>
<p>You are responsible for who you give access to, the roles you assign, keeping login details safe, and the activity under your account. Tell us promptly about any unauthorised use.</p>

<h2 id="use">5. Acceptable use</h2>
<p>Do not use the service to break the law, send spam or messages people have not agreed to receive, upload malicious code, try to access other businesses' data, or overload or reverse-engineer the service. Messages you send to your customers through the service, including WhatsApp, must follow the applicable rules and the recipients' consent. WhatsApp Business messaging charges set by Meta are paid by you directly to Meta and are not part of Qelvix fees.</p>

<h2 id="data">6. Your data</h2>
<p>You own the data you put into the service. You give us permission to process it only to provide and support the service, as described in our <a href="/privacy-policy">privacy policy</a>. You are responsible for having the right to put personal data of your customers and employees into the service. You can ask for an export of your data while your account is active.</p>

<h2 id="availability">7. Availability and support</h2>
<p>We work to keep the service available and to fix problems promptly, but the service may sometimes be unavailable for maintenance or reasons outside our control. Support is available on WhatsApp, phone and email.</p>

<h2 id="advice">8. Not professional advice</h2>
<p>Qelvix helps you prepare invoices, payroll and accounts. You remain responsible for your tax filings, statutory compliance and the accuracy of what you enter. Our guides and blog are general information, not legal or tax advice.</p>

<h2 id="liability">9. Liability</h2>
<p>To the extent the law allows, we are not liable for indirect or consequential losses, lost profits or lost data caused by events outside our reasonable control, and our total liability is limited to the fees you paid us in the 12 months before the claim.</p>

<h2 id="termination">10. Ending the service</h2>
<p>You may stop using the service at the end of your subscription period. We may suspend or end access for serious or repeated breach of these terms. After the service ends we will make your data available for export for a reasonable period, then delete it.</p>

<h2 id="law">11. Governing law</h2>
<p>These terms are governed by the laws of India.</p>

<h2 id="contact">12. Contact</h2>
<p><a href="mailto:hello@qelvix.in">hello@qelvix.in</a>, +91 99479 19201.</p>`),
    ].join('\n\n'),
  },

  {
    path: '404', noindex: true,
    title: 'Page not found | Qelvix ERP',
    description: 'The page you were looking for is not here. Find Qelvix industries, modules, pricing and guides from here.',
    crumbs: [],
    body: (b) => [
      b.hero({ crumbs: [], variant: 'center', eyebrow: '404', h1Lead: 'This page', h1Accent: 'is not here.', lede: 'The link may be old or mistyped. These pages are a good place to start.', note: false, second: { label: 'Go to the home page', href: '/' } }),
      b.section({ id: 'start', alt: true, center: true, eyebrow: 'Popular pages', title: 'Where to next?', inner: b.chips([['Industries', '/industries'], ['Modules', '/modules'], ['Pricing', '/pricing'], ['Free trial', '/free-trial'], ['Blog', '/blog'], ['Contact', '/contact']]) }),
    ].join('\n\n'),
  },
];

// The free trial page shows the trial questions from the general list; give its FAQPage data the same list.
const trialPage = pages.find((p) => p.path === 'free-trial');
trialPage.faqs = generalFaqs.filter((f) => /trial|cost|import/i.test(f.q));
// Pages whose FAQ block is written inline: the data must match what is shown.
for (const p of pages) if (p.path === 'faq') p.faqs = generalFaqs;
