// In-depth sections and extra questions for pages that were short on detail (Dec 2026 ranking work).
// Keyed by page path. Each entry: title (h2), html (h3 blocks, tables, links) and optional faqs added to the page's own list.
// Rules: only claim what modules.mjs and industries-data.mjs support. Car washes have no memberships or prepaid wash counting,
// there is no stock transfer between branches, and job cards carry inspection notes, not photos.
// guideLinks: the sentence at the end of every blog post that links to the matching software pages, keyed by the post's cta.href.

const table = (head, rows) => `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

export const depth = {
  // ------------------------------------------------------------------ Industries
  'industries/garage': {
    title: 'What garage management software should cover, job by job',
    html: `<p>Most workshops start with a billing app and a stack of paper job cards. The trouble begins between the two: a part is fitted but never billed, a customer calls three times, and nobody knows how long the job really took. Garage management software closes those gaps by using one record from arrival to delivery.</p>
${table(['In the workshop', 'On paper', 'In Qelvix'], [
    ['Vehicle arrives', 'Details written again on every visit', 'Search by registration number and open a <a href="/job-card-software">digital job card</a>'],
    ['Customer wants a price', 'A figure on the phone', 'An <a href="/modules/pipeline">estimate</a> marked draft, sent or approved'],
    ['Part is fitted', 'Added to the bill if someone remembers', 'Taken from <a href="/modules/inventory">spare parts stock</a> and added to the job'],
    ['Work is finished', 'Mechanic says it is done', 'Supervisor approves the quality check'],
    ['Customer pays', 'Bill typed from the card', '<a href="/garage-billing-software">GST invoice</a> made from the job card'],
    ['Six months later', 'Nobody calls', '<a href="/vehicle-service-reminder-software">Service reminder on WhatsApp</a>'],
  ])}
<h3>Which garages it suits</h3>
<p>Multi-brand car workshops, <a href="/two-wheeler-service-center-software">bike and scooter service centres</a>, tyre and AC specialists, and groups with several branches. A larger auto workshop with separate departments can read the <a href="/workshop-management-software">workshop management software</a> page. If you mostly fit accessories, see the <a href="/industries/automotive">accessories and automotive</a> setup.</p>
<h3>What to prepare before you switch</h3>
<ol>
<li>Your customer and vehicle list in Excel. We help you import it.</li>
<li>Your parts list with part numbers and the quantity on the shelf today.</li>
<li>Names of your bays, technicians and branches.</li>
<li>One quiet weekday to open the first ten job cards with the team.</li>
</ol>
<p>Comparing products? See Qelvix next to <a href="/compare/garageplug-alternative">GaragePlug</a> and <a href="/compare/autorox-alternative">Autorox</a>. Not ready for software? Use the <a href="/tools/job-card-maker">free job card maker</a>.</p>`,
    faqs: [
      { q: 'What is the difference between a garage billing app and garage management software?', a: 'A billing app only makes the invoice. Garage management software also runs what happens before it: the job card, bay, technician, parts and customer updates, so the invoice is built from the work.' },
      { q: 'Can I move my existing customers and parts into Qelvix?', a: 'Yes. Customers, vehicles and parts lists can be imported from Excel, and we help you do it during the free trial.' },
    ],
  },
  'industries/car-wash': {
    title: 'How car wash management software runs a busy day',
    html: `<p>A car wash loses money in small ways: a car that waits while a bay stands empty, an interior clean that was done but not billed, a regular who quietly stops coming. Car wash management software makes each of these visible, because every car has a job card with its services, bay, crew and status.</p>
${table(['Type of wash', 'What matters most', 'What to use in Qelvix'], [
    ['Wash-only, high volume', 'Fast entry and a clear queue', 'Job card by registration number, wash bays, bay availability'],
    ['Wash and detailing', 'Short jobs and long jobs side by side', 'Wash bays beside detailing bays, bookings, <a href="/modules/pipeline">estimates</a>'],
    ['Coating and PPF studio', 'Approval, quality and after-care', '<a href="/car-detailing-software">Detailing job cards</a>, quality check, renewal reminders'],
    ['Wash inside a garage', 'One bill for service and wash', 'The same job card and <a href="/modules/invoices">GST invoice</a> as the workshop'],
  ])}
<h3>From gate to gate</h3>
<ol>
<li><strong>At the gate.</strong> Enter the registration number. A returning car brings up its owner and past jobs.</li>
<li><strong>Pick services.</strong> Foam wash, steam wash, engine bay cleaning, interior cleaning, polish, coating or PPF come from a ready list.</li>
<li><strong>Assign the bay and crew.</strong> You can see which wash bay is free, so you can give the next customer an honest waiting time.</li>
<li><strong>Tell the customer.</strong> A <a href="/modules/tracking">live status link</a> and a WhatsApp message save calls and crowding at the counter.</li>
<li><strong>Bill it.</strong> The finished job becomes the invoice, with payment marked paid, partial or unpaid.</li>
<li><strong>Bring them back.</strong> A reminder goes out a set number of days after the last wash.</li>
</ol>
<h3>The numbers to check each evening</h3>
<p>Look at cars handled, average time from arrival to handover, revenue, unpaid bills and jobs per crew member. <a href="/modules/reports">Reports</a> cover all five. If Sundays overflow and Tuesdays are empty, move people with bookings and a weekday offer; our <a href="/blog/car-wash-sunday-rush">Sunday rush example</a> shows how.</p>
<h3>Shampoo, wax and coating kits</h3>
<p>Consumables are easy to lose track of. Keep them in <a href="/modules/inventory">inventory</a> with a reorder level, so you get a low-stock alert before a busy weekend. Opening a new wash? Start with <a href="/blog/how-to-start-a-car-wash-business-in-india">how to start a car wash business in India</a>.</p>`,
    faqs: [
      { q: 'Is there car wash billing software with GST?', a: 'Yes. In Qelvix the wash and detailing services on the job card become a GST invoice, with e-invoice (IRN) support for business customers and a payment status on every bill.' },
      { q: 'Can I run car wash software on a phone?', a: 'Yes. Qelvix works in the browser and has a mobile app, so the crew can open jobs and update status at the bay. It needs an internet connection, and mobile data is enough.' },
      { q: 'Can I manage more than one car wash?', a: 'Yes. Each location is a branch with its own bays, staff and roles, and the owner sees reports across all of them.' },
    ],
  },
  'industries/automotive': {
    title: 'Running an accessories counter and a fitting bay together',
    html: `<p>An accessories shop is two businesses in one. The counter sells seat covers, lights and infotainment units; the bay fits them, wraps cars and applies film. When the two use separate books, stock never matches and fitting labour is given away.</p>
<h3>Counter sale or job card?</h3>
<ul>
<li><strong>Sold over the counter:</strong> bill the item, take the payment, and stock goes down.</li>
<li><strong>Sold and fitted:</strong> open a job card, add the part and the labour, assign a bay and a fitter, and bill both on one <a href="/modules/invoices">GST invoice</a>.</li>
<li><strong>Bigger builds:</strong> send an <a href="/modules/pipeline">estimate</a> first and start only when it is approved.</li>
</ul>
<h3>Warranty claims without arguments</h3>
<p>Customers come back months later with a dead lamp and no bill. Qelvix records the warranty for each part sold, with serial number, start date and duration, and prints a warranty card. You can check the claim in seconds and know whether to go back to the vendor.</p>
<h3>Film, coating and wrap work</h3>
<p>PPF and ceramic coating take days and need a careful handover. The <a href="/car-detailing-software">car detailing software</a> page covers that workflow, and this <a href="/blog/car-ppf-and-accessories-job-example">PPF and accessories job example</a> follows one car from quote to reminder. For stock control, read the <a href="/blog/spare-parts-inventory-management">spare parts inventory guide</a>.</p>`,
    faqs: [{ q: 'Can car accessories software scan barcodes?', a: 'Yes. Barcode scanning is supported, so counter staff can find and bill an item without searching the parts list.' }],
  },
  'industries/doctor-clinic': {
    title: 'What a small clinic needs, and what it does not',
    html: `<p>Hospital systems are built for wards, labs and insurance desks. A clinic with one to ten doctors needs something simpler: appointments that match each doctor's hours, a patient's history on one screen, and a bill that follows the visit.</p>
${table(['Clinic', 'Daily problem', 'Setup that helps'], [
    ['Single-doctor clinic', 'Everyone arrives at six in the evening', 'Bookings by slot, patient profiles, quick billing'],
    ['Polyclinic', 'Doctors sit on different days', 'Weekly availability per doctor and one shared calendar'],
    ['Clinic with a pharmacy counter', 'Medicines and consultation billed apart', 'Clinic + Pharmacy setup with <a href="/modules/inventory">stock</a> and <a href="/modules/purchasing">purchasing</a>'],
    ['Clinic group', 'Staff and accounts spread over branches', '<a href="/platform/multi-branch">Branches</a>, roles, attendance and <a href="/modules/payroll">payroll</a>'],
  ])}
