// India-wide guides (topic plan of 2026-12-10), part 2. See blog-india-1.mjs for the rules these follow.

const D = '2026-12-10';
const CA = '<p class="note">This is general guidance, not tax or legal advice. Rules change, so confirm the details for your business with your CA.</p>';

export const indiaPosts2 = [
  {
    slug: 'inventory-management-techniques', short: 'Inventory management techniques', tag: 'Inventory', date: D,
    title: 'Inventory Management Techniques for Small Businesses in India',
    seoTitle: 'Inventory Management Techniques for Small Business | Qelvix',
    description: 'Practical inventory management techniques for Indian small businesses: reorder levels, ABC analysis, FIFO and expiry, stock counts and multi-branch stock.',
    excerpt: 'Reorder levels, ABC analysis, FIFO, stock counts and branch stock: the methods that stop stock-outs and dead stock.',
    keywords: 'inventory management techniques, inventory management for small business, stock management india, reorder level, abc analysis',
    cta: { label: 'See inventory software', href: '/inventory-management-software' },
    asideTitle: 'Stock that updates itself',
    asideText: 'In Qelvix every bill and purchase updates stock, with reorder alerts and barcodes. Try it free for 30 days.',
    answer: 'The inventory techniques that matter most for small businesses are reorder levels for every fast-moving item, ABC analysis to focus on the items that carry most of your money, FIFO (first in, first out) with expiry tracking, regular cycle counts instead of one yearly count, and one stock record shared by all branches.',
    body: `
<p>Stock is cash sitting on a shelf. Too little and you lose sales; too much and money is locked up or expires. These techniques work for shops, garages, clinics with a pharmacy and restaurants alike. For parts, also read <a href="/blog/spare-parts-inventory-management">spare parts inventory management</a>.</p>

<h2 id="reorder">1. Set reorder levels</h2>
<p>Reorder level = average daily sales × supplier lead time in days + safety stock. If you sell 5 units a day, the supplier takes 4 days and you keep 10 as a buffer, reorder at 30.</p>

<h2 id="abc">2. Use ABC analysis</h2>
<div class="table-wrap"><table>
<thead><tr><th>Class</th><th>Share of items</th><th>Share of stock value</th><th>How to manage</th></tr></thead>
<tbody>
<tr><td>A</td><td>About 10 to 20%</td><td>About 70 to 80%</td><td>Count often, reorder carefully</td></tr>
<tr><td>B</td><td>About 30%</td><td>About 15%</td><td>Monthly review</td></tr>
<tr><td>C</td><td>About 50%</td><td>About 5%</td><td>Simple reorder rules</td></tr>
</tbody></table></div>

<h2 id="fifo">3. FIFO and expiry</h2>
<p>Sell older stock first. For medicines, food, chemicals and cosmetics, record batch and expiry so you see what expires in the next 30 days and can push it.</p>

<h2 id="counts">4. Cycle counts</h2>
<p>Instead of closing the shop for a yearly count, count a few A items every week and every item at least once a quarter. Investigate any difference straight away.</p>

<h2 id="dead-stock">5. Find dead stock</h2>
<p>List items with no sale in 90 days. Bundle them, discount them or return them to the supplier, and stop reordering them. Here is a <a href="/blog/how-to-clear-dead-stock">60-day plan to clear dead stock</a>.</p>

<h2 id="purchasing">6. Buy against purchase orders</h2>
<p>Raise a purchase order, receive goods against it and match the vendor bill. You will know what is on order and what you owe.</p>

<h2 id="branches">7. One record for all branches</h2>
<p>With two or more branches, keep one stock record with a location for each item, and move stock by transfer instead of informal borrowing.</p>

<h2 id="software">When to use software</h2>
<p>Once you have more than a few hundred items or more than one branch, a spreadsheet cannot keep up. <a href="/inventory-management-software">Qelvix inventory</a> updates stock from every bill and purchase, warns at reorder levels and supports barcodes. See <a href="/blog/barcode-billing-for-retail-shops">barcode billing for retail shops</a>.</p>
`,
    faqs: [
      { q: 'How often should a small shop count stock?', a: 'Count your most valuable items weekly and everything at least quarterly. Continuous small counts catch problems earlier than one annual count.' },
      { q: 'What is safety stock?', a: 'Extra stock kept to cover sudden demand or late deliveries. It is added to the reorder level.' },
    ],
  },
  {
    slug: 'barcode-billing-for-retail-shops', short: 'Barcode billing for shops', tag: 'Retail', date: D,
    title: 'Barcode Billing for Retail Shops: A Setup Guide',
    seoTitle: 'Barcode Billing for Retail Shops: Setup Guide | Qelvix',
    description: 'How to set up barcode billing in an Indian retail shop: scanners, label printers, barcodes for loose items, GS1 codes, faster checkout and stock that updates.',
    excerpt: 'Scanners, label printers, barcodes for unbranded items and how barcode billing keeps stock accurate.',
    keywords: 'barcode billing software, barcode billing system for retail shop, barcode scanner billing, retail billing software india',
    cta: { label: 'See retail software', href: '/industries/retail-showroom' },
    asideTitle: 'Scan, bill, done',
    asideText: 'Qelvix supports barcode billing, so each scan makes the bill and updates stock. Try it free for 30 days.',
    answer: 'To set up barcode billing, buy a USB or Bluetooth barcode scanner, a label printer for items without a barcode, and billing software that supports barcodes. Load your items with their barcodes, print labels for loose or unbranded items, then scan at the counter so each bill is faster, correct and updates stock instantly.',
    body: `
<p>Typing item names at the counter is slow and error-prone. Barcode billing makes checkout faster and keeps your stock accurate without extra work.</p>

<h2 id="hardware">What you need</h2>
<div class="table-wrap"><table>
<thead><tr><th>Item</th><th>What to look for</th></tr></thead>
<tbody>
<tr><td>Scanner</td><td>USB for one counter; Bluetooth or wireless if you scan on the floor</td></tr>
<tr><td>Label printer</td><td>Thermal label printer for your own barcodes and price tags</td></tr>
<tr><td>Labels</td><td>Sizes that fit your smallest items</td></tr>
<tr><td>Bill printer</td><td>Thermal receipt printer, or share bills on WhatsApp instead</td></tr>
</tbody></table></div>

<h2 id="codes">Barcodes on branded and unbranded items</h2>
<ul>
<li><strong>Branded goods</strong> already carry a barcode (usually EAN-13). Scan it once to link it to the item.</li>
<li><strong>Loose or unbranded goods</strong> need your own internal codes. Print labels from your software.</li>
<li><strong>Your own products sold through other retailers</strong> need registered GS1 barcodes, which you get from GS1 India.</li>
</ul>

<h2 id="setup">Setup in five steps</h2>
<ol>
<li>Import your item list with prices, HSN codes and GST rates.</li>
<li>Scan existing barcodes into each item.</li>
<li>Print labels for items without one.</li>
<li>Do an opening stock count by scanning.</li>
<li>Train counter staff on returns and price overrides.</li>
</ol>

<h2 id="benefits">What changes</h2>
<ul>
<li>Faster checkout and shorter queues.</li>
<li>No wrong prices typed by hand.</li>
<li>Stock goes down with every scan, so reorder alerts are accurate.</li>
<li>Stock counts take minutes with a scanner.</li>
</ul>

<h2 id="tips">Tips</h2>
<ul>
<li>Keep a printed card of common loose items near the counter as a backup.</li>
<li>Use variants (size, colour) for clothing and footwear, each with its own barcode.</li>
<li>Check that scanned prices match shelf labels after every price change.</li>
</ul>
<p>Pair this with good <a href="/blog/inventory-management-techniques">inventory management techniques</a>. See <a href="/industries/retail-showroom">Qelvix for retail shops</a>.</p>
`,
    faqs: [
      { q: 'Do I need a special computer for barcode billing?', a: 'No. Most USB scanners work like a keyboard. With cloud software you can bill from a computer, tablet or phone.' },
      { q: 'Does Qelvix support barcodes?', a: 'Yes. Qelvix supports barcode billing and stock.' },
    ],
  },
  {
    slug: 'salon-software-features', short: 'Salon software features', tag: 'Salons', date: D,
    title: 'Salon Software in India: 12 Features to Look For',
    seoTitle: 'Salon Software in India: 12 Features to Look For | Qelvix',
    description: 'Twelve features to look for in salon and beauty parlour software in India, from appointments and stylist commission to memberships, GST at 5% and payroll.',
    excerpt: 'Appointments, commission, memberships, client history and GST: the features that actually grow a salon.',
    keywords: 'salon software india, salon management software, beauty parlour software, salon billing software, spa software',
    cta: { label: 'See salon software', href: '/industries/salon-beauty-parlour' },
    asideTitle: 'Run the salon from one screen',
    asideText: 'Qelvix handles appointments, the service menu, commission, loyalty and billing. Try it free for 30 days.',
    answer: 'Good salon software should have online and walk-in appointments by stylist, a service menu with packages, fast counter billing for services and products, client history and preferences, stylist commission, memberships and loyalty, WhatsApp reminders, product stock, staff attendance and payroll, GST billing at the correct rate, and daily reports.',
    body: `
<p>Salons earn from repeat clients and well-used stylist time. Software should make both easier. Here are the twelve features to check, grouped by what they do for revenue.</p>

<h2 id="bookings">Fill the chairs</h2>
<ol>
<li><strong>Appointments by stylist</strong>, with each stylist's working hours.</li>
<li><strong>Walk-ins</strong> added to the same calendar.</li>
<li><strong>WhatsApp reminders</strong> before appointments and when a client is due again.</li>
</ol>

<h2 id="counter">Bill faster</h2>
<ol start="4">
<li><strong>Service menu</strong> with prices and durations, and <strong>packages</strong> sold as one item.</li>
<li><strong>Counter billing</strong> for services and retail products together.</li>
<li><strong>GST at the right rate.</strong> Salon and beauty services moved to 5% GST without input tax credit from 22 September 2025. Retail products carry their own rates.</li>
</ol>

<h2 id="clients">Bring clients back</h2>
<ol start="7">
<li><strong>Client history</strong>: services, stylist, products used and notes.</li>
<li><strong>Memberships</strong> with sessions remaining.</li>
<li><strong>Loyalty tiers</strong> with discounts for regulars.</li>
</ol>

<h2 id="team">Run the team</h2>
<ol start="10">
<li><strong>Stylist commission</strong> by stylist or service, calculated from bills. See <a href="/blog/salon-staff-commission">salon staff commission</a>.</li>
<li><strong>Attendance and payroll</strong> with PF and ESI where they apply.</li>
<li><strong>Product stock</strong> for retail and back-bar use.</li>
</ol>

<h2 id="reports">Reports to watch</h2>
<ul>
<li>Revenue per stylist and per chair hour</li>
<li>Rebooking rate and clients not seen in 60 days</li>
<li>Package and membership usage</li>
<li>Retail sales as a share of service sales</li>
</ul>
<p>More ideas in <a href="/blog/how-to-increase-salon-revenue">how to increase salon revenue</a>. See <a href="/industries/salon-beauty-parlour">Qelvix for salons and beauty parlours</a> or <a href="/salon-billing-software">salon billing software</a>.</p>
${CA}
`,
    faqs: [
      { q: 'What is the GST rate for salon services?', a: 'From 22 September 2025, salon and beauty services are taxed at 5% without input tax credit. Products you sell carry their own GST rates.' },
      { q: 'Can salon software calculate stylist commission?', a: 'Yes. Qelvix calculates commission per stylist, optionally per service, from each invoice and tracks what is pending and paid.' },
    ],
  },
  {
    slug: 'how-to-choose-clinic-management-software', short: 'Choose clinic software', tag: 'Clinics', date: D,
    title: 'How to Choose Clinic Management Software in India',
    seoTitle: 'How to Choose Clinic Management Software in India | Qelvix',
    description: 'A buyer\'s guide to clinic management software for Indian doctors: appointments, patient records, visit notes, billing, pharmacy stock, staff and data privacy.',
    excerpt: 'Appointments, patient records, visit notes, billing and pharmacy stock: what to check before choosing clinic software.',
    keywords: 'clinic management software, clinic software india, doctor clinic software, patient management software, clinic billing software',
    cta: { label: 'See clinic software', href: '/industries/doctor-clinic' },
    asideTitle: 'From appointment to bill',
    asideText: 'Qelvix gives clinics patient records, a doctor calendar, visit records and billing. Try it free for 30 days.',
    answer: 'Choose clinic management software that books patients by doctor availability, keeps a patient profile with allergies and history, records each visit with diagnosis and prescriptions, turns consultation and procedure charges into a bill, manages pharmacy stock if you dispense, runs staff attendance and payroll, and gives you clear answers on data access and privacy.',
    body: `
<p>Small clinics run on a receptionist, an appointment book and the doctor's memory. Software helps most when it fits the way patients actually move through the clinic. Use this guide when comparing options. To cut queues, also read <a href="/blog/reduce-patient-waiting-time-in-clinic">how to reduce patient waiting time</a>.</p>

<h2 id="front-desk">Front desk</h2>
<ul>
<li>Appointments booked against each doctor's weekly availability.</li>
<li>Walk-ins and follow-ups in the same calendar.</li>
<li>Reminders so patients turn up on time.</li>
</ul>

<h2 id="records">Patient records</h2>
<ul>
<li>Profile with date of birth, blood group, allergies, chronic conditions and an emergency contact.</li>
<li>Every visit recorded with diagnosis, notes, medications and procedures.</li>
<li>History visible to the doctor at the next visit.</li>
</ul>

<h2 id="billing">Billing</h2>
<p>Consultation and procedure charges should flow from the visit record into the bill. Healthcare services by clinical establishments are generally exempt from GST, while medicines and some services (such as cosmetic procedures) may be taxable, so the software must handle both.</p>

<h2 id="pharmacy">Pharmacy and stock</h2>
<p>If you dispense medicines, you need stock with batches and expiry, purchasing from distributors, and prescription items taken from stock. See <a href="/blog/inventory-management-techniques">inventory management techniques</a>.</p>

<h2 id="staff">Staff and payroll</h2>
<p>Doctors, nurses and front desk staff need attendance, leave and payroll. Having them in the same system saves a separate HR tool.</p>

<h2 id="privacy">Data privacy questions to ask</h2>
<ul>
<li>Who can see patient records, and can access be limited by role?</li>
<li>Where is the data hosted, and how is it backed up?</li>
<li>Can you export your data if you leave?</li>
<li>How does the vendor support your obligations under India's Digital Personal Data Protection Act?</li>
</ul>

<h2 id="trial">Trial it on a real clinic day</h2>
<p>Run a full OPD day in the trial: bookings, walk-ins, visit notes and bills. If the doctor finds it slow, it will not be used. <a href="/industries/doctor-clinic">Qelvix for doctor clinics</a> covers patient records, the doctor calendar, visit records and billing, with a Clinic + Pharmacy setup that adds stock and purchasing.</p>
${CA}
`,
    faqs: [
      { q: 'Is GST charged on doctor consultation?', a: 'Healthcare services by clinical establishments and registered practitioners are generally exempt. Medicines sold and some procedures may be taxable. Confirm with your CA.' },
      { q: 'Can a small single-doctor clinic use clinic software?', a: 'Yes. Even one doctor saves time on appointments, records and bills, and the patient history is there at every visit.' },
    ],
  },
  {
    slug: 'transport-business-management', short: 'Run a transport business', tag: 'Logistics', date: D,
    title: 'How to Manage a Small Transport Business: Office, Staff and Money',
    seoTitle: 'How to Manage a Small Transport Business in India | Qelvix',
    description: 'How small transport and logistics firms in India can run the office side: trip records, e-way bills, invoicing, vehicle costs, driver payroll and accounts.',
    excerpt: 'Trip records, e-way bills, billing, vehicle costs and driver payroll for small fleet owners and logistics firms.',
    keywords: 'transport business management, transport management software india, logistics company software, small fleet management, transport accounting',
    cta: { label: 'See logistics software', href: '/industries/logistics' },
    asideTitle: 'The office side, sorted',
    asideText: 'Qelvix runs staff, payroll, invoicing, purchasing and accounts for logistics firms. Try it free for 30 days.',
    answer: 'A small transport business stays in control by recording every trip with its consignment note and costs, making sure e-way bills travel with the goods, billing customers on time and chasing dues, tracking fuel, tolls, repairs and other vehicle costs, paying drivers correctly from attendance and trip records, and keeping accounts current so profit per vehicle is visible.',
    body: `
<p>Small fleet owners and logistics firms are often busy on the road and behind in the office. The money is made or lost in the paperwork: unbilled trips, unpaid invoices, missing e-way bills and unclear vehicle costs.</p>

<h2 id="trips">Record every trip</h2>
<ul>
<li>Lorry receipt or consignment note number, customer, route and vehicle.</li>
<li>Freight agreed and advances paid to the driver.</li>
<li>Fuel, tolls and other trip expenses.</li>
</ul>

<h2 id="e-way-bills">E-way bills</h2>
<p>Goods above the value limit must move with an e-way bill, and the vehicle number must be updated. Missing or expired e-way bills mean detention and penalties. Read <a href="/blog/e-way-bill-rules">e-way bill rules</a>.</p>

<h2 id="billing">Bill on time and chase dues</h2>
<p>Bill each trip or bill monthly, but never let trips go unbilled. Track which invoices are paid, part paid or overdue. GST on goods transport has its own rules, including reverse charge in many cases, so set up your invoices with your CA.</p>

<h2 id="vehicles">Know the cost of each vehicle</h2>
<div class="table-wrap"><table>
<thead><tr><th>Cost</th><th>Track</th></tr></thead>
<tbody>
<tr><td>Fuel</td><td>Per trip and per kilometre</td></tr>
<tr><td>Repairs and tyres</td><td>Per vehicle, with dates</td></tr>
<tr><td>Insurance, permits, fitness</td><td>Renewal dates and cost</td></tr>
<tr><td>EMI</td><td>Monthly, per vehicle</td></tr>
</tbody></table></div>

<h2 id="drivers">Drivers and staff</h2>
<p>Record attendance, advances and trip allowances, then pay from those records with PF and ESI where they apply. See the <a href="/blog/payroll-process-in-india">payroll process in India</a>.</p>

<h2 id="software">Where software helps</h2>
<p>Route planning and GPS tracking are specialised tools. The office side, meaning staff, payroll, invoicing, purchasing, assets and accounts, is where most small firms lose time. <a href="/industries/logistics">Qelvix for logistics companies</a> covers that office side, with e-way bill support on invoices. It does not include route planning, consignment tracking or fleet GPS.</p>
${CA}
`,
    faqs: [
      { q: 'Who generates the e-way bill: the transporter or the supplier?', a: 'Usually the supplier or recipient generates it. The transporter can generate it when neither has, and must update the vehicle number.' },
      { q: 'Does Qelvix have GPS fleet tracking?', a: 'No. Qelvix covers staff, payroll, invoicing, purchasing, assets and accounts for logistics firms, not route planning or GPS.' },
    ],
  },
  {
    slug: 'erp-vs-accounting-software', short: 'ERP vs accounting software', tag: "Buyer's guide", date: D,
    title: 'ERP vs Accounting Software: Which Does Your Business Need?',
    seoTitle: 'ERP vs Accounting Software: Which Do You Need? | Qelvix',
    description: 'ERP vs accounting software for Indian small businesses: what each does, where they overlap, when accounting alone is enough, and signs you need ERP.',
    excerpt: 'What accounting software does, what ERP adds, and a simple table to decide which one fits your business.',
    keywords: 'erp vs accounting software, difference between erp and accounting software, accounting software vs erp india',
    cta: { label: 'See ERP for small business', href: '/erp-for-small-business' },
    answer: 'Accounting software records money: invoices, expenses, ledgers, GST and reports for your CA. ERP includes accounting and also runs operations such as stock, purchasing, job cards or appointments, staff and payroll. If your work is mostly invoicing and expenses, accounting software can be enough. If operations create your numbers, ERP removes double entry.',
    body: `
<p>Owners often ask whether they need "proper ERP" or just good accounting software. The answer depends on where your day goes.</p>

<h2 id="accounting">What accounting software does</h2>
<ul>
<li>Sales and purchase invoices, expenses and bank entries.</li>
<li>Ledger, trial balance, profit and loss, balance sheet.</li>
<li>GST reports for returns.</li>
</ul>

<h2 id="erp">What ERP adds</h2>
<ul>
<li>Operations: stock, purchasing, job cards, appointments, orders.</li>
<li>People: attendance, leave, payroll with PF and ESI.</li>
<li>Customers: history, reminders, WhatsApp updates.</li>
<li>Branches and user roles in one system.</li>
</ul>

<h2 id="compare">Side by side</h2>
<div class="table-wrap"><table>
<thead><tr><th>Need</th><th>Accounting software</th><th>ERP</th></tr></thead>
<tbody>
<tr><td>GST invoices</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Ledger and financial reports</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Stock updated from bills</td><td>Basic</td><td>Yes, with purchasing</td></tr>
<tr><td>Job cards, bookings, orders</td><td>No</td><td>Yes, by industry</td></tr>
<tr><td>Attendance and payroll</td><td>Separate tool</td><td>Yes</td></tr>
<tr><td>Main user</td><td>Owner and CA</td><td>Owner, managers and staff</td></tr>
</tbody></table></div>

<h2 id="enough">When accounting alone is enough</h2>
<ul>
<li>A consultant or trader with few items and few staff.</li>
<li>Most work happens outside any system and only the money needs recording.</li>
</ul>

<h2 id="need-erp">Signs you need ERP</h2>
<ul>
<li>Staff create the bills, so operations and billing must be one step.</li>
<li>Stock, jobs or appointments drive revenue.</li>
<li>Payroll is a monthly headache.</li>
<li>You run more than one branch.</li>
</ul>
<p>Read <a href="/blog/what-is-erp-for-small-business">what ERP means for a small business</a> and <a href="/blog/cloud-erp-vs-on-premise">cloud vs on-premise ERP</a>, then try <a href="/erp-for-small-business">Qelvix ERP</a> free for 30 days.</p>
`,
    faqs: [
      { q: 'Can my CA still work with ERP?', a: 'Yes. ERP includes accounting, so your CA gets ledgers and GST reports directly instead of collecting bills.' },
      { q: 'Is ERP harder to use than accounting software?', a: 'Not if you switch on only the modules you need. Staff see only their own screens, such as billing or job cards.' },
    ],
  },
  {
    slug: 'cloud-erp-vs-on-premise', short: 'Cloud vs on-premise ERP', tag: "Buyer's guide", date: D,
    title: 'Cloud ERP vs On-Premise: What Suits Indian SMBs?',
    seoTitle: 'Cloud ERP vs On-Premise for Indian SMBs | Qelvix',
    description: 'Cloud ERP vs on-premise software for small businesses in India: access, cost, updates, internet dependence, data control and how to decide.',
    excerpt: 'Access, cost, updates, internet dependence and data control: an honest comparison for small businesses.',
    keywords: 'cloud erp india, cloud vs on premise erp, cloud erp for small business, online erp software india',
    cta: { label: 'See cloud and mobile access', href: '/platform/cloud-and-mobile' },
    answer: 'Cloud ERP runs on the vendor\'s servers and is used through a browser or app, with a monthly fee, automatic updates and access from anywhere. On-premise ERP is installed on your own computer or server, with more direct control but your own backups, updates and hardware. Most small businesses in India now choose cloud for multi-branch and mobile access.',
    body: `
<p>Many small businesses started with desktop software installed on one counter PC. Cloud software has changed what is practical. Here is an honest comparison.</p>

<h2 id="compare">Side by side</h2>
<div class="table-wrap"><table>
<thead><tr><th>Factor</th><th>Cloud ERP</th><th>On-premise ERP</th></tr></thead>
<tbody>
<tr><td>Access</td><td>Any phone, tablet or computer</td><td>The office computer or local network</td></tr>
<tr><td>Cost pattern</td><td>Monthly subscription</td><td>Upfront licence plus hardware and support</td></tr>
<tr><td>Updates</td><td>Automatic, including GST changes</td><td>You install them</td></tr>
<tr><td>Backups</td><td>Run by the vendor</td><td>Your responsibility</td></tr>
<tr><td>Internet</td><td>Needed</td><td>Not needed for local use</td></tr>
<tr><td>Branches</td><td>One system for all branches</td><td>Needs syncing or remote access</td></tr>
</tbody></table></div>

<h2 id="cloud-good">When cloud is the better fit</h2>
<ul>
<li>You want to see the business from your phone.</li>
<li>You have, or plan, more than one branch.</li>
<li>No one on your team wants to manage servers and backups.</li>
<li>GST rules change and you want updates without reinstalling.</li>
</ul>

<h2 id="on-prem-good">When on-premise may suit you</h2>
<ul>
<li>Very unreliable internet with no mobile data backup.</li>
<li>A specific requirement to keep data on your own hardware.</li>
</ul>

<h2 id="internet">Handling internet outages</h2>
<p>Keep a mobile hotspot as a backup connection. Cloud software that works on a phone means a broadband outage does not stop billing.</p>

<h2 id="questions">Questions to ask any vendor</h2>
<ul>
<li>Where is my data hosted, and who can access it?</li>
<li>How are backups handled?</li>
<li>Can I export my data at any time?</li>
<li>How are user roles and permissions controlled?</li>
</ul>
<p>Qelvix runs in the browser and has a mobile app; hosting is arranged according to your requirement. See <a href="/platform/cloud-and-mobile">cloud and mobile access</a> and <a href="/platform/security">security</a>.</p>
`,
    faqs: [
      { q: 'Is cloud ERP safe for business data?', a: 'It can be safer than one office PC, which can fail or be stolen. Ask about access control, backups and export before you choose.' },
      { q: 'Can Qelvix be hosted to my requirement?', a: 'Yes. Hosting for Qelvix depends on your requirement. Talk to us about what you need.' },
    ],
  },
  {
    slug: 'e-way-bill-rules', short: 'E-way bill rules', tag: 'Billing and GST', date: D,
    title: 'E-Way Bill Rules Explained for Small Businesses',
    seoTitle: 'E-Way Bill Rules Explained for Small Businesses | Qelvix',
    description: 'E-way bill rules in plain words: when it is needed, the ₹50,000 limit and state limits, who generates it, validity by distance, Part B and penalties.',
    excerpt: 'When you need an e-way bill, who makes it, how long it lasts and how to avoid detention and penalties.',
    keywords: 'e way bill rules, e way bill limit, e way bill validity, who should generate e way bill, e way bill penalty',
    cta: { label: 'See invoicing in Qelvix', href: '/modules/invoices' },
    answer: 'An e-way bill is needed when goods worth more than ₹50,000 in one consignment move by vehicle, between states or (subject to state limits) within a state. The supplier, recipient or transporter generates it on the e-way bill portal with invoice details (Part A) and vehicle details (Part B). Validity is one day per 200 km for normal cargo. Moving goods without a valid e-way bill can lead to detention and penalties.',
    body: `
<p>E-way bills confuse many small traders because the rules depend on value, distance and state. Here is what you need to know.</p>

<h2 id="when">When you need one</h2>
<ul>
<li>Goods (not services) move by vehicle, for sale, transfer, job work or return.</li>
<li>The consignment value, including GST, is more than ₹50,000.</li>
<li>For movement within a state, some states set a higher limit. Check your state's notification.</li>
<li>Some goods and cases are exempt, and job work and handicraft moves across states need one regardless of value.</li>
</ul>

<h2 id="who">Who generates it</h2>
<div class="table-wrap"><table>
<thead><tr><th>Situation</th><th>Who</th></tr></thead>
<tbody>
<tr><td>Supplier sends goods in own vehicle</td><td>Supplier</td></tr>
<tr><td>Buyer arranges transport</td><td>Buyer</td></tr>
<tr><td>Neither has generated it</td><td>Transporter</td></tr>
</tbody></table></div>

<h2 id="parts">Part A and Part B</h2>
<p>Part A has the GSTINs, place of delivery, invoice number and date, value, HSN and reason for transport. Part B has the vehicle number or transport document. If the goods move from one vehicle to another, Part B must be updated.</p>

<h2 id="validity">Validity</h2>
<div class="table-wrap"><table>
<thead><tr><th>Cargo</th><th>Validity</th></tr></thead>
<tbody>
<tr><td>Normal</td><td>1 day for every 200 km or part of it</td></tr>
<tr><td>Over-dimensional</td><td>1 day for every 20 km or part of it</td></tr>
</tbody></table></div>
<p>A day ends at midnight of the following day. Validity can be extended before or shortly after expiry if goods are delayed.</p>

<h2 id="penalties">Penalties</h2>
<p>Goods moved without a valid e-way bill can be detained, with penalties that can be a multiple of the tax involved. Simple errors are cheaper to prevent than to fight.</p>

<h2 id="e-invoice">E-way bill and e-invoice together</h2>
<p>If you issue e-invoices, Part A can be filled from the e-invoice, so you only add vehicle details. See <a href="/blog/e-invoicing-for-small-business">e-invoicing for small business</a>.</p>

<h2 id="software">Make it from the invoice</h2>
<p>Typing invoice details twice on the portal is where errors start. <a href="/modules/invoices">Qelvix invoicing</a> supports e-way bills from your GST invoices. Logistics firms should also read <a href="/blog/transport-business-management">how to manage a small transport business</a>.</p>
${CA}
`,
    faqs: [
      { q: 'Is an e-way bill needed for services?', a: 'No. E-way bills apply only to the movement of goods.' },
      { q: 'Can an e-way bill be cancelled?', a: 'Yes, within 24 hours of generation, if the goods have not moved and it has not been verified in transit.' },
    ],
  },
  {
    slug: 'whatsapp-business-api-for-small-business', short: 'WhatsApp Business API guide', tag: 'Customer engagement', date: D,
    title: 'WhatsApp Business API for Small Businesses in India',
    seoTitle: 'WhatsApp Business API for Small Business in India | Qelvix',
    description: 'WhatsApp Business app vs API for Indian small businesses: what the API does, how Meta charges per message, templates, opt-in rules and good uses.',
    excerpt: 'App vs API, how Meta charges, message templates and opt-in: what small businesses need to know before automating WhatsApp.',
    keywords: 'whatsapp business api india, whatsapp business api for small business, whatsapp api pricing india, whatsapp business app vs api',
    cta: { label: 'See WhatsApp updates', href: '/platform/whatsapp-updates' },
    asideTitle: 'WhatsApp, built in',
    asideText: 'Qelvix sends bills, status updates and reminders on WhatsApp. Meta\'s charges are paid directly to Meta. Try it free for 30 days.',
    answer: 'The WhatsApp Business API (the WhatsApp Business Platform) lets software send messages automatically, such as bills, status updates and reminders, from your business number. Unlike the free Business app, it works for many users and automations. Meta charges per delivered template message by category (marketing, utility, authentication), and replies within 24 hours of a customer message are generally free.',
    body: `
<p>Indian customers prefer WhatsApp to calls, SMS or email. The question for a small business is when the free WhatsApp Business app stops being enough.</p>

<h2 id="app-vs-api">App vs API</h2>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Business app</th><th>Business API</th></tr></thead>
<tbody>
<tr><td>Cost</td><td>Free</td><td>Meta charges per message, plus the software you use</td></tr>
<tr><td>Users</td><td>A phone and a few linked devices</td><td>Many staff, from software</td></tr>
<tr><td>Automation</td><td>Quick replies, away messages</td><td>Bills, updates and reminders sent automatically</td></tr>
<tr><td>Broadcasts</td><td>Limited, only to saved contacts</td><td>Approved templates to opted-in customers</td></tr>
</tbody></table></div>

<h2 id="pricing">How Meta charges</h2>
<ul>
<li>Messages that start a conversation use approved templates and are charged per delivered message.</li>
<li>Templates are categorised as marketing, utility (such as bills and order updates) or authentication (one-time passwords).</li>
<li>Marketing messages cost the most; utility messages sent while a customer service window is open are generally free.</li>
<li>Rates are set by Meta and change from time to time. Check Meta's current rate card for India.</li>
</ul>

<h2 id="templates">Templates</h2>
<p>Every business-initiated message uses a template approved by Meta, with placeholders such as the customer's name, bill number or vehicle number. Keep templates short and useful.</p>

<h2 id="opt-in">Opt-in and good practice</h2>
<ul>
<li>Get the customer's permission to message them, for example at billing.</li>
<li>Send useful messages: bills, status, reminders. Keep promotions occasional.</li>
<li>Give an easy way to stop messages. Too many blocks can restrict your number.</li>
</ul>

<h2 id="uses">Good uses for small businesses</h2>
<ul>
<li>Bills and payment receipts as PDFs.</li>
<li>"Your vehicle is ready" or "your order is out" updates.</li>
<li>Service, appointment and renewal reminders.</li>
</ul>
<p>See <a href="/blog/whatsapp-service-reminders-for-garages">WhatsApp service reminders for garages</a> for timing and templates. <a href="/platform/whatsapp-updates">Qelvix WhatsApp updates</a> are built in; Meta's messaging charges are paid by you directly to Meta.</p>
`,
    faqs: [
      { q: 'Is the WhatsApp Business API free?', a: 'No. Meta charges per delivered template message by category. Replies within the customer service window are generally free. Software providers may charge separately.' },
      { q: 'Can I keep my existing business number on the API?', a: 'Usually yes, but a number used on the API is moved off the regular WhatsApp app. Plan the switch before you start.' },
    ],
  },
  {
    slug: 'msme-digitalisation-india', short: 'MSME digitalisation', tag: 'Small business', date: D,
    title: 'MSME Digitalisation in India: What to Digitise First',
    seoTitle: 'MSME Digitalisation in India: What to Digitise First | Qelvix',
    description: 'How small businesses in India are going digital: UPI, e-invoicing, WhatsApp, cloud software and labour codes, and a practical order to digitise your business.',
    excerpt: 'UPI, e-invoicing, WhatsApp and cloud software: what is changing for MSMEs and the order in which to digitise.',
    keywords: 'msme digitalisation, digital transformation for small business india, msme software, digitise small business',
    cta: { label: 'See ERP for small business', href: '/erp-for-small-business' },
    answer: 'Digitalisation for an Indian MSME means moving payments, billing, stock, staff and customer communication from cash, paper and memory to connected digital tools. Start with UPI and GST billing, then stock and purchasing, then attendance and payroll, then customer messages on WhatsApp, and keep everything in one system so the numbers agree.',
    body: `
<p>Indian small businesses have gone digital faster than almost anywhere else, mostly because of UPI and WhatsApp. The next step is connecting the rest of the business. Here is what is changing and where to start.</p>

<h2 id="changes">What is changing</h2>
<ul>
<li><strong>Payments:</strong> UPI is now the default way customers pay, even for small amounts.</li>
<li><strong>GST compliance:</strong> e-invoicing covers businesses above ₹5 crore turnover, and larger taxpayers must report invoices within 30 days.</li>
<li><strong>Labour codes:</strong> India's four labour codes took effect in November 2025, which makes accurate wage and attendance records more important.</li>
<li><strong>Customers:</strong> people expect bills, updates and reminders on WhatsApp.</li>
<li><strong>Software:</strong> cloud tools run on a phone, so you no longer need a server or an IT person.</li>
</ul>

<h2 id="order">What to digitise first</h2>
<ol>
<li><strong>Payments and billing.</strong> UPI plus GST billing software. See the <a href="/blog/how-to-choose-gst-billing-software">GST billing checklist</a>.</li>
<li><strong>Stock and purchasing.</strong> Stop running out and over-buying. See <a href="/blog/inventory-management-techniques">inventory techniques</a>.</li>
<li><strong>Staff.</strong> Attendance and payroll. See the <a href="/blog/payroll-process-in-india">payroll process</a>.</li>
<li><strong>Customers.</strong> History, reminders and WhatsApp updates.</li>
<li><strong>Accounts and reports.</strong> Numbers you can see on your phone each morning.</li>
</ol>

<h2 id="mistakes">Mistakes to avoid</h2>
<ul>
<li>Buying five separate apps that do not share data.</li>
<li>Digitising without changing the process, so staff keep the old register "just in case".</li>
<li>Skipping training, so one person becomes the only one who knows the system.</li>
</ul>

<h2 id="measure">How to know it is working</h2>
<ul>
<li>You can see sales, dues and stock without calling anyone.</li>
<li>Month-end closes in days, not weeks.</li>
<li>Salary day has no disputes.</li>
</ul>
<p>Read <a href="/blog/what-is-erp-for-small-business">what ERP means for a small business</a>, or start a <a href="/free-trial">30-day free trial of Qelvix</a>.</p>
`,
    faqs: [
      { q: 'Is digitalisation expensive for a small business?', a: 'Not anymore. Cloud software is paid monthly, works on phones you already have, and Qelvix offers a 30-day free trial before you pay.' },
      { q: 'Where should a small business start going digital?', a: 'Start with UPI and GST billing, then stock, then staff and payroll, then customer messages.' },
    ],
  },
];
