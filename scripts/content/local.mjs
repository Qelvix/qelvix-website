// Kerala and city landing pages (topic plan of 10 Dec 2026: Tier 2 Kerala pages, first batch of Tier 3 city pages).
//   kerala/erp-software                    "erp software kerala" (the Kerala hub; every page below links up to it)
//   kerala/garage-management-software      "garage software kerala"
//   kerala/gst-billing-software            "gst billing software kerala"
//   kerala/car-wash-software               "car wash software kerala"
//   kerala/salon-software                  "salon software kerala"
//   kerala/clinic-software                 "clinic software kerala"
//   kerala/billing-software                "billing software kerala"
//   kerala/restaurant-software             "restaurant billing software kerala"
//   kerala/malayalam-support               "malayalam billing software", "erp software malayalam support"
//   kerala/kochi, kerala/kochi/garage-software                       "billing software kochi", "garage software kochi"
//   kerala/thiruvananthapuram, kerala/thiruvananthapuram/garage-software "billing software trivandrum", "garage software trivandrum"
//   kerala/kozhikode, kerala/kozhikode/garage-software               "billing software calicut", "garage software calicut"
// Rules for these pages:
//   - No published address: never imply a local office. Schema is Service + areaServed (added by the build), never LocalBusiness.
//   - Malayalam support is mentioned ONLY on kerala/malayalam-support (owner, 10 Dec 2026).
//   - Each city page needs its own copy (business mix, seasons, areas served, FAQs), not the city name swapped.
//   - No invented customers. Names and numbers in the sample screens are SAMPLE DATA.
// Remaining cities from the plan (7 Kerala cities, metro garage and car wash pages, Kerala city restaurant pages) come in later batches.

const P = '<a href="/pricing">contact us for pricing</a>';
const KERALA = ['Kerala', 'kerala/erp-software'];
const trial = `Start with a 30-day free trial, then ${P}.`;
const setupFaq = (city) => ({ q: `How is Qelvix set up for a business in ${city}?`, a: 'We set it up with you over calls and WhatsApp, load your customers, items and staff, and you run real work on it during the 30-day free trial. You do not need to visit an office or install anything.' });
const netFaq = { q: 'What if the shop internet goes down?', a: 'Qelvix runs in the browser and on the mobile app, so you can carry on from a phone on mobile data while the broadband is fixed. Your data is kept in the cloud, not on one computer.' };