<h3>What the front desk sees</h3>
<p>The receptionist picks a doctor and a free slot, checks the patient in and collects the payment. The doctor opens the profile with allergies and chronic conditions, then records diagnosis, medication and procedures. The visit creates a draft invoice, so nobody retypes charges from a slip. Roles decide who can open patient records; read more about <a href="/platform/security">access control</a>.</p>
<h3>What Qelvix does not do</h3>
<p>It is not a full EMR or a hospital information system, and it does not manage wards, laboratory machines or insurance claims. If you run an outpatient clinic, that is usually a relief. If you need those, choose a hospital product.</p>
<p>Two useful reads: <a href="/blog/clinic-morning-opd-workflow">a morning OPD on Qelvix</a> and <a href="/blog/how-to-choose-clinic-management-software">how to choose clinic management software</a>.</p>`,
    faqs: [
      { q: 'Is Qelvix suitable for dental and physiotherapy clinics?', a: 'Appointments, patient profiles, visit records and billing suit any outpatient practice. You can list your own procedures and prices. Tooth charts and similar specialist tools are not included.' },
      { q: 'Can different staff see different patient information?', a: 'Yes. Access is based on roles, so a front-desk user and a doctor can have different permissions, and important changes are recorded in an audit log.' },
    ],
  },
  'industries/salon-beauty-parlour': {
    title: 'The four things salon software has to get right',
    html: `<h3>1. The appointment book</h3>
<p>Clients ask for a person, not only a service. The stylist calendar shows who is working and when they are free, so two brides are not promised the same artist. To reduce empty chairs, follow our guide to <a href="/blog/reduce-appointment-no-shows">fewer no-shows</a>.</p>
<h3>2. The counter</h3>
<p>A haircut, a hair spa and a bottle of shampoo belong on one bill. The Beauty POS finds the client by name or phone, adds services and products together and records how they paid. The <a href="/salon-billing-software">salon billing software</a> page goes deeper.</p>
<h3>3. Commission</h3>
<p>Set a percentage per stylist and, if you like, a different rate for a service. Each invoice creates the commission record, marked pending until you pay it. For example, at 10% on services, a stylist who bills ₹80,000 in a month has ₹8,000 recorded without anyone adding up slips. Compare models in <a href="/blog/salon-staff-commission">salon staff commission</a>.</p>
<h3>4. Reasons to return</h3>
${table(['Tool', 'How it works', 'Good for'], [
    ['Loyalty tier', 'A discount percentage for regulars', 'Monthly haircut and colour clients'],
    ['Membership', 'A number of sessions, with the balance tracked', 'Facials, hair spa, laser sessions'],
    ['Package', 'Several services at one price', 'Bridal and festival bookings'],
  ])}
<p>Behind the counter, product stock, purchasing, attendance and <a href="/modules/payroll">payroll</a> run in the same system. See how it fits together in <a href="/blog/salon-wedding-season-bookings">wedding season at a salon</a> and the full <a href="/blog/salon-software-features">salon software feature list</a>.</p>`,
    faqs: [
      { q: 'Does Qelvix work for a spa or a men\'s salon?', a: 'Yes. Salons, beauty parlours, spas and barber shops use the same setup: your own service menu, a stylist or therapist calendar, billing and commission.' },
      { q: 'Can I run several salon branches?', a: 'Yes. Branches sit in one account with their own staff and roles, and the owner sees reports across all of them.' },
    ],
  },
  'industries/restaurant': {
    title: 'Restaurant software for different kinds of kitchens',
    html: `<p>A tea shop, a fine-dining room and a delivery kitchen all sell food, but their pressure points are different. Start with the page that matches yours.</p>
${table(['Your restaurant', 'Where it usually breaks', 'Start here'], [
    ['Single restaurant', 'Orders shouted, bills retyped', '<a href="/restaurant-order-management-system">Restaurant order management system</a>'],
    ['Cafe or bakery', 'Queues at a small counter', '<a href="/cafe-billing-software">Cafe and bakery billing software</a>'],
    ['Cloud kitchen', 'Orders ready but not packed', '<a href="/cloud-kitchen-software">Cloud kitchen software</a>'],
    ['Several outlets', 'Sales collected by phone at night', '<a href="/restaurant-chain-management-software">Restaurant chain management software</a>'],
    ['Any, with a large team', 'Attendance disputes at month end', '<a href="/restaurant-staff-management-software">Restaurant staff management software</a>'],
  ])}
<h3>Food, staff and rent: the three numbers</h3>
<p>Owners who check costs weekly catch problems early. Work out dish margins with the free <a href="/tools/food-cost-calculator">food cost calculator</a>, use attendance and payroll records for staff cost, and compare both with sales by outlet in <a href="/modules/reports">reports</a>. If waste is the problem, read <a href="/blog/reduce-restaurant-food-wastage">how to cut restaurant food wastage</a>.</p>
<h3>GST and the bill</h3>
<p>Each order becomes a bill with GST lines and a payment status. Corporate and catering customers often need an e-invoice, which Qelvix supports. See <a href="/restaurant-billing-software">restaurant billing software</a>.</p>
<h3>What to ask us before you start</h3>
<p>Swiggy and Zomato integration is not standard; we can build it on request. Tell us which printers you use and how you take orders, and we will confirm the setup during the trial.</p>`,
    faqs: [
      { q: 'Is there restaurant software for a small restaurant?', a: 'Yes. Start with orders, billing and staff attendance, and leave the rest switched off. You can add payroll, accounts or a second outlet later in the same account.' },
    ],
  },
  'industries/retail-showroom': {
    title: 'Keeping a showroom\'s stock, bills and books in step',
    html: `<p>In many showrooms the billing app knows what was sold, a spreadsheet knows what was bought, and the accountant learns about both at month end. Retail software is worth having when one entry updates all three.</p>
<h3>One sale, four updates</h3>
<ol>
<li>The item is scanned or picked, and the <a href="/gst-billing-software">GST invoice</a> is made.</li>
<li>Stock goes down, and a low-stock alert appears if you cross the reorder level.</li>
<li>The invoice is linked to the buyer's record.</li>
<li>The sale posts to the ledger for your accountant.</li>
</ol>
<h3>By type of shop</h3>
${table(['Shop', 'What to set up first'], [
    ['Electronics and appliances', 'Warranties with serial numbers, enquiries with follow-up dates'],
    ['Furniture and home', 'Estimates for larger orders, part payments, vendor purchase orders'],
    ['Textiles and footwear', 'Categories and brands, reorder levels before the festival season'],
    ['Hardware and spares', 'Part numbers, <a href="/blog/barcode-billing-for-retail-shops">barcode billing</a>, business customers with GSTIN'],
  ])}
<h3>Stock that has stopped selling</h3>
<p>Slow items tie up cash. Review them monthly, run an offer with a valid-till date, and lower the reorder level. Our guides on <a href="/blog/how-to-clear-dead-stock">clearing dead stock</a> and <a href="/blog/stock-mismatch-physical-vs-system">fixing stock mismatches</a> explain the steps, and the <a href="/tools/reorder-point-calculator">reorder point calculator</a> gives you a starting level. For stock control in any trade, see <a href="/inventory-management-software">inventory management software</a>.</p>`,
    faqs: [{ q: 'Can I bill business customers with their GSTIN?', a: 'Yes. Invoices carry GST lines, and Qelvix supports e-invoicing (IRN) and e-way bills for businesses that need them.' }],
  },
  'industries/logistics': {
    title: 'Where Qelvix fits beside your GPS and transport tools',
    html: `<p>Transport companies often have good tracking and weak paperwork. The truck is visible on a map, but driver attendance arrives by phone, invoices go out late and nobody is sure what the fleet is worth on the books. Qelvix handles that second half.</p>
${table(['Job', 'Use'], [
    ['Live vehicle location, routes, consignments', 'Your GPS or transport management system'],
    ['Attendance and leave for drivers, loaders and office staff', 'Qelvix <a href="/modules/payroll">payroll and HR</a>'],
    ['Salary with PF and ESI, payslips on the phone', 'Qelvix payroll and <a href="/modules/employeeportal">employee self-service</a>'],
    ['Customer invoices and unpaid bills', 'Qelvix <a href="/modules/invoices">invoicing</a>'],
    ['Tyres, spares and vendor orders', 'Qelvix <a href="/modules/inventory">inventory</a> and <a href="/modules/purchasing">purchasing</a>'],
    ['Vehicle value and depreciation', 'Qelvix <a href="/modules/assets">asset register</a>'],
  ])}
<h3>Getting paid faster</h3>
<p>Raise the invoice when the delivery papers come back, not at month end, and follow up unpaid bills on fixed days. Our guide on <a href="/blog/how-to-collect-overdue-payments">collecting overdue payments</a> has a schedule and message wording. Check movement documents with the free <a href="/tools/eway-bill-checker">e-way bill checker</a> and <a href="/tools/delivery-challan-generator">delivery challan generator</a>.</p>
<h3>Vehicles in your own workshop</h3>
<p>If you maintain the fleet yourself, the <a href="/workshop-management-software">workshop setup</a> can run in the same account as a separate company, with job cards and parts for each truck. For the wider picture, read <a href="/blog/transport-business-management">transport business management</a>.</p>`,
    faqs: [{ q: 'Can a transport company make GST invoices and e-way bills?', a: 'Yes. Qelvix makes GST invoices and supports e-invoicing (IRN) and e-way bills, with paid, part-paid and unpaid status on each invoice.' }],
  },

  // ------------------------------------------------------------------ Landing pages
  'garage-billing-software': {
    title: 'What a correct garage bill looks like',
    html: `<p>A repair bill mixes a service and goods, which is why ordinary billing apps are awkward for garages. Each side needs its own code and tax line.</p>
