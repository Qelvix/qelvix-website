// "How to use it" posts (2026-12-25): one task per post, with steps, copyable text and the matching Qelvix feature.
// Qelvix steps describe what the feature does and avoid exact button or menu names, which the site team has not verified
// in the app. Features come from modules.mjs, platform.mjs and industries-data.mjs. Worked numbers are examples.
// `related` lists the three guides shown at the end of the post (see moreGuides in ../build-site.mjs).

const D = '2026-12-25';

export const howToPosts = [
  {
    slug: 'move-from-excel-to-erp', short: 'Move from Excel to ERP', tag: 'How to use', date: D,
    title: 'How to Move Your Data from Excel to an ERP Without Losing Anything',
    seoTitle: 'How to Move Data from Excel to ERP: 7 Steps | Qelvix',
    description: 'Move customers, stock and balances from Excel to an ERP in seven steps: what to move, how to clean the sheet, column layouts, test import and cut-over day.',
    excerpt: 'What to move, what to leave behind, how to clean the sheets, and a calm cut-over weekend.',
    keywords: 'move from excel to erp, excel data migration to erp, import customer list, import stock from excel, erp data migration checklist',
    cta: { label: 'See ERP for small business', href: '/erp-for-small-business' },
    asideTitle: 'We help you load your data',
    asideText: 'Bring your Excel lists to the 30-day free trial and we will help you set them up in Qelvix.',
    related: ['how-to-set-up-user-roles-and-permissions', 'stock-mismatch-physical-vs-system', 'business-reports-to-check-every-week'],
    answer: 'To move from Excel to an ERP, decide on a cut-over date, move only live data (customers, items, stock count, unpaid bills, employees), clean it to one row per record with one format per column, import 20 rows as a test, then load the rest after closing on the cut-over day. Keep the old file read-only as an archive.',
    body: `
<p>The import itself takes minutes. The work is in the cleaning, and in deciding what not to bring. (Still deciding whether to switch at all? Start with <a href="/blog/excel-vs-business-software">Excel vs business software</a>.)</p>

<h2 id="what">Step 1: decide what moves</h2>
<div class="table-wrap"><table>
<thead><tr><th>Move</th><th>Leave in the archive</th></tr></thead>
<tbody>
<tr><td>Customers you have served in the last two or three years</td><td>Numbers with no name, old enquiries</td></tr>
<tr><td>Items you still sell, with a fresh count</td><td>Discontinued items with zero stock</td></tr>
<tr><td>Unpaid customer bills and vendor dues</td><td>Every paid bill since 2015</td></tr>
<tr><td>Current employees, salary and leave balance</td><td>Former staff (keep the file for your records)</td></tr>
<tr><td>Opening account balances from your CA</td><td>Old journal entries</td></tr>
</tbody></table></div>

<h2 id="date">Step 2: pick a cut-over date</h2>
<p>The first day of a month is simplest, and 1 April is cleanest for accounts. Avoid your busiest week. Tell the team and your CA.</p>

<h2 id="clean">Step 3: clean the sheets</h2>
<p>One row per record, one kind of information per column, no merged cells, no colour codes that carry meaning.</p>
<ul>
<li><strong>Customers:</strong> name, phone (10 digits, no spaces), email, city, GSTIN. Garages add registration number, make and model.</li>
<li><strong>Items:</strong> code, name, category, unit, cost, selling price, HSN, GST rate, quantity, reorder level.</li>
<li><strong>Dues:</strong> customer, bill number, date, balance.</li>
<li><strong>Employees:</strong> name, phone, job title, joining date, salary parts, leave balance.</li>
</ul>
<p>Excel tricks that save hours: remove duplicates on the phone column, use TRIM to delete stray spaces, and format phone numbers and codes as text so leading zeros survive.</p>

<h2 id="count">Step 4: count your stock</h2>
<p>Do not import the quantity in the old sheet. It is probably wrong. Count the shelf and import that. Our guide to <a href="/blog/stock-mismatch-physical-vs-system">fixing stock mismatch</a> has a method that works without closing the shop.</p>

<h2 id="test">Step 5: test with 20 rows</h2>
<p>Pick some awkward ones: a customer with two vehicles, an item with a long name, a bill that is half paid. Check that they look right, make a sample bill, and only then load everything.</p>

<h2 id="cutover">Step 6: cut-over day</h2>
<ol>
<li>Finish and close all bills in the old system in the evening.</li>
<li>Load the final stock count and unpaid bills.</li>
<li>Compare three totals with the old file: number of customers, stock value and total dues.</li>
<li>Save a read-only copy of the old file and name it "Archive".</li>
<li>Start the next morning in the new system.</li>
</ol>

<h2 id="week">Step 7: watch the first week</h2>
<p>If you want to keep the old sheet going as a safety net, limit it to two weeks and treat the new system as the correct one. Any longer and people go back to what they know. Have one person answer questions on the floor.</p>

<h2 id="qelvix">Doing it in Qelvix</h2>
<p>The parts catalogue has bulk import, and we help you load customers and stock during the trial. Start with the modules you need first, usually customers, items and billing, and add payroll or accounting later. Before staff log in, <a href="/blog/how-to-set-up-user-roles-and-permissions">set up roles and permissions</a>. When two weeks of data are in, start the <a href="/blog/business-reports-to-check-every-week">weekly numbers review</a>.</p>
`,
    faqs: [
      { q: 'How long does it take to move from Excel to an ERP?', a: 'For a small business, cleaning the lists is the main job and depends on how tidy they are. Many finish it over a week of spare hours and do the final load in one evening.' },
      { q: 'Should I move old invoices too?', a: 'Usually only the unpaid ones. Keep paid invoices in the old file or as PDFs, because you must retain them for GST and income tax, but they do not need to be in the new system.' },
    ],
  },
  {
    slug: 'how-to-write-a-quotation', short: 'Write a quotation', tag: 'How to use', date: D,
    title: 'How to Write a Quotation That Customers Say Yes To',
    seoTitle: 'How to Write a Quotation: Format & Follow-Up | Qelvix',
    description: 'How to write a quotation in India: the ten things to include, a sample with GST, good, better, best options, validity, follow-up messages and next steps.',
    excerpt: 'What to include, a sample with GST, how to offer options, and the follow-up that turns quotes into orders.',
    keywords: 'how to write a quotation, quotation format with gst, quotation follow up message, estimate format, quotation validity',
    cta: { label: 'See enquiries and estimates', href: '/modules/pipeline' },
    asideTitle: 'From enquiry to approved estimate',
    asideText: 'Log the enquiry, send the estimate, and see which ones need a follow-up. Try Qelvix free for 30 days.',
    related: ['handle-repair-bill-disputes', 'how-to-collect-overdue-payments', 'how-to-raise-a-purchase-order'],
    answer: 'A good quotation shows who it is for, exactly what is included, quantity, rate, GST and total, what is not included, delivery time, payment terms and a valid-till date. Send it the same day, offer two or three options instead of one price, and follow up after two days. Ask for a clear yes in writing before starting work.',
    body: `
<p>Customers often compare three quotations and pick the one they understand, not the cheapest one. A clear quote that arrives first has a real advantage.</p>

<h2 id="include">Ten things to include</h2>
<ol>
<li>Your business name, address, phone and GSTIN</li>
<li>Quotation number and date</li>
<li>Customer name and phone, plus vehicle or site details</li>
<li>Each item or service, in plain words</li>
<li>Quantity and rate</li>
<li>GST rate and amount, shown separately</li>
<li>Total in figures</li>
<li>What is <strong>not</strong> included</li>
<li>Delivery time, payment terms and warranty</li>
<li>Valid-till date, and how to accept</li>
</ol>

<h2 id="sample">Sample</h2>
<div class="table-wrap"><table>
<thead><tr><th>Item</th><th>Qty</th><th>Rate (₹)</th><th>Amount (₹)</th></tr></thead>
<tbody>
<tr><td>Seat cover set, fitted</td><td>1</td><td>6,000</td><td>6,000</td></tr>
<tr><td>Floor mats, set of 5</td><td>1</td><td>2,000</td><td>2,000</td></tr>
<tr><td>Taxable value</td><td></td><td></td><td>8,000</td></tr>
<tr><td>GST 18% (CGST 720 + SGST 720)</td><td></td><td></td><td>1,440</td></tr>
<tr><td><strong>Total</strong></td><td></td><td></td><td><strong>9,440</strong></td></tr>
</tbody></table></div>
<p>Valid for 15 days. 50% advance, balance on delivery. Fitting takes three hours. Removal of old covers included. Sound damping not included.</p>
<p>Prices and rates are examples. Use the GST rate that applies to your item.</p>

<h2 id="options">Offer options, not one price</h2>
<p>With one price, the customer's question is "yes or no?". With three, it becomes "which one?". Name them simply:</p>
<ul>
<li><strong>Basic:</strong> solves the problem.</li>
<li><strong>Recommended:</strong> what you would choose, with a reason.</li>
<li><strong>Premium:</strong> longer warranty or better material.</li>
</ul>

<h2 id="followup">Follow up without being a pest</h2>
<div class="table-wrap"><table>
<thead><tr><th>When</th><th>Message</th></tr></thead>
<tbody>
<tr><td>Same day</td><td>"Here is your quotation. I suggest option 2 because [reason]. Any questions?"</td></tr>
<tr><td>Day 2 or 3</td><td>"Did you get a chance to look? I can hold a slot on [day]."</td></tr>
<tr><td>Two days before it expires</td><td>"This price is valid till [date]. Shall I go ahead?"</td></tr>
<tr><td>After expiry</td><td>"I am closing this quote. If you chose someone else, may I ask what decided it?"</td></tr>
</tbody></table></div>
<p>That last answer is free market research. Note it down.</p>

<h2 id="yes">After the yes</h2>
<p>Get it in writing, take the advance and give a receipt. If the work grows, send a revised quote before doing it. That one habit <a href="/blog/handle-repair-bill-disputes">prevents most bill disputes</a>, and clear payment terms make it easier to <a href="/blog/how-to-collect-overdue-payments">collect payments on time</a>. If you need material for the job, raise the <a href="/blog/how-to-raise-a-purchase-order">purchase order</a> the same day.</p>

<h2 id="use">How to make one now</h2>
<p><strong>For a single quote:</strong> fill in the free <a href="/tools/quotation-maker">quotation maker</a> and save the PDF.</p>
<p><strong>For quotes every day:</strong> in Qelvix, log the enquiry with its source and a follow-up date, build the estimate from your service list, and send it. Each estimate shows as draft, sent or approved, and an approved one goes into the job without retyping. Once a week, look at everything still marked sent and follow up.</p>
`,
    faqs: [
      { q: 'What is the difference between a quotation and an invoice?', a: 'A quotation is an offer made before the work, and no payment is due on it. An invoice is a tax document raised for the supply, and payment is due on it.' },
      { q: 'How long should a quotation be valid?', a: 'Commonly 7 to 30 days. Use a shorter period when material prices change often, and always print the date.' },
    ],
  },
  {
    slug: 'how-to-set-up-user-roles-and-permissions', short: 'Set up user roles', tag: 'How to use', date: D,
    title: 'How to Set Up User Roles and Permissions for Your Staff',
    seoTitle: 'How to Set Up User Roles and Permissions | Qelvix',
    description: 'Decide who can see, edit and approve what in your business software. A role chart for small businesses, setup steps, common mistakes and a monthly check.',
    excerpt: 'A ready role chart for a small business, five setup steps, and the shared-password mistake to stop today.',
    keywords: 'user roles and permissions, role based access small business, staff access control software, prevent billing fraud by staff, audit log',
    cta: { label: 'See security and access control', href: '/platform/security' },
    asideTitle: 'Each person sees their own work',
    asideText: 'Roles limited to a branch or the whole company, with an audit log of changes. Try Qelvix free for 30 days.',
    related: ['daily-cash-closing-mismatch', 'move-from-excel-to-erp', 'full-and-final-settlement-calculation'],
    answer: 'Set up roles by listing the jobs in your business, not the people. For each job, write what it needs to see, what it may change and what needs the owner\'s approval. Give every person their own login with one role, limit it to their branch, test it by logging in as that role, and remove access on the day someone leaves.',
    body: `
<p>In many small businesses everyone uses one login, usually the owner's, and the password is on a sticky note. When a bill is changed or deleted, nobody can tell who did it. Separate logins protect the business and also protect honest staff from suspicion.</p>

<h2 id="chart">A role chart you can copy</h2>
<div class="table-wrap"><table>
<thead><tr><th>Role</th><th>Can do</th><th>Should not see or do</th></tr></thead>
<tbody>
<tr><td>Owner</td><td>Everything, in every branch</td><td></td></tr>
<tr><td>Branch manager</td><td>Jobs, bills, stock and attendance in one branch</td><td>Other branches, owner's accounts</td></tr>
<tr><td>Front desk or advisor</td><td>Customers, bookings, job cards, estimates, bills</td><td>Salaries, profit reports</td></tr>
<tr><td>Technician or stylist</td><td>Their own assigned work, attendance and payslips</td><td>Customer list, prices they do not need</td></tr>
<tr><td>Store keeper</td><td>Items, goods received, stock adjustments</td><td>Billing, payroll</td></tr>
<tr><td>Accountant or CA</td><td>Invoices, payroll postings, ledger, reports</td><td>Changing jobs or stock</td></tr>
</tbody></table></div>

<h2 id="split">The rule that prevents most fraud</h2>
<p>Do not let one person both <strong>do</strong> and <strong>approve</strong> the same thing. In practice:</p>
<ul>
<li>The person who takes cash should not be the only one who <a href="/blog/daily-cash-closing-mismatch">closes the day</a>.</li>
<li>The person who counts stock should not approve the adjustment.</li>
<li>The person who orders goods should not be the only one who receives them.</li>
<li>Discounts above your limit need the owner.</li>
</ul>
<p>With three staff you cannot split everything. Then the owner checks the log once a week instead.</p>

<h2 id="setup">Five steps to set it up</h2>
<ol>
<li><strong>List jobs</strong> and fill in the chart above for your business.</li>
<li><strong>Create one login per person</strong>, with their own phone number or email.</li>
<li><strong>Give the smallest role that works.</strong> Adding access later is easy. Taking it away causes arguments.</li>
<li><strong>Test it.</strong> Log in as the front desk and try to open salaries. You should not be able to.</li>
<li><strong>Explain it</strong> to the team: "This protects you too, because nobody else can act in your name."</li>
</ol>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li>Making everyone an admin "for now"</li>
<li>Leaving a former employee's login active. Add it to your exit list with the <a href="/blog/full-and-final-settlement-calculation">full and final settlement</a></li>
<li>Sharing the owner's password with the CA instead of giving them a login</li>
<li>Staying logged in on the counter computer overnight</li>
</ul>

<h2 id="qelvix">In Qelvix</h2>
<p>Qelvix comes with admin, advisor and technician roles, and you can add your own. Each role decides which screens a person can open and whether it covers one branch or the whole company. Technicians see only their assigned jobs. The checks run on the server, so a hidden page cannot be opened by typing its address. The audit log records status changes, labour and parts added, and role changes, with who and when.</p>
<p>Set roles up before staff start, ideally in the same week you <a href="/blog/move-from-excel-to-erp">move your data from Excel</a>.</p>

<h2 id="monthly">Ten-minute monthly check</h2>
<p>Read the user list and remove anyone who has left. Look at who has admin rights and ask why. Scan the audit log for bills changed after payment. That is all.</p>
`,
    faqs: [
      { q: 'What is role-based access?', a: 'It means permission is given to a role, such as cashier or technician, and each person gets a role. When someone changes jobs you change the role, not dozens of separate settings.' },
      { q: 'Can I give my CA access without showing everything?', a: 'Yes. In Qelvix your CA can have a separate login with the access they need for invoices, payroll postings and the trial balance.' },
    ],
  },
  {
    slug: 'how-to-use-live-service-status-link', short: 'Use a live service status link', tag: 'How to use', date: D,
    title: 'How to Use a Live Service Status Link to Stop "Is My Car Ready?" Calls',
    seoTitle: 'How to Use a Live Car Service Status Link | Qelvix',
    description: 'How a workshop can use a live service status link and QR code: what customers see, when to update each stage, what to tell them, and mistakes to avoid.',
    excerpt: 'Give every customer a link that shows where their vehicle is, and get your front desk\'s afternoon back.',
    keywords: 'car service status link, live vehicle service tracking, is my car ready, service status qr code, customer service updates garage',
    cta: { label: 'See live vehicle tracking', href: '/modules/tracking' },
    asideTitle: 'Send your first status link',
    asideText: 'Open a job card in Qelvix and the customer\'s live page is created with it. Try it free for 30 days.',
    related: ['reduce-car-service-turnaround-time', 'how-to-get-google-reviews-from-customers', 'reduce-appointment-no-shows'],
    answer: 'A live service status link is a web page for one job that shows whether the vehicle is received, being inspected, in service, in quality check or ready. To use it well, share the link or QR code at drop-off, update the stage as soon as the work moves, call only when you need a decision, and mark the vehicle ready only after the bill is prepared.',
    body: `
<p>Count the calls your front desk gets between 2 pm and 6 pm. If 20 customers call once each and a call takes three minutes, counting the walk to the bay to check, that is an hour a day spent saying "almost done".</p>

<h2 id="customer">What the customer sees</h2>
<p>The page opens in the phone browser from a link or a QR code on the job receipt. There is no app and no login. It shows the current stage, and can also show your running offers. The customer can forward the link to a driver, a family member or their office.</p>

<h2 id="use">How to use it, stage by stage</h2>
<div class="table-wrap"><table>
<thead><tr><th>Stage</th><th>Update it when</th><th>Who</th></tr></thead>
<tbody>
<tr><td>Received</td><td>The job card is opened, with the customer still there</td><td>Service advisor</td></tr>
<tr><td>Inspection</td><td>The car is on the lift or being checked</td><td>Technician</td></tr>
<tr><td>In service</td><td>The work is approved and has started</td><td>Technician</td></tr>
<tr><td>Quality check</td><td>The work is finished and the supervisor has the car</td><td>Supervisor</td></tr>
<tr><td>Ready</td><td>The check is passed <strong>and</strong> the bill is prepared</td><td>Advisor</td></tr>
</tbody></table></div>

<h2 id="say">What to say at drop-off</h2>
<p>"Scan this code. You can see your car's progress any time, and you will get a WhatsApp message when it moves. We will call only if we need your approval."</p>
<p>Ask the customer to open it once in front of you. People who have seen it work are far less likely to call.</p>

<h2 id="team">Getting technicians to update it</h2>
<ul>
<li>Make it one person's job per car, not "everyone's".</li>
<li>Let technicians update from their phones, beside the car.</li>
<li>For the first two weeks, have the supervisor walk the bays at 11 am, 2 pm and 4 pm and compare each car with its status.</li>
<li>Show the team how the number of calls falls. It is their quiet afternoon as well.</li>
</ul>

<h2 id="mistakes">Mistakes that bring the calls back</h2>
<ul>
<li><strong>Stale status.</strong> A page that says "received" at 4 pm is worse than no page.</li>
<li><strong>Marking ready too early.</strong> The customer arrives, and then waits 30 minutes for the bill.</li>
<li><strong>Using it to deliver bad news.</strong> If the car will be late or needs costly work, call.</li>
<li><strong>Wrong phone number.</strong> Read it back at intake.</li>
</ul>
<p>If cars sit at one stage for hours, the link is showing you a process problem. Read <a href="/blog/reduce-car-service-turnaround-time">how to cut turnaround time</a>.</p>

<h2 id="qelvix">How to do it in Qelvix</h2>
<ol>
<li>Open a job card with the customer's phone and vehicle number. The status page is created for you.</li>
<li>Print the receipt with its QR code, or share the link.</li>
<li>Move the job through its stages. The page updates, and WhatsApp messages carry the link.</li>
<li>After delivery, a feedback request goes out on WhatsApp. This is also a good moment to <a href="/blog/how-to-get-google-reviews-from-customers">ask for a Google review</a>.</li>
</ol>
<p>WhatsApp's own message charges are paid directly to Meta. See <a href="/blog/whatsapp-business-api-for-small-business">WhatsApp Business API for small business</a>.</p>
`,
    faqs: [
      { q: 'Can other people see my customer\'s vehicle status?', a: 'Anyone with the link can open the status page, which is what lets a customer share it with a driver or family member. Customers can also look up a job by registration or job number.' },
      { q: 'Does this work for a car wash or bike service centre?', a: 'Yes. Anywhere a vehicle has a job card, the customer can follow it. For quick washes, the "ready" message matters most.' },
    ],
  },
  {
    slug: 'how-to-raise-a-purchase-order', short: 'Raise a purchase order', tag: 'How to use', date: D,
    title: 'How to Raise a Purchase Order and Check the Goods You Receive',
    seoTitle: 'How to Raise a Purchase Order: Steps & Checks | Qelvix',
    description: 'Ordering by phone leads to wrong items and double orders. How to raise a purchase order, what to include, how to check a delivery and match the vendor bill.',
    excerpt: 'Stop ordering by phone call. A simple purchase order process: request, order, receive, match and pay.',
    keywords: 'how to raise a purchase order, purchase order process, goods received note, three way matching, vendor management small business',
    cta: { label: 'See purchase order software', href: '/modules/purchasing' },
    asideTitle: 'Order it, receive it, count it once',
    asideText: 'Purchase orders in Qelvix move from draft to sent to received, and receiving updates your stock. Try it free for 30 days.',
    related: ['how-to-clear-dead-stock', 'gstr-2b-itc-mismatch', 'stock-mismatch-physical-vs-system'],
    answer: 'To raise a purchase order, check stock and reorder level, choose the vendor, and send a numbered order with item codes, quantity, agreed rate, GST, delivery date and payment terms. When goods arrive, check them against the order before signing, record what was really received, then match the vendor\'s bill with both the order and the receipt before paying.',
    body: `
<p>"Send me the usual" works until the vendor sends 50 instead of 15, at a new rate, twice. A purchase order takes two minutes and settles every one of those arguments.</p>

<h2 id="problems">What goes wrong without one</h2>
<ul>
<li>Two people order the same item on the same day.</li>
<li>The rate on the bill is not the rate on the phone.</li>
<li>Short deliveries are noticed a week later.</li>
<li>Nobody knows what is on the way, so customers are told "maybe tomorrow".</li>
</ul>

<h2 id="include">What to put on it</h2>
<div class="table-wrap"><table>
<thead><tr><th>Field</th><th>Why it matters</th></tr></thead>
<tbody>
<tr><td>PO number and date</td><td>The vendor quotes it on the bill, so matching is quick</td></tr>
<tr><td>Item code, name, brand and unit</td><td>"Box" or "piece" is the most expensive confusion in buying</td></tr>
<tr><td>Quantity and agreed rate</td><td>Fixes the price before delivery</td></tr>
<tr><td>GST rate and your GSTIN</td><td>A wrong GSTIN means a <a href="/blog/gstr-2b-itc-mismatch">missing tax credit</a> later</td></tr>
<tr><td>Delivery date and place</td><td>Lets you plan jobs around it</td></tr>
<tr><td>Payment and return terms</td><td>Settles damage and unsold stock in advance</td></tr>
</tbody></table></div>

<h2 id="steps">The five-step process</h2>
<ol>
<li><strong>Need:</strong> an item reaches its reorder level, or a job needs a part.</li>
<li><strong>Order:</strong> compare vendors, raise the PO, and get approval above a set amount.</li>
<li><strong>Receive:</strong> count and inspect before signing the delivery slip. Write shortages on it.</li>
<li><strong>Match:</strong> order, goods received and vendor bill should agree on quantity and rate. This is called three-way matching.</li>
<li><strong>Pay:</strong> only matched bills go on the payment list.</li>
</ol>

<h2 id="example">Matching example</h2>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Ordered</th><th>Received</th><th>Billed</th></tr></thead>
<tbody>
<tr><td>Oil filter</td><td>20 at ₹180</td><td>18</td><td>20 at ₹195</td></tr>
</tbody></table></div>
<p>The vendor billed ₹3,900. You should pay for 18 at ₹180, which is ₹3,240 (before GST). Without a match, ₹660 leaves quietly. Ask for a corrected bill or a <a href="/blog/gst-credit-note-for-sales-returns">credit note</a>.</p>

<h2 id="how-much">How much to order</h2>
<p><strong>Reorder point = daily use × days the vendor takes + safety stock.</strong> If you use 3 filters a day, delivery takes 4 days and you keep 6 spare, reorder at 18. The free <a href="/tools/reorder-point-calculator">reorder point calculator</a> does this for you. Think twice about quantity discounts, because that is how <a href="/blog/how-to-clear-dead-stock">dead stock</a> begins, and in a kitchen it is how <a href="/blog/reduce-restaurant-food-wastage">food gets wasted</a>.</p>

<h2 id="use">How to do it</h2>
<p><strong>One order today:</strong> use the free <a href="/tools/purchase-order-generator">purchase order generator</a>.</p>
<p><strong>Regular buying in Qelvix:</strong></p>
<ul>
<li>Keep vendors in one list and see the open orders for each.</li>
<li>Set a reorder level per item, and act on low-stock alerts.</li>
<li>Create the order and send it. Its status moves from draft to sent to received.</li>
<li>When goods arrive, receive the order. Stock goes up, and the PO is recorded as the reason.</li>
</ul>
`,
    faqs: [
      { q: 'Is a purchase order legally required in India?', a: 'No, small businesses are not generally required to use one. Once a vendor accepts it, though, it is useful written proof of what was agreed.' },
      { q: 'What is the difference between a purchase order and an invoice?', a: 'The buyer sends a purchase order before delivery to say what is wanted. The seller sends an invoice to ask for payment for what was supplied.' },
    ],
  },
  {
    slug: 'how-to-get-google-reviews-from-customers', short: 'Get more Google reviews', tag: 'Customer engagement', date: D,
    title: 'How to Get More Google Reviews from Customers the Right Way',
    seoTitle: 'How to Get More Google Reviews from Customers | Qelvix',
    description: 'Get more Google reviews without breaking the rules: when to ask, review link and QR code, WhatsApp messages to copy, and how to reply to a bad review.',
    excerpt: 'When to ask, what to send, what Google does not allow, and how to answer a one-star review.',
    keywords: 'how to get more google reviews, google review link, google review qr code, ask customer for review message, reply to negative review',
    cta: { label: 'See WhatsApp customer updates', href: '/platform/whatsapp-updates' },
    asideTitle: 'Hear from customers first',
    asideText: 'Qelvix asks for feedback on WhatsApp after delivery and flags unhappy customers for a call. Try it free for 30 days.',
    related: ['how-to-use-live-service-status-link', 'reduce-repeat-repairs-in-workshop', 'reduce-appointment-no-shows'],
    answer: 'To get more Google reviews, ask every customer within a day of the visit, by name, with a direct review link or QR code. Do not offer discounts or gifts for reviews, and do not ask only happy customers, because Google\'s policies prohibit both. Reply to every review, and fix the problem behind a bad one before asking for anything.',
    body: `
<p>Good businesses often have 14 reviews because nobody asks. Someone searching for "salon near me" sees 14 against a competitor's 300 and calls the other one.</p>

<h2 id="link">Step 1: get your review link and QR code</h2>
<p>Sign in to the Google account that manages your Business Profile, open your profile and look for the option to ask for reviews. Google gives you a link and a QR code to share. Test it on a phone that is not yours. Google's <a href="https://support.google.com/business/answer/16816815" rel="noopener" target="_blank">help page</a> has the current steps.</p>

<h2 id="when">Step 2: ask at the right moment</h2>
<div class="table-wrap"><table>
<thead><tr><th>Business</th><th>Best moment</th></tr></thead>
<tbody>
<tr><td>Garage</td><td>The day after delivery, once they have driven the car</td></tr>
<tr><td>Salon</td><td>While they are looking in the mirror, or that evening</td></tr>
<tr><td>Car wash</td><td>At handover, with the QR code at the counter</td></tr>
<tr><td>Restaurant</td><td>With the bill</td></tr>
<tr><td>Showroom</td><td>A few days later, after they have used the product</td></tr>
</tbody></table></div>
<p>Clinics should take extra care: never mention treatment in a message or a reply.</p>

<h2 id="message">Step 3: send a short, personal message</h2>
<p>"Hi [Name], thank you for bringing your [vehicle] to us yesterday. If you have a minute, an honest review helps other people find us: [link]. And if anything was not right, reply here and I will sort it out. [Your name]"</p>
<p>Send one reminder after three or four days, and then stop.</p>

<h2 id="rules">What Google does not allow</h2>
<ul>
<li><strong>Rewards.</strong> No free or discounted goods or services for a review, or for changing or removing one.</li>
<li><strong>Filtering.</strong> Do not send the link only to people who said they were happy, or discourage negative reviews.</li>
<li><strong>Fakes.</strong> No reviews from staff, family or paid sellers.</li>
</ul>
<p>Reviews that break the rules can be removed, and your profile can be restricted.</p>

<h2 id="reply">Step 4: reply to all of them</h2>
<p><strong>Good review:</strong> "Thank you, [Name]! Glad the AC is cooling well again. See you at the next service."</p>
<p><strong>Bad review:</strong> "I am sorry your car was late, [Name]. That is not how we want to work. Please call me on [number] so I can put this right. [Your name], owner."</p>
<p>Reply within a day or two. Do not argue, share private details or advertise an offer. Future customers read the reply more closely than the complaint. If the problem was real, fix its cause, whether it was <a href="/blog/reduce-car-service-turnaround-time">late delivery</a> or a <a href="/blog/reduce-repeat-repairs-in-workshop">repeat repair</a>.</p>

<h2 id="habit">Step 5: make it a habit</h2>
<p>Asking five customers a day, every day, beats a yearly campaign. Put a QR card at the counter, give one person the job, and note the review count every Monday.</p>

<h2 id="qelvix">How to use Qelvix for this</h2>
<p>After a job is delivered, Qelvix can send a feedback request on WhatsApp that the customer answers with one tap. If the answer is "okay", it asks a follow-up question, and unhappy customers are flagged so you can call them. Use it to learn and to fix problems. Then share your Google link with <strong>every</strong> customer, whatever they answered, to stay within Google's rules.</p>
<p>Customers who followed their job on a <a href="/blog/how-to-use-live-service-status-link">live status link</a> already know your messages, so they are more likely to read this one.</p>
`,
    faqs: [
      { q: 'Can I give a discount for a Google review?', a: 'No. Google prohibits offering free or discounted goods or services in exchange for reviews. You can ask, remind once and say thank you.' },
      { q: 'Can I delete a bad Google review?', a: 'You cannot delete it yourself. You can report a review that breaks Google\'s policies. For a genuine complaint, reply politely, fix the problem, and the customer may choose to update it.' },
    ],
  },
  {
    slug: 'business-reports-to-check-every-week', short: 'Weekly business reports', tag: 'How to use', date: D,
    title: '7 Business Reports to Check Every Week and How to Act on Them',
    seoTitle: '7 Business Reports to Check Every Week | Qelvix',
    description: 'The seven numbers a small business owner should check each week: sales, dues, average bill, turnaround, stock, staff and cash, and what to do when one moves.',
    excerpt: 'Twenty minutes every Monday: seven numbers, what each one tells you, and what to do when it moves.',
    keywords: 'weekly business report, business reports for small business, mis report for small business, kpi for service business, owner dashboard',
    cta: { label: 'See reports and dashboards', href: '/modules/reports' },
    asideTitle: 'Your numbers, already added up',
    asideText: 'Revenue, outstanding, turnaround and technician productivity from the work you already record. Try Qelvix free for 30 days.',
    related: ['how-to-collect-overdue-payments', 'reduce-car-service-turnaround-time', 'stop-billing-leakage'],
    answer: 'Check seven numbers every week: total sales, money owed to you, average bill value, turnaround time or no-shows, low and slow stock, staff output with attendance, and cash in hand against bills to pay. Compare each with the last four weeks, not with a guess. Pick one number that moved the wrong way and give one person one action for the week.',
    body: `
<p>Many owners look at the bank balance and call it a review. The balance tells you what already happened. These seven numbers show what is about to happen.</p>

<h2 id="seven">The seven numbers</h2>
<div class="table-wrap"><table>
<thead><tr><th>Number</th><th>What it tells you</th><th>If it goes the wrong way</th></tr></thead>
<tbody>
<tr><td>1. Total sales</td><td>Is demand rising or falling?</td><td>Check whether visits fell or bills got smaller</td></tr>
<tr><td>2. Outstanding dues</td><td>Sales you have not been paid for</td><td><a href="/blog/how-to-collect-overdue-payments">Start a collection routine</a></td></tr>
<tr><td>3. Average bill (sales ÷ bills)</td><td>Are you selling the full service?</td><td>Look for <a href="/blog/stop-billing-leakage">unbilled work</a> and discounts</td></tr>
<tr><td>4. Turnaround or no-shows</td><td>Is your capacity being wasted?</td><td>Fix <a href="/blog/reduce-car-service-turnaround-time">delays</a> or <a href="/blog/reduce-appointment-no-shows">missed appointments</a></td></tr>
<tr><td>5. Low stock and slow stock</td><td>Lost sales and locked cash</td><td>Reorder fast items, <a href="/blog/how-to-clear-dead-stock">clear dead ones</a></td></tr>
<tr><td>6. Output and attendance per person</td><td>Who needs help, training or a fairer load?</td><td>Talk before you judge. Check job difficulty first</td></tr>
<tr><td>7. Cash in hand against dues in 14 days</td><td>Can you pay salaries, rent and vendors?</td><td>Collect faster, delay non-urgent buying</td></tr>
</tbody></table></div>

<h2 id="how">How to run the 20-minute review</h2>
<ol>
<li><strong>Same time every week.</strong> Monday morning works for most, before the rush.</li>
<li><strong>Write seven numbers in one row.</strong> Add a row each week, so you see a trend.</li>
<li><strong>Compare with the average of the last four weeks.</strong> One odd week means little. Three in a row mean something.</li>
<li><strong>Ask why once or twice.</strong> Sales fell because bills fell. Bills fell because the bridal season ended.</li>
<li><strong>Choose one action, one person, one date.</strong></li>
</ol>

<h2 id="example">Reading an example</h2>
<div class="table-wrap"><table>
<thead><tr><th></th><th>4-week average</th><th>This week</th></tr></thead>
<tbody>
<tr><td>Sales</td><td>₹2,40,000</td><td>₹2,52,000</td></tr>
<tr><td>Bills</td><td>120</td><td>140</td></tr>
<tr><td>Average bill</td><td>₹2,000</td><td>₹1,800</td></tr>
<tr><td>Outstanding</td><td>₹85,000</td><td>₹1,30,000</td></tr>
</tbody></table></div>
<p>Sales are up 5%, so it looks like a good week. But the average bill fell 10%, and dues rose by ₹45,000. The team was busier, earned less per customer, and sold more on credit. This week's action is to call the ten largest dues, not to celebrate.</p>

<h2 id="monthly">Leave these for the month end</h2>
<p>Profit, GST, payroll cost and the trial balance need a full month to make sense. Review them with your accountant. If the trial balance is new to you, one check is enough to begin with: total debits must equal total credits. If your figures come from a drawer and a notebook, get the <a href="/blog/daily-cash-closing-mismatch">daily cash closing</a> right first.</p>

<h2 id="qelvix">How to use Qelvix for this</h2>
<p>The reports show total revenue, outstanding payments and average turnaround, along with jobs completed and revenue per technician. They come from job cards, invoices and payroll, so nobody has to prepare them. Low-stock alerts cover the reorder half of number five, and attendance is in the same system. Open them on your phone, copy the seven numbers into one row, and decide on one action.</p>
<p>The numbers are only as good as the entries. If you have just switched, give it two full weeks after <a href="/blog/move-from-excel-to-erp">moving from Excel</a> before drawing conclusions.</p>
`,
    faqs: [
      { q: 'What is an MIS report for a small business?', a: 'MIS stands for management information system. For a small business it simply means a regular summary of key numbers, such as sales, dues, stock and staff output, that helps the owner decide what to do.' },
      { q: 'Daily, weekly or monthly: how often should I check reports?', a: 'Check cash and unbilled jobs daily, the seven numbers weekly, and profit, tax and payroll monthly.' },
    ],
  },
];
