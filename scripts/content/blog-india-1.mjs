// India-wide guides (topic plan of 2026-12-10), part 1. National keywords only: city and state intent stays on the
// landing pages. Slugs are chosen so posts do not compete with the landing pages of the same name
// (erp-for-small-business, gst-billing-software, inventory-management-software, restaurant-billing-software).
// Tax and labour rules are general guidance with a "check with your CA" line; no Qelvix prices.

const D = '2026-12-10';
const CA = '<p class="note">This is general guidance, not tax or legal advice. Rules change, so confirm the details for your business with your CA.</p>';

export const indiaPosts1 = [
  {
    slug: 'what-is-erp-for-small-business', short: 'What is ERP?', tag: 'Small business', date: D,
    title: 'What Is ERP? A Plain Guide for Small Businesses in India',
    seoTitle: 'What Is ERP? A Guide for Small Businesses in India | Qelvix',
    description: 'What ERP software means for a 5 to 50 person business in India: the modules, what it replaces, GST and payroll compliance, and how to try one safely.',
    excerpt: 'What ERP means for a small business, which modules you actually need, and how to know you are ready for one.',
    keywords: 'what is erp, erp for small business india, erp software meaning, erp modules, small business software india',
    cta: { label: 'See ERP for small business', href: '/erp-for-small-business' },
    asideTitle: 'ERP sized for a small business',
    asideText: 'Qelvix lets you switch on only the modules you need, on your phone or computer. Try it free for 30 days.',
    answer: "ERP (enterprise resource planning) is one system that runs the main parts of a business together: billing, stock, purchasing, staff and payroll, customers and accounts. For a small business in India it replaces separate billing apps, Excel sheets and registers, so a bill, the stock it uses and the accounts it posts to are updated in one step.",
    body: `
<p>Many owners hear "ERP" and think of large factories with an IT team. That picture is out of date. Cloud ERP is now built for shops, workshops, clinics, salons and restaurants with a handful of staff. This guide explains what it is, what it replaces and how to tell if you are ready.</p>

<h2 id="meaning">What ERP means in plain words</h2>
<p>Every business runs on the same few flows: you sell, you buy, you keep stock, you pay people and you keep accounts. In most small businesses each flow lives in a different place. ERP puts them in one system that shares one set of data. When you make a bill, the stock goes down, the customer's balance goes up and the sale reaches your accounts without anyone typing it again.</p>

<h2 id="modules">The modules a small business actually uses</h2>
<div class="table-wrap"><table>
<thead><tr><th>Module</th><th>What it does</th><th>Who needs it first</th></tr></thead>
<tbody>
<tr><td>Billing and GST</td><td>GST invoices, e-invoice (IRN), e-way bills, payment status</td><td>Every business</td></tr>
<tr><td>Inventory</td><td>Stock levels, reorder alerts, barcodes</td><td>Retail, garages, clinics with a pharmacy</td></tr>
<tr><td>Purchasing</td><td>Purchase orders, vendor bills, what you owe</td><td>Anyone who buys stock</td></tr>
<tr><td>Customers</td><td>History, reminders, WhatsApp updates</td><td>Service businesses</td></tr>
<tr><td>Payroll and HR</td><td>Attendance, leave, salary, PF and ESI</td><td>Businesses with 5 or more staff</td></tr>
<tr><td>Accounting</td><td>Ledger, receivables, payables, reports</td><td>Every business, often with the CA</td></tr>
</tbody></table></div>
<p>Industry setups add their own screens, such as job cards for garages, appointments for clinics and salons, and an order system for restaurants.</p>

<h2 id="replaces">What it replaces</h2>
<ul>
<li>A billing app that does not know your stock.</li>
<li>Excel sheets for stock, salary and pending payments.</li>
<li>A paper attendance register and manual salary sums.</li>
<li>Sending your CA a pile of bills at the end of the month.</li>
</ul>

<h2 id="ready">Signs you are ready for ERP</h2>
<ul>
<li>You cannot say today's sales, stock value or pending payments without calling someone.</li>
<li>Stock runs out, or expires, without warning.</li>
<li>Salary day takes hours and still has arguments.</li>
<li>You have opened, or plan to open, a second branch.</li>
<li>GST filing depends on fixing mistakes in last month's bills.</li>
</ul>
<p>If two or more of these are true, a connected system will save you time every week. Read <a href="/blog/excel-vs-business-software">Excel vs business software</a> for a quick self-check.</p>

<h2 id="cost">How ERP is priced now</h2>
<p>Older ERP was sold as a large one-time licence plus installation. Cloud ERP for small businesses is usually a monthly subscription. With Qelvix you pay for the modules you choose after a 30-day free trial, and pricing is quoted for your business rather than published as a list.</p>

<h2 id="choose">How to choose one</h2>
<ol>
<li>List the three flows that cost you the most time today.</li>
<li>Check the system has a setup for your industry, not just generic billing.</li>
<li>Confirm GST invoicing, e-invoice and e-way bill support, and PF and ESI in payroll.</li>
<li>Make sure it works on a phone, because owners and staff are rarely at a desk.</li>
<li>Run a real trial with your own data. Use our <a href="/blog/business-software-free-trial-checklist">30-day trial checklist</a>.</li>
</ol>
<p>Compare the options in <a href="/blog/erp-vs-accounting-software">ERP vs accounting software</a> and <a href="/blog/cloud-erp-vs-on-premise">cloud vs on-premise ERP</a>, or see how <a href="/erp-for-small-business">Qelvix ERP for small business</a> is set up.</p>
`,
    faqs: [
      { q: 'Is ERP only for big companies?', a: 'No. Cloud ERP is built for small businesses too. You switch on only the modules you need and pay monthly instead of buying a large licence.' },
      { q: 'What is the difference between ERP and billing software?', a: 'Billing software makes invoices. ERP also connects those invoices to stock, purchasing, staff, payroll and accounts, so data is entered once.' },
      { q: 'How long does it take to start using ERP?', a: 'For a small business, a few days to a couple of weeks. Start with billing and stock, then add payroll and accounts.' },
    ],
  },
  {
    slug: 'car-wash-management-software', short: 'Car wash software guide', tag: 'Car wash', date: D,
    title: 'Car Wash Management Software: A Complete Guide for India',
    seoTitle: 'Car Wash Management Software: Complete Guide | Qelvix',
    description: 'What car wash management software should do for an Indian car wash or detailing studio: bays, queues, packages, staff, stock, GST billing and reminders.',
    excerpt: 'Bays, queues, packages, staff, chemicals and GST bills: what car wash software should handle and how to choose it.',
    keywords: 'car wash management software, car wash software india, car wash billing software, car wash pos, detailing studio software',
    cta: { label: 'See car wash software', href: '/industries/car-wash' },
    asideTitle: 'Built for wash bays',
    asideText: 'Qelvix gives every vehicle a job card, runs your wash bays and sends customers live status. Try it free for 30 days.',
    answer: 'Car wash management software records every vehicle as it arrives, assigns it to a bay and staff member, tracks packages and memberships against the registration number, sends the customer status updates, makes the GST bill and shows daily washes, revenue and staff output. It replaces the token book, paper punch cards and end-of-day sums.',
    body: `
<p>Most car washes in India still run on a token book and a cash drawer. That works with one bay. With three bays, a detailing corner and monthly members, it breaks down. Here is what software should do, step by step through the day.</p>

<h2 id="arrival">Vehicle arrival and queue</h2>
<ul>
<li>Enter the registration number once; returning customers and their packages appear instantly.</li>
<li>Pick the service (basic wash, foam wash, interior, polish, coating) and see the time it needs.</li>
<li>See which bays are free and how long the queue is, so you can quote a real waiting time.</li>
</ul>

<h2 id="bays">Bays and staff</h2>
<p>Each vehicle gets a job card linked to a bay and the staff who worked on it. At the end of the day you know washes per bay and per person, which helps with incentives and planning shifts around peak hours.</p>

<h2 id="packages">Packages, memberships and loyalty</h2>
<p>Monthly plans and prepaid wash cards are the best way to make income predictable, but only if they are tracked properly. Record each plan against the vehicle number so the balance updates with every visit. See <a href="/blog/car-wash-membership-and-loyalty-ideas">car wash membership and loyalty ideas</a>.</p>

<h2 id="updates">Customer updates</h2>
<p>A live status link and a WhatsApp message when the car is ready stop customers from crowding the counter. A reminder two or three weeks later brings them back. WhatsApp messages are charged by Meta, and with Qelvix you pay those charges directly to Meta.</p>

<h2 id="stock">Chemicals and consumables</h2>
<p>Shampoo, wax, microfibre cloths and coating kits are real costs. Track stock and set reorder levels so a busy Sunday does not run out of foam. Our guide to <a href="/blog/inventory-management-techniques">inventory management techniques</a> covers reorder levels.</p>

<h2 id="billing">GST billing and payments</h2>
<p>Car wash and detailing services attract GST. The bill should come from the job card, show GST correctly, record cash, UPI or card, and post to your accounts. Fleet and corporate customers may need monthly bills.</p>

<h2 id="reports">Reports to check daily</h2>
<div class="table-wrap"><table>
<thead><tr><th>Report</th><th>What it tells you</th></tr></thead>
<tbody>
<tr><td>Washes by service</td><td>Which services sell and which to promote</td></tr>
<tr><td>Revenue by bay and staff</td><td>Where capacity is used well</td></tr>
<tr><td>Active members and visits</td><td>Whether plans are being used or wasted</td></tr>
<tr><td>Customers not seen in 30 days</td><td>Who to remind this week</td></tr>
</tbody></table></div>

<h2 id="choose">Choosing car wash software</h2>
<ul>
<li>It should work on a phone at the gate, not only on a desktop.</li>
<li>Packages must be tied to the vehicle number, not a paper card.</li>
<li>Staff, attendance and payroll should be in the same system.</li>
<li>Try it on a busy weekend during the free trial before deciding.</li>
</ul>
<p>Starting out? Read <a href="/blog/how-to-start-a-car-wash-business-in-india">how to start a car wash business in India</a>. For detailing, see <a href="/car-detailing-software">car detailing software</a>.</p>
`,
    faqs: [
      { q: 'Do small car washes need software?', a: 'If you run more than one bay or sell packages, yes. Software stops lost punch cards, wrong bills and guesswork about staff output.' },
      { q: 'Can car wash software send WhatsApp updates?', a: 'Qelvix sends WhatsApp updates and a live status link. Meta charges for WhatsApp Business messages, and you pay Meta directly.' },
    ],
  },
  {
    slug: 'how-to-choose-gst-billing-software', short: 'Choose GST billing software', tag: 'Billing and GST', date: D,
    title: 'How to Choose GST Billing Software: A 12-Point Checklist',
    seoTitle: 'How to Choose GST Billing Software: 12 Checks | Qelvix',
    description: 'A 12-point checklist for choosing GST billing software in India: e-invoice, e-way bill, HSN, credit notes, mobile billing, stock, WhatsApp and reports.',
    excerpt: 'Twelve things to check before you pick GST billing software, from e-invoice and e-way bills to stock, mobile billing and reports.',
    keywords: 'gst billing software, how to choose gst billing software, best gst billing software india, billing software for small business',
    cta: { label: 'See GST billing software', href: '/gst-billing-software' },
    asideTitle: 'GST billing, connected',
    asideText: 'Qelvix makes GST invoices with e-invoice (IRN) and e-way bill support, linked to stock and accounts. Try it free for 30 days.',
    answer: 'Good GST billing software makes correct tax invoices with GSTIN, HSN or SAC codes and the right CGST, SGST or IGST split, supports e-invoice (IRN) and e-way bills when you need them, handles credit notes, works on a phone, updates stock and accounts from each bill, and gives your CA clean reports for GST returns.',
    body: `
<p>There are dozens of GST billing apps in India. Most make a bill. Fewer keep you compliant as you grow, or connect billing to the rest of the business. Use this checklist when you compare them.</p>

<h2 id="tax">Tax correctness (points 1 to 4)</h2>
<ol>
<li><strong>Correct tax split.</strong> CGST and SGST for sales within your state, IGST for sales to another state, decided by place of supply.</li>
<li><strong>HSN and SAC codes</strong> saved on each item or service, with the right number of digits for your turnover.</li>
<li><strong>Unique invoice numbering</strong> per financial year, with separate series if you have branches.</li>
<li><strong>Credit and debit notes</strong> linked to the original invoice, for returns and price changes.</li>
</ol>

<h2 id="compliance">Compliance as you grow (points 5 and 6)</h2>
<ol start="5">
<li><strong>E-invoice (IRN).</strong> Required for B2B invoices once your aggregate turnover crosses ₹5 crore in any year since 2017-18. Taxpayers above ₹10 crore must also report invoices within 30 days. Read <a href="/blog/e-invoicing-for-small-business">e-invoicing for small business</a>.</li>
<li><strong>E-way bill</strong> from the same invoice when you move goods above the limit. See <a href="/blog/e-way-bill-rules">e-way bill rules</a>.</li>
</ol>

<h2 id="daily">Daily use (points 7 to 9)</h2>
<ol start="7">
<li><strong>Mobile billing</strong> so you can bill from the counter, the shop floor or a site visit.</li>
<li><strong>Sharing on WhatsApp</strong> as a PDF, so customers get the bill instantly.</li>
<li><strong>Payment status</strong> on each bill: paid, part paid or unpaid, with reminders for dues.</li>
</ol>

<h2 id="connected">Connected to the business (points 10 to 12)</h2>
<ol start="10">
<li><strong>Stock updates</strong> from every bill, with barcode support for retail.</li>
<li><strong>Accounts</strong> updated automatically, so your CA gets a ledger, not a pile of PDFs.</li>
<li><strong>Reports for returns</strong>: sales by tax rate, B2B and B2C, HSN summary.</li>
</ol>

<h2 id="questions">Questions to ask the vendor</h2>
<ul>
<li>Can I try it free with my own items and customers?</li>
<li>Who helps me set it up and import my data?</li>
<li>Does it have a setup for my type of business?</li>
<li>How is it priced after the trial, and can I add modules later?</li>
</ul>
<p>Common errors to avoid are in <a href="/blog/gst-invoice-mistakes">GST invoice mistakes</a>, and the full field list is in our <a href="/blog/gst-invoice-format">GST invoice format guide</a>.</p>
${CA}
`,
    faqs: [
      { q: 'Is free GST billing software enough?', a: 'For a very small business it can be a start. Once you need e-invoice, stock, payroll or more than one user, a connected system saves more time than it costs.' },
      { q: 'Does Qelvix support e-invoice and e-way bill?', a: 'Yes. Qelvix makes GST invoices and supports e-invoicing (IRN) and e-way bills.' },
    ],
  },
  {
    slug: 'gst-invoice-format', short: 'GST invoice format', tag: 'Billing and GST', date: D,
    title: 'GST Invoice Format: Every Mandatory Field, With a Template',
    seoTitle: 'GST Invoice Format: Mandatory Fields & Template | Qelvix',
    description: 'The GST invoice format in India: every mandatory field under Rule 46, B2B vs B2C, HSN digits, bill of supply, and a copy-ready invoice layout.',
    excerpt: 'Every field a GST tax invoice must show, the B2B and B2C differences, and a simple layout you can copy.',
    keywords: 'gst invoice format, gst invoice template, tax invoice format, gst bill format, mandatory fields in gst invoice',
    cta: { label: 'See invoicing in Qelvix', href: '/modules/invoices' },
    answer: "A GST tax invoice must show the supplier's name, address and GSTIN; a unique serial number for the financial year; the date; the buyer's name and address (and GSTIN if registered); HSN or SAC code; description, quantity and unit; taxable value; tax rate and amount for CGST, SGST, IGST or cess; place of supply with state; whether reverse charge applies; and a signature or digital signature.",
    body: `
<p>A wrong or incomplete invoice can cost your customer their input tax credit, and that costs you the customer. Here is the format, field by field. For workshop-specific bills, see the <a href="/blog/garage-gst-invoice-format">garage GST invoice format</a>.</p>

<h2 id="fields">Mandatory fields</h2>
<div class="table-wrap"><table>
<thead><tr><th>Section</th><th>Field</th></tr></thead>
<tbody>
<tr><td>Supplier</td><td>Name, address, GSTIN</td></tr>
<tr><td>Invoice</td><td>Serial number (up to 16 characters, unique for the financial year), date</td></tr>
<tr><td>Buyer</td><td>Name, address, GSTIN if registered; delivery address if different</td></tr>
<tr><td>Place of supply</td><td>State name and code, needed for inter-state supplies</td></tr>
<tr><td>Items</td><td>Description, HSN or SAC, quantity, unit</td></tr>
<tr><td>Values</td><td>Total value, discount, taxable value</td></tr>
<tr><td>Tax</td><td>Rate and amount of CGST and SGST (or UTGST), or IGST, and cess if any</td></tr>
<tr><td>Other</td><td>Whether tax is payable on reverse charge; signature or digital signature</td></tr>
</tbody></table></div>

<h2 id="hsn">How many HSN digits</h2>
<p>Businesses with aggregate turnover up to ₹5 crore must show at least 4 digits on B2B invoices. Above ₹5 crore, 6 digits are required on all invoices. Services use SAC codes.</p>

<h2 id="b2b-b2c">B2B and B2C differences</h2>
<ul>
<li><strong>B2B:</strong> the buyer's GSTIN is required, and e-invoice (IRN and QR code) applies once your turnover crosses ₹5 crore.</li>
<li><strong>B2C:</strong> the buyer's GSTIN is not needed. For an inter-state B2C sale above ₹50,000, also show the buyer's name and address.</li>
</ul>

<h2 id="other-documents">Bill of supply, credit notes and receipts</h2>
<ul>
<li><strong>Bill of supply</strong> for exempt goods or services, or if you are under the composition scheme. It shows no tax.</li>
<li><strong>Credit note</strong> for returns or a lower price, linked to the original invoice.</li>
<li><strong>Receipt voucher</strong> for advance payments.</li>
</ul>

<h2 id="template">A simple layout to copy</h2>
<div class="table-wrap"><table>
<thead><tr><th>Top left</th><th>Top right</th></tr></thead>
<tbody>
<tr><td>Your business name, address, GSTIN, phone</td><td>TAX INVOICE, invoice number, date, place of supply</td></tr>
<tr><td>Bill to: name, address, GSTIN</td><td>Ship to: address if different</td></tr>
</tbody></table></div>
<div class="table-wrap"><table>
<thead><tr><th>#</th><th>Item</th><th>HSN/SAC</th><th>Qty</th><th>Rate</th><th>Taxable value</th><th>GST %</th><th>CGST</th><th>SGST / IGST</th><th>Total</th></tr></thead>
<tbody>
<tr><td>1</td><td>Item description</td><td>0000</td><td>1</td><td>0.00</td><td>0.00</td><td>18</td><td>0.00</td><td>0.00</td><td>0.00</td></tr>
</tbody></table></div>
<p>Below the items: total in figures and words, reverse charge (Yes or No), bank or UPI details, terms, and a signature.</p>

<h2 id="software">When a template stops being enough</h2>
<p>A spreadsheet template is fine for a few bills a month. Once you need e-invoices, credit notes linked to bills, stock updates and clean GST reports, billing software is safer. <a href="/modules/invoices">Qelvix invoicing</a> fills these fields for you and supports e-invoice and e-way bills. See the <a href="/blog/how-to-choose-gst-billing-software">GST billing software checklist</a>.</p>
${CA}
`,
    faqs: [
      { q: 'Is a signature mandatory on a GST invoice?', a: 'A signature or digital signature of the supplier or an authorised person is required. E-invoices with an IRN are validated electronically.' },
      { q: 'Can I make a GST invoice in Excel?', a: 'Yes, if it has every mandatory field and unique numbering. It becomes hard to manage once you need e-invoices, credit notes and GST reports.' },
    ],
  },
  {
    slug: 'gst-invoice-mistakes', short: 'GST invoice mistakes', tag: 'Billing and GST', date: D,
    title: '9 GST Invoice Mistakes That Cost Small Businesses Money',
    seoTitle: '9 GST Invoice Mistakes Small Businesses Make | Qelvix',
    description: 'Nine common GST invoice mistakes in India, from wrong place of supply and IGST to missing HSN, broken numbering and late credit notes, and how to avoid them.',
    excerpt: 'Wrong tax type, missing HSN, broken numbering and late credit notes: the errors that cause notices and lost customers.',
    keywords: 'gst invoice mistakes, gst billing errors, wrong igst cgst, gst invoice errors small business',
    cta: { label: 'See GST billing software', href: '/gst-billing-software' },
    answer: 'The most common GST invoice mistakes are charging CGST and SGST instead of IGST (or the reverse), the wrong place of supply, a missing or wrong buyer GSTIN, missing HSN codes, gaps or repeats in invoice numbers, wrong tax rates after rate changes, late credit notes, not generating an IRN when e-invoice applies, and manual totals that do not add up.',
    body: `
<p>Small invoice errors cause big problems: your customer loses input tax credit, returns do not match, and fixing them eats your CA's time. These are the nine we see most.</p>

<h2 id="tax-type">1. CGST and SGST instead of IGST</h2>
<p>If the place of supply is in another state, the tax is IGST. Charging CGST and SGST means the buyer cannot claim credit, and you may have to pay again and claim a refund.</p>

<h2 id="place-of-supply">2. Wrong place of supply</h2>
<p>For goods it is usually where delivery ends. For services it is usually the buyer's registered location. Getting it wrong leads straight to mistake 1.</p>

<h2 id="gstin">3. Missing or wrong buyer GSTIN</h2>
<p>A typo means the sale shows against the wrong business in GSTR-1 and the buyer's credit disappears. Save GSTINs on customer records instead of typing them each time.</p>

<h2 id="hsn">4. Missing HSN or SAC codes</h2>
<p>HSN codes are required and summarised in your returns. Store them on each item once.</p>

<h2 id="numbering">5. Gaps or repeats in invoice numbers</h2>
<p>Numbers must be unique for the financial year. Manual numbering across two counters or branches is the usual cause.</p>

<h2 id="rates">6. Old tax rates after a rate change</h2>
<p>GST rates were reorganised in September 2025, and many goods and services moved to new slabs. Check that every item carries the current rate.</p>

<h2 id="credit-notes">7. Late or unlinked credit notes</h2>
<p>A credit note must refer to the original invoice and be declared before the deadline (30 November after the end of the financial year, or the annual return if earlier). Our <a href="/blog/gst-credit-note-for-sales-returns">GST credit note guide</a> has the steps and an example.</p>

<h2 id="irn">8. No IRN when e-invoice applies</h2>
<p>Once your turnover crosses ₹5 crore, a B2B invoice without an IRN is not a valid tax invoice. See <a href="/blog/e-invoicing-for-small-business">e-invoicing for small business</a>.</p>

<h2 id="totals">9. Totals worked out by hand</h2>
<p>Rounding, discounts and tax added by hand rarely match. Let the software calculate them.</p>

<h2 id="prevent">How to stop these mistakes</h2>
<ul>
<li>Save GSTIN, state and HSN codes once, on customer and item records.</li>
<li>Let the software pick CGST and SGST or IGST from the place of supply.</li>
<li>Use one numbering series per branch, generated automatically.</li>
<li>Reconcile sales with your CA every month, not at year end.</li>
</ul>
<p>Check the full <a href="/blog/gst-invoice-format">GST invoice format</a>, or see <a href="/gst-billing-software">Qelvix GST billing software</a>.</p>
${CA}
`,
    faqs: [
      { q: 'Can I edit a GST invoice after issuing it?', a: 'Do not edit an issued invoice. Issue a credit or debit note against it. An e-invoice can only be cancelled within 24 hours on the IRP.' },
      { q: 'What happens if I charge the wrong GST type?', a: 'Usually you pay the correct tax and claim a refund of the wrong one. Your buyer may lose credit until it is fixed.' },
    ],
  },
  {
    slug: 'excel-vs-business-software', short: 'Excel vs business software', tag: "Buyer's guide", date: D,
    title: 'Excel vs Business Software: When Should You Switch?',
    seoTitle: 'Excel vs Business Software: When to Switch | Qelvix',
    description: 'Excel is free and familiar, but it costs small businesses in errors, lost time and GST risk. A self-check to know when to move to business software.',
    excerpt: 'What Excel does well, where it quietly costs you, and a ten-question self-check to decide when to switch.',
    keywords: 'excel vs erp, excel vs billing software, replace excel with software, small business software vs spreadsheet',
    cta: { label: 'See ERP for small business', href: '/erp-for-small-business' },
    answer: 'Excel is fine for one person tracking a few things. Switch to business software when more than one person edits the same sheets, you need GST invoices with e-invoice or e-way bills, stock or dues go wrong without anyone noticing, salary takes hours, or you open a second branch.',
    body: `
<p>Most small businesses in India run on Excel, WhatsApp and a notebook. That is not a mistake. Excel is free and everyone knows it. But it has hidden costs that grow with the business.</p>

<h2 id="good">What Excel does well</h2>
<ul>
<li>Quick lists and one-off calculations.</li>
<li>Planning and what-if numbers.</li>
<li>Reports from data exported out of another system.</li>
</ul>

<h2 id="costs">Where Excel quietly costs you</h2>
<div class="table-wrap"><table>
<thead><tr><th>Problem</th><th>What it looks like</th></tr></thead>
<tbody>
<tr><td>Versions</td><td>"Stock final", "stock final 2" and "stock new" on three phones</td></tr>
<tr><td>Errors</td><td>A formula dragged one row short, a sale typed twice</td></tr>
<tr><td>No control</td><td>Anyone can change last month's numbers, and no one knows who did</td></tr>
<tr><td>Double entry</td><td>The bill, the stock sheet and the accounts are typed separately</td></tr>
<tr><td>Compliance</td><td>No e-invoice or e-way bill, GST reports built by hand</td></tr>
<tr><td>Dependence</td><td>Only one person understands the sheet</td></tr>
</tbody></table></div>

<h2 id="self-check">Ten-question self-check</h2>
<p>Answer yes or no:</p>
<ol>
<li>Do two or more people edit the same sheet?</li>
<li>Have you lost a sale because stock was wrong?</li>
<li>Do you type the same bill into more than one place?</li>
<li>Do you need e-invoices or e-way bills?</li>
<li>Does salary take more than two hours a month?</li>
<li>Do you chase payments without a clear list of dues?</li>
<li>Do you need to see numbers when you are away from the shop?</li>
<li>Do you have, or plan, a second branch?</li>
<li>Does your CA ask for the same data every month?</li>
<li>Would the business stop if one person left?</li>
</ol>
<p>Three or more yes answers mean Excel is costing you more than it saves.</p>

<h2 id="switch">How to switch without chaos</h2>
<ol>
<li>Start with billing and stock, the two that change every day.</li>
<li>Import your item list and customers from your existing sheets.</li>
<li>Run both for two weeks, then stop the sheet.</li>
<li>Add payroll and accounts in the next month.</li>
</ol>
<p>Qelvix sets this up with you during a 30-day free trial and helps load your data. Follow the steps to <a href="/blog/move-from-excel-to-erp">move your data from Excel to an ERP</a>, use the <a href="/blog/business-software-free-trial-checklist">trial checklist</a> and read <a href="/blog/what-is-erp-for-small-business">what ERP means for a small business</a>.</p>
`,
    faqs: [
      { q: 'Can I export data back to Excel from business software?', a: 'Most business software, including Qelvix, lets you see reports and export data, so you can still use Excel for analysis.' },
      { q: 'Is business software expensive compared to Excel?', a: 'Excel is free, but the hours spent on double entry and fixing errors are not. Qelvix is priced monthly for the modules you choose, after a free trial.' },
    ],
  },
  {
    slug: 'business-software-free-trial-checklist', short: '30-day trial checklist', tag: "Buyer's guide", date: D,
    title: 'Free Trial Checklist: Test Business Software in 30 Days',
    seoTitle: 'Business Software Free Trial Checklist (30 Days) | Qelvix',
    description: 'A week-by-week plan to test ERP or billing software during a 30-day free trial, so you decide with real data instead of a sales demo.',
    excerpt: 'A week-by-week plan to get a real answer from a 30-day software trial, using your own items, customers and staff.',
    keywords: 'erp free trial, billing software free trial, software trial checklist, how to evaluate erp software',
    cta: { label: 'Start the free trial', href: '/free-trial' },
    asideTitle: '30 days, set up with you',
    asideText: 'We set up Qelvix for your business and help load your data. No card needed.',
    answer: 'To get a real answer from a 30-day software trial, use week 1 to set up your company, items and customers, week 2 to run real billing and stock, week 3 to add staff, attendance and payroll, and week 4 to check reports with your CA and decide. Test on your busiest days, with the staff who will use it.',
    body: `
<p>Most trials fail because the owner logs in once, clicks around and gets busy. Thirty days is plenty if you follow a plan. Print this and tick it off.</p>

<h2 id="before">Before you start</h2>
<ul>
<li>Write down the three problems you want solved, such as stock errors, slow billing or salary disputes.</li>
<li>Pick one person on your team to own the trial with you.</li>
<li>Collect your item list, customer list and staff list in Excel.</li>
</ul>

<h2 id="week-1">Week 1: set up</h2>
<ul>
<li>Company details, GSTIN, branches and invoice numbering.</li>
<li>Import items with HSN codes and tax rates, and opening stock.</li>
<li>Import customers and vendors.</li>
<li>Add users and decide who can see what.</li>
</ul>

<h2 id="week-2">Week 2: run the counter</h2>
<ul>
<li>Make every real bill in the new system, including on your busiest day.</li>
<li>Try a return, a credit note, a part payment and a B2B invoice.</li>
<li>Check stock after a day's sales against a physical count of ten items.</li>
<li>Send a bill and an update on WhatsApp.</li>
</ul>

<h2 id="week-3">Week 3: staff and buying</h2>
<ul>
<li>Record attendance daily and apply leave.</li>
<li>Raise a purchase order and receive stock against it.</li>
<li>Do a trial payroll run and compare it with last month's salary sheet, including PF and ESI.</li>
</ul>

<h2 id="week-4">Week 4: reports and decision</h2>
<ul>
<li>Share sales, GST and ledger reports with your CA and ask if they are usable.</li>
<li>Check the reports you want every morning on your phone.</li>
<li>Ask your staff what slows them down.</li>
<li>Get a quote for the modules you will keep.</li>
</ul>

<h2 id="score">Score it</h2>
<div class="table-wrap"><table>
<thead><tr><th>Question</th><th>Yes or no</th></tr></thead>
<tbody>
<tr><td>Did it solve my three problems?</td><td></td></tr>
<tr><td>Did staff use it without being pushed?</td><td></td></tr>
<tr><td>Are GST reports right, according to my CA?</td><td></td></tr>
<tr><td>Can I see my business from my phone?</td><td></td></tr>
<tr><td>Did the vendor answer quickly when I was stuck?</td><td></td></tr>
</tbody></table></div>
<p>Ready? <a href="/free-trial">Start your Qelvix free trial</a>. Still comparing? Read the <a href="/blog/how-to-choose-gst-billing-software">GST billing checklist</a> and <a href="/blog/erp-vs-accounting-software">ERP vs accounting software</a>.</p>
`,
    faqs: [
      { q: 'Do I need a card to start the Qelvix trial?', a: 'No. The Qelvix trial is 30 days with full access and no card. We help set it up and load your data.' },
      { q: 'What happens after the free trial?', a: 'You choose the modules you want to keep and move to a monthly subscription. Pricing is quoted for those modules.' },
    ],
  },
  {
    slug: 'how-to-choose-restaurant-billing-software', short: 'Choose restaurant billing software', tag: 'Restaurants', date: D,
    title: 'How to Choose Restaurant Billing Software in India',
    seoTitle: 'How to Choose Restaurant Billing Software in India | Qelvix',
    description: 'What to check before you choose restaurant billing software in India: order to bill flow, GST at 5%, payments, outlets, staff, reports and the trial.',
    excerpt: 'Order to bill, GST, payments, outlets and staff: a buyer’s guide for cafes, restaurants and chains.',
    keywords: 'restaurant billing software, restaurant billing software india, restaurant pos india, how to choose restaurant software',
    cta: { label: 'See restaurant billing software', href: '/restaurant-billing-software' },
    asideTitle: 'From order to bill',
    asideText: 'Qelvix bills from the order system and connects billing to staff, payroll and accounts. Try it free for 30 days.',
    answer: 'Choose restaurant billing software that creates the bill from the order so nothing is retyped, applies GST correctly (5% without input tax credit for most standalone restaurants), records cash, UPI and card payments, shows sales by outlet, connects to staff and payroll, and works on the devices you already have. Test it during a busy weekend before you decide.',
    body: `
<p>A restaurant counter is the fastest-moving desk in any business. Software that is slow or confusing at 9 pm on a Saturday will be abandoned within a week. Here is what to check.</p>

<h2 id="order-to-bill">Order to bill without retyping</h2>
<p>The order taken at the table or counter should become the bill. Retyping is where wrong bills and missing items come from. Check how dine-in, takeaway and parcel orders are handled.</p>

<h2 id="gst">GST on restaurant bills</h2>
<ul>
<li>Most standalone restaurants charge 5% GST without input tax credit.</li>
<li>Restaurants inside hotels with higher room tariffs may follow different rules.</li>
<li>Orders through food delivery apps: the app collects and pays GST on those orders.</li>
<li>Corporate and catering customers may need B2B invoices, and e-invoices if your turnover is above ₹5 crore.</li>
</ul>

<h2 id="payments">Payments and day close</h2>
<p>Record cash, UPI and card on every bill, allow split payments and track unpaid catering bills. At closing, the day's sales by payment type should be ready without counting slips.</p>

<h2 id="outlets">More than one outlet</h2>
<p>If you have or plan a second outlet, check that each outlet has its own view and that you see all outlets together. Read <a href="/blog/how-to-manage-multiple-restaurant-outlets">how to manage multiple restaurant outlets</a>.</p>

<h2 id="staff">Staff in the same system</h2>
<p>Staff costs are the biggest cost you control after food. Attendance, shifts and payroll in the same system as billing show you staff cost against sales. See <a href="/blog/restaurant-staff-management">restaurant staff management</a>.</p>

<h2 id="hardware">Devices and printers</h2>
<p>Ask which printers and devices work, and test them during the trial. Cloud software that runs on a phone or tablet means you are not tied to one counter PC.</p>

<h2 id="checklist">Quick checklist</h2>
<ul>
<li>Bill made from the order</li>
<li>Correct GST and B2B invoices</li>
<li>Cash, UPI, card and split payments</li>
<li>Sales by outlet and by day</li>
<li>Staff attendance and payroll connected</li>
<li>Works on phone, tablet and computer</li>
<li>A free trial long enough to cover busy weekends</li>
</ul>
<p>See <a href="/restaurant-billing-software">Qelvix restaurant billing</a> and <a href="/industries/restaurant">restaurant management software</a>.</p>
${CA}
`,
    faqs: [
      { q: 'What GST rate applies to restaurant bills?', a: 'Most standalone restaurants charge 5% GST without input tax credit. Confirm your case with your CA, especially if you are inside a hotel or do outdoor catering.' },
      { q: 'Does Qelvix connect to food delivery apps?', a: 'Not as a standard feature today. Talk to us if you need it; integrations can be discussed for your business.' },
    ],
  },
  {
    slug: 'payroll-process-in-india', short: 'Payroll process in India', tag: 'Payroll and HR', date: D,
    title: 'Payroll Process in India: A Step-by-Step Guide for SMBs',
    seoTitle: 'Payroll Process in India: Step-by-Step for SMBs | Qelvix',
    description: 'The monthly payroll process for small businesses in India: attendance, gross pay, PF, ESI, professional tax, TDS, payslips and filings, with an example.',
    excerpt: 'Attendance to payslip in seven steps, with PF, ESI, professional tax and TDS explained for small employers.',
    keywords: 'payroll process in india, how to process payroll, salary calculation india, payroll for small business india, ctc to in hand',
    cta: { label: 'See payroll in Qelvix', href: '/modules/payroll' },
    asideTitle: 'Payroll from attendance',
    asideText: 'Qelvix runs payroll from attendance and leave, handles PF and ESI and gives staff payslips on their phone. Try it free for 30 days.',
    answer: 'The monthly payroll process in India is: close attendance and leave, work out gross pay for days paid, deduct employee PF, ESI, professional tax and TDS where they apply, add the employer PF and ESI contributions, pay net salary, issue payslips, and deposit PF, ESI, professional tax and TDS by their due dates.',
    body: `
<p>For a small business, payroll is usually one evening a month with a calculator and a lot of arguments. A fixed process makes it faster and fair. Read <a href="/blog/pf-and-esi-for-small-business">PF and ESI for small businesses</a> first if you are new to them.</p>

<h2 id="steps">The seven steps</h2>
<ol>
<li><strong>Close attendance and leave</strong> for the month: present days, paid leave, unpaid leave, overtime.</li>
<li><strong>Work out gross pay</strong>: basic, DA, HRA and allowances for paid days, plus overtime, incentives or commission.</li>
<li><strong>Deduct employee contributions</strong>: PF, ESI and professional tax where they apply.</li>
<li><strong>Deduct TDS</strong> on salary if the employee's income is taxable.</li>
<li><strong>Add employer contributions</strong>: PF and ESI (these are a cost to you, not a deduction from the employee).</li>
<li><strong>Pay and issue payslips</strong> by bank transfer, with a payslip for each person.</li>
<li><strong>Deposit and file</strong>: PF and ESI by the 15th of the next month, TDS by the 7th, professional tax as your state requires.</li>
</ol>

<h2 id="rates">Contribution rates at a glance</h2>
<div class="table-wrap"><table>
<thead><tr><th>Item</th><th>Employee</th><th>Employer</th><th>Applies when</th></tr></thead>
<tbody>
<tr><td>PF</td><td>12% of PF wages</td><td>12% (3.67% PF + 8.33% pension, pension on wages up to ₹15,000)</td><td>20 or more employees, or voluntary</td></tr>
<tr><td>ESI</td><td>0.75% of gross</td><td>3.25% of gross</td><td>10 or more employees; staff earning up to ₹21,000 a month</td></tr>
<tr><td>Professional tax</td><td>Up to ₹2,500 a year</td><td>None</td><td>Depends on your state</td></tr>
</tbody></table></div>

<h2 id="labour-codes">The new labour codes</h2>
<p>India's four labour codes took effect on 21 November 2025. Under the wage definition, if allowances are more than half of total pay, the excess is added back to "wages", which can raise PF and gratuity for salary structures with a low basic. Review your structures with your CA.</p>

<h2 id="example">Worked example</h2>
<p>An employee with basic ₹12,000 and allowances ₹6,000 (gross ₹18,000), present all month, in a business covered by PF and ESI:</p>
<ul>
<li>Employee PF: 12% of ₹12,000 = ₹1,440</li>
<li>Employee ESI: 0.75% of ₹18,000 = ₹135</li>
<li>Net pay before professional tax: ₹18,000 − ₹1,440 − ₹135 = ₹16,425</li>
<li>Employer cost: ₹18,000 + PF ₹1,440 + ESI ₹585 = ₹20,025</li>
</ul>

<h2 id="mistakes">Common payroll mistakes</h2>
<ul>
<li>Attendance kept on paper and keyed in from memory.</li>
<li>No written leave policy, so every month is a negotiation.</li>
<li>Late PF or ESI deposits, which attract interest and damages.</li>
<li>No payslips, so staff cannot get loans or prove income.</li>
</ul>
<p>Track attendance properly with our <a href="/blog/staff-attendance-tracking">attendance tracking guide</a>, or let <a href="/modules/payroll">Qelvix payroll</a> calculate pay from attendance with PF and ESI.</p>
${CA}
`,
    faqs: [
      { q: 'What is the difference between CTC and in-hand salary?', a: 'CTC is the total cost to the employer, including employer PF and ESI. In-hand salary is what the employee receives after their own PF, ESI, professional tax and TDS.' },
      { q: 'Is PF mandatory for a business with fewer than 20 employees?', a: 'No, but you can register voluntarily. Once you reach 20 employees, registration is required.' },
    ],
  },
  {
    slug: 'staff-attendance-tracking', short: 'Staff attendance tracking', tag: 'Payroll and HR', date: D,
    title: 'Staff Attendance Tracking for Small Businesses in India',
    seoTitle: 'Staff Attendance Tracking for Small Businesses | Qelvix',
    description: 'How small businesses in India can track staff attendance, shifts, overtime and leave, compare methods from registers to phone check-in, and link it to payroll.',
    excerpt: 'Registers, biometrics or phone check-in: how to track attendance, shifts and leave and turn them into correct salary.',
    keywords: 'staff attendance app, attendance tracking small business, employee attendance system india, shift and leave management',
    cta: { label: 'See payroll and HR', href: '/modules/payroll' },
    answer: 'Small businesses track attendance with a register, a biometric device or phone check-in. Whichever you use, record check-in and check-out daily, plan shifts, apply leave against a written policy, and feed attendance straight into payroll so salary, overtime and deductions come from the same record.',
    body: `
<p>Attendance is where most salary disputes start. "I came that day" is hard to argue with a paper register. A simple, consistent system protects both you and your staff.</p>

<h2 id="methods">Methods compared</h2>
<div class="table-wrap"><table>
<thead><tr><th>Method</th><th>Good</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>Paper register</td><td>Free, simple</td><td>Easy to fill later, hard to total</td></tr>
<tr><td>Biometric device</td><td>Hard to fake</td><td>One location only, data must be exported</td></tr>
<tr><td>Phone check-in</td><td>Works across branches, live view</td><td>Set a location limit so people check in on site</td></tr>
</tbody></table></div>

<h2 id="shifts">Shifts and overtime</h2>
<ul>
<li>Plan shifts around peak hours, not just opening hours.</li>
<li>Agree how overtime is counted and paid before it happens.</li>
<li>Review the roster weekly and share it with staff.</li>
</ul>

<h2 id="leave">Leave policy</h2>
<p>Write down paid leave, sick leave, holidays and what happens to unused leave. Apply it the same way to everyone, and let staff see their balance.</p>

<h2 id="payroll">Link attendance to payroll</h2>
<p>When attendance and payroll are separate, someone retypes numbers every month and errors creep in. Linked systems calculate paid days, overtime and deductions directly. See the <a href="/blog/payroll-process-in-india">payroll process in India</a>.</p>

<h2 id="industries">Tips by business type</h2>
<ul>
<li><strong>Restaurants:</strong> split shifts and late closings; see <a href="/blog/restaurant-staff-management">restaurant staff management</a>.</li>
<li><strong>Salons:</strong> attendance drives commission; see <a href="/blog/salon-staff-commission">salon staff commission</a>.</li>
<li><strong>Garages and car washes:</strong> track output per technician alongside attendance.</li>
</ul>

<h2 id="qelvix">In Qelvix</h2>
<p><a href="/modules/payroll">Qelvix payroll and HR</a> records attendance and leave, supports a check-in geofence per branch so staff check in on site, gives employees self-service on their phone, and runs payroll with PF and ESI.</p>
`,
    faqs: [
      { q: 'Is a biometric device required by law?', a: 'No. The law requires accurate attendance and wage records, not a particular device.' },
      { q: 'Can staff check in from their own phone?', a: 'Yes, with phone check-in. Set a location radius around each branch so check-ins only count on site.' },
    ],
  },
];