${table(['Line on the bill', 'Type', 'Code', 'Where Qelvix gets it'], [
    ['Periodic service labour', 'Service', 'SAC', 'Labour on the job card'],
    ['Engine oil, filters, brake pads', 'Goods', 'HSN', 'Parts used from stock'],
    ['Wheel alignment', 'Service', 'SAC', 'Service list'],
    ['Payment received', 'Not a bill line', 'None', 'Recorded as paid, partial or unpaid'],
  ])}
<h3>Three places garages lose money at the counter</h3>
<ul>
<li><strong>Forgotten parts.</strong> Consumables and small parts go into the car and never reach the bill. See <a href="/blog/stop-billing-leakage">how to stop billing leakage</a>.</li>
<li><strong>Unapproved work.</strong> Without an approved estimate, the discount conversation starts at delivery. See <a href="/blog/handle-repair-bill-disputes">handling repair bill disputes</a>.</li>
<li><strong>Unpaid balances.</strong> Fleet and regular customers pay later. A list of partial and unpaid invoices tells you whom to call.</li>
</ul>
<p>Need just one bill today? Use the <a href="/tools/gst-invoice-generator">free GST invoice generator</a>. For the whole workshop, see <a href="/industries/garage">garage management software</a>.</p>`,
    faqs: [{ q: 'Can I give an estimate before the final garage bill?', a: 'Yes. Create an estimate, mark it sent, and turn it into a job card once the customer approves. The final invoice is built from the work actually done.' }],
  },
  'job-card-software': {
    title: 'Paper, Excel or job card software?',
    html: `${table(['Question', 'Paper card', 'Excel sheet', 'Job card software'], [
    ['Can two people update it at once?', 'No', 'Rarely without mistakes', 'Yes'],
    ['Can you find last year\'s job in seconds?', 'No', 'If it was typed in', 'Yes, by registration number'],
    ['Does stock change when a part is used?', 'No', 'No', 'Yes'],
    ['Does the customer see progress?', 'No', 'No', 'Yes, on a live link'],
    ['Does it become the bill?', 'Typed again', 'Typed again', 'Yes'],
  ])}
<p>Paper is fine for a handful of vehicles a day. Once you have several technicians, the time spent looking for cards and answering status calls costs more than the software.</p>
<h3>What a vehicle job card should record</h3>
<p>Customer and vehicle, odometer, complaints in the customer's words, inspection notes, labour, parts, technician, bay, quality check and handover. The <a href="/blog/job-card-format-for-vehicle-service">vehicle job card format</a> guide lists every field with a template, and the <a href="/tools/job-card-maker">free job card maker</a> gives you a PDF to print now.</p>
<h3>Getting technicians to use it</h3>
<ol>
<li>Start with new vehicles only. Let old paper cards finish on paper.</li>
<li>Ask technicians for two things at first: status and parts used.</li>
<li>Stop taking bills from paper after one week, so the card has to be right.</li>
</ol>
<p>Faster cards also shorten the queue; see how to <a href="/blog/reduce-car-service-turnaround-time">reduce service turnaround time</a>.</p>`,
    faqs: [{ q: 'Can I use job card software for bikes as well as cars?', a: 'Yes. Any vehicle with a registration number uses the same job card. See <a href="/two-wheeler-service-center-software">two-wheeler service centre software</a>.' }],
  },
  'two-wheeler-service-center-software': {
    title: 'A bike workshop\'s day, hour by hour',
    html: `${table(['Time', 'What happens', 'What the software should do'], [
    ['8 to 10 am', 'Most bikes arrive before office hours', 'Find the bike by registration number and open the job card'],
    ['10 am to 1 pm', 'Service jobs and quick fixes', 'Show each mechanic their bikes and take parts from stock'],
    ['2 to 4 pm', 'Extra work is found', 'Record the added labour and parts on the card'],
    ['4 to 7 pm', 'Everyone collects at once', 'Bills ready, WhatsApp already sent, payment recorded'],
  ])}
<h3>Small bills need tight control</h3>
<p>On a small service bill, one unbilled oil filter can take away much of the profit. Set reorder levels for the ten parts you use every day and check stock against job cards weekly. The <a href="/tools/profit-margin-calculator">profit margin calculator</a> shows what each service really earns.</p>
<h3>Electric scooters</h3>
<p>EV service has fewer oil changes and more electrical checks, tyres and brakes. The job card stays the same; add your own EV services and parts to the list.</p>
<p>For workflow ideas, read <a href="/blog/two-wheeler-service-center-management">how to run a two-wheeler service centre</a>. If you also repair cars, start from <a href="/industries/garage">garage management software</a>.</p>`,
    faqs: [{ q: 'Can I see which mechanic worked on a bike?', a: 'Yes. Each job card shows the assigned mechanic, and productivity reports show jobs, turnaround and revenue per technician.' }],
  },
  'vehicle-service-reminder-software': {
    title: 'Which reminders to send, and when',
    html: `${table(['Reminder', 'Count days from', 'Why it works'], [
    ['Periodic service', 'The last completed service', 'The owner rarely remembers the date'],
    ['PPF check', 'The day the film was applied', 'Protects the finish and the relationship'],
    ['Insurance', 'The last matching insurance job', 'Everyone needs it once a year'],
    ['Windshield', 'The last windshield job', 'A quick check before the rains'],
    ['Next wash', 'The last wash', 'Turns occasional visitors into regulars'],
  ])}
<h3>Work out your own interval</h3>
<p>Look at how far your customers drive. A cab may need service every two months, while a family car may come twice a year. Follow the vehicle maker's schedule, then set the reminder a week or two earlier so there is time to book.</p>
<h3>Keep it welcome</h3>
<p>Send one message per due date, include the vehicle number, and respect "Not now". Meta charges for WhatsApp business messages and you pay Meta directly, so well-timed reminders also cost less than broadcasts. See <a href="/blog/whatsapp-service-reminders-for-garages">message examples and timing</a> and <a href="/platform/whatsapp-updates">WhatsApp customer updates</a>.</p>`,
    faqs: [{ q: 'Do I have to enter due dates by hand?', a: 'No. You set the rule once, and Qelvix counts the days from each vehicle\'s last matching completed job card.' }],
  },
  'car-detailing-software': {
    title: 'Following a ceramic coating or PPF job from quote to after-care',
    html: `<ol>
<li><strong>Enquiry.</strong> Note the car, the finish the customer wants and where they heard about you. Set a follow-up date.</li>
<li><strong>Estimate.</strong> List wash, clay bar, polishing and the coating or film as separate lines. Start when it is approved.</li>
<li><strong>Inspection.</strong> Write down scratches, chips and repainted panels in the inspection notes before the first wash.</li>
<li><strong>Bay and detailer.</strong> Block a bay for the full job, so walk-in washes do not push it out.</li>
<li><strong>Quality check.</strong> A second person signs off under good light.</li>
<li><strong>Handover.</strong> Give the GST invoice and explain washing and curing care.</li>
<li><strong>After-care.</strong> A reminder brings the car back for its maintenance visit.</li>
</ol>
<h3>Pricing multi-day work</h3>
<p>Studios that price only on material forget the bay. Add product cost, detailer hours and the days the bay is blocked, then check the result with the <a href="/tools/profit-margin-calculator">profit margin calculator</a>. The <a href="/tools/quotation-maker">quotation maker</a> gives you a clean PDF.</p>
<p>See a worked example in <a href="/blog/car-ppf-and-accessories-job-example">a PPF and accessories job</a>. If most of your cars come for a wash, start with <a href="/industries/car-wash">car wash management software</a>.</p>`,
    faqs: [{ q: 'Can one job card hold several detailing services?', a: 'Yes. Add as many services and products as the job needs. They all appear on the same estimate and invoice.' }],
  },
  'salon-billing-software': {
    title: 'What should appear on a salon bill',
    html: `<p>A salon bill does three jobs: it charges the client, it credits the stylist and it reduces product stock. If one is missing, someone reconciles it at night.</p>
${table(['Bill line', 'What it updates'], [
    ['Haircut, by Stylist A', 'Client history and Stylist A\'s commission'],
    ['Hair spa, session 3 of 6', 'Sessions left in the membership'],
    ['Shampoo, 1 bottle', 'Product stock'],
    ['Regular client discount', 'Loyalty tier'],
    ['Payment method', 'How the bill was paid'],
  ])}
<h3>Free billing app or salon software?</h3>
<p>A free app is enough for one chair and no staff. With stylists on commission, clients on memberships and products on the shelf, you need billing that knows about all three. Test it on a Saturday during the free trial, because that is when the counter struggles.</p>
<h3>Closing the day</h3>
<p>Match cash, UPI and card totals before you leave. Our guide to <a href="/blog/daily-cash-closing-mismatch">daily cash closing</a> gives a ten-minute routine. For bookings and the stylist calendar, see <a href="/industries/salon-beauty-parlour">salon and beauty parlour software</a>.</p>`,
    faqs: [
      { q: 'Does salon billing software calculate GST?', a: 'Yes. Services and products are billed with GST lines on one invoice. Ask your accountant which rate applies to your salon.' },
      { q: 'Can the stylist who sold a product get commission?', a: 'Tell us how you pay commission on products during the trial. As standard, commission uses a percentage per stylist with optional rates per service.' },
    ],
  },
  'restaurant-chain-management-software': {
    title: 'What changes between outlet two and outlet ten',
    html: `${table(['Stage', 'What starts to hurt', 'What to put in place'], [
    ['Outlet 2', 'You cannot be in both places', 'The same order and billing system, a manager login for each outlet'],
    ['Outlets 3 to 5', 'Staff, leave and salaries vary by outlet', 'One <a href="/restaurant-staff-management-software">staff and payroll system</a> with records by outlet'],
    ['Outlets 6 to 10', 'Numbers arrive late and in different formats', 'Reports by outlet from the same data, accounts posted automatically'],
  ])}
