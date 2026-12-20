// Use-case posts (2026-12-20): one realistic working day, week or month in a business type, told step by step
// with what Qelvix does at each step. They are illustrative scenarios, not customer stories: no customer names,
// reviews or invented results (owner rule). Only owner-confirmed features. Each post owns a distinct long-tail
// "how does X run day to day" query so it does not compete with the industry and landing pages.

const D = '2026-12-20';
const NOTE = (who) => `<p class="note">This is an illustrative scenario based on how ${who} typically work. It is not a customer story, and the numbers are examples.</p>`;

export const useCasePosts = [
  {
    slug: 'a-day-in-a-car-service-workshop', short: 'A day in a car workshop', tag: 'Use cases', date: D,
    title: 'A Day in a 6-Bay Car Workshop: From Intake to Delivery',
    seoTitle: 'A Day in a Car Service Workshop, Step by Step | Qelvix',
    description: 'A realistic day in a 6-bay car workshop in India: morning intake, bay planning, parts, customer approvals, quality check, GST billing and evening delivery.',
    excerpt: 'Follow one working day in a busy car workshop, hour by hour, and see where job cards, live status links and GST billing save time.',
    keywords: 'car workshop daily process, vehicle service workflow, car service process step by step, workshop operations india',
    cta: { label: 'See job card software', href: '/job-card-software' },
    asideTitle: 'Run your workshop day on Qelvix',
    asideText: 'Job cards, bays, parts, WhatsApp updates and GST invoices in one system. Try it free for 30 days.',
    answer: 'A typical day in a car service workshop runs in five stages: morning intake of vehicles and job cards, assigning bays and technicians, pulling parts and getting customer approval for extra work, a supervisor quality check, and evening billing and delivery. Software helps most at intake, approvals and billing, where paper and phone calls cause the delays.',
    body: `
${NOTE('car workshops in India')}
<p>Picture a six-bay workshop in a growing city. It has a service advisor at the front desk, six technicians, one supervisor and an owner who also handles purchasing. On a normal weekday 18 to 22 cars come in. Here is how that day runs when the workshop works on Qelvix.</p>

<h2 id="intake">8:30 am: the morning intake rush</h2>
<p>Most customers drop their car before work, so eight cars arrive in the first hour. The advisor searches each customer by phone or registration number. Returning customers come up with their vehicle and full service history, so there is nothing to write down again.</p>
<ul>
<li>Complaints and inspection notes go straight onto the job card.</li>
<li>The customer gets a receipt with a QR code that opens a live status page, with no app or login.</li>
<li>New customers take about a minute longer: name, phone, vehicle and registration number.</li>
</ul>
<p>Before, this was a paper job card and a register. Two customers usually waited while the advisor hunted for last month's entry.</p>

<h2 id="bays">9:30 am: assigning bays and technicians</h2>
<p>The supervisor looks at which bays are free and which technicians are on shift (attendance is already marked). Each car is assigned to a bay and a technician. A periodic service goes to a general bay; a car with a suspension noise goes to the technician who handles diagnosis.</p>

<h2 id="parts">11:00 am: parts and extra work</h2>
<p>A technician finds worn brake pads on a car that came in only for an oil change. The advisor calls the customer, who agrees to the extra work. It is added to the job card, then parts are issued and stock goes down automatically.</p>
<p>The owner sees a low-stock alert for the most common oil filter and raises a purchase order to the vendor before lunch, instead of discovering the shortage tomorrow.</p>

<h2 id="calls">1:00 pm: the calls that do not come</h2>
<p>Lunch hour is when customers usually call to ask if their car is ready. Here, each status change shows on their live link and in a WhatsApp message, so the advisor spends the afternoon on new customers instead of the phone.</p>

<h2 id="qc">4:00 pm: quality check</h2>
<p>As jobs finish, the supervisor checks each car and approves it on the job card. Every change is recorded in the audit trail, so if a customer later asks who checked the brakes, the answer is there.</p>

<h2 id="billing">5:30 pm: billing and delivery</h2>
<p>The closed job card becomes an invoice with labour, parts and GST lines, without retyping. The advisor records payment as paid, partial or unpaid, prints or shares the invoice, and hands over the keys. A warranty card prints for the new brake pads. Invoices post to the accounts on their own.</p>

<h2 id="evening">7:00 pm: the owner's five-minute check</h2>
<p>From the phone app, the owner sees the day's invoices, money collected, unpaid bills and how busy each bay was. Service-due reminders for cars serviced months ago will go out on their own and bring next month's bookings.</p>

<h2 id="takeaways">What changed compared with paper</h2>
<div class="table-wrap"><table>
<thead><tr><th>Step</th><th>On paper</th><th>On Qelvix</th></tr></thead>
<tbody>
<tr><td>Intake</td><td>Register and carbon job card</td><td>Search by phone or number, history on screen</td></tr>
<tr><td>Customer updates</td><td>Phone calls all afternoon</td><td>Live link and WhatsApp messages</td></tr>
<tr><td>Parts</td><td>Stock noticed only when it runs out</td><td>Stock goes down per job, low-stock alerts</td></tr>
<tr><td>Billing</td><td>Retyped from the job card</td><td>Invoice built from the job card with GST</td></tr>
</tbody></table></div>
<p>For the paperwork itself, see our <a href="/blog/job-card-format-for-vehicle-service">job card format</a> and <a href="/blog/garage-gst-invoice-format">garage GST invoice format</a>.</p>
`,
    faqs: [
      { q: 'How many cars can a 6-bay workshop handle in a day?', a: 'It depends on the job mix. Periodic services are quicker than repairs, so a six-bay workshop doing mostly services handles far more cars than one doing mostly bodywork. Track bay usage for a few weeks before planning capacity.' },
      { q: 'Do customers need an app to see their car status?', a: 'No. In Qelvix the status page opens from a link or the QR code on the receipt, with no login or app, and customers also get WhatsApp messages.' },
    ],
  },
  {
    slug: 'car-wash-sunday-rush', short: 'Handling a car wash Sunday rush', tag: 'Use cases', date: D,
    title: 'Handling the Sunday Rush at a Car Wash: A Real Scenario',
    seoTitle: 'How a Car Wash Handles the Sunday Rush | Qelvix',
    description: 'How a 3-bay car wash in India handles 60 cars on a Sunday: spreading bookings, a job card per car, bay planning, live status links, billing and reminders.',
    excerpt: 'Sixty cars, three wash bays and one Sunday. How bookings, bay planning and live status links keep the queue moving.',
    keywords: 'car wash weekend rush, car wash queue management, car wash bay management, car wash operations india',
    cta: { label: 'See car wash software', href: '/industries/car-wash' },
    asideTitle: 'A calmer Sunday',
    asideText: 'Bookings, wash bays, a job card per car and WhatsApp updates. Try Qelvix free for 30 days.',
    answer: 'A car wash handles a weekend rush by spreading demand with bookings, opening a job card for every car so none is lost, assigning cars to free bays as they open, sending customers a live status link so they do not crowd the counter, and billing quickly at handover. Reminders after the visit then pull some of next week\'s demand onto weekdays.',
    body: `
${NOTE('car washes in India')}
<p>A three-bay car wash with one detailing bay, five crew members and a cashier. Weekdays bring 20 to 25 cars. Sundays bring 60 or more, most of them between 9 am and 1 pm. Before software, Sunday meant a long queue, cars washed out of order and customers asking "is mine done yet?" every ten minutes.</p>

<h2 id="before">Saturday night: bookings already spread the load</h2>
<p>Regular customers book a slot through the week. By Saturday night the manager can see that 25 cars are already booked for Sunday, spread from 8 am to 5 pm, which leaves room for walk-ins in the quieter afternoon slots.</p>

<h2 id="arrival">9:00 am: every car gets a job card</h2>
<p>Cars arrive faster than they can be washed. Each one gets a job card the moment it enters, opened by registration number. The services the customer wants (foam wash, interior vacuum, tyre polish) are picked from the service list, not written on a slip that can blow away.</p>

<h2 id="bays">9:30 am: bays, not guesswork</h2>
<p>The screen shows which wash bay is free, which is busy and which car is next. The detailing bay takes a ceramic coating job booked for the whole morning, so it is kept off the wash queue. Crew members are assigned to each car, so the owner later knows who did what.</p>

<h2 id="waiting">10:30 am: customers wait elsewhere</h2>
<p>Every customer got a live status link on WhatsApp when their job card was opened. Many go for breakfast nearby instead of standing at the counter. When the car is ready, a WhatsApp message tells them.</p>

<h2 id="billing">Handover: quick billing</h2>
<p>The cashier bills the services on the job card, records cash or UPI and hands over the keys. No price lists to look up, no arguments about what was ordered.</p>

<h2 id="monday">Monday: bringing them back on a weekday</h2>
<ul>
<li>Reminders go out a set number of days after each wash, so customers come back before the car gets very dirty.</li>
<li>An offer with a valid-till date for weekday washes moves some Sunday customers to Tuesday or Wednesday.</li>
<li>A feedback request on WhatsApp after delivery shows which crew and services customers liked.</li>
<li>Crew attendance from Sunday flows into payroll at the end of the month.</li>
</ul>

<h2 id="numbers">Numbers to watch after a rush day</h2>
<div class="table-wrap"><table>
<thead><tr><th>Number</th><th>Why it matters</th></tr></thead>
<tbody>
<tr><td>Cars per bay per hour</td><td>Shows whether you need another bay or another crew member</td></tr>
<tr><td>Share of booked vs walk-in cars</td><td>More bookings means a smoother day</td></tr>
<tr><td>Add-on services sold</td><td>Interior and polish add-ons lift the average bill</td></tr>
<tr><td>Repeat visits within 30 days</td><td>Tells you if reminders work</td></tr>
</tbody></table></div>
<p>Planning a new wash? Read <a href="/blog/how-to-start-a-car-wash-business-in-india">how to start a car wash business in India</a> and our <a href="/blog/car-wash-membership-and-loyalty-ideas">membership and loyalty ideas</a>.</p>
`,
    faqs: [
      { q: 'How do I reduce weekend queues at my car wash?', a: 'Take bookings, offer a weekday discount with a clear end date, and send reminders so regular customers come before their car is very dirty. A job card per car and a live status link stop the counter from crowding.' },
      { q: 'Can Qelvix handle detailing and washing at the same time?', a: 'Yes. Detailing bays and wash bays are shown separately, and detailing services such as polishing, ceramic coating and PPF are on the service list.' },
    ],
  },
  {
    slug: 'clinic-morning-opd-workflow', short: 'A morning at a two-doctor clinic', tag: 'Use cases', date: D,
    title: 'A Morning at a Two-Doctor Clinic: Appointments to Billing',
    seoTitle: 'A Morning at a Two-Doctor Clinic: OPD Workflow | Qelvix',
    description: 'How a two-doctor clinic with a pharmacy counter runs its morning OPD: appointments by doctor, patient check-in, visit records, billing and medicines from stock.',
    excerpt: 'A two-doctor clinic with a pharmacy counter, from the first appointment at 9 am to the last bill at 1 pm.',
    keywords: 'clinic opd workflow, clinic front desk process, patient appointment workflow, small clinic management india',
    cta: { label: 'See clinic software', href: '/industries/doctor-clinic' },
    asideTitle: 'A calmer front desk',
    asideText: 'Appointments by doctor, patient records, visit-to-bill and pharmacy stock. Try Qelvix free for 30 days.',
    answer: 'A well-run clinic morning has four steps for each patient: book against the right doctor\'s free slot, check in with the patient\'s profile on screen, let the doctor record the visit (diagnosis, medicines, procedures, fee), and bill from that visit record. With a pharmacy counter, prescribed medicines come out of stock on the same bill.',
    body: `
${NOTE('small clinics in India')}
<p>A general physician and a paediatrician share a clinic, with one receptionist, one nurse and a pharmacy counter. Morning OPD runs from 9 am to 1 pm and sees about 40 patients. The usual problems: double bookings, patients waiting without knowing when their turn comes, and the pharmacy finding a medicine out of stock only when the patient is standing there.</p>

<h2 id="booking">The night before: bookings by doctor</h2>
<p>Each doctor has weekly availability set once: the paediatrician sees patients only on weekday mornings, the physician mornings and evenings. When a parent calls to book, the receptionist picks the doctor and sees only that doctor's free slots. Double booking stops.</p>

<h2 id="checkin">9:00 am: check-in</h2>
<p>A returning patient gives a phone number and the profile opens: date of birth, blood group, allergies, chronic conditions and emergency contact. A new patient takes a minute to register. The nurse can see each doctor's appointments for the morning.</p>

<h2 id="visit">During the consultation</h2>
<p>The doctor records diagnosis, medicines with dosage instructions, any procedure and the consultation fee on the visit record. Past visits are one click away, so a child's last fever and the medicine that worked are easy to check.</p>

<h2 id="billing">At the counter: one bill</h2>
<p>A draft invoice is created from the visit record with consultation and procedure lines. With the Clinic + Pharmacy setup, prescribed medicines are taken from stock and added to the bill. The receptionist records payment and the bill posts to the accounts.</p>

<h2 id="pharmacy">11:30 am: the pharmacy reorder</h2>
<p>Paracetamol syrup drops below its reorder level during a busy flu week. The alert shows before it runs out, and a purchase order goes to the distributor the same day.</p>

<h2 id="close">1:00 pm: closing OPD</h2>
<ul>
<li>Every visit and bill from the morning is on record for the doctors to review.</li>
<li>Staff attendance and leave are already on record for payroll.</li>
<li>Only the owner doctor sees the full accounts; staff see what their role needs.</li>
</ul>

<h2 id="limits">What this setup is not</h2>
<p>Qelvix is practice management and billing for clinics and polyclinics. It is not a full hospital information system or EMR. If you run a large hospital with wards and labs, you need a hospital system. For choosing between the two, read <a href="/blog/how-to-choose-clinic-management-software">how to choose clinic management software</a> and <a href="/blog/reduce-patient-waiting-time-in-clinic">how to reduce patient waiting time</a>.</p>
`,
    faqs: [
      { q: 'Can two doctors in one clinic have different timings?', a: 'Yes. Each doctor has their own weekly availability, and the booking calendar shows only the slots when that doctor is in.' },
      { q: 'Can consultation and medicines go on one bill?', a: 'Yes, with the Clinic + Pharmacy setup. The visit record carries the consultation and procedures, and prescribed medicines are taken from stock onto the same invoice.' },
    ],
  },
  {
    slug: 'salon-wedding-season-bookings', short: 'Salon wedding season, step by step', tag: 'Use cases', date: D,
    title: 'Wedding Season at a Salon: Bookings, Packages, Commission',
    seoTitle: 'How a Salon Runs Wedding Season: A Real Scenario | Qelvix',
    description: 'How a salon handles wedding season in India: bridal bookings with the right stylist, packages and memberships, fast counter billing and fair stylist commission.',
    excerpt: 'Bridal bookings, group packages, a full counter and stylist commission: how a salon gets through wedding season without the notebook.',
    keywords: 'salon wedding season, bridal makeup booking, salon package management, salon bridal bookings india',
    cta: { label: 'See salon software', href: '/industries/salon-beauty-parlour' },
    asideTitle: 'Busy season, clear books',
    asideText: 'Stylist bookings, Beauty POS, packages, memberships and commission in one place. Try Qelvix free for 30 days.',
    answer: 'A salon gets through wedding season by booking each bride with the stylist she wants at times that stylist works, selling bridal and pre-bridal packages at one price, billing services and products together at the counter, and letting commission records come from each invoice so stylists are paid fairly without a notebook.',
    body: `
${NOTE('salons and beauty parlours in India')}
<p>A unisex salon with six stylists, two of whom do bridal makeup. From November to February, bookings double. Brides book months ahead, families come in groups, and the owner used to spend each month-end with a notebook working out who earned what commission.</p>

<h2 id="booking">October: bridal bookings months ahead</h2>
<p>A bride books her trial, three pre-bridal sessions and the wedding-day makeup with her chosen stylist. The calendar shows only times that stylist works, so there are no clashes. Her phone number links every booking to her client record.</p>

<h2 id="packages">Packages and memberships</h2>
<p>The pre-bridal package (facials, hair spa, manicure and pedicure) sells at one price. As a membership with a set number of sessions, it tracks how many sessions she has left, so neither she nor the front desk has to remember.</p>

<h2 id="wedding-day">The wedding day: a group at the counter</h2>
<p>The bride arrives at 5 am with her mother, two sisters and a cousin. Each gets services from different stylists. At the counter, the Beauty POS puts services and retail products (the setting spray the bride liked) on one bill, applies the family's loyalty discount and records the payment method.</p>

<h2 id="history">The client record pays off later</h2>
<p>The stylist notes the shades and products used. When the bride returns for her first anniversary, or her sister books for her own wedding, the history is there.</p>

<h2 id="commission">Month-end: commission without arguments</h2>
<p>Each stylist has a commission percentage, and the bridal stylists have a higher rate for bridal services. Commission records are created from invoices automatically and marked pending or paid. Every stylist can see the same numbers the owner sees, which ends the month-end disputes.</p>

<h2 id="stock">Stock for the busy months</h2>
<p>Retail products and salon consumables sit in stock with low-stock alerts, so the owner reorders before the peak weekends instead of running to a distributor on a Sunday.</p>

<h2 id="after">After the season</h2>
<ul>
<li>Loyalty tiers reward families who came for several weddings.</li>
<li>Offers with a valid-till date fill the quiet weeks after February.</li>
<li>Attendance and leave from the busy months feed straight into payroll.</li>
</ul>
<p>More on this: <a href="/blog/salon-staff-commission">salon staff commission models</a> and <a href="/blog/how-to-increase-salon-revenue">how to increase salon revenue</a>.</p>
`,
    faqs: [
      { q: 'Can a salon pay a higher commission on bridal services?', a: 'Yes. In Qelvix you can set a commission percentage per stylist and, optionally, per service, so bridal work can carry a different rate.' },
      { q: 'How do I track pre-bridal sessions a client has left?', a: 'Sell the pre-bridal package as a membership with a number of sessions. Qelvix tracks sessions remaining for each client.' },
    ],
  },
  {
    slug: 'restaurant-friday-night-rush', short: 'A restaurant Friday night', tag: 'Use cases', date: D,
    title: 'Friday Night at a Busy Restaurant: Orders, Staff, Closing',
    seoTitle: 'Friday Night at a Busy Restaurant, Step by Step | Qelvix',
    description: 'A realistic Friday night at an Indian restaurant: staff check-in, the order rush, bills with GST, closing the day and what the owner checks before bed.',
    excerpt: 'Staff check-in at 5 pm, a full house by 8 and the last bill at 11: one Friday night run on a single system.',
    keywords: 'restaurant dinner rush, restaurant daily operations, restaurant closing checklist, restaurant shift management',
    cta: { label: 'See restaurant order management', href: '/restaurant-order-management-system' },
    asideTitle: 'Orders and staff together',
    asideText: 'Qelvix connects the order system, staff attendance, GST billing and payroll. Try it free for 30 days.',
    answer: 'A busy restaurant night goes smoothly when staff attendance is marked at the start of the shift, every order is recorded with a status the whole team can see, each order becomes a GST bill without retyping, and the day is closed with sales and staff costs in one report the owner can read from home.',
    body: `
${NOTE('restaurants in India')}
<p>A 60-seat family restaurant with a kitchen team of eight, six servers and a cashier. Friday is the biggest night of the week. The owner is often at a second business, so the restaurant has to run without phone calls to ask how the night is going.</p>

<h2 id="shift">5:00 pm: staff check in</h2>
<p>Kitchen and service staff mark attendance as they arrive. The manager sees who is on shift and spots that one server is on leave, so tables are reassigned before the first guests arrive.</p>

<h2 id="orders">7:30 pm: the order rush</h2>
<p>Orders from every table are recorded as they are taken, and their status is visible to the team until they are served. Servers stop walking into the kitchen to ask where table 12's food is.</p>

<h2 id="billing">9:00 pm: bills from the order</h2>
<p>When a table asks for the bill, the order becomes a bill with GST lines and a payment status. Nothing is typed again, so items are not missed and the cashier does not have to read handwriting.</p>

<h2 id="close">11:00 pm: closing the day</h2>
<ul>
<li>The manager checks that every order is billed and every bill has a payment recorded.</li>
<li>Sales for the night and the staff on shift are in the reports.</li>
<li>Bills post to the accounts, so the books are up to date tomorrow morning.</li>
</ul>

<h2 id="owner">11:30 pm: the owner's check from home</h2>
<p>The owner opens the app and sees the night's sales and payment status. No call to the manager, no photo of a cash register slip.</p>

<h2 id="month">Month-end: payroll from the same records</h2>
<p>Attendance, leave and shifts are already on record, so payroll runs from them with PF and ESI deductions. Staff see their payslips on their phones.</p>

<h2 id="growing">If you open a second outlet</h2>
<p>The same account holds many outlets. Managers see only their outlet and the owner sees all of them. Read <a href="/blog/how-to-manage-multiple-restaurant-outlets">how to manage multiple restaurant outlets</a> and <a href="/blog/restaurant-staff-management">restaurant staff management</a>.</p>
`,
    faqs: [
      { q: 'Can a restaurant owner see sales without being at the outlet?', a: 'Yes. Qelvix works in the browser and on the native mobile app, so the owner can see the day\'s bills and payments from anywhere.' },
      { q: 'Does Qelvix connect with Swiggy or Zomato?', a: 'Not as a standard feature today. Integrations like these can be built on request, so tell us during your trial if you need one.' },
    ],
  },
  {
    slug: 'retail-showroom-month-end', short: 'Month-end at a retail showroom', tag: 'Use cases', date: D,
    title: 'Month-End at a Retail Showroom: Stock, Purchases and GST',
    seoTitle: 'Month-End at a Retail Showroom: A Real Scenario | Qelvix',
    description: 'How a retail showroom in India closes the month: barcode stock count, dead stock, purchase orders, GST invoices and e-way bills, accounts and staff payroll.',
    excerpt: 'A two-branch showroom closes the month: stock count by barcode, reorders, GST, accounts and payroll, without three spreadsheets.',
    keywords: 'retail month end process, showroom stock count, retail store month end closing, retail inventory reconciliation',
    cta: { label: 'See retail software', href: '/industries/retail-showroom' },
    asideTitle: 'Close the month faster',
    asideText: 'Stock, purchasing, GST invoices, accounts and payroll in one system. Try Qelvix free for 30 days.',
    answer: 'At month-end a retail showroom should count stock (barcode scanning makes this quick), clear dead stock, raise purchase orders against reorder levels, check that every GST invoice and e-way bill is in order for the CA, review receivables, and run staff payroll. When billing, stock and accounts share one system, most of this is a review instead of data entry.',
    body: `
${NOTE('retail shops and showrooms in India')}
<p>A home appliances showroom with two branches in the same city, about 1,500 items, eight sales staff and an accountant who visits twice a month. Month-end used to mean three spreadsheets, a weekend stock count and a nervous call with the CA.</p>

<h2 id="count">Last Sunday of the month: stock count by barcode</h2>
<p>Staff scan shelves branch by branch. Because every bill and purchase already moved the stock, the count only finds the few differences (a damaged item, a display piece). Each difference is recorded as a stock adjustment with a reason.</p>

<h2 id="dead-stock">Finding dead stock</h2>
<p>The owner goes through the stock list for items that have not moved in 90 days. Two old mixer models go into a clearance offer with a valid-till date, and the reorder level for one slow brand is lowered.</p>

<h2 id="purchase">Reordering for next month</h2>
<p>Low-stock alerts show what is close to running out. Purchase orders go to vendors, and when goods arrive they are received against the order so the owner knows what is still pending.</p>

<h2 id="gst">GST papers for the CA</h2>
<ul>
<li>Every sale already has a GST invoice; large B2B invoices carry an e-invoice (IRN) where the business needs one.</li>
<li>Deliveries to a customer in another district went with an e-way bill.</li>
<li>Purchase bills are recorded against vendor POs, so input tax is easy to check.</li>
</ul>

<h2 id="accounts">Accounts and receivables</h2>
<p>Sales, purchases and payroll post to the ledger automatically. The accountant reviews the trial balance and the list of unpaid invoices instead of entering a month of bills.</p>

<h2 id="customers">Enquiries that did not become sales</h2>
<p>Walk-in enquiries for a new refrigerator model were logged with follow-up dates. At month-end the owner checks which ones were never followed up and assigns them to staff.</p>

<h2 id="payroll">Payroll for both branches</h2>
<p>Attendance and leave are on record for both branches. Payroll runs with PF and ESI, and branch managers see only their own staff.</p>
<p>Related guides: <a href="/blog/inventory-management-techniques">inventory management techniques</a>, <a href="/blog/barcode-billing-for-retail-shops">barcode billing</a> and <a href="/blog/e-way-bill-rules">e-way bill rules</a>.</p>
<p class="note">This is general guidance, not tax advice. Confirm GST, e-invoice and e-way bill rules for your business with your CA.</p>
`,
    faqs: [
      { q: 'How often should a showroom count stock?', a: 'Count high-value items often and everything at least once a quarter. A month-end scan of the whole floor is easy when every sale already updates stock.' },
      { q: 'Does Qelvix support e-invoice and e-way bills?', a: 'Yes. Qelvix GST invoicing supports e-invoice (IRN) and e-way bills.' },
    ],
  },
  {
    slug: 'transport-company-payroll-day', short: 'Payroll day at a transport company', tag: 'Use cases', date: D,
    title: 'Payroll Day at a Transport Company With Three Branches',
    seoTitle: 'Payroll Day at a Transport Company: A Real Scenario | Qelvix',
    description: 'How a transport and logistics company in India runs month-end for drivers and staff across three branches: attendance, payroll with PF and ESI, billing, assets.',
    excerpt: 'Drivers in three branches, attendance on phones, PF and ESI, customer invoices and vehicle depreciation: one month-end, start to finish.',
    keywords: 'transport company payroll, driver salary management, logistics month end process, driver attendance app',
    cta: { label: 'See logistics ERP', href: '/industries/logistics' },
    asideTitle: 'Month-end without the chase',
    asideText: 'Branch check-in, payroll with PF and ESI, invoicing and assets in one system. Try Qelvix free for 30 days.',
    answer: 'A transport company closes the month by collecting attendance from every branch, running payroll with PF and ESI deductions, sharing payslips with drivers and staff, invoicing customers and following up unpaid bills, and posting vehicle depreciation. When attendance is captured on phones at each branch, payroll stops depending on registers sent in by courier or WhatsApp photos.',
    body: `
${NOTE('transport and logistics companies in India')}
<p>A transport company with a head office and two branches, 45 drivers and helpers, 12 office staff and a fleet of trucks. The office manager used to spend the first week of every month collecting attendance registers from branches, fixing errors and answering salary questions.</p>

<h2 id="attendance">All month: check-in on the phone</h2>
<p>Drivers and staff check in on their phones when they are inside their branch's radius. Leave requests go through the same app. By month-end, attendance for all three branches is already in one place.</p>

<h2 id="payroll">The 1st: running payroll</h2>
<p>Payroll runs from attendance and leave. PF and ESI are applied for eligible employees, and the office manager reviews exceptions (a driver who joined mid-month, a helper on long leave) instead of every line.</p>

<h2 id="payslips">The 2nd: payslips on the phone</h2>
<p>Employees open their payslips in the self-service portal. Questions about "why is my salary less" drop, because each driver can see the days and deductions behind the number.</p>

<h2 id="billing">Customer billing and follow-up</h2>
<p>Invoices to customers are raised with GST and a payment status. The accounts team sees who has not paid and follows up. Goods movements that need an e-way bill have one.</p>

<h2 id="assets">Vehicles on the books</h2>
<p>Each truck is in the asset register. The monthly depreciation run posts to the accounts, so the balance sheet reflects the fleet without a separate spreadsheet.</p>

<h2 id="owner">What the owner sees</h2>
<ul>
<li>Payroll for each branch, in one account.</li>
<li>Invoices raised and money still to collect.</li>
<li>A business overview report for the month.</li>
</ul>

<h2 id="limits">What this does not cover</h2>
<p>Qelvix runs the office side. It does not do GPS tracking, route planning or consignment tracking, so keep your TMS or GPS tool for those. See also <a href="/blog/transport-business-management">transport business management</a>, <a href="/blog/payroll-process-in-india">the payroll process in India</a> and <a href="/blog/pf-and-esi-for-small-business">PF and ESI for small businesses</a>.</p>
<p class="note">This is general guidance, not legal advice. Confirm PF and ESI rules for your business with your CA.</p>
`,
    faqs: [
      { q: 'Can drivers mark attendance on their phones?', a: 'Yes. Attendance uses a check-in radius for each branch, so staff check in on their phone when they are inside the branch area.' },
      { q: 'Does Qelvix handle PF and ESI for drivers?', a: 'Yes. Payroll applies PF and ESI deductions, and employees see their payslips in the self-service portal.' },
    ],
  },
  {
    slug: 'car-ppf-and-accessories-job-example', short: 'A PPF and accessories job', tag: 'Use cases', date: D,
    title: 'A PPF and Accessories Job: Enquiry to Renewal Reminder',
    seoTitle: 'A Car PPF and Accessories Job, Step by Step | Qelvix',
    description: 'Follow one car accessories and PPF job in India: WhatsApp enquiry, estimate, approval, job card, fitting from stock, invoice with warranty and renewal reminder.',
    excerpt: 'One new SUV, one PPF wrap and a set of accessories: how a customisation studio takes the job from WhatsApp enquiry to the reminder a year later.',
    keywords: 'ppf installation process, car accessories shop process, car customisation job workflow, ppf warranty card',
    cta: { label: 'See car detailing software', href: '/car-detailing-software' },
    asideTitle: 'From enquiry to renewal',
    asideText: 'Enquiries, estimates, job cards, stock with warranties and reminders in one system. Try Qelvix free for 30 days.',
    answer: 'A PPF or accessories job runs best in six steps: log the enquiry with a follow-up date, send an estimate built from your service list and stock, turn the approved estimate into a job card with a bay and fitter, take parts from stock as they are fitted, bill with a warranty card for each part, and let a reminder bring the car back for the next check or renewal.',
    body: `
${NOTE('car accessories and customisation studios in India')}
<p>A customisation studio that fits accessories, does detailing and wraps cars in paint protection film (PPF). It has two fitting bays, one detailing bay and an accessories counter. Most enquiries come in on WhatsApp after someone sees the studio's Instagram.</p>

<h2 id="enquiry">Day 1: the WhatsApp enquiry</h2>
<p>A customer with a new SUV asks about full-body PPF, a dashcam and seat covers. The enquiry is logged with what they want and a follow-up date, so it is not lost among a hundred chats.</p>

<h2 id="estimate">Day 2: the estimate</h2>
<p>The studio builds the estimate from its ready service list (detailing and protection, electronics, interior) and accessories in stock. The estimate moves from draft to sent. The customer asks for a different dashcam brand; the estimate is updated and approved.</p>

<h2 id="jobcard">Day 5: the car arrives</h2>
<p>The approved estimate becomes a job card. The car gets a fitting bay and a fitter for the PPF, and the dashcam goes to the electronics fitter. The customer gets a live status link.</p>

<h2 id="stock">Fitting from stock</h2>
<p>The dashcam, seat covers and PPF film are taken from stock as they are used. When the film stock drops below its reorder level, the owner gets an alert and orders more before the next big job.</p>

<h2 id="handover">Day 7: invoice and warranty</h2>
<p>The invoice carries parts and fitting labour together with GST lines. A warranty card prints for each part sold: the dashcam, the seat covers and the PPF. The customer gets the car back with every warranty on paper.</p>

<h2 id="reminder">Months later: the reminder</h2>
<p>A PPF check reminder is sent a set number of days after the job. A windshield and servicing reminder follows. Each reminder is a reason for the customer to come back, and offers shown on the tracking page suggest the next add-on.</p>

<h2 id="why">Why this matters for a studio</h2>
<div class="table-wrap"><table>
<thead><tr><th>Problem</th><th>What fixes it</th></tr></thead>
<tbody>
<tr><td>Enquiries forgotten in WhatsApp chats</td><td>Enquiry log with follow-up dates</td></tr>
<tr><td>Estimates retyped as invoices</td><td>Estimate becomes job card becomes invoice</td></tr>
<tr><td>Lost warranty slips</td><td>A printable warranty card per part sold</td></tr>
<tr><td>Customers who never return</td><td>Reminders for PPF, windshield and servicing</td></tr>
</tbody></table></div>
<p>Read <a href="/blog/whatsapp-service-reminders-for-garages">WhatsApp service reminders</a> and see <a href="/industries/automotive">Qelvix for car accessories and customisation</a>.</p>
`,
    faqs: [
      { q: 'Can I give a warranty card for PPF and accessories?', a: 'Yes. Qelvix prints a warranty card for each part sold, so the customer gets one for the film and one for each accessory.' },
      { q: 'Can one invoice carry accessories and fitting labour?', a: 'Yes. Invoices carry parts and labour lines together with GST, built from the job card.' },
    ],
  },
];