export const localLandings = [
  // ---------------------------------------------------------------- K1: Kerala hub
  {
    path: 'kerala/erp-software', short: 'ERP software in Kerala', footer: true, home: false, nav: false, priority: 0.8,
    crumbs: [KERALA], areaServed: ['Kerala'], serviceType: 'ERP software',
    title: 'ERP Software in Kerala for Small Business | Qelvix',
    description: 'ERP software for Kerala businesses: GST billing, stock, payroll with PF and ESI, WhatsApp updates and accounts in one system. Try it free for 30 days.',
    eyebrow: 'ERP software in Kerala', h1Lead: 'ERP software for Kerala', h1Accent: 'garages, clinics, salons and shops.',
    lede: 'From a two-bay workshop in Thrissur to a three-outlet restaurant in Kochi, Qelvix runs billing, stock, staff and accounts in one system, set up for the way your business works.',
    answerTitle: 'What does ERP software do for a Kerala business?',
    answer: 'ERP software connects the parts of a business that usually sit in separate apps and notebooks: billing, stock, purchasing, staff and payroll, and accounts. Qelvix is ERP software made for small businesses in Kerala and the rest of India, with ready setups for garages, car washes, clinics, salons, restaurants, retail showrooms and logistics.',
    answerPoints: ['Ready setups for Kerala\'s common trades', 'GST invoices with e-invoice and e-way bill', 'Payroll with PF and ESI for your staff'],
    rowsTitle: 'Why Kerala businesses move to one system',
    rows: [
      { title: 'Seasons that swing', text: 'Monsoon repairs, Onam sales and wedding bookings all peak at once.', points: ['Bookings spread across the day', 'Stock alerts before the rush', 'Every day\'s numbers on your phone'] },
      { title: 'Staff on record', text: 'Attendance, salaries and statutory deductions in one place.', points: ['Attendance and leave', 'Payroll with PF and ESI', 'Payslips on the phone'] },
      { title: 'Customers on WhatsApp', text: 'Kerala customers expect a message, not a phone call.', points: ['Status updates on WhatsApp', 'Service and visit reminders', 'Offers with a valid-till date'] },
    ],
    prose: `<h2>ERP software for the businesses Kerala runs on</h2>
<p>Kerala has one of the highest vehicle ownership rates in India, dense towns where every junction has a clinic, a salon and a bakery, and a strong habit of family businesses growing into second and third branches. Qelvix has a ready setup for each of these:</p>
<ul>
<li><a href="/kerala/garage-management-software">Garages and two-wheeler service centres</a>: job cards, parts and GST billing.</li>
<li><a href="/kerala/car-wash-software">Car washes and detailing studios</a>: bays, packages and repeat-visit reminders.</li>
<li><a href="/kerala/clinic-software">Doctor clinics</a>: appointments, patient records and billing.</li>
<li><a href="/kerala/salon-software">Salons and beauty parlours</a>: bookings, commission and memberships.</li>
<li><a href="/kerala/restaurant-software">Restaurants, hotels and bakeries</a>: orders, staff and billing.</li>
<li><a href="/kerala/billing-software">Shops and showrooms</a>: billing, stock and purchasing.</li>
</ul>
<h2>Cities we serve in Kerala</h2>
<p>Qelvix is cloud software, so it works anywhere in Kerala. See the pages for <a href="/kerala/kochi">Kochi</a>, <a href="/kerala/thiruvananthapuram">Thiruvananthapuram</a> and <a href="/kerala/kozhikode">Kozhikode</a>, and how we <a href="/kerala/malayalam-support">help you in your own language</a>.</p>`,
    faqs: [
      { q: 'What is the best ERP software for a small business in Kerala?', a: 'The one that fits your trade without a consultant. General ERPs need weeks of setup; Qelvix comes ready for garages, car washes, clinics, salons, restaurants, retail and logistics, and you can test it on your own work free for 30 days.' },
      { q: 'Does it handle GST for Kerala?', a: 'Yes. Qelvix makes GST invoices and supports e-invoicing (IRN) and e-way bills. Kerala\'s GST state code is 32, and it appears at the start of every Kerala GSTIN. See <a href="/kerala/gst-billing-software">GST billing software in Kerala</a>.' },
      setupFaq('Kerala'),
      { q: 'How much does ERP software cost?', a: `It depends on the modules, users and branches you need. ${trial}` },
    ],
    related: [['Kochi', '/kerala/kochi'], ['Thiruvananthapuram', '/kerala/thiruvananthapuram'], ['Kozhikode', '/kerala/kozhikode'], ['ERP for small business in India', '/erp-for-small-business'], ['GST billing software', '/gst-billing-software']],
    posts: ['how-to-start-a-garage-business-in-india', 'pf-and-esi-for-small-business'],
    pains: ['Billing in one app, stock in a notebook, salaries in Excel', 'Monsoon and festival rushes handled on paper', 'Customer numbers on staff phones', 'Numbers that never match at month end'],
    visual: {
      mock: { url: 'app.qelvix.in/dashboard', title: 'Business today',
        kpis: [['Sales today', '₹62.4k'], ['Jobs open', '14'], ['Staff present', '18', 'ready']],
        rows: [['Thrissur branch', '9 invoices · 2 part paid', 'On track', 'ready'], ['Stock', '4 items below reorder', 'Reorder', 'check'], ['Payroll', 'Attendance closed for the week', 'Done', 'progress']],
        float: ['Books updated', 'Today\'s invoices posted to the ledger'] },
      road: { theme: 'path', mover: 'grid', title: 'One system, front desk to the books.',
        stops: [['users', 'Customer', 'Walk-in or WhatsApp'], ['clipboard', 'Job or sale', 'Recorded once'], ['receipt', 'GST invoice', 'Shared on WhatsApp'], ['landmark', 'Accounts', 'Posted automatically']] },
    },
  },

  // ---------------------------------------------------------------- K2: Kerala garages
  {
    path: 'kerala/garage-management-software', short: 'Garage software in Kerala', footer: false, home: false, nav: false, priority: 0.7,
    crumbs: [KERALA, ['Garage software', 'kerala/garage-management-software']], areaServed: ['Kerala'], serviceType: 'Garage management software', type: 'Garage or service centre',
    title: 'Garage Management Software in Kerala | Qelvix ERP',
    description: 'Garage management software for Kerala workshops: job cards, parts stock, GST billing, WhatsApp updates and service reminders for cars and bikes. Free trial.',
    eyebrow: 'Garage software in Kerala', h1Lead: 'Garage management software', h1Accent: 'for Kerala workshops.',
    lede: 'Kerala garages juggle cars, scooters and a monsoon rush every year. Qelvix keeps every job card, part and bill in one place, and tells customers on WhatsApp when the vehicle is ready.',
    answerTitle: 'What do garages in Kerala need from software?',
    answer: 'A Kerala workshop usually services both cars and two-wheelers, sees a surge of brake, wiper, electrical and AC jobs during the monsoon, and lives on repeat customers. Garage management software for Kerala needs fast job cards, accurate parts stock, GST billing and reminders that bring people back. Qelvix covers all four, plus payroll for your technicians.',
    answerPoints: ['Job cards for cars and two-wheelers', 'Parts stock with low-stock alerts', 'Service-due reminders on WhatsApp'],
    rowsTitle: 'Made for a Kerala workshop\'s year',
    rows: [
      { title: 'Ready for the monsoon rush', text: 'June to September brings a wave of the same jobs.', points: ['Bookings spread over the day', 'Wipers, brake parts and bulbs on low-stock alerts', 'Status link so customers stop calling'] },
      { title: 'Cars and bikes on one floor', text: 'Most Kerala workshops do both.', points: ['One job card flow for any vehicle', 'Search by registration number', 'Technician and bay assignment'] },
      { title: 'Customers who come back', text: 'Repeat service is where the margin is.', points: ['Service-due reminders on WhatsApp', 'Book with one tap', 'Offers before Onam and the monsoon'] },
    ],
    prose: `<h2>Garage software across Kerala</h2>
<p>Qelvix is used the same way in a multi-brand workshop on the NH 66 stretch and a two-mechanic bike shop in a town market. See the city pages for <a href="/kerala/kochi/garage-software">Kochi</a>, <a href="/kerala/thiruvananthapuram/garage-software">Thiruvananthapuram</a> and <a href="/kerala/kozhikode/garage-software">Kozhikode</a>, or the full <a href="/industries/garage">garage management software</a> feature list.</p>
<h3>Planning for the monsoon</h3>
<p>Owners who do well in the rains prepare in May: they stock up on wiper blades, brake pads and bulbs, send a pre-monsoon check-up reminder to every customer, and spread bookings so the bays are not jammed on Monday morning. Qelvix handles the reminder, the booking and the stock alert.</p>`,
    faqs: [
      { q: 'Does it work for two-wheeler workshops in Kerala?', a: 'Yes. Bikes and scooters use the same job cards, parts and billing as cars. See <a href="/two-wheeler-service-center-software">two-wheeler service centre software</a>.' },
      { q: 'Can I send a pre-monsoon check-up reminder to all customers?', a: 'Yes. Set up an offer with a valid-till date and service reminders, and Qelvix sends them on WhatsApp with a Book button. WhatsApp charges are paid to Meta directly.' },
      { q: 'Does it make GST invoices for garages?', a: 'Yes. Labour and parts appear on separate lines with GST, and e-invoice and e-way bill are supported. See the <a href="/blog/garage-gst-invoice-format">garage GST invoice format</a>.' },
      setupFaq('Kerala'),
      { q: 'What does garage software cost?', a: trial },
    ],
    related: [['Garage management software (India)', '/industries/garage'], ['ERP software in Kerala', '/kerala/erp-software'], ['Job card software', '/job-card-software'], ['Car wash software in Kerala', '/kerala/car-wash-software']],
    posts: ['how-to-start-a-garage-business-in-india', 'car-service-checklist', 'whatsapp-service-reminders-for-garages'],
    pains: ['Paper job cards soaked in the monsoon rush', 'Wiper blades and brake pads out of stock in July', 'Customers calling to ask if the car is ready', 'Service-due customers never reminded'],
    visual: {
      mock: { url: 'app.qelvix.in/job-cards', title: 'Open job cards',
        kpis: [['Open', '16'], ['Two-wheelers', '7'], ['Ready', '5', 'ready']],
        rows: [['KL-08 BN 4410', 'Wiper, brake check, AC smell', 'In progress', 'progress'], ['KL-45 C 3381', 'Scooter · general service', 'Ready', 'ready'], ['KL-10 AT 7702', 'Headlamp and battery', 'Quality check', 'check']],
        float: ['WhatsApp sent', 'Your car is ready for pickup'] },
      road: { theme: 'road', title: 'Every vehicle, intake to WhatsApp.',
        stops: [['clipboard', 'Intake', 'Complaints recorded'], ['wrench', 'In the bay', 'Technician assigned'], ['receipt', 'Billed', 'GST invoice'], ['bell', 'Ready', 'Told on WhatsApp']] },
    },
  },

  // ---------------------------------------------------------------- K3: Kerala GST billing
  {
    path: 'kerala/gst-billing-software', short: 'GST billing software in Kerala', footer: false, home: false, nav: false, priority: 0.7,
    crumbs: [KERALA, ['GST billing software', 'kerala/gst-billing-software']], areaServed: ['Kerala'], serviceType: 'GST billing software',
    title: 'GST Billing Software in Kerala with E-Invoice | Qelvix',
    description: 'GST billing software for Kerala businesses: GST invoices, e-invoice (IRN), e-way bills, payment tracking and accounts in one system. 30-day free trial.',
    eyebrow: 'GST billing software in Kerala', h1Lead: 'GST billing software', h1Accent: 'for Kerala businesses.',
    lede: 'Make GST invoices from the work you already recorded, add e-invoices and e-way bills when you need them, and see who still owes you, in the same system that runs your business.',
    answerTitle: 'What should GST billing software do for a Kerala business?',
    answer: 'GST billing software for a Kerala business makes tax invoices with your GSTIN (which starts with 32, Kerala\'s state code), HSN or SAC codes and the right tax lines, supports e-invoicing and e-way bills, and keeps track of payments. Qelvix does this and posts every invoice to your accounts, so your accountant is not retyping bills.',
    answerPoints: ['GST invoices with tax lines', 'E-invoice (IRN) and e-way bill support', 'Invoices post to your accounts'],
    rowsTitle: 'Billing that matches your work',
    rows: [
      { title: 'From job, visit or sale', text: 'No typing the bill twice.', points: ['Invoices from job cards, clinic visits or the counter', 'Services and goods on separate lines', 'PDF and print, or share on WhatsApp'] },
      { title: 'E-invoice and e-way bill', text: 'Ready as your turnover grows.', points: ['E-invoice (IRN) support', 'E-way bill support for goods movement', 'Same system for every invoice'] },
      { title: 'Collections and books', text: 'Know who owes what.', points: ['Paid, partial and unpaid status', 'Outstanding at a glance', 'Auto-posting to the general ledger'] },
    ],
    prose: `<h2>GST basics for Kerala businesses</h2>
<ul>
<li><strong>State code 32.</strong> Every Kerala GSTIN starts with 32. A sale to a customer in Kerala is an intra-state supply (CGST and SGST); a sale to another state is inter-state (IGST).</li>
<li><strong>Services and goods.</strong> Garages, salons and clinics usually bill both, so labour or services (SAC codes) and parts or products (HSN codes) belong on separate lines.</li>
<li><strong>E-invoicing.</strong> Businesses above the government's e-invoice turnover limit must generate an IRN for B2B invoices. Read our guide to <a href="/blog/e-invoicing-for-small-business">e-invoicing for small business</a>.</li>
</ul>
<p>Tax rules change, so confirm your rates and limits with your accountant. Qelvix keeps the invoices, payments and ledger in one place for them. See the full <a href="/gst-billing-software">GST billing software</a> page.</p>`,
    faqs: [
      { q: 'Is there GST billing software made for Kerala?', a: 'GST rules are national, so any good GST billing software works in Kerala. What matters is that it fits your trade. Qelvix comes set up for garages, car washes, clinics, salons, restaurants and shops.' },
      { q: 'Does Qelvix support e-invoicing and e-way bills?', a: 'Yes. Qelvix supports e-invoicing (IRN) and e-way bills.' },
      { q: 'Can my accountant use it?', a: 'Yes. Invoices post to the general ledger, and your accountant can see the trial balance and reports with their own login.' },
      { q: 'What does it cost?', a: trial },
    ],
    related: [['GST billing software (India)', '/gst-billing-software'], ['ERP software in Kerala', '/kerala/erp-software'], ['Billing software in Kerala', '/kerala/billing-software'], ['Invoicing module', '/modules/invoices']],
    posts: ['e-invoicing-for-small-business', 'garage-gst-invoice-format'],
    pains: ['Bills typed again from a notebook', 'E-invoices made by hand on a portal', 'Unpaid bills followed up from memory', 'Your accountant retyping every invoice'],
    visual: {
      mock: { url: 'app.qelvix.in/invoices', title: 'Invoices this week',
        kpis: [['Invoices', '48'], ['E-invoices', '6'], ['Unpaid', '4']],
        rows: [['INV-1408 · Malabar Traders', 'E-invoice · IRN generated', 'Paid', 'ready'], ['INV-1407 · S. Nair', 'Labour and parts · GST', 'Part paid', 'check'], ['INV-1406 · Lakshmi Stores', 'Shared on WhatsApp', 'Sent', 'progress']],
        float: ['E-invoice ready', 'IRN added to INV-1408'] },
      road: { theme: 'path', mover: 'receipt', title: 'From sale to the books.',
        stops: [['clipboard', 'Sale or job', 'Recorded once'], ['receipt', 'GST invoice', 'Tax lines filled'], ['checks', 'E-invoice', 'IRN when needed'], ['landmark', 'Accounts', 'Posted for you']] },
    },
  },

  // ---------------------------------------------------------------- K4: Kerala car wash
  {
    path: 'kerala/car-wash-software', short: 'Car wash software in Kerala', footer: false, home: false, nav: false, priority: 0.7,
    crumbs: [KERALA, ['Car wash software', 'kerala/car-wash-software']], areaServed: ['Kerala'], serviceType: 'Car wash management software', type: 'Car wash or detailing',
    title: 'Car Wash Software in Kerala | Qelvix ERP',
    description: 'Car wash software for Kerala: wash bays, packages, detailing and coating jobs, staff payroll and WhatsApp reminders that bring customers back. Free trial.',
    eyebrow: 'Car wash software in Kerala', h1Lead: 'Car wash software', h1Accent: 'for Kerala\'s wet and dry seasons.',
    lede: 'Rain changes what Kerala drivers want: underbody washes and interior cleaning in the monsoon, polish and coating after it. Qelvix runs the bays, the packages and the reminders for both.',
    answerTitle: 'What should car wash software do in Kerala?',
    answer: 'Car wash software tracks each vehicle from arrival to handover, shows which bay is free, records the services done, bills the customer and brings them back. In Kerala it also has to cope with the monsoon, when demand moves from exterior washes to underbody and interior cleaning. Qelvix lists all these services ready to pick, and runs staff attendance and payroll too.',
    answerPoints: ['Wash, detailing and coating services ready to pick', 'Bay board for a busy day', 'Reminders a set number of days after each wash'],
    rowsTitle: 'A car wash that runs itself',
    rows: [
      { title: 'Busy weekends under control', text: 'Bays and job cards show what is waiting, washing and ready.', points: ['Wash bays next to detailing bays', 'Bookings spread through the day', 'Status link for every car'] },
      { title: 'Every service on the list', text: 'Pick services instead of typing them.', points: ['Foam, steam and underbody wash', 'Interior and upholstery cleaning', 'Ceramic coating, PPF and polish'] },
      { title: 'Customers who come back', text: 'Repeat visits pay the rent.', points: ['WhatsApp reminders after each wash', 'Offers with a valid-till date', 'Feedback request after delivery'] },
    ],
    prose: `<h2>Running a car wash through the Kerala year</h2>
<ul>
<li><strong>June to September:</strong> exterior washes drop on rainy days, but underbody washes, interior drying and odour treatment rise. Promote them with an offer that ends with the season.</li>
<li><strong>After the monsoon:</strong> the best time to sell polish, ceramic coating and PPF, and to remind last year's coating customers about a top-up.</li>
<li><strong>Onam and the wedding season:</strong> families want their cars clean for travel. Open more slots and send a reminder a week ahead.</li>
</ul>
<p>See the full <a href="/industries/car-wash">car wash management software</a> page and our ideas for <a href="/blog/car-wash-membership-and-loyalty-ideas">car wash memberships and loyalty</a>.</p>`,
    faqs: [
      { q: 'Can I sell monthly wash packages?', a: 'Yes. Set up packages and offers with a valid-till date, and track repeat visits per customer. See <a href="/blog/car-wash-membership-and-loyalty-ideas">membership ideas</a>.' },
      { q: 'Does it handle detailing and coating jobs too?', a: 'Yes. Detailing, ceramic coating, PPF and polishing use job cards with bays, and you can set renewal reminders. See <a href="/car-detailing-software">car detailing software</a>.' },
      { q: 'Can it pay my washers?', a: 'Yes. Attendance, leave and payroll with PF and ESI are in the same system.' },
      { q: 'What does car wash software cost?', a: trial },
    ],
    related: [['Car wash software (India)', '/industries/car-wash'], ['ERP software in Kerala', '/kerala/erp-software'], ['Car detailing software', '/car-detailing-software'], ['Garage software in Kerala', '/kerala/garage-management-software']],
    posts: ['how-to-start-a-car-wash-business-in-india', 'car-wash-membership-and-loyalty-ideas'],
    pains: ['A queue on Sunday and empty bays on Tuesday', 'Packages written on a card the customer loses', 'Monsoon months with no plan to fill the bays', 'Washers paid without a count of cars'],
    visual: {
      mock: { url: 'app.qelvix.in/bays', title: 'Bays today',
        kpis: [['Cars today', '34'], ['Washing', '5'], ['Ready', '6', 'ready']],
        rows: [['KL-07 BW 2290', 'Foam wash and underbody', 'Washing', 'progress'], ['KL-05 AH 1180', 'Interior cleaning and odour', 'Ready', 'ready'], ['KL-39 E 4501', 'Ceramic coating · day 2', 'In detailing', 'check']],
        float: ['Reminder sent', 'Time for your next wash'] },
      road: { theme: 'wash', title: 'Every car through the wash.',
        stops: [['clipboard', 'Check-in', 'Services picked'], ['star', 'Washing', 'Bay assigned'], ['checks', 'Ready', 'Final check'], ['bell', 'Reminder', 'Next wash on WhatsApp']] },
    },
  },

  // ---------------------------------------------------------------- K5: Kerala salons
  {
    path: 'kerala/salon-software', short: 'Salon software in Kerala', footer: false, home: false, nav: false, priority: 0.7,
    crumbs: [KERALA, ['Salon software', 'kerala/salon-software']], areaServed: ['Kerala'], serviceType: 'Salon management software', type: 'Salon or beauty parlour',
    title: 'Salon Software in Kerala: Billing & Commission | Qelvix',
    description: 'Salon software for Kerala salons and beauty parlours: bookings, quick billing, stylist commission, memberships, product stock and payroll. Free 30-day trial.',
    eyebrow: 'Salon software in Kerala', h1Lead: 'Salon software', h1Accent: 'for Kerala salons and parlours.',
    lede: 'Bridal bookings in the wedding months, walk-ins every evening and stylists who want their commission right. Qelvix runs the bookings, the counter and the payroll in one place.',
    answerTitle: 'What does salon software do?',
    answer: 'Salon software books clients with stylists, bills services and products at the counter, keeps each client\'s history and calculates commission. Qelvix salon software adds loyalty tiers, session-based memberships, product stock and payroll, which suits Kerala salons that sell bridal packages and run more than one branch.',
    answerPoints: ['Bookings by stylist and time', 'Commission worked out from every bill', 'Memberships with sessions tracked'],
    rowsTitle: 'A calmer counter, every day of the year',
    rows: [
      { title: 'Wedding season, planned', text: 'Bridal trials and packages booked weeks ahead.', points: ['Bookings by stylist and time', 'Packages and sessions tracked', 'Reminders before the appointment'] },
      { title: 'Billing in seconds', text: 'Services and retail products on one bill.', points: ['Search clients by name or phone', 'Payment method on every bill', 'GST bill shared on WhatsApp'] },
      { title: 'Fair commission', text: 'No calculator at month end.', points: ['Percentage per stylist or per service', 'Created from invoices', 'Paid with the salary'] },
    ],
    prose: `<h2>Salons in Kerala</h2>
<p>Kerala's salon trade ranges from unisex chains in Kochi and Thiruvananthapuram to neighbourhood beauty parlours that do most of their year's business around weddings and festivals. The busiest weeks usually come with the Chingam wedding season, Onam and Christmas, when bridal makeup, hair and pre-wedding packages are booked well ahead.</p>
<p>Qelvix helps you plan those weeks: book the bridal trial and the wedding day together, track the sessions left in a package, and send a reminder the day before. See the full <a href="/industries/salon-beauty-parlour">salon and beauty parlour software</a> page and how to <a href="/blog/how-to-increase-salon-revenue">increase salon revenue</a>.</p>`,
    faqs: [
      { q: 'Can I track bridal packages with several sessions?', a: 'Yes. Memberships and packages carry a number of sessions, and Qelvix tracks how many are left for each client.' },
      { q: 'How is stylist commission calculated?', a: 'You set a percentage per stylist, and optionally per service. Commission is created from each invoice and marked paid with the salary. Read our guide to <a href="/blog/salon-staff-commission">salon staff commission</a>.' },
      { q: 'Can I sell products at the counter?', a: 'Yes. Products and services go on the same bill, and product stock goes down as you sell.' },
      { q: 'What does salon software cost?', a: trial },
    ],
    related: [['Salon software (India)', '/industries/salon-beauty-parlour'], ['Salon billing software', '/salon-billing-software'], ['ERP software in Kerala', '/kerala/erp-software']],
    posts: ['how-to-increase-salon-revenue', 'salon-staff-commission'],
    pains: ['Bridal bookings in a diary only one person can read', 'Commission worked out with a calculator', 'Package sessions nobody can find', 'Product sales not linked to the stylist'],
    visual: {
      mock: { url: 'app.qelvix.in/salon', title: 'Today at the salon',
        kpis: [['Appointments', '21'], ['In chair', '4'], ['Billed', '11', 'ready']],
        rows: [['Aswathy R.', 'Bridal trial · Divya', 'In chair', 'progress'], ['Nikhil M.', 'Haircut and beard · Arun', 'Billed', 'ready'], ['Fathima K.', 'Package · session 3 of 5', 'Booked', 'check']],
        float: ['Commission added', 'Counted for Divya\'s payroll'] },
      road: { theme: 'cut', mover: 'scissors', title: 'Every client, booking to commission.',
        stops: [['calendar', 'Booked', 'Stylist and time'], ['scissors', 'In the chair', 'Services added'], ['receipt', 'Billed', 'GST bill shared'], ['users', 'Commission', 'Counted for payroll']] },
    },
  },

  // ---------------------------------------------------------------- K6: Kerala clinics
  {
    path: 'kerala/clinic-software', short: 'Clinic software in Kerala', footer: false, home: false, nav: false, priority: 0.7,
    crumbs: [KERALA, ['Clinic software', 'kerala/clinic-software']], areaServed: ['Kerala'], serviceType: 'Clinic management software', type: 'Doctor clinic',
    title: 'Clinic Management Software in Kerala | Qelvix ERP',
    description: 'Clinic management software for Kerala doctors: appointments by doctor, patient records, visit billing, pharmacy stock and staff payroll. Free 30-day trial.',
    eyebrow: 'Clinic software in Kerala', h1Lead: 'Clinic management software', h1Accent: 'for Kerala\'s small clinics.',
    lede: 'Kerala patients expect short waits and clear bills. Qelvix books appointments against each doctor\'s real hours, keeps every visit on record and bills it without retyping.',
    answerTitle: 'What does clinic management software do?',
    answer: 'Clinic management software runs the front desk and back office of a clinic: patient profiles, appointments, visit records and billing. Qelvix clinic management software adds pharmacy stock for clinics with a dispensing counter, and payroll for doctors and staff. It is practice management and billing for small clinics, not a full hospital system.',
    answerPoints: ['Appointments by each doctor\'s hours', 'Patient history on one screen', 'Bills drafted from the visit'],
    rowsTitle: 'A calmer front desk',
    rows: [
      { title: 'Appointments that fit', text: 'Each doctor\'s real days and hours.', points: ['Weekly availability per doctor', 'Calendar to pick doctor and slot', 'Fewer patients waiting at once'] },
      { title: 'Billing from the visit', text: 'No retyping from a paper slip.', points: ['Consultation and procedure lines', 'Draft invoice from the visit', 'Payment status and accounts'] },
      { title: 'Pharmacy and staff', text: 'For clinics that dispense and employ.', points: ['Stock and purchasing for the pharmacy', 'Prescription items from stock', 'Payroll for doctors and staff'] },
    ],
    prose: `<h2>Clinics in Kerala</h2>
<p>Kerala has a dense network of small private clinics, polyclinics, dental practices and specialist consulting rooms, often with a pharmacy counter in front. Most are run by a doctor and a small front-desk team, and the evening OP rush is when paper registers fail.</p>
<p>Qelvix fits these clinics: appointments that spread the evening, a patient's history on one screen when they walk in, and bills that come from the visit. Read how to <a href="/blog/reduce-patient-waiting-time-in-clinic">reduce patient waiting time</a> and see the full <a href="/industries/doctor-clinic">clinic management software</a> page.</p>`,
    faqs: [
      { q: 'Is Qelvix a hospital management system?', a: 'No. Qelvix is practice management and billing for small and mid-sized clinics. It does not replace a hospital information system or a full EMR.' },
      { q: 'Does it work for dental and Ayurveda clinics?', a: 'Patient records, appointments and billing work for any outpatient practice. Ask us to set up your own list of treatments during the trial.' },
      { q: 'Can the clinic pharmacy use it?', a: 'Yes. The Clinic + Pharmacy setup adds stock and purchasing, and prescription items are taken from stock.' },
      { q: 'What does clinic software cost?', a: trial },
    ],
    related: [['Clinic management software (India)', '/industries/doctor-clinic'], ['ERP software in Kerala', '/kerala/erp-software'], ['Payroll and HR', '/modules/payroll']],
    posts: ['reduce-patient-waiting-time-in-clinic'],
    pains: ['A token register and a crowded waiting room', 'Patient history in a file nobody can find', 'Bills written by hand at the counter', 'Pharmacy stock counted at closing time'],
    visual: {
      mock: { url: 'app.qelvix.in/appointments', title: 'OP this evening',
        kpis: [['Appointments', '38'], ['Waiting', '4'], ['Seen', '19', 'ready']],
        rows: [['Dr. Thomas · 6:10 PM', 'Review · BP follow-up', 'With doctor', 'progress'], ['Dr. Thomas · 6:20 PM', 'New patient · fever', 'Waiting', 'check'], ['Dr. Rekha · 5:40 PM', 'Consultation and dressing', 'Billed', 'ready']],
        float: ['Bill ready', 'Drafted from the visit record'] },
      road: { theme: 'pulse', title: 'Every patient, booking to bill.',
        stops: [['calendar', 'Booked', 'Doctor and slot'], ['medical', 'Visit', 'Notes on record'], ['receipt', 'Billed', 'From the visit'], ['package', 'Pharmacy', 'Stock updated']] },
    },
  },

  // ---------------------------------------------------------------- K7: Kerala shops and showrooms
  {
    path: 'kerala/billing-software', short: 'Billing software in Kerala', footer: false, home: false, nav: false, priority: 0.7,
    crumbs: [KERALA, ['Billing software', 'kerala/billing-software']], areaServed: ['Kerala'], serviceType: 'Billing and inventory software', type: 'Retail showroom',
    title: 'Billing Software in Kerala for Shops & Showrooms | Qelvix',
    description: 'Billing software for Kerala shops and showrooms: GST invoices, stock, purchasing, customer offers, staff payroll and accounts in one system. Free trial.',
    eyebrow: 'Billing software in Kerala', h1Lead: 'Billing software', h1Accent: 'for Kerala shops and showrooms.',
    lede: 'Onam, Vishu and the wedding season can make half a showroom\'s year. Qelvix keeps billing, stock and staff in one system so the rush does not break your books.',
    answerTitle: 'What billing software does a Kerala showroom need?',
    answer: 'A Kerala shop or showroom needs billing software that makes GST invoices quickly, moves stock with every sale and purchase, and keeps customers coming back with offers. Qelvix billing software does that and adds staff payroll and accounts. It suits showrooms and shops that want the back office connected; it is not a barcode-scanning supermarket POS.',
    answerPoints: ['GST invoices with stock that moves', 'Low-stock alerts and purchase orders', 'Customer offers with a valid-till date'],
    rowsTitle: 'Ready for festival season',
    rows: [
      { title: 'Stock before the rush', text: 'Know what to reorder before Onam.', points: ['Low-stock alerts', 'Purchase orders to vendors', 'Stock adjustments with a reason'] },
      { title: 'Billing that keeps up', text: 'Quick GST invoices at the counter.', points: ['GST invoice per sale', 'E-invoice and e-way bill support', 'PDF on WhatsApp'] },
      { title: 'Buyers who return', text: 'Offers that bring them back.', points: ['A record for every buyer', 'Festival offers with a valid-till date', 'Enquiries with follow-ups'] },
    ],
    prose: `<h2>Shops and showrooms in Kerala</h2>
<p>Kerala's retail is led by festivals and weddings: textiles, electronics, home appliances, furniture and jewellery all see their biggest weeks around Onam, Vishu, Christmas and the wedding months. Showrooms that plan stock and staff for those weeks sell more and write off less.</p>
<p>See the full <a href="/industries/retail-showroom">retail billing and inventory software</a> page, <a href="/inventory-management-software">inventory management software</a> and <a href="/kerala/gst-billing-software">GST billing in Kerala</a>.</p>`,
    faqs: [
      { q: 'Is it a supermarket POS with barcode scanning?', a: 'No. Qelvix is built for showrooms and shops that want billing, stock, staff and accounts connected. Ask us about your counter during the trial. <!-- VERIFY: barcode support -->' },
      { q: 'Can I run a festival offer?', a: 'Yes. Create an offer with a discount or flat amount and a valid-till date, and share it with your customers.' },
      { q: 'Can I manage more than one showroom?', a: 'Yes. Branches run in one account, with staff access scoped by branch. See <a href="/platform/multi-branch">multi-branch</a>.' },
      { q: 'What does billing software cost?', a: trial },
    ],
    related: [['Retail billing software (India)', '/industries/retail-showroom'], ['Inventory management software', '/inventory-management-software'], ['GST billing software in Kerala', '/kerala/gst-billing-software'], ['ERP software in Kerala', '/kerala/erp-software']],
    posts: ['e-invoicing-for-small-business'],
    pains: ['Festival rush billed on a slow app', 'Best sellers out of stock before Onam', 'Customer numbers in a notebook', 'Sales staff salaries worked out by hand'],
    visual: {
      mock: { url: 'app.qelvix.in/inventory', title: 'Showroom today',
        kpis: [['Bills today', '73'], ['Low stock', '5'], ['Offers live', '2', 'ready']],
        rows: [['Onam offer', '10% off · valid till Sep 5', 'Live', 'ready'], ['Kasavu sarees', '6 left · reorder at 20', 'Low', 'check'], ['PO-148', 'Sent to vendor', 'On order', 'progress']],
        float: ['Low-stock alert', 'Reorder before the weekend'] },
      road: { theme: 'path', mover: 'package', title: 'From vendor to customer.',
        stops: [['landmark', 'Purchased', 'Stock received'], ['package', 'On the shelf', 'Counted for you'], ['receipt', 'Sold', 'GST invoice'], ['star', 'Back again', 'Festival offer']] },
    },
  },

  // ---------------------------------------------------------------- Kerala restaurants
  {
    path: 'kerala/restaurant-software', short: 'Restaurant software in Kerala', footer: false, home: false, nav: false, priority: 0.7,
    crumbs: [KERALA, ['Restaurant software', 'kerala/restaurant-software']], areaServed: ['Kerala'], serviceType: 'Restaurant billing software',
    title: 'Restaurant Billing Software in Kerala | Qelvix ERP',
    description: 'Restaurant billing software for Kerala hotels, restaurants, bakeries and cafes: order system, GST billing, staff attendance and payroll. Free 30-day trial.',
    eyebrow: 'Restaurant software in Kerala', h1Lead: 'Restaurant billing software', h1Accent: 'for Kerala hotels and restaurants.',
    lede: 'From a family-run hotel to a chain of mandhi restaurants, Qelvix records every order, bills it with GST and runs staff attendance and payroll in the same system.',
    answerTitle: 'What should restaurant software do for a Kerala restaurant?',
    answer: 'Restaurant billing software for Kerala should record orders once, turn them into GST bills without retyping, and keep track of a large staff working in shifts. Qelvix covers the order system and employee management, and connects them to GST billing, payroll with PF and ESI, and accounts, for one outlet or many.',
    answerPoints: ['Orders recorded once, billed from the order', 'Staff attendance and payroll by outlet', 'Every outlet in one account'],
    rowsTitle: 'Orders, bills and staff in one place',
    rows: [
      { title: 'Orders without paper slips', text: 'From the table to the kitchen to the bill.', points: ['Orders recorded as they come in', 'Status the team can see', 'Bills from the order'] },
      { title: 'A large team, well run', text: 'Shifts, attendance and salaries on record.', points: ['Attendance and leave by outlet', 'Payroll with PF and ESI', 'Payslips on the phone'] },
      { title: 'Every outlet compared', text: 'Owners see each branch without phone calls.', points: ['Many outlets in one account', 'Managers see only their outlet', 'Sales by outlet'] },
    ],
    prose: `<h2>Restaurants in Kerala</h2>
<p>In Kerala a "hotel" is often a restaurant, and the trade runs from tea shops and bakeries to Arabic and mandhi restaurants, seafood places and multi-outlet family brands. Many run long hours with staff on several shifts, which makes attendance and payroll as hard as billing.</p>
<p>See the full <a href="/industries/restaurant">restaurant management software</a> page, <a href="/restaurant-billing-software">restaurant billing software</a>, <a href="/restaurant-chain-management-software">restaurant chain software</a> and <a href="/cafe-billing-software">cafe and bakery billing</a>.</p>`,
    faqs: [
      { q: 'Does it work for bakeries and cafes?', a: 'Yes. Cafes and bakeries use the same order system, billing and staff records. See <a href="/cafe-billing-software">cafe billing software</a>.' },
      { q: 'Can it take Swiggy and Zomato orders?', a: 'Ask us about your delivery platforms during the trial and we will tell you how those orders fit in. <!-- VERIFY: aggregator integration -->' },
      { q: 'Can I run several outlets?', a: 'Yes. Each outlet runs in one account with its own staff and numbers, and you see them side by side.' },
      { q: 'What does restaurant software cost?', a: trial },
    ],
    related: [['Restaurant management software', '/industries/restaurant'], ['Restaurant billing software', '/restaurant-billing-software'], ['Restaurant staff management', '/restaurant-staff-management-software'], ['ERP software in Kerala', '/kerala/erp-software']],
    posts: ['how-to-manage-multiple-restaurant-outlets', 'restaurant-staff-management'],
    pains: ['Order slips lost between the table and the kitchen', 'Bills typed again at the counter', 'Staff attendance in a notebook', 'Each outlet\'s sales collected by phone at night'],
    visual: {
      mock: { url: 'app.qelvix.in/orders', title: 'Orders tonight',
        kpis: [['Orders', '186'], ['Preparing', '9'], ['Staff in', '24', 'ready']],
        rows: [['Order #2214 · Table 6', 'Chicken mandhi x2, lime', 'Preparing', 'progress'], ['Order #2213 · Takeaway', 'Porotta and beef fry', 'Ready', 'ready'], ['Order #2212 · Table 2', 'Fish curry meals x3', 'Billed', 'check']],
        float: ['Bill shared', 'GST bill sent as PDF'] },
      road: { theme: 'path', mover: 'utensils', title: 'From order to closed day.',
        stops: [['clipboard', 'Order', 'Recorded once'], ['utensils', 'Kitchen', 'Status for the team'], ['receipt', 'Bill', 'GST lines filled'], ['users', 'Staff', 'Attendance and payroll']] },
    },
  },

  // ---------------------------------------------------------------- K8: Malayalam support (the ONLY page that mentions Malayalam)
  {
    path: 'kerala/malayalam-support', short: 'Malayalam support', footer: false, home: false, nav: false, priority: 0.7,
    crumbs: [KERALA, ['Malayalam support', 'kerala/malayalam-support']], areaServed: ['Kerala'], serviceType: 'Billing and ERP software with Malayalam support',
    title: 'Billing & ERP Software with Malayalam Support | Qelvix',
    description: 'Billing and ERP software with support in Malayalam: GST billing, stock, payroll and WhatsApp updates, with setup and help from a team that speaks Malayalam.',
    eyebrow: 'മലയാളത്തിൽ സപ്പോർട്ട്', h1Lead: 'Billing and ERP software', h1Accent: 'with support in Malayalam.',
    lede: 'Qelvix ERP with help in your own language. ബില്ലിംഗ്, സ്റ്റോക്ക്, ശമ്പളം, GST: എല്ലാം ഒരു സിസ്റ്റത്തിൽ. സംശയങ്ങൾ മലയാളത്തിൽ ചോദിക്കാം.',
    ledeHtml: 'Qelvix ERP with help in your own language. <span lang="ml">ബില്ലിംഗ്, സ്റ്റോക്ക്, ശമ്പളം, GST: എല്ലാം ഒരു സിസ്റ്റത്തിൽ. സംശയങ്ങൾ മലയാളത്തിൽ ചോദിക്കാം.</span>',
    answerTitle: 'What does Malayalam support mean?',
    answer: 'It means you can talk to the Qelvix team in Malayalam: during setup, while you load your data, and whenever you have a question later, on a call or on WhatsApp. It helps owners and staff who are more comfortable in Malayalam get started faster with billing, stock and payroll software. <!-- VERIFY: whether the app screens or invoices can show Malayalam text -->',
    answerPoints: ['Setup and help in Malayalam', 'Questions answered on WhatsApp', 'Same Qelvix ERP: billing, stock, payroll'],
    rowsTitle: 'Software your whole team can learn',
    rows: [
      { title: 'Setup in your language', text: 'We walk you and your staff through it.', points: ['Your business set up with you', 'Customers, items and staff loaded', 'Questions answered in Malayalam'] },
      { title: 'Help on WhatsApp', text: 'Type or send a voice note.', points: ['WhatsApp +91 99479 19201', 'Screenshots welcome', 'No ticket forms'] },
      { title: 'The full ERP', text: 'Nothing held back.', points: ['GST billing with e-invoice and e-way bill', 'Stock and purchasing', 'Payroll with PF and ESI'] },
    ],
    prose: `<h2 lang="ml">മലയാളത്തിൽ ചുരുക്കത്തിൽ</h2>
<ul lang="ml">
<li>30 ദിവസം ഫ്രീ ട്രയൽ. കാർഡ് വേണ്ട.</li>
<li>ബില്ലിംഗ്, സ്റ്റോക്ക്, ശമ്പളം, അക്കൗണ്ട്സ്: എല്ലാം ഒരു സിസ്റ്റത്തിൽ.</li>
<li>സെറ്റപ്പും സംശയങ്ങളും മലയാളത്തിൽ.</li>
<li>വിലയ്ക്ക് ഞങ്ങളെ ബന്ധപ്പെടുക.</li>
</ul>
<p>Qelvix works for garages, car washes, clinics, salons, restaurants and shops across Kerala. See <a href="/kerala/erp-software">ERP software in Kerala</a>.</p>`,
    faqTitle: 'Common questions · പതിവ് ചോദ്യങ്ങൾ',
    faqs: [
      { q: 'Is support available in Malayalam?', a: 'Yes. <span lang="ml">ഉണ്ട്. സെറ്റപ്പും സംശയങ്ങളും മലയാളത്തിൽ സംസാരിക്കാം. WhatsApp-ൽ മലയാളത്തിൽ മെസ്സേജ് അയയ്ക്കാം.</span>' },
      { q: 'ഫ്രീ ട്രയൽ ഉണ്ടോ?', a: '<span lang="ml">ഉണ്ട്. 30 ദിവസം ഫ്രീ ട്രയൽ. കാർഡ് വേണ്ട. ട്രയലിന് ശേഷം നിങ്ങൾ തിരഞ്ഞെടുക്കുന്ന മൊഡ്യൂളുകൾക്ക് മാസ സബ്സ്ക്രിപ്ഷൻ.</span> Yes: 30 days free, then a monthly subscription for the modules you choose. <a href="/pricing">Contact us for pricing</a>.' },
      { q: 'Can I get Malayalam text on screens or bills?', a: 'Ask us during your trial and we will show you what is possible for your setup. <!-- VERIFY: Malayalam on screens or invoices -->' },
      { q: 'Which businesses is it for?', a: 'Garages, two-wheeler service centres, car washes, clinics, salons, restaurants, shops and logistics companies. See <a href="/industries">all industries</a>.' },
    ],
    related: [['ERP software in Kerala', '/kerala/erp-software'], ['GST billing software in Kerala', '/kerala/gst-billing-software'], ['Free trial', '/free-trial'], ['Contact', '/contact']],
    posts: ['how-to-start-a-garage-business-in-india'],
    pains: ['Software training only in English', 'Staff afraid to try the new system', 'Help desks that never call back', 'Questions typed into a ticket form'],
    visual: {
      mock: { url: 'app.qelvix.in/dashboard', title: 'Business today',
        kpis: [['Sales today', '₹38.6k'], ['Bills', '42'], ['Staff present', '9', 'ready']],
        rows: [['Invoices', '38 paid · 4 part paid', 'On track', 'ready'], ['Stock', '2 items below reorder', 'Reorder', 'check'], ['Help', 'WhatsApp reply in Malayalam', 'Answered', 'progress']],
        float: ['Question answered', 'Reply sent on WhatsApp'] },
      road: { theme: 'path', mover: 'chat', title: 'Up and running with help in Malayalam.',
        stops: [['chat', 'Talk to us', 'In Malayalam'], ['users', 'Set up', 'Your data loaded'], ['receipt', 'Use it', 'Real bills for 30 days'], ['checks', 'Decide', 'Keep what fits']] },
    },
  },

  // ---------------------------------------------------------------- Kochi
  {
    path: 'kerala/kochi', short: 'Business software in Kochi', footer: false, home: false, nav: false, priority: 0.7,
    crumbs: [KERALA, ['Kochi', 'kerala/kochi']], areaServed: ['Kochi', 'Ernakulam', 'Aluva', 'Thrippunithura', 'Angamaly', 'Perumbavoor'], serviceType: 'Billing and ERP software',
    title: 'Billing & Business Software in Kochi (Cochin) | Qelvix',
    description: 'Billing and business software for Kochi (Cochin): GST billing, stock, job cards, payroll and WhatsApp updates for garages, clinics, salons and shops. Free trial',
    eyebrow: 'Business software in Kochi', h1Lead: 'Billing and business software', h1Accent: 'for Kochi.',
    lede: 'Kochi\'s businesses deal with heavy traffic, waterlogged roads in the monsoon and customers who want updates on WhatsApp. Qelvix keeps billing, stock, staff and customers in one system.',
    answerTitle: 'What billing software suits a Kochi business?',
    answer: 'Kochi (Cochin) is Kerala\'s commercial capital, with dense clusters of workshops, clinics, salons, restaurants and showrooms from Edappally to Thrippunithura. Billing software for a Kochi business should make GST invoices fast, keep stock right and keep customers informed without phone calls. Qelvix does that, plus job cards, payroll and accounts.',
    answerPoints: ['GST billing with e-invoice and e-way bill', 'Job cards and bookings for service businesses', 'WhatsApp updates so customers stop calling'],
    rowsTitle: 'What Kochi businesses use Qelvix for',
    rows: [
      { title: 'Less time on the phone', text: 'Kochi traffic means customers want to know before they leave.', points: ['No-login status link', 'WhatsApp "ready" message', 'Pickup slots planned in advance'] },
      { title: 'More than one branch', text: 'Many Kochi businesses open a second outlet across the city.', points: ['Branches in one account', 'Staff scoped by branch', 'Owner sees everything'] },
      { title: 'Books that add up', text: 'Billing, stock and staff connected.', points: ['GST invoices', 'Payroll with PF and ESI', 'Accounts posted for you'] },
    ],
    prose: `<h2>Who uses business software in Kochi</h2>
<ul>
<li><strong>Workshops and service centres</strong> along the Edappally, Kalamassery and Aluva stretch and in Vyttila. See <a href="/kerala/kochi/garage-software">garage software in Kochi</a>.</li>
<li><strong>Clinics and dental practices</strong> in Kadavanthra, Palarivattom and Kaloor, many with a pharmacy counter.</li>
<li><strong>Salons and beauty parlours</strong> from Panampilly Nagar to Kakkanad, busy with weddings and Infopark professionals.</li>
<li><strong>Restaurants, bakeries and cloud kitchens</strong> across the city and in Fort Kochi. See <a href="/kerala/restaurant-software">restaurant software in Kerala</a>.</li>
</ul>
<h2>Kochi's busy seasons</h2>
<p>The monsoon brings waterlogged roads and a rush of vehicle repairs; Onam and Christmas bring shopping and salon peaks; the wedding months fill bridal and catering bookings. Planning stock and staff for those weeks is where a connected system pays off.</p>
<h2>Areas we serve around Kochi</h2>
<p>Ernakulam city, Edappally, Kakkanad, Vyttila, Palarivattom, Kaloor, Kadavanthra, Thrippunithura, Fort Kochi, Mattancherry, Kalamassery, Aluva, Angamaly, Perumbavoor and Muvattupuzha. Also see <a href="/kerala/thiruvananthapuram">Thiruvananthapuram</a> and <a href="/kerala/kozhikode">Kozhikode</a>.</p>`,
    faqs: [
      setupFaq('Kochi'),
      { q: 'Which Kochi businesses use Qelvix?', a: 'Garages and two-wheeler service centres, car washes, clinics, salons, restaurants, showrooms and logistics companies. Each gets a setup for its own work.' },
      netFaq,
      { q: 'Does it handle GST and e-invoices?', a: 'Yes. GST invoices with e-invoice (IRN) and e-way bill support. See <a href="/kerala/gst-billing-software">GST billing software in Kerala</a>.' },
      { q: 'What does it cost?', a: trial },
    ],
    related: [['Garage software in Kochi', '/kerala/kochi/garage-software'], ['ERP software in Kerala', '/kerala/erp-software'], ['Thiruvananthapuram', '/kerala/thiruvananthapuram'], ['Kozhikode', '/kerala/kozhikode']],
    posts: ['how-to-manage-multiple-restaurant-outlets', 'e-invoicing-for-small-business'],
    pains: ['Customers stuck in traffic calling for updates', 'A second branch run on a separate app', 'Monsoon rush handled on paper', 'Bills, stock and salaries that never match'],
    visual: {
      mock: { url: 'app.qelvix.in/dashboard', title: 'Branches today',
        kpis: [['Branches', '2'], ['Invoices', '57'], ['Staff present', '21', 'ready']],
        rows: [['Edappally', '31 invoices · 2 unpaid', 'Open', 'ready'], ['Kakkanad', '26 invoices · stock alert', 'Reorder', 'check'], ['Payroll', 'Attendance closed for both', 'Done', 'progress']],
        float: ['Status sent', 'Customer told on WhatsApp'] },
      road: { theme: 'path', mover: 'pin', title: 'Across Kochi, one system.',
        stops: [['users', 'Walk-in', 'Or WhatsApp enquiry'], ['clipboard', 'Job or sale', 'Recorded once'], ['receipt', 'Billed', 'GST invoice'], ['grid', 'Owner view', 'Every branch']] },
    },
  },
  {
    path: 'kerala/kochi/garage-software', short: 'Garage software in Kochi', footer: false, home: false, nav: false, priority: 0.7,
    crumbs: [KERALA, ['Kochi', 'kerala/kochi'], ['Garage software', 'kerala/kochi/garage-software']], areaServed: ['Kochi', 'Ernakulam', 'Aluva', 'Kalamassery', 'Thrippunithura', 'Angamaly'], serviceType: 'Garage management software', type: 'Garage or service centre',
    title: 'Garage Management Software in Kochi (Cochin) | Qelvix',
    description: 'Garage management software for Kochi workshops: job cards, pickup and drop, parts stock, GST billing and WhatsApp updates for cars and bikes. Free trial.',
    eyebrow: 'Garage software in Kochi', h1Lead: 'Garage management software', h1Accent: 'for Kochi workshops.',
    lede: 'In Kochi, customers drop their car before work in Kakkanad and want it back before the evening traffic. Qelvix tracks every job, plans pickups and tells them on WhatsApp the moment it is ready.',
    answerTitle: 'What do Kochi garages need from garage management software?',
    answer: 'Kochi workshops handle office commuters who cannot wait, monsoon jobs after waterlogged roads, and many two-wheelers. Garage management software for Kochi needs quick job cards, a status link customers can check from the office, pickup and delivery planning, parts stock and GST billing. Qelvix does all of that and adds payroll for your technicians.',
    answerPoints: ['Status link customers check from work', 'Pickup and delivery log by job card', 'Parts stock and GST billing connected'],
    rowsTitle: 'Built for a Kochi workshop',
    rows: [
      { title: 'Commuters kept informed', text: 'They check status from Infopark, not by calling you.', points: ['No-login status link and QR code', 'WhatsApp at each stage', 'Ready-for-pickup alert'] },
      { title: 'Pickup and drop planned', text: 'Traffic makes timing everything.', points: ['Delivery log tied to the job card', 'Scheduled, out and delivered', 'Customer told when it leaves'] },
      { title: 'Monsoon jobs handled', text: 'Waterlogged roads bring the same jobs every year.', points: ['Electrical, brake and interior drying jobs on job cards', 'Parts on low-stock alerts', 'Estimates approved before work'] },
    ],
    prose: `<h2>Garages in Kochi</h2>
<p>Kochi's workshops range from multi-brand service centres along the NH 66 stretch from Edappally to Aluva, to bike shops in Kaloor and Vyttila, to detailing studios in Kakkanad and Thrippunithura. Most see the same pattern: commuters dropping vehicles early, and a rush after heavy rain when cars have driven through waterlogged roads.</p>
<h3>After the rain</h3>
<p>Waterlogging in parts of the city brings electrical faults, damp interiors, brake checks and the occasional engine that took in water. Opening these jobs with photos and an approved estimate keeps the customer on side when the bill is bigger than expected.</p>
<h3>Areas we serve</h3>
<p>Edappally, Kalamassery, Aluva, Angamaly, Kakkanad, Vyttila, Palarivattom, Kaloor, Thrippunithura, Maradu, Fort Kochi and Perumbavoor. See also <a href="/kerala/thiruvananthapuram/garage-software">Thiruvananthapuram</a>, <a href="/kerala/kozhikode/garage-software">Kozhikode</a> and <a href="/kerala/garage-management-software">garage software across Kerala</a>.</p>`,
    faqs: [
      { q: 'Can customers check their car\'s status from the office?', a: 'Yes. Every job card has a no-login status link and a QR code, and Qelvix sends WhatsApp messages as the job moves.' },
      { q: 'Can I plan pickup and drop?', a: 'Yes. The delivery log is tied to each job card: scheduled, out for delivery and delivered, with the customer kept informed.' },
      setupFaq('Kochi'),
      { q: 'Does it work for bike service centres in Kochi?', a: 'Yes. Two-wheelers use the same job cards, parts and billing. See <a href="/two-wheeler-service-center-software">two-wheeler service centre software</a>.' },
      { q: 'What does garage software cost?', a: trial },
    ],
    related: [['Garage software in Kerala', '/kerala/garage-management-software'], ['Business software in Kochi', '/kerala/kochi'], ['Garage management software (India)', '/industries/garage'], ['Delivery module', '/modules/delivery']],
    posts: ['car-service-checklist', 'whatsapp-service-reminders-for-garages'],
    pains: ['Customers calling from the office all day', 'Pickups missed in evening traffic', 'Rain-damage jobs started without an estimate', 'Parts for the monsoon rush out of stock'],
    visual: {
      mock: { url: 'app.qelvix.in/job-cards', title: 'Workshop today',
        kpis: [['Jobs today', '19'], ['Pickups', '5'], ['Ready', '6', 'ready']],
        rows: [['KL-07 CK 4471', 'Electrical check after rain', 'In progress', 'progress'], ['KL-39 H 2210', 'Periodic service · drop at Kakkanad', 'Out for delivery', 'check'], ['KL-41 D 8812', 'Brake pads and wipers', 'Ready', 'ready']],
        float: ['WhatsApp sent', 'Your car is on its way back'] },
      road: { theme: 'road', title: 'From drop-off to doorstep.',
        stops: [['clipboard', 'Drop-off', 'Job card opened'], ['wrench', 'In the bay', 'Live status'], ['checks', 'Ready', 'Told on WhatsApp'], ['truck', 'Delivered', 'Back before traffic']] },
    },
  },

  // ---------------------------------------------------------------- Thiruvananthapuram
  {
    path: 'kerala/thiruvananthapuram', short: 'Business software in Thiruvananthapuram', footer: false, home: false, nav: false, priority: 0.7,
    crumbs: [KERALA, ['Thiruvananthapuram', 'kerala/thiruvananthapuram']], areaServed: ['Thiruvananthapuram', 'Neyyattinkara', 'Nedumangad', 'Attingal', 'Kazhakkoottam'], serviceType: 'Billing and ERP software',
    title: 'Billing Software in Trivandrum (Thiruvananthapuram) | Qelvix',
    description: 'Billing and business software for Thiruvananthapuram (Trivandrum): GST billing, stock, payroll and WhatsApp updates for clinics, garages and shops. Free trial.',
    eyebrow: 'Business software in Trivandrum', h1Lead: 'Billing and business software', h1Accent: 'for Thiruvananthapuram.',
    lede: 'The capital runs on hospitals, offices, Technopark and tourism. Qelvix gives Trivandrum\'s clinics, workshops, salons and shops one system for billing, stock, staff and customers.',
    answerTitle: 'What billing software suits a Trivandrum business?',
    answer: 'Thiruvananthapuram (Trivandrum) has a business mix shaped by the state government, large hospitals, the Technopark IT campus and tourism around Kovalam. Billing software for a Trivandrum business should handle GST invoices, appointments or job cards, stock and staff. Qelvix covers each, with ready setups for clinics, garages, salons, restaurants and showrooms.',
    answerPoints: ['GST billing with e-invoice and e-way bill', 'Appointments and job cards', 'Payroll with PF and ESI'],
    rowsTitle: 'What Trivandrum businesses use Qelvix for',
    rows: [
      { title: 'Clinics near the hospitals', text: 'Busy consulting rooms and pharmacies.', points: ['Appointments by each doctor\'s hours', 'Bills from the visit', 'Pharmacy stock'] },
      { title: 'Workshops for commuters', text: 'Technopark and office staff drop vehicles before work.', points: ['Status link and WhatsApp updates', 'Bookings spread through the day', 'Job cards and GST billing'] },
      { title: 'Shops and restaurants', text: 'From Chalai to Kovalam.', points: ['GST invoices and stock', 'Staff attendance and payroll', 'Offers for regulars'] },
    ],
    prose: `<h2>Who uses business software in Thiruvananthapuram</h2>
<ul>
<li><strong>Clinics and dental practices</strong> around the Medical College, Kesavadasapuram, Pattom and Ulloor. See <a href="/kerala/clinic-software">clinic software in Kerala</a>.</li>
<li><strong>Garages and service centres</strong> in Kazhakkoottam, Sreekaryam, Peroorkada and Nemom. See <a href="/kerala/thiruvananthapuram/garage-software">garage software in Trivandrum</a>.</li>
<li><strong>Shops and wholesalers</strong> around Chalai, East Fort and Thampanoor.</li>
<li><strong>Restaurants and cafes</strong> in the city and along the Kovalam coast, busiest in the tourist season.</li>
</ul>
<h2>Trivandrum's busy seasons</h2>
<p>The Attukal Pongala and Onam weeks bring crowds and shopping; the winter tourist season fills Kovalam's restaurants; the monsoon brings workshop rushes across the city. Software that shows the day's numbers on your phone helps you staff for each.</p>
<h2>Areas we serve around Thiruvananthapuram</h2>
<p>Thampanoor, East Fort, Pattom, Kowdiar, Vazhuthacaud, Kesavadasapuram, Ulloor, Medical College, Sreekaryam, Kazhakkoottam, Peroorkada, Nemom, Kovalam, Balaramapuram, Neyyattinkara, Nedumangad and Attingal. Also see <a href="/kerala/kochi">Kochi</a> and <a href="/kerala/kozhikode">Kozhikode</a>.</p>`,
    faqs: [
      setupFaq('Thiruvananthapuram'),
      { q: 'Is Qelvix suitable for clinics near the Medical College?', a: 'Yes, for outpatient clinics and consulting rooms: appointments, patient records, billing and pharmacy stock. It is not a hospital information system.' },
      netFaq,
      { q: 'Does it handle GST and e-invoices?', a: 'Yes. GST invoices with e-invoice (IRN) and e-way bill support.' },
      { q: 'What does it cost?', a: trial },
    ],
    related: [['Garage software in Trivandrum', '/kerala/thiruvananthapuram/garage-software'], ['Clinic software in Kerala', '/kerala/clinic-software'], ['ERP software in Kerala', '/kerala/erp-software'], ['Kochi', '/kerala/kochi']],
    posts: ['reduce-patient-waiting-time-in-clinic', 'e-invoicing-for-small-business'],
    pains: ['OP registers and long waits at the clinic', 'Commuters calling the workshop for updates', 'Tourist-season staff on a paper roster', 'Bills, stock and salaries in separate apps'],
    visual: {
      mock: { url: 'app.qelvix.in/dashboard', title: 'Business today',
        kpis: [['Appointments', '42'], ['Invoices', '35'], ['Staff present', '11', 'ready']],
        rows: [['Pattom clinic', '42 appointments · 6 waiting', 'Busy', 'progress'], ['Invoices', '31 paid · 4 part paid', 'On track', 'ready'], ['Pharmacy', '3 items below reorder', 'Reorder', 'check']],
        float: ['Bill ready', 'Drafted from the visit record'] },
      road: { theme: 'path', mover: 'pin', title: 'Across the capital, one system.',
        stops: [['calendar', 'Booked', 'Appointment or job'], ['clipboard', 'Recorded', 'Visit or job card'], ['receipt', 'Billed', 'GST invoice'], ['grid', 'Owner view', 'Numbers on your phone']] },
    },
  },
  {
    path: 'kerala/thiruvananthapuram/garage-software', short: 'Garage software in Thiruvananthapuram', footer: false, home: false, nav: false, priority: 0.7,
    crumbs: [KERALA, ['Thiruvananthapuram', 'kerala/thiruvananthapuram'], ['Garage software', 'kerala/thiruvananthapuram/garage-software']], areaServed: ['Thiruvananthapuram', 'Kazhakkoottam', 'Neyyattinkara', 'Nedumangad', 'Attingal'], serviceType: 'Garage management software', type: 'Garage or service centre',
    title: 'Garage Software in Trivandrum (Thiruvananthapuram) | Qelvix',
    description: 'Garage management software for Trivandrum workshops: job cards, bookings, parts stock, GST billing and WhatsApp updates for cars and two-wheelers. Free trial.',
    eyebrow: 'Garage software in Trivandrum', h1Lead: 'Garage management software', h1Accent: 'for Trivandrum workshops.',
    lede: 'Trivandrum\'s workshops serve office staff who book ahead and expect the car back on time. Qelvix turns bookings into job cards, keeps parts in stock and updates customers on WhatsApp.',
    answerTitle: 'What do Trivandrum garages need from garage software?',
    answer: 'Garages in Thiruvananthapuram serve a large salaried customer base, from government offices to Technopark, who prefer booking ahead and getting updates without calling. Garage management software for Trivandrum should handle bookings, job cards, parts stock, GST billing and service reminders. Qelvix does all of these and runs technician payroll in the same system.',
    answerPoints: ['Bookings that become job cards', 'Service-due reminders on WhatsApp', 'Parts stock and GST billing connected'],
    rowsTitle: 'Built for a Trivandrum workshop',
    rows: [
      { title: 'Booked ahead', text: 'Customers who plan around office hours.', points: ['Bookings by slot and bay', 'Booking turns into a job card', 'Reminder the day before'] },
      { title: 'Regular servicing', text: 'Repeat customers are the core of the business.', points: ['Service-due and overdue lists', 'WhatsApp reminders with a Book button', 'Vehicle history on one screen'] },
      { title: 'Cars and two-wheelers', text: 'One flow for both.', points: ['Search by registration number', 'Technician assignment', 'GST invoice from the job card'] },
    ],
    prose: `<h2>Garages in Thiruvananthapuram</h2>
<p>Trivandrum's workshops cluster along the NH 66 bypass, in Kazhakkoottam near Technopark, around Peroorkada and Nemom, and in the towns of Neyyattinkara, Nedumangad and Attingal. With a large share of salaried customers, the workshops that grow are the ones that make booking easy and remind people when service is due.</p>
<h3>Making regular servicing easy</h3>
<p>Set a rule such as "service due 180 days after the last service" and Qelvix sends a WhatsApp reminder with a Book button. The booking becomes a job card when the car arrives, and the customer gets a status link instead of calling. Read <a href="/blog/whatsapp-service-reminders-for-garages">how to set up WhatsApp reminders</a>.</p>
<h3>Areas we serve</h3>
<p>Kazhakkoottam, Sreekaryam, Ulloor, Pattom, Peroorkada, Vattiyoorkavu, Nemom, Karamana, Thampanoor, Kovalam, Balaramapuram, Neyyattinkara, Nedumangad and Attingal. See also <a href="/kerala/kochi/garage-software">Kochi</a>, <a href="/kerala/kozhikode/garage-software">Kozhikode</a> and <a href="/kerala/garage-management-software">garage software across Kerala</a>.</p>`,
    faqs: [
      { q: 'Can customers book a service slot in advance?', a: 'Yes. Bookings show bay availability for the day, and a booking turns into a job card when the vehicle arrives.' },
      { q: 'How do service reminders work?', a: 'You set a rule, for example service due a set number of days after the last service, and Qelvix sends a WhatsApp reminder with Book, Remind later and Not now buttons.' },
      setupFaq('Thiruvananthapuram'),
      { q: 'Does it make GST invoices?', a: 'Yes. Labour and parts on separate lines with GST, plus e-invoice and e-way bill support.' },
      { q: 'What does garage software cost?', a: trial },
    ],
    related: [['Garage software in Kerala', '/kerala/garage-management-software'], ['Business software in Trivandrum', '/kerala/thiruvananthapuram'], ['Vehicle service reminders', '/vehicle-service-reminder-software'], ['Garage management software (India)', '/industries/garage']],
    posts: ['whatsapp-service-reminders-for-garages', 'how-to-increase-garage-profit'],
    pains: ['Bookings in a diary at the front desk', 'Regular customers never reminded', 'Status calls from offices all afternoon', 'Parts and bills in separate apps'],
    visual: {
      mock: { url: 'app.qelvix.in/bookings', title: 'Bookings today',
        kpis: [['Booked', '14'], ['Walk-ins', '5'], ['Ready', '7', 'ready']],
        rows: [['KL-01 BZ 3390', '9:30 AM · periodic service', 'In progress', 'progress'], ['KL-22 K 1180', 'Booked from reminder', 'Checked in', 'check'], ['KL-01 CA 7724', 'AC service and wash', 'Ready', 'ready']],
        float: ['Customer tapped "Book"', 'Saturday 9:30 AM is confirmed'] },
      road: { theme: 'road', title: 'From reminder to ready.',
        stops: [['bell', 'Reminder', 'Service due'], ['calendar', 'Booked', 'Slot confirmed'], ['wrench', 'In the bay', 'Live status'], ['checks', 'Ready', 'Told on WhatsApp']] },
    },
  },

  // ---------------------------------------------------------------- Kozhikode
  {
    path: 'kerala/kozhikode', short: 'Business software in Kozhikode', footer: false, home: false, nav: false, priority: 0.7,
    crumbs: [KERALA, ['Kozhikode', 'kerala/kozhikode']], areaServed: ['Kozhikode', 'Feroke', 'Ramanattukara', 'Koyilandy', 'Vadakara', 'Thamarassery'], serviceType: 'Billing and ERP software',
    title: 'Billing & Business Software in Kozhikode (Calicut) | Qelvix',
    description: 'Billing and business software for Kozhikode (Calicut): GST billing, stock, payroll and WhatsApp updates for shops, restaurants, garages and clinics. Free trial.',
    eyebrow: 'Business software in Calicut', h1Lead: 'Billing and business software', h1Accent: 'for Kozhikode.',
    lede: 'From SM Street shops to biryani restaurants and busy workshops on the bypass, Calicut\'s businesses run on trade and repeat customers. Qelvix keeps billing, stock and staff in one system.',
    answerTitle: 'What billing software suits a Kozhikode business?',
    answer: 'Kozhikode (Calicut) is a trading city: retail on SM Street and Mavoor Road, wholesale in Valiyangadi, a famous food trade, and workshops serving families with more than one vehicle. Billing software for a Kozhikode business should make GST invoices fast, keep stock right through festival rushes and manage a large staff. Qelvix does that, with job cards, payroll and accounts connected.',
    answerPoints: ['GST billing with stock that moves', 'Orders and staff for restaurants', 'Job cards for workshops'],
    rowsTitle: 'What Calicut businesses use Qelvix for',
    rows: [
      { title: 'Retail and wholesale', text: 'Festival rushes on SM Street and Mavoor Road.', points: ['GST invoices and stock', 'E-way bills for goods on the move', 'Purchase orders to suppliers'] },
      { title: 'Restaurants and bakeries', text: 'A food city with long hours.', points: ['Orders recorded once', 'Staff attendance by shift', 'Payroll with PF and ESI'] },
      { title: 'Workshops and car washes', text: 'Families with several vehicles.', points: ['Vehicle history per customer', 'Service reminders on WhatsApp', 'Job cards and GST billing'] },
    ],
    prose: `<h2>Who uses business software in Kozhikode</h2>
<ul>
<li><strong>Shops and showrooms</strong> on SM Street (Mittai Theruvu), Mavoor Road and Palayam. See <a href="/kerala/billing-software">billing software in Kerala</a>.</li>
<li><strong>Wholesalers and distributors</strong> around Valiyangadi, where e-way bills matter.</li>
<li><strong>Restaurants, bakeries and cafes</strong> across the city and beach road. See <a href="/kerala/restaurant-software">restaurant software in Kerala</a>.</li>
<li><strong>Garages and car washes</strong> along the bypass and in Feroke and Ramanattukara. See <a href="/kerala/kozhikode/garage-software">garage software in Kozhikode</a>.</li>
</ul>
<h2>Calicut's busy seasons</h2>
<p>Ramadan and the Eid weeks, Onam and the wedding months bring the biggest retail and restaurant rushes, and many families return from the Gulf around holidays and buy or service vehicles. Planning stock, staff and bookings for those weeks is where one system pays off.</p>
<h2>Areas we serve around Kozhikode</h2>
<p>Palayam, Mavoor Road, Nadakkavu, Eranhipalam, West Hill, Kallai, Medical College, Feroke, Ramanattukara, Kunnamangalam, Mukkam, Thamarassery, Koyilandy and Vadakara. Also see <a href="/kerala/kochi">Kochi</a> and <a href="/kerala/thiruvananthapuram">Thiruvananthapuram</a>.</p>`,
    faqs: [
      setupFaq('Kozhikode'),
      { q: 'Does it support e-way bills for wholesale?', a: 'Yes. Qelvix supports e-way bills and e-invoicing (IRN) alongside regular GST invoices.' },
      netFaq,
      { q: 'Can a restaurant run its staff payroll in it?', a: 'Yes. Attendance, leave and payroll with PF and ESI are in the same system as orders and billing.' },
      { q: 'What does it cost?', a: trial },
    ],
    related: [['Garage software in Kozhikode', '/kerala/kozhikode/garage-software'], ['Restaurant software in Kerala', '/kerala/restaurant-software'], ['ERP software in Kerala', '/kerala/erp-software'], ['Kochi', '/kerala/kochi']],
    posts: ['how-to-manage-multiple-restaurant-outlets', 'restaurant-staff-management'],
    pains: ['Festival rush billed on a slow app', 'E-way bills made separately by hand', 'Restaurant staff on a paper roster', 'Stock and sales that never match'],
    visual: {
      mock: { url: 'app.qelvix.in/invoices', title: 'Business today',
        kpis: [['Invoices', '96'], ['E-way bills', '4'], ['Staff present', '17', 'ready']],
        rows: [['INV-5521 · Valiyangadi order', 'E-way bill generated', 'Paid', 'ready'], ['Stock', 'Dates and dry fruits · low', 'Reorder', 'check'], ['Restaurant', 'Night shift attendance open', 'On shift', 'progress']],
        float: ['E-way bill ready', 'Added to INV-5521'] },
      road: { theme: 'path', mover: 'pin', title: 'Across Calicut, one system.',
        stops: [['landmark', 'Purchased', 'Stock received'], ['package', 'Stocked', 'Counted for you'], ['receipt', 'Sold', 'GST invoice'], ['grid', 'Owner view', 'Numbers on your phone']] },
    },
  },
  {
    path: 'kerala/kozhikode/garage-software', short: 'Garage software in Kozhikode', footer: false, home: false, nav: false, priority: 0.7,
    crumbs: [KERALA, ['Kozhikode', 'kerala/kozhikode'], ['Garage software', 'kerala/kozhikode/garage-software']], areaServed: ['Kozhikode', 'Feroke', 'Ramanattukara', 'Thamarassery', 'Koyilandy', 'Vadakara'], serviceType: 'Garage management software', type: 'Garage or service centre',
    title: 'Garage Management Software in Kozhikode (Calicut) | Qelvix',
    description: 'Garage management software for Calicut workshops: job cards, vehicle history, parts stock, GST billing and WhatsApp reminders for cars and bikes. Free trial.',
    eyebrow: 'Garage software in Calicut', h1Lead: 'Garage management software', h1Accent: 'for Kozhikode workshops.',
    lede: 'Calicut families often own a car, a scooter and a second car for the Gulf holiday. Qelvix keeps every vehicle\'s history under one customer, reminds them when service is due and bills every job with GST.',
    answerTitle: 'What do Kozhikode garages need from garage software?',
    answer: 'Kozhikode workshops see many households with several vehicles, a steady flow of used cars bought around Gulf holidays, and brake and clutch wear on vehicles that use the Thamarassery ghat road to Wayanad. Garage management software for Kozhikode should keep vehicle history by customer, track parts and send reminders. Qelvix does all of this, with job cards, GST billing and payroll.',
    answerPoints: ['Every vehicle under one customer', 'Parts stock with low-stock alerts', 'Service reminders on WhatsApp'],
    rowsTitle: 'Built for a Calicut workshop',
    rows: [
      { title: 'One family, many vehicles', text: 'See every car and scooter a customer owns.', points: ['Vehicles linked to the owner', 'Full service history', 'Service-due and overdue status'] },
      { title: 'Hill-road wear', text: 'Brake and clutch jobs from the ghat road.', points: ['Brake and clutch parts on reorder alerts', 'Estimates approved before work', 'Warranty card per part sold'] },
      { title: 'Used cars checked in', text: 'Inspection before a family buys.', points: ['Inspection notes on the job card', 'Photos on record', 'GST invoice for the work'] },
    ],
    prose: `<h2>Garages in Kozhikode</h2>
<p>Calicut's workshops line the NH 66 bypass, Mavoor Road and the road to Medical College, with more in Feroke, Ramanattukara, Kunnamangalam and Thamarassery. Two things stand out: households with several vehicles, and a used-car trade that peaks when families return from the Gulf on holiday.</p>
<h3>Before the ghat road</h3>
<p>Vehicles that regularly climb the Thamarassery churam to Wayanad wear brakes and clutches faster. A reminder rule for a brake check before the holiday season, and brake parts on low-stock alerts, keep these jobs flowing. See our <a href="/blog/car-service-checklist">car service checklist</a>.</p>
<h3>Areas we serve</h3>
<p>Kozhikode city, Mavoor Road, Nadakkavu, West Hill, Eranhipalam, Medical College, Feroke, Ramanattukara, Kunnamangalam, Mukkam, Thamarassery, Koyilandy and Vadakara. See also <a href="/kerala/kochi/garage-software">Kochi</a>, <a href="/kerala/thiruvananthapuram/garage-software">Thiruvananthapuram</a> and <a href="/kerala/garage-management-software">garage software across Kerala</a>.</p>`,
    faqs: [
      { q: 'Can I see all vehicles a customer owns?', a: 'Yes. Vehicles are linked to their owner, with each vehicle\'s last service and full job history.' },
      { q: 'Can I record a used-car inspection?', a: 'Yes. Open a job card with inspection notes and photos, and bill the inspection or the work with GST.' },
      setupFaq('Kozhikode'),
      { q: 'Does it work for two-wheelers?', a: 'Yes. Scooters and bikes use the same job cards, parts and billing. See <a href="/two-wheeler-service-center-software">two-wheeler service centre software</a>.' },
      { q: 'What does garage software cost?', a: trial },
    ],
    related: [['Garage software in Kerala', '/kerala/garage-management-software'], ['Business software in Kozhikode', '/kerala/kozhikode'], ['Customers and vehicles', '/modules/customers'], ['Garage management software (India)', '/industries/garage']],
    posts: ['car-service-checklist', 'spare-parts-inventory-management'],
    pains: ['A family\'s three vehicles in three different registers', 'Brake pads out of stock before the holidays', 'Used-car inspections on scraps of paper', 'Customers never reminded about the next service'],
    visual: {
      mock: { url: 'app.qelvix.in/customers', title: 'Customer: A. Rasheed',
        kpis: [['Vehicles', '3'], ['Visits', '14'], ['Due soon', '1']],
        rows: [['KL-11 BD 4021', 'Car · brake pads and clutch', 'In progress', 'progress'], ['KL-11 AS 7710', 'Scooter · service due next week', 'Reminder sent', 'check'], ['KL-11 BH 0915', 'Car · used-car inspection', 'Done', 'ready']],
        float: ['Reminder sent', 'Scooter service due next week'] },
      road: { theme: 'road', title: 'Every vehicle, one customer.',
        stops: [['users', 'Customer', 'All vehicles linked'], ['clipboard', 'Job card', 'Notes and photos'], ['receipt', 'Billed', 'GST invoice'], ['bell', 'Reminder', 'Next service due']] },
    },
  },
];