<h3>Compare outlets fairly</h3>
<p>A mall outlet and a highway outlet will never have equal sales. Compare staff cost as a share of sales, average bill, unpaid bills and the trend against the same outlet last month. <a href="/platform/multi-branch">Reports across branches</a> show sales and unpaid bills, and payroll shows the staff cost, without a phone call at closing time.</p>
<p>More on control and routines: <a href="/blog/how-to-manage-multiple-restaurant-outlets">how to manage multiple restaurant outlets</a>. For a single site, see <a href="/industries/restaurant">restaurant management software</a>.</p>`,
  },
  'restaurant-billing-software': {
    title: 'GST billing points every restaurant should check',
    html: `<ul>
<li><strong>Your scheme.</strong> Most standalone restaurants charge GST without input tax credit, but hotels and composition dealers follow other rules. Confirm yours with your accountant.</li>
<li><strong>Service charge.</strong> It is separate from GST and cannot be forced on a guest.</li>
<li><strong>Delivery platforms.</strong> For orders placed on food delivery apps, the platform generally pays the GST on restaurant service, so keep those sales apart.</li>
<li><strong>Corporate orders.</strong> Ask for the GSTIN before billing. Changing a bill later is slower than asking.</li>
</ul>
<h3>From order to closed day</h3>
<p>The order becomes the bill, the payment is recorded, and the sale appears under its outlet and in the accounts. At closing, compare the bill total with cash, UPI and card. A <a href="/blog/daily-cash-closing-mismatch">cash closing routine</a> catches errors the same night.</p>
<p>Choosing between products? Use our <a href="/blog/how-to-choose-restaurant-billing-software">restaurant billing software checklist</a>, and check dish margins with the <a href="/tools/food-cost-calculator">food cost calculator</a>.</p>`,
  },
  'restaurant-order-management-system': {
    title: 'How an order moves through the restaurant',
    html: `${table(['Step', 'Who acts', 'What goes wrong without a system'], [
    ['Order taken', 'Waiter or counter', 'Items missed or misheard'],
    ['Being prepared', 'Kitchen', 'No one knows which order is first'],
    ['Ready', 'Kitchen and floor', 'Food waits and goes cold'],
    ['Served or handed over', 'Floor or counter', 'Wrong table, wrong bag'],
    ['Billed and paid', 'Cashier', 'Items left off the bill'],
  ])}
<p>A restaurant order management system gives all five steps one shared list. The aim is not more screens. It is that nobody has to walk to the kitchen to ask.</p>
<h3>Before you switch</h3>
<p>Write your menu with clear, short names, decide who is allowed to cancel an item, and try the system at lunch before you use it on a Friday night. Our <a href="/blog/restaurant-friday-night-rush">Friday night example</a> shows the full flow. Delivery-only kitchens should read <a href="/cloud-kitchen-software">cloud kitchen software</a>.</p>`,
    faqs: [{ q: 'What is the difference between an order management system and a POS?', a: 'A POS focuses on the bill and the payment. An order management system follows the order from the moment it is taken. Qelvix connects the two, so the bill is made from the order.' }],
  },
  'restaurant-staff-management-software': {
    title: 'A monthly routine for restaurant staff and salaries',
    html: `<ol>
<li><strong>Every day.</strong> Kitchen, service and cleaning staff mark attendance on their phones or at the outlet.</li>
<li><strong>Every week.</strong> The manager clears leave requests and checks missing entries while people still remember.</li>
<li><strong>By the last day.</strong> Attendance is closed, and any deductions are agreed.</li>
<li><strong>Payroll day.</strong> Salaries are calculated with PF and ESI, checked and paid.</li>
<li><strong>Same day.</strong> Payslips appear in the <a href="/modules/employeeportal">employee portal</a>, so nobody queues at the office.</li>
</ol>
<h3>When someone leaves</h3>
<p>Turnover is high in restaurants, and unsettled dues cause most disputes. Keep joining dates and leave balances on record, then follow our <a href="/blog/full-and-final-settlement-calculation">full and final settlement guide</a>.</p>
<h3>Free tools to start with</h3>
<p>Check contributions with the <a href="/tools/pf-esi-calculator">PF and ESI calculator</a> or make a single payslip with the <a href="/tools/salary-slip-generator">salary slip generator</a>. For rosters and training, read <a href="/blog/restaurant-staff-management">restaurant staff management</a>.</p>`,
    faqs: [{ q: 'Can restaurant staff mark attendance on their phones?', a: 'Yes. Staff check in on a phone, and each outlet can have a check-in radius so attendance is marked at the outlet.' }],
  },
  'cafe-billing-software': {
    title: 'Counter habits that make cafe billing faster',
    html: `<ul>
<li><strong>Short item names.</strong> "Cappuccino R" and "Cappuccino L" are quicker to find than long descriptions.</li>
<li><strong>Best sellers first.</strong> A few items usually make most of your bills. Know them and keep them easy to pick.</li>
<li><strong>Payment recorded at once.</strong> Mark cash, UPI or card on the bill, not at closing.</li>
<li><strong>One person owns the close.</strong> The same routine each night makes a mismatch easy to trace.</li>
</ul>
<h3>Bakery orders for later</h3>
<p>A birthday cake order needs a name, phone number, message, pickup time and advance. Decide where that is written before the festival rush, and ask us to show you the setup for advance orders during your trial.</p>
<h3>Know what a cup really costs</h3>
<p>Milk, beans, cup, lid and sugar add up. Use the <a href="/tools/food-cost-calculator">food cost calculator</a> for each drink and the <a href="/tools/break-even-calculator">break-even calculator</a> to see how many bills a day cover rent and salaries. Growing into more outlets? See <a href="/restaurant-chain-management-software">restaurant chain software</a>.</p>`,
  },
  'cloud-kitchen-software': {
    title: 'Running a cloud kitchen on numbers, not guesswork',
    html: `<p>There is no dining room to show you how the day is going. The order list, the packing table and the cost sheet are the business.</p>
${table(['Check', 'How often', 'What to do about it'], [
    ['Orders waiting longer than your promise', 'During service', 'Move a cook to packing'],
    ['Food cost per dish', 'Monthly', 'Reprice or resize with the <a href="/tools/food-cost-calculator">food cost calculator</a>'],
    ['Platform commission and discounts', 'Weekly', 'Compare what you billed with what was paid out'],
    ['Staff cost per kitchen', 'Monthly', 'Match shifts to busy hours using attendance'],
  ])}
<h3>Aggregator orders</h3>
<p>Qelvix does not connect to Swiggy or Zomato as standard. We can build the integration on request, so tell us which platforms you use when you start. Orders you take directly, by phone or WhatsApp, can go into the order system from day one.</p>
<p>Adding a second kitchen? Read <a href="/blog/how-to-manage-multiple-restaurant-outlets">managing multiple outlets</a> and see <a href="/restaurant-staff-management-software">staff management for restaurants</a>.</p>`,
  },
  'workshop-management-software': {
    title: 'Planning bays, people and parts in an auto workshop',
    html: `<p>In a workshop with many bays, the limit is rarely the number of jobs. It is cars that sit in a bay waiting for a part, an approval or a free technician. Workshop management software helps you see which one it is.</p>
${table(['Car is waiting for', 'Fix', 'Where in Qelvix'], [
    ['Customer approval', 'Send the estimate before the car takes a bay', '<a href="/modules/pipeline">Estimates</a>: draft, sent, approved'],
    ['A part', 'Set reorder levels for fast-moving parts', '<a href="/modules/inventory">Low-stock alerts</a> and <a href="/modules/purchasing">purchase orders</a>'],
    ['A technician', 'Assign tomorrow\'s jobs today', 'Bay and technician availability'],
    ['Quality check', 'Name one checker per shift', 'QC step on the <a href="/modules/jobcards">job card</a>'],
    ['Collection', 'Tell the owner as soon as it is ready', 'WhatsApp message and live link'],
  ])}
<h3>Measure two things first</h3>
<p>Track average turnaround and revenue per technician for a month before you change anything. Both are in <a href="/modules/reports">reports</a>. Then work on the largest delay. Our guides on <a href="/blog/reduce-car-service-turnaround-time">shorter turnaround</a> and <a href="/blog/reduce-repeat-repairs-in-workshop">fewer repeat repairs</a> list practical steps.</p>
<h3>Beyond the shop floor</h3>
<p>Attendance, PF, ESI, depreciation on lifts and compressors, and the ledger are in the same system, so the workshop manager and the accountant look at the same month. For the complete feature list, see <a href="/industries/garage">garage management software</a>.</p>`,
    faqs: [{ q: 'Is this software for car workshops or factory workshops?', a: 'It is for automobile workshops: cars, bikes and commercial vehicles. It does not manage factory production or machine shops.' }],
  },
  'gst-billing-software': {
    title: 'Which GST document do you need?',
    html: `${table(['Situation', 'Document', 'Help'], [
    ['You sell taxable goods or services', 'Tax invoice', '<a href="/blog/gst-invoice-format">GST invoice format</a>'],
    ['Customer returns goods or was overcharged', 'Credit note', '<a href="/blog/gst-credit-note-for-sales-returns">Credit notes for returns</a>'],
    ['You are above the e-invoice turnover limit and bill a business', 'E-invoice with IRN', '<a href="/blog/e-invoicing-for-small-business">E-invoicing guide</a>'],
    ['Goods above the value limit move by road', 'E-way bill', '<a href="/tools/eway-bill-checker">E-way bill checker</a>'],
    ['Goods move without a sale', 'Delivery challan', '<a href="/tools/delivery-challan-generator">Delivery challan generator</a>'],
    ['Customer asks for a price', 'Quotation', '<a href="/tools/quotation-maker">Quotation maker</a>'],
  ])}
<h3>CGST and SGST, or IGST?</h3>
<p>Compare your state with the place of supply. The same state means CGST and SGST in equal halves; a different state means IGST. On a ₹10,000 sale at 18%, that is ₹900 and ₹900, or ₹1,800. The <a href="/tools/gst-calculator">GST calculator</a> does the maths.</p>
<h3>Why connected billing saves time at filing</h3>
<p>Wrong rates, missing GSTINs and skipped invoice numbers are cheapest to fix on the day. When bills come from jobs, visits and stock, fewer details are typed by hand. See <a href="/blog/gst-invoice-mistakes">common GST invoice mistakes</a>, and use the <a href="/blog/how-to-choose-gst-billing-software">12-point checklist</a> to compare products.</p>`,
    faqs: [{ q: 'Can I use GST billing software on my phone?', a: 'Yes. Qelvix has a mobile app and also runs in a phone browser. You need an internet connection; mobile data is enough.' }],
  },
  'inventory-management-software': {
    title: 'Setting up stock control in one weekend',
    html: `<ol>
<li><strong>Clean the list.</strong> Give each item one name, one number and one unit. Remove duplicates before you import.</li>
<li><strong>Count once, properly.</strong> Stop sales for an hour, count shelf by shelf and enter the opening quantity.</li>
<li><strong>Set reorder levels for the fast movers.</strong> Use daily use multiplied by supplier days, plus a little safety. The <a href="/tools/reorder-point-calculator">reorder point calculator</a> does it for you.</li>
<li><strong>Route every movement through the system.</strong> Sales, jobs, purchases and adjustments. No borrowing from the shelf.</li>
<li><strong>Recount ten items a week.</strong> Small checks find problems faster than a yearly count.</li>
</ol>
<h3>A quick example</h3>
<p>You sell 4 oil filters a day and the supplier needs 5 days. You will use 20 while waiting. Keep 8 more as safety and set the reorder level at 28.</p>
<h3>Different trades, same stock</h3>
${table(['Business', 'What moves stock'], [
    ['<a href="/industries/garage">Garage</a>', 'Parts used on job cards'],
    ['<a href="/industries/retail-showroom">Showroom</a>', 'Items sold on invoices'],
    ['<a href="/industries/salon-beauty-parlour">Salon</a>', 'Retail products billed at the counter'],
    ['<a href="/industries/doctor-clinic">Clinic with pharmacy</a>', 'Prescription items'],
  ])}
<p>Go further with <a href="/blog/inventory-management-techniques">inventory management techniques</a> such as ABC analysis, or find out why <a href="/blog/stock-mismatch-physical-vs-system">system and physical stock differ</a>.</p>`,
    faqs: [
      { q: 'Can I import my stock list from Excel?', a: 'Yes. Items can be imported in bulk with their number, category, cost and quantity, and we help you prepare the sheet.' },
      { q: 'Is inventory software useful for a very small shop?', a: 'It helps once you cannot remember what is on the shelf or often run out of fast-selling items. Below that, a simple sheet is enough.' },
    ],
  },
  'whatsapp-crm-software': {
    title: 'WhatsApp Business app or a CRM with WhatsApp?',
    html: `${table(['Need', 'WhatsApp Business app', 'Qelvix CRM with WhatsApp'], [
    ['Chat with a customer', 'Yes', 'Continue in WhatsApp as usual'],
    ['See the customer\'s past jobs and bills', 'No', 'Yes'],
    ['Send a status update when the job moves', 'Typed by hand', 'Automatic'],
    ['Send a reminder when service is due', 'From memory', 'By rule, for each vehicle'],
    ['Know which enquiries need a call today', 'No', 'Follow-up date on every enquiry'],
  ])}
<h3>Before you message customers</h3>
<ul>
<li>Get consent when you take the number, and say what you will send.</li>
<li>Use Meta's approved templates for messages that start a conversation.</li>
<li>Budget for Meta's per-message charges, which you pay directly to Meta.</li>
<li>Give people an easy way to say no, and respect it.</li>
</ul>
<p>Our explainer on the <a href="/blog/whatsapp-business-api-for-small-business">WhatsApp Business API</a> covers costs and templates. To see the messages Qelvix sends, visit <a href="/platform/whatsapp-updates">WhatsApp customer updates</a>, or read about <a href="/vehicle-service-reminder-software">vehicle service reminders</a>.</p>`,
    faqs: [{ q: 'Is Qelvix a bulk WhatsApp sender?', a: 'No. It sends updates, reminders and offers to your own customers based on their jobs. It is not built for messaging bought lists, which breaks WhatsApp rules.' }],
  },
  'erp-for-small-business': {
    title: 'Do you need an ERP yet?',
    html: `<p>Not every small business does. If one person handles sales, stock and salaries comfortably, a billing app and an accountant are enough. ERP starts to pay when the same number is typed in three places.</p>
${table(['Sign', 'Billing app', 'Small business ERP'], [
    ['One shop, one or two staff, no stock', 'Enough', 'More than you need'],
    ['Staff with attendance, PF and ESI', 'Needs a second app', 'Included'],
    ['Stock used on jobs as well as sold', 'Usually not handled', 'Included'],
    ['Two or more branches', 'Separate logins and sheets', 'One account'],
    ['Accountant asks for data every month', 'Export and retype', 'Posted automatically'],
  ])}
<h3>Start with two modules, not fifteen</h3>
<p>Projects fail when everything changes in one week. Begin with the module that hurts most, usually <a href="/modules/invoices">billing</a> or <a href="/modules/jobcards">job cards</a>. Add <a href="/modules/inventory">stock</a> next, then <a href="/modules/payroll">payroll</a>, then <a href="/modules/accounting">accounting</a> from the start of a month. Our guide to <a href="/blog/move-from-excel-to-erp">moving from Excel to ERP</a> gives a week-by-week plan.</p>
<h3>Questions to ask any ERP vendor</h3>
<ul>
<li>Is there a setup for my trade, or do we start from a blank system?</li>
<li>Who loads our data, and what will you need from us?</li>
<li>What happens to our data if we leave?</li>
<li>Which features exist today, and which are promised?</li>
</ul>
<p>New to the term? Read <a href="/blog/what-is-erp-for-small-business">what is ERP</a> and <a href="/blog/erp-vs-accounting-software">ERP or accounting software</a>, or estimate the hours with the <a href="/tools/erp-savings-calculator">time savings calculator</a>. Ready setups are listed under <a href="/industries">industries</a>.</p>`,
    faqs: [
      { q: 'Is cloud ERP suitable for a small business in India?', a: 'Yes, if you have a reliable phone or broadband connection. There is no server to buy, and staff can work from phones. Compare both options in <a href="/blog/cloud-erp-vs-on-premise">cloud ERP or on-premise</a>.' },
    ],
  },

  // ------------------------------------------------------------------ Modules
  'modules/jobcards': { title: 'What each job card status means', html: `${table(['Status', 'What has happened', 'What to do next'], [
    ['Open', 'Vehicle and complaints recorded', 'Pick a bay and technician'],
    ['Assigned', 'Bay and technician chosen', 'Check that the parts are in stock'],
    ['In progress', 'Labour and parts being added', 'Get approval for any extra work'],
    ['Quality check', 'Supervisor is reviewing', 'Approve it or send it back'],
    ['Delivered', 'Vehicle handed over', 'Collect payment and set the next reminder'],
  ])}<p>Each change is saved in the audit trail with the user and time, which helps when a customer asks when something was promised. For a buyer's view, see <a href="/job-card-software">job card software</a>. For the fields themselves, use the <a href="/blog/job-card-format-for-vehicle-service">vehicle job card format</a> or the <a href="/tools/job-card-maker">free job card maker</a>.</p>` },
  'modules/customers': { title: 'What a complete customer record gives you', html: `<ul><li><strong>At the counter:</strong> no need to ask for the same details again. Search the phone or registration number.</li><li><strong>On the phone:</strong> you can say what was done last time and what is due.</li><li><strong>In a dispute:</strong> every past job, part and invoice is listed by date.</li><li><strong>In a slow week:</strong> overdue vehicles are a ready call list.</li></ul><h3>Cleaning your list before import</h3><p>Use one row per vehicle, a ten-digit mobile number and a registration number without spaces. Merge owners who appear twice. An hour here saves weeks of duplicates. Then switch on <a href="/vehicle-service-reminder-software">service reminders</a>, or see the wider <a href="/whatsapp-crm-software">CRM with WhatsApp</a>.</p>` },
  'modules/tracking': { title: 'How to get customers to use the status link', html: `<p>A link only saves calls if people know about it. Mention it at intake: "You can follow the car on this link." Point to the QR code on the job card receipt, and keep statuses current, because a link that does not change sends people back to the phone.</p><h3>What to keep off the page</h3><p>Tell customers what stage the job is in, not internal remarks. Price discussions belong in the estimate. Our guide on <a href="/blog/how-to-use-live-service-status-link">using a live service status link</a> has wording for the counter. The same updates go out through <a href="/platform/whatsapp-updates">WhatsApp</a>.</p>` },
  'modules/pipeline': { title: 'From first call to approved estimate', html: `${table(['Stage', 'Record', 'Next step'], [
    ['Enquiry', 'Name, vehicle, need and source', 'Set a follow-up date'],
    ['Booking', 'Date, slot and bay', 'Confirm with the customer'],
    ['Estimate', 'Services, parts and price', 'Mark sent, then approved'],
    ['Job', 'Approved items carried over', 'Assign the technician'],
  ])}<p>Look at enquiries that never became bookings once a week. If most are lost after the estimate, the problem is price or clarity; if they are lost before it, the problem is response time. See <a href="/blog/how-to-write-a-quotation">how to write a quotation</a> or use the <a href="/tools/quotation-maker">free quotation maker</a>.</p>` },
  'modules/invoices': { title: 'One invoice, from draft to paid', html: `<ol><li><strong>Created</strong> from a job card, clinic visit or counter sale, with items already filled in.</li><li><strong>Checked</strong> for the customer's GSTIN, tax lines and total.</li><li><strong>Issued</strong> as a PDF or print, with e-invoice (IRN) or e-way bill where required.</li><li><strong>Collected</strong> in full or in parts. The status shows paid, partial or unpaid.</li><li><strong>Posted</strong> to the <a href="/modules/accounting">general ledger</a>.</li></ol><h3>When bills stay unpaid</h3><p>Sort unpaid invoices by age and follow a fixed schedule. Our guide to <a href="/blog/how-to-collect-overdue-payments">collecting overdue payments</a> includes messages you can copy. For what the law requires on a bill, see the <a href="/blog/gst-invoice-format">GST invoice format</a>, and for a buyer's overview, <a href="/gst-billing-software">GST billing software</a>.</p>` },
  'modules/inventory': { title: 'Organising a spare parts store', html: `<ul><li><strong>Name parts the same way.</strong> Part number first, then description and vehicle fit.</li><li><strong>Separate fast and slow movers.</strong> Filters, oil and pads get reorder levels. Rare parts are ordered per job.</li><li><strong>Reserve before the job starts,</strong> so the same part is not promised twice.</li><li><strong>Return what is not used.</strong> Put unused parts back through the system, not only on the shelf.</li></ul><h3>Warranty on parts</h3><p>Record the serial number, start date and duration when you sell the part. The printed warranty card saves a search through old bills. Read the <a href="/blog/spare-parts-inventory-management">spare parts inventory guide</a>, or see <a href="/inventory-management-software">inventory management software</a> for shops and other trades.</p>`,
    faqs: [{ q: 'Can this be used as auto parts inventory management software?', a: 'Yes. Garages and spare parts counters can keep part numbers, categories, brands, reorder levels and warranties, with parts leaving stock through job cards or invoices.' }] },
  'modules/purchasing': { title: 'A simple purchase routine', html: `<ol><li>Check low-stock alerts on the same day each week.</li><li>Group items by vendor and raise one purchase order for each.</li><li>Mark the order as sent, and note the agreed price and date.</li><li>Count the delivery against the order before you mark it received.</li><li>Receiving it updates stock and records why the quantity changed.</li></ol><p>This prevents two common losses: paying for goods that never came, and buying what is already on the shelf. For the document itself, read <a href="/blog/how-to-raise-a-purchase-order">how to raise a purchase order</a> or use the <a href="/tools/purchase-order-generator">purchase order generator</a>. Input tax credit problems with vendors are covered in <a href="/blog/gstr-2b-itc-mismatch">GSTR-2B mismatch</a>.</p>` },
  'modules/payroll': { title: 'A payroll month in Qelvix', html: `${table(['When', 'Task', 'Who'], [
    ['Daily', 'Check in within the branch radius', 'Employees'],
    ['Weekly', 'Approve leave and fix missing entries', 'Manager'],
    ['Month end', 'Close attendance and run payroll with PF and ESI', 'Owner or HR'],
    ['Pay day', 'Pay salaries; payslips appear on phones', 'Owner'],
    ['After', 'Payroll posts to accounts; deposit PF and ESI on time', 'Accountant'],
  ])}<h3>Check the numbers yourself</h3><p>Use the free <a href="/tools/pf-esi-calculator">PF and ESI calculator</a> to verify a deduction, or the <a href="/tools/salary-slip-generator">salary slip generator</a> for a single payslip. The <a href="/blog/payroll-process-in-india">payroll process in India</a> guide explains each step, and <a href="/blog/pf-and-esi-for-small-business">PF and ESI for small business</a> covers who must register.</p>`,
    faqs: [{ q: 'Can I use Qelvix only for payroll?', a: 'Yes. Payroll, attendance and leave work on their own. You can switch on billing, stock or accounts later.' }] },
  'modules/employeeportal': { title: 'What employees can do without asking the office', html: `<ul><li>Clock in from the phone</li><li>Apply for leave and see the balance</li><li>Open current and past payslips</li><li>See and update assigned job cards, for technicians</li></ul><h3>Rolling it out</h3><p>Start with payslips, because everyone wants to see those. Add leave requests the next month, then attendance. Show each person once on their own phone. Employees see only their own pay and leave; managers see their team. For the rules behind attendance, read <a href="/blog/staff-attendance-tracking">staff attendance tracking</a>, and for salary runs see <a href="/modules/payroll">payroll and HR</a>.</p>`,
    faqs: [{ q: 'What is an employee self-service portal?', a: 'It is a secure login where employees handle routine HR tasks themselves: attendance, leave requests, payslips and assigned work, without calling the office.' }] },
  'modules/accounting': { title: 'What posts by itself, and what your accountant still does', html: `${table(['Posts automatically', 'Still needs a person'], [
    ['Invoices', 'Reviewing unposted invoices'],
    ['Payroll runs', 'Bank reconciliation and adjustments'],
    ['Depreciation', 'Checking GST and filing returns'],
  ])}<p>Give your CA a separate login so they can check the trial balance during the month instead of waiting for files. Problems found in week two are easier to fix than those found at filing time. If daily cash never matches, see <a href="/blog/daily-cash-closing-mismatch">why cash closing goes wrong</a>. To decide what you need, compare <a href="/blog/erp-vs-accounting-software">ERP and accounting software</a>.</p>` },
  'modules/reports': { title: 'Five reports worth ten minutes a week', html: `${table(['Report', 'Question it answers'], [
    ['Revenue', 'Is this week better than the last one?'],
    ['Outstanding', 'Who owes us, and since when?'],
    ['Average turnaround', 'Are jobs getting slower?'],
    ['Technician productivity', 'Who needs help, and who can take more work?'],
    ['Across branches', 'Which location needs a visit?'],
  ])}<p>Pick one number to improve each month and write down what you will change. A report nobody acts on is only decoration. Our list of <a href="/blog/business-reports-to-check-every-week">business reports to check every week</a> explains what a good or bad reading looks like, and the <a href="/tools/profit-margin-calculator">margin calculator</a> helps with prices.</p>`,
    faqs: [{ q: 'Do I need to build the reports myself?', a: 'No. Reports use the job cards, invoices and attendance you already record, so there is nothing to set up in a spreadsheet.' }] },
  'modules/assets': { title: 'Which items belong in the asset register', html: `<p>Record things you keep and use for years: lifts, compressors, vehicles, salon chairs, computers and furniture. Items you sell are stock, and consumables are expenses.</p><h3>Straight-line depreciation, in one example</h3><p>A machine costs ₹1,20,000, with no value expected at the end of five years. Straight-line depreciation is ₹24,000 a year, or ₹2,000 a month. Qelvix posts each run to the <a href="/modules/accounting">ledger</a>, and the register shows the value left. Tax depreciation follows different rules, so your accountant will still prepare that.</p><p>Note the purchase date, the invoice and where the item is kept. Insurance claims and audits ask for all three.</p>`,
    faqs: [{ q: 'Which depreciation method does Qelvix use?', a: 'Straight-line depreciation, which spreads the cost evenly over the asset\'s life and posts to the ledger.' }] },
  'modules/marketing': { title: 'A small reminder and offer plan', html: `<ul><li><strong>Always on:</strong> one service-due rule per type of vehicle or service.</li><li><strong>Once a season:</strong> an offer with an end date, such as a pre-monsoon check.</li><li><strong>In quiet weeks:</strong> an offer for weekdays only, to fill empty bays.</li></ul><h3>Measure it simply</h3><p>Count bookings that came from reminders, not messages sent. If people tap "Remind me later", the rule is too early; if they have already been serviced elsewhere, it is too late. See <a href="/blog/whatsapp-service-reminders-for-garages">reminder timing and templates</a> and <a href="/vehicle-service-reminder-software">vehicle service reminder software</a>. To collect reviews after a visit, read <a href="/blog/how-to-get-google-reviews-from-customers">how to get Google reviews</a>.</p>` },
  'modules/delivery': { title: 'Making pick-up and drop work', html: `<ol><li>Agree a time window, not an exact minute.</li><li>Finish the invoice and collect payment, or note what is due, before the driver leaves.</li><li>Mark the vehicle as out, so the front desk can answer calls.</li><li>Mark it delivered at the door.</li></ol><p>Group drops by area and avoid evening traffic where you can. The delivery log follows vehicles going back to customers. It is not a courier or route planning system; transport companies should read the <a href="/industries/logistics">logistics page</a>. Each entry is tied to its <a href="/modules/jobcards">job card</a>.</p>` },
  'modules/security': { title: 'A starting point for roles', html: `${table(['Role', 'Should see', 'Should not see'], [
    ['Owner', 'Everything, all branches', 'Nothing hidden'],
    ['Branch manager', 'Jobs, staff and reports for one branch', 'Other branches'],
    ['Front desk', 'Customers, bookings, job cards, invoices', 'Salaries, accounts'],
    ['Technician', 'Assigned jobs, own payslips', 'Customer lists, revenue'],
    ['Accountant', 'Invoices, payroll, ledger', 'Changing job cards'],
  ])}<p>Give each person their own login. Shared passwords make the audit log useless. Remove access on the day someone leaves. Our guide to <a href="/blog/how-to-set-up-user-roles-and-permissions">setting up user roles and permissions</a> walks through it, and the <a href="/platform/security">security page</a> explains how checks are enforced.</p>` },

  // ------------------------------------------------------------------ Platform
  'platform/whatsapp-updates': { title: 'Setting up WhatsApp messages for your business', html: `<ol><li>Choose the phone number customers will see.</li><li>Register it for Meta's WhatsApp business messaging. We help you during the trial.</li><li>Decide which updates to send: received and ready are a good start, followed by the feedback request.</li><li>Add reminder rules once a few weeks of jobs are recorded.</li></ol><p>Meta charges for business messages and bills you directly, so you always see what messaging costs. The <a href="/blog/whatsapp-business-api-for-small-business">WhatsApp Business API guide</a> explains templates and categories. To see it as a customer tool, visit <a href="/whatsapp-crm-software">CRM with WhatsApp</a>.</p>` },
  'platform/multi-branch': { title: 'Before you open the second branch', html: `<ul><li><strong>Write down how branch one works.</strong> The same services, prices and job steps make branches comparable.</li><li><strong>Choose what a manager can decide.</strong> Set their role to one branch.</li><li><strong>Keep one customer list,</strong> so a customer is recognised at either location.</li><li><strong>Compare every week,</strong> using the same report for both.</li></ul><h3>Branch or separate company?</h3><p>Use a branch when the business, GST registration and books are shared. Use a separate company in the same account when the business is different, such as a garage and a restaurant. Your accountant can confirm which suits your registrations. Restaurant groups can read <a href="/restaurant-chain-management-software">restaurant chain software</a>.</p>` },
  'platform/cloud-and-mobile': { title: 'What you need to run Qelvix', html: `${table(['Item', 'What is enough'], [
    ['Device', 'A phone, tablet or computer with a modern browser, or the mobile app'],
    ['Internet', 'Broadband or mobile data. Qelvix does not work offline'],
    ['Server', 'None in your shop'],
    ['Printer', 'Any printer your device can print a PDF to'],
  ])}<p>If the broadband fails, carry on from a phone on mobile data. Keep one phone with a data pack at the counter as a fallback. Still deciding? Compare <a href="/blog/cloud-erp-vs-on-premise">cloud ERP and on-premise software</a>, or see <a href="/erp-for-small-business">cloud ERP for small business</a>.</p>` },
  'platform/security': { title: 'Your part in keeping business data safe', html: `<p>Software can enforce roles, but most leaks begin with a shared password or an old login. A short monthly check helps:</p><ul><li>Remove users who have left.</li><li>Check that each role still matches the person's work.</li><li>Look through the audit log for unusual edits to invoices.</li><li>Use a screen lock on every phone that opens Qelvix.</li></ul><p>For a step-by-step setup, read <a href="/blog/how-to-set-up-user-roles-and-permissions">user roles and permissions</a>. To see the role screens, visit the <a href="/modules/security">security module</a>.</p>` },
};

// Kerala trade pages: added to the page's own guide text in local.mjs.
export const keralaDepth = {
  'kerala/erp-software': { html: `<h2>How to choose ERP software in Kerala</h2>
<p>Many ERP software providers in Kerala build a system for each client. That suits a factory with unusual processes, but a small shop or workshop pays for months of development it does not need. Ask three questions first.</p>
${table(['Ask', 'Custom-built ERP', 'Ready ERP such as Qelvix'], [
    ['When can we start?', 'After design and development', 'During a 30-day trial, with a setup for your trade'],
    ['What if we need something special?', 'Everything is special', 'Use the standard modules, and request a custom addition'],
    ['Who keeps it updated?', 'Depends on the contract', 'Updates are part of the cloud service'],
  ])}
<h3>A sensible order for a Kerala family business</h3>
<p>Start with billing before Onam or after it, never in the same week. Add stock when the festival rush is over and shelves are easy to count. Move salaries at the start of a month, so PF and ESI are complete for that month.</p>`,
    faqs: [{ q: 'Do ERP software providers in Kerala need to visit my shop?', a: 'Not for Qelvix. It is cloud software, so setup, data loading and training happen online and on WhatsApp, wherever you are in Kerala.' }] },
  'kerala/garage-management-software': { html: `<h3>A year in a Kerala workshop</h3>
${table(['Months', 'Jobs that rise', 'Prepare'], [
    ['April and May', 'AC gas, cooling, pre-monsoon checks', 'Send the check-up offer, stock wipers and pads'],
    ['June to September', 'Brakes, electricals, damp interiors, rust', 'Keep bays free for same-day jobs'],
    ['Onam', 'Service before family travel', 'Open bookings two weeks early'],
    ['December and January', 'Holiday travel, vehicles used by visiting family', 'Reminders for service and tyres'],
  ])}
<h3>Coastal and hill vehicles</h3>
<p>Salt air near the coast speeds up rust, while the ghat roads of Wayanad and Idukki wear out brakes and clutches. Write both in the inspection notes, and set a shorter reminder for these customers.</p>` },
  'kerala/gst-billing-software': { html: `<h2>Selling to Tamil Nadu and Karnataka from Kerala</h2>
<p>Border districts such as Palakkad, Kasaragod and Wayanad bill across state lines every day. The place of supply decides the tax, not the distance.</p>
${table(['Sale from Kerala (32) to', 'Tax on the invoice'], [
    ['Kerala (32)', 'CGST and SGST'],
    ['Tamil Nadu (33)', 'IGST'],
    ['Karnataka (29)', 'IGST'],
  ])}
<p>For goods sent by road, check the movement with the <a href="/tools/eway-bill-checker">e-way bill checker</a>. A counter sale to a visitor from another state can be treated differently from goods delivered there, so ask your accountant if you do both.</p>` },
  'kerala/car-wash-software': { html: `<h3>Water, rain and space</h3>
<p>Many Kerala washes use well water and sit on narrow plots. Check water quality, because iron stains leave marks on light paint, and treat waste water before it leaves the site. On a narrow plot, bookings matter more than extra bays: ten cars arriving together on a dry Sunday will block the road.</p>
${table(['Weather', 'Services to offer first'], [
    ['Heavy rain', 'Interior drying, odour treatment, underbody wash'],
    ['Dry spells in the monsoon', 'Quick foam wash with short slots'],
    ['October onwards', 'Polish, ceramic coating, PPF'],
    ['Summer', 'Dust wash, interior cleaning, window film'],
  ])}` },
  'kerala/salon-software': { html: `<h3>Planning bridal work</h3>
<ol>
<li>Book the trial and the wedding day together, with the same artist.</li>
<li>List what the package includes, and sell pre-bridal care as sessions so the balance is tracked.</li>
<li>Note travel time when makeup is done at the bride's home or the hall. A dawn muhurtham can take your best artist away until noon.</li>
<li>Check product stock two weeks ahead, not the night before.</li>
</ol>
<h3>Quiet weeks</h3>
<p>Bookings often slow down in the month of Karkidakam, before the Chingam weddings. It is a good time for staff leave, training and hair care offers with an end date.</p>`,
    faqs: [{ q: 'Is this beauty parlour software too?', a: 'Yes. Beauty parlours, unisex salons and spas in Kerala use the same bookings, billing, membership and commission features.' }] },
  'kerala/clinic-software': { html: `<h3>The evening OP rush</h3>
<p>Many doctors in Kerala consult privately in the evening after hospital hours, so most patients come in the same two or three hours. A few changes help more than extra chairs:</p>
<ul>
<li>Give time slots in place of tokens, and leave every sixth slot open for urgent cases.</li>
<li>Register new patients before the doctor arrives.</li>
<li>Let returning patients check in by phone number.</li>
<li>Bill from the visit record while the patient collects medicine.</li>
</ul>
<h3>Monsoon fever months</h3>
<p>June to August brings more fever cases. Check pharmacy reorder levels in May, and extend the doctors' available hours on the calendar before the queue grows.</p>`,
    faqs: [{ q: 'Is there clinic management software in Kerala with pharmacy billing?', a: 'Yes. The Qelvix Clinic + Pharmacy setup handles consultation billing and medicine stock together, for clinics with their own counter.' }] },
  'kerala/billing-software': { html: `<h2>Billing before, during and after Onam</h2>
${table(['When', 'What to do'], [
    ['Six weeks before', 'Check last year\'s best sellers and raise purchase orders'],
    ['Two weeks before', 'Set offers with an end date and add temporary staff to attendance'],
    ['Onam week', 'Bill by barcode, and match cash, UPI and card every night'],
    ['The week after', 'Handle returns, count stock and clear slow items'],
  ])}
<h3>Which shops it suits</h3>
<p>Textile and footwear shops, home appliances, mobile and electronics, furniture, hardware and gift shops. A small grocery with weighing-scale billing may need a specialist POS. Tell us about your counter and we will say so if Qelvix is not the right fit.</p>`,
    faqs: [{ q: 'What is the best billing software in Kerala for a small shop?', a: 'Pick one that makes correct GST bills, moves stock with each sale and works on the phone you already have. Try Qelvix with your own items free for 30 days before you decide.' }] },
  'kerala/restaurant-software': { html: `<h3>Staff rosters in Kerala restaurants</h3>
<p>Many restaurants in Kerala rely on staff from other states who live on site and go home for a few weeks at a time. Long leave, advances and changing teams are hard to follow in a notebook. Keep joining dates and leave on record, and run salaries from attendance. See <a href="/restaurant-staff-management-software">restaurant staff management software</a>.</p>
<h3>Peak days to plan for</h3>
<ul>
<li><strong>Ramadan evenings:</strong> most orders arrive within an hour of iftar.</li>
<li><strong>Onam:</strong> sadya parcels need advance orders and pickup times.</li>
<li><strong>Christmas:</strong> bakeries take cake orders days ahead.</li>
<li><strong>Sundays:</strong> family groups mean longer tables and larger bills.</li>
</ul>` },
};

// The closing line of each guide, so readers (and search engines) reach the page that sells what the guide explains.
export const guideLinks = {
  '/industries/garage': '<a href="/industries/garage">Garage management software</a> from Qelvix connects job cards, parts, GST billing and reminders. Related: <a href="/job-card-software">job card software</a> and <a href="/garage-billing-software">garage billing software</a>.',
  '/job-card-software': 'Qelvix <a href="/job-card-software">job card software</a> does this for every vehicle and is part of our <a href="/industries/garage">garage management software</a>. For larger service centres, see <a href="/workshop-management-software">workshop management software</a>.',
  '/modules/jobcards': 'See the <a href="/modules/jobcards">job card module</a>, how it fits into <a href="/industries/garage">garage management software</a>, and <a href="/workshop-management-software">workshop management software</a> for busier floors.',
  '/garage-billing-software': 'Qelvix <a href="/garage-billing-software">garage billing software</a> builds this invoice from the job card. It is part of our <a href="/industries/garage">garage management software</a>.',
  '/two-wheeler-service-center-software': 'Qelvix <a href="/two-wheeler-service-center-software">two-wheeler service center software</a> runs intake, spares and billing for bikes. If you also service cars, see <a href="/industries/garage">garage management software</a>.',
  '/vehicle-service-reminder-software': 'Qelvix <a href="/vehicle-service-reminder-software">vehicle service reminder software</a> sends these automatically. It works with our <a href="/industries/garage">garage management software</a> and <a href="/industries/car-wash">car wash management software</a>.',
  '/industries/car-wash': 'Qelvix <a href="/industries/car-wash">car wash management software</a> runs wash bays, job cards, billing and reminders. For coating and PPF studios, see <a href="/car-detailing-software">car detailing software</a>.',
  '/car-detailing-software': 'Qelvix <a href="/car-detailing-software">car detailing software</a> handles estimates, bays and after-care reminders. See also <a href="/industries/car-wash">car wash management software</a> and the <a href="/industries/automotive">car accessories shop</a> setup.',
  '/industries/salon-beauty-parlour': 'Qelvix <a href="/industries/salon-beauty-parlour">salon and beauty parlour software</a> covers bookings, memberships and stock, with <a href="/salon-billing-software">salon billing software</a> and commission built in.',
  '/salon-billing-software': 'Qelvix <a href="/salon-billing-software">salon billing software</a> records commission from each bill. For bookings and memberships, see <a href="/industries/salon-beauty-parlour">salon management software</a>.',
  '/industries/doctor-clinic': 'Qelvix <a href="/industries/doctor-clinic">clinic management software</a> brings appointments, patient records, billing and pharmacy stock together for outpatient clinics.',
  '/industries/restaurant': 'Qelvix <a href="/industries/restaurant">restaurant management software</a> connects orders, billing and staff. Related: <a href="/restaurant-order-management-system">restaurant order management system</a>, <a href="/restaurant-staff-management-software">restaurant staff management software</a> and <a href="/cloud-kitchen-software">cloud kitchen software</a>.',
  '/restaurant-billing-software': 'Qelvix <a href="/restaurant-billing-software">restaurant billing software</a> makes the GST bill from the order. See also <a href="/cafe-billing-software">cafe billing software</a> and <a href="/industries/restaurant">restaurant management software</a>.',
  '/restaurant-order-management-system': 'See the Qelvix <a href="/restaurant-order-management-system">restaurant order management system</a>, <a href="/cloud-kitchen-software">cloud kitchen software</a> and the full <a href="/industries/restaurant">restaurant management software</a>.',
  '/restaurant-chain-management-software': 'Qelvix <a href="/restaurant-chain-management-software">restaurant chain management software</a> puts every outlet in one account, with <a href="/restaurant-staff-management-software">restaurant staff management</a> included.',
  '/industries/retail-showroom': 'Qelvix <a href="/industries/retail-showroom">retail billing and inventory software</a> connects the counter, stock and accounts. See also <a href="/inventory-management-software">inventory management software</a>.',
  '/industries/logistics': 'Qelvix <a href="/industries/logistics">ERP for logistics companies</a> covers staff, payroll, invoices and vehicle depreciation, alongside your GPS or transport system.',
  '/gst-billing-software': 'Qelvix <a href="/gst-billing-software">GST billing software</a> supports e-invoices and e-way bills. For a single bill, use the free <a href="/tools/gst-invoice-generator">GST invoice generator</a>.',
  '/modules/invoices': 'The Qelvix <a href="/modules/invoices">invoicing module</a> makes GST invoices and tracks payment. It is part of our <a href="/gst-billing-software">GST billing software</a>.',
  '/modules/accounting': 'Qelvix <a href="/modules/accounting">accounting software</a> posts invoices and payroll to the ledger, and works with <a href="/gst-billing-software">GST billing software</a>.',
  '/modules/purchasing': 'The <a href="/modules/purchasing">purchasing module</a> keeps vendors, orders and stock together. See also <a href="/inventory-management-software">inventory management software</a>.',
  '/modules/inventory': 'The <a href="/modules/inventory">inventory module</a> tracks parts and warranties. For shops and other trades, see <a href="/inventory-management-software">inventory management software</a>.',
  '/inventory-management-software': 'Qelvix <a href="/inventory-management-software">inventory management software</a> moves stock with each job, sale and purchase. For parts stores, see the <a href="/modules/inventory">spare parts inventory module</a>.',
  '/modules/payroll': 'Qelvix <a href="/modules/payroll">payroll software</a> runs salaries from attendance. Free to use: the <a href="/tools/pf-esi-calculator">PF and ESI calculator</a> and <a href="/tools/salary-slip-generator">salary slip generator</a>.',
  '/modules/pipeline': 'Qelvix handles <a href="/modules/pipeline">enquiries, bookings and estimates</a> before the job starts. Free to use: the <a href="/tools/quotation-maker">quotation maker</a>.',
  '/modules/tracking': 'See <a href="/modules/tracking">live vehicle status tracking</a> and how it works inside <a href="/industries/garage">garage management software</a>.',
  '/modules/reports': 'Qelvix <a href="/modules/reports">business reports</a> are built from your jobs and invoices, as part of our <a href="/erp-for-small-business">ERP for small business</a>.',
  '/platform/whatsapp-updates': 'See <a href="/platform/whatsapp-updates">WhatsApp customer updates</a> in Qelvix and our <a href="/whatsapp-crm-software">CRM with WhatsApp</a> for service businesses.',
  '/platform/security': 'See <a href="/platform/security">role-based access in Qelvix</a>, part of our <a href="/erp-for-small-business">ERP for small business</a>.',
  '/platform/cloud-and-mobile': 'Qelvix is <a href="/erp-for-small-business">cloud ERP for small business</a> that runs on <a href="/platform/cloud-and-mobile">phones and computers</a>.',
  '/erp-for-small-business': 'Qelvix is <a href="/erp-for-small-business">ERP for small business in India</a>, with setups for <a href="/industries/garage">garages</a>, <a href="/industries/doctor-clinic">clinics</a>, <a href="/industries/salon-beauty-parlour">salons</a>, <a href="/industries/restaurant">restaurants</a> and <a href="/industries/retail-showroom">shops</a>.',
  '/free-trial': 'Try the <a href="/erp-for-small-business">Qelvix ERP for small business</a> with a <a href="/free-trial">30-day free trial</a>.',
};
