// Problem and solution posts (2026-12-25): each one takes a single everyday problem, explains why it happens, gives
// steps that work with or without software, then says what Qelvix does for it. Only owner-confirmed features: where
// Qelvix does not do something (GSTR-2B matching, for example) the post says so or stays silent. Worked numbers are examples.
// `related` lists the three guides shown at the end of the post (see moreGuides in ../build-site.mjs).

const D = '2026-12-25';

export const problemPosts = [
  {
    slug: 'how-to-collect-overdue-payments', short: 'Collect overdue payments', tag: 'Money and collections', date: D,
    title: 'How to Collect Overdue Payments from Customers Without Losing Them',
    seoTitle: 'How to Collect Overdue Payments from Customers | Qelvix',
    description: 'A step-by-step way to collect overdue payments in India: ageing list, reminder schedule, WhatsApp message templates, credit limits and MSME legal options.',
    excerpt: 'An ageing list, a fixed reminder schedule and polite message templates that bring the money in and keep the customer.',
    keywords: 'how to collect overdue payments, payment reminder message, outstanding payment collection, payment follow up message, msme delayed payment',
    cta: { label: 'See invoicing and payment status', href: '/modules/invoices' },
    asideTitle: 'See who owes you today',
    asideText: 'Every Qelvix invoice is marked paid, partial or unpaid, so your follow-up list is always ready. Try it free for 30 days.',
    related: ['daily-cash-closing-mismatch', 'how-to-write-a-quotation', 'business-reports-to-check-every-week'],
    answer: 'To collect overdue payments, list every unpaid bill by how many days it is late, start with the largest and oldest, and follow a fixed schedule: a polite reminder before the due date, one on the day, a call after a week, and a written notice after 30 days. Offer part payment, stop new credit until the old bill is cleared, and agree terms in writing next time.',
    body: `
<p>Most late payments are not refusals. The bill went to the wrong person, nobody chased it, or the customer pays whoever asks first. A routine fixes all three.</p>

<h2 id="why">Why customers pay late</h2>
<div class="table-wrap"><table>
<thead><tr><th>What you hear</th><th>What is usually wrong</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>"I never got the bill"</td><td>Sent on paper, or to the driver and not the owner</td><td>Send a PDF to the person who pays, on the day of the job</td></tr>
<tr><td>"The amount is not what we agreed"</td><td>Extra work was added without approval</td><td>Get approval in writing. See <a href="/blog/handle-repair-bill-disputes">how to prevent repair bill disputes</a></td></tr>
<tr><td>"Next week, for sure"</td><td>No due date on the invoice</td><td>Print a due date and repeat it in each reminder</td></tr>
<tr><td>Silence</td><td>Cash trouble, or your bill is not a priority</td><td>Call, and offer to split the amount</td></tr>
</tbody></table></div>

<h2 id="ageing">Step 1: make an ageing list</h2>
<p>Write down every unpaid invoice with the customer, amount, due date and days late. Group them into 0 to 30, 31 to 60, 61 to 90 and over 90 days. The older a bill gets, the harder it is to collect, so work from the oldest large amounts down, not from the easiest call.</p>

<h2 id="schedule">Step 2: follow the same schedule every time</h2>
<ol>
<li><strong>Three days before the due date:</strong> a short, friendly reminder with the invoice attached.</li>
<li><strong>On the due date:</strong> the amount and your UPI or bank details.</li>
<li><strong>Seven days late:</strong> a phone call. Ask for a date, not a promise.</li>
<li><strong>Fifteen days late:</strong> a message confirming what was said on the call. Offer two instalments if needed.</li>
<li><strong>Thirty days late:</strong> a formal written notice, and no new credit until it is cleared.</li>
</ol>

<h2 id="templates">Reminder messages you can copy</h2>
<p><strong>Before the due date:</strong> "Hello [Name], a reminder that invoice [No.] for ₹[amount] is due on [date]. The bill is attached. Thank you!"</p>
<p><strong>One week late:</strong> "Hello [Name], invoice [No.] for ₹[amount] was due on [date]. Could you tell me which day this week we can expect it? If something on the bill is wrong, please let me know today and I will fix it."</p>
<p><strong>Part payment:</strong> "We can take ₹[half] today and the balance by [date]. Shall I note it that way?"</p>

<h2 id="msme">Step 3: know your legal position</h2>
<p>If you are a micro or small enterprise with Udyam registration selling to another business, the MSMED Act says the buyer must pay within 15 days when there is no written agreement, or by the agreed date up to a maximum of 45 days. Late payment carries compound interest at three times the RBI bank rate. New cases are filed on the government's online dispute portal (odr.msme.gov.in). The position of traders is less clear, so ask your CA or lawyer before relying on it.</p>
<p>Mentioning this politely in a 30-day notice is often enough.</p>

<h2 id="prevent">Step 4: stop the next one</h2>
<ul>
<li>Take an advance on big jobs and put the terms on the <a href="/blog/how-to-write-a-quotation">quotation</a>.</li>
<li>Set a credit limit per customer, and let only the owner raise it. <a href="/blog/how-to-set-up-user-roles-and-permissions">Roles and permissions</a> help here.</li>
<li>Collect walk-in payments before handing over the keys or the goods.</li>
</ul>

<h2 id="qelvix">How to use Qelvix for this</h2>
<p>Record each payment against its invoice. Qelvix marks the invoice paid, partial or unpaid and adds up the outstanding total. Once a week, open the unpaid invoices, call the oldest first and share the invoice PDF again. The outstanding figure is also in the reports, so you can see whether it falls week by week.</p>
<p>Need to give a part-payment receipt right now? Use the free <a href="/tools/receipt-generator">receipt generator</a>.</p>
`,
    faqs: [
      { q: 'How do I ask for payment politely on WhatsApp?', a: 'Give the invoice number, the amount and the due date, attach the bill, and ask one clear question: which day will it be paid? Keep it to two or three lines and avoid sending it late at night.' },
      { q: 'Can I charge interest on late payments?', a: 'Yes, if it is in your agreed terms. Registered micro and small enterprises are also entitled to interest under the MSMED Act when a business buyer pays late. Check the details with your CA.' },
    ],
  },
  {
    slug: 'daily-cash-closing-mismatch', short: 'Fix daily cash mismatch', tag: 'Money and collections', date: D,
    title: 'Cash Counter Not Matching? How to Do a Daily Cash Closing',
    seoTitle: 'Daily Cash Closing: How to Fix a Cash Mismatch | Qelvix',
    description: 'Cash in the drawer does not match your bills? A 10-minute daily cash closing routine, the formula, a sample closing sheet and how to trace every shortage.',
    excerpt: 'A ten-minute closing routine, a sample sheet and a checklist for tracing the shortage when the drawer does not match.',
    keywords: 'daily cash closing, cash counter mismatch, daily closing report format, cash tally sheet, cash shortage in shop',
    cta: { label: 'See accounting', href: '/modules/accounting' },
    asideTitle: 'Know what should be in the drawer',
    asideText: 'Bills, payments and accounts in one system, so closing the day is a check and not a calculation. Try Qelvix free for 30 days.',
    related: ['stop-billing-leakage', 'how-to-collect-overdue-payments', 'how-to-set-up-user-roles-and-permissions'],
    answer: 'Do a daily cash closing by counting the drawer and comparing it with expected cash: opening cash, plus cash sales, plus old dues collected in cash, minus cash expenses, refunds and bank deposits. Check UPI and card totals separately. Write down any difference the same day with a reason, and have the person who counted sign it.',
    body: `
<p>A ₹200 difference today is easy to trace. A ₹6,000 difference at the end of the month is not. Closing every day, in the same way, is what keeps it small.</p>

<h2 id="formula">The formula</h2>
<p><strong>Expected cash = opening cash + cash sales + dues collected in cash − cash expenses − cash refunds − cash deposited or taken by the owner</strong></p>
<div class="table-wrap"><table>
<thead><tr><th>Line</th><th>Example (₹)</th></tr></thead>
<tbody>
<tr><td>Opening cash</td><td>3,000</td></tr>
<tr><td>Cash sales</td><td>+ 18,400</td></tr>
<tr><td>Old dues collected in cash</td><td>+ 2,500</td></tr>
<tr><td>Tea, courier and small expenses</td><td>− 650</td></tr>
<tr><td>Deposited in bank</td><td>− 15,000</td></tr>
<tr><td><strong>Expected in drawer</strong></td><td><strong>8,250</strong></td></tr>
<tr><td>Counted in drawer</td><td>8,050</td></tr>
<tr><td><strong>Difference</strong></td><td><strong>200 short</strong></td></tr>
</tbody></table></div>

<h2 id="routine">The ten-minute closing routine</h2>
<ol>
<li>Stop billing, or start a new drawer for late customers.</li>
<li>Count notes and coins by denomination, before looking at the expected figure. Counting first stops people adjusting the count to match.</li>
<li>Match UPI receipts with the bank or app statement, and card slips with the machine's settlement report.</li>
<li>Work out expected cash and note the difference.</li>
<li>Look for the reason while everyone is still there.</li>
<li>Leave a fixed opening float for tomorrow and lock away the rest.</li>
</ol>

<h2 id="trace">Where the difference usually hides</h2>
<ul>
<li><strong>Wrong payment mode.</strong> The bill says cash but the customer paid by UPI. Cash looks short and UPI looks over by the same amount.</li>
<li><strong>Unrecorded expense.</strong> Someone paid the courier from the drawer. Keep a slip for each one.</li>
<li><strong>Credit marked as paid.</strong> The customer said "I'll pay tomorrow", but the bill was closed as paid.</li>
<li><strong>Old dues.</strong> Money came in for last week's bill and was not entered.</li>
<li><strong>No bill at all.</strong> The drawer is over because a sale was never billed. Read <a href="/blog/stop-billing-leakage">how to stop billing leakage</a>.</li>
</ul>
<p>If the difference is exactly divisible by nine, check for swapped digits, such as 540 typed as 450.</p>

<h2 id="rules">Two cash limits to remember</h2>
<p>Income tax rules bar receiving ₹2 lakh or more in cash from one person in a day, for one transaction or for one event. Business expenses above ₹10,000 paid in cash to one person in a day are generally not allowed as a deduction. Confirm your case with your CA.</p>

<h2 id="qelvix">How to use Qelvix for this</h2>
<p>Bill every sale in Qelvix, record the payment when it is received, and mark part payments as partial. At closing, compare the day's payments with your count. Because invoices post to the ledger, your accountant works from the same numbers. Give each cashier their own login, so the audit log shows who changed a bill. Our guide to <a href="/blog/how-to-set-up-user-roles-and-permissions">user roles and permissions</a> explains how to divide the work.</p>
<p>Then use the daily figures for a <a href="/blog/business-reports-to-check-every-week">weekly business review</a>.</p>
`,
    faqs: [
      { q: 'What should I do if cash is short every day?', a: 'Give each cashier a separate drawer or shift count, so you know which shift is short. Then check payment modes and unrecorded expenses, which cause most small shortages, before suspecting anyone.' },
      { q: 'Who should do the daily cash closing?', a: 'The cashier counts and a second person checks and signs. The person who counts should not be the only one who records the result.' },
    ],
  },
  {
    slug: 'stop-billing-leakage', short: 'Stop billing leakage', tag: 'Money and collections', date: D,
    title: 'Billing Leakage: How to Find and Stop the Work You Never Bill',
    seoTitle: 'Billing Leakage: Find and Stop Unbilled Work | Qelvix',
    description: 'Parts used but not billed, free extra work and unapproved discounts quietly eat profit. How to find billing leakage in a service business and close each gap.',
    excerpt: 'Parts used but not charged, free extras and quiet discounts. A one-week test to find your leaks, and a fix for each one.',
    keywords: 'billing leakage, revenue leakage in small business, unbilled work, service business revenue loss, missed billing',
    cta: { label: 'See how job cards become invoices', href: '/modules/jobcards' },
    asideTitle: 'Bill everything you do',
    asideText: 'In Qelvix, parts and labour go on the job card and the job card becomes the invoice. Try it free for 30 days.',
    related: ['daily-cash-closing-mismatch', 'stock-mismatch-physical-vs-system', 'handle-repair-bill-disputes'],
    answer: 'Billing leakage is work done or goods given that never reach an invoice. Find it by comparing three lists for one week: jobs done, parts taken from stock, and invoices raised. Anything on the first two but not the third is a leak. Stop it by recording parts and labour when they happen, building the bill from that record, and requiring approval for discounts.',
    body: `
<p>Suppose a workshop bills ₹5 lakh a month and misses 3% of its work. That is ₹15,000 a month, or ₹1.8 lakh a year, and nearly all of it would have been profit because the parts and wages were already paid for.</p>

<h2 id="where">Where the money leaks</h2>
<div class="table-wrap"><table>
<thead><tr><th>Leak</th><th>Typical example</th><th>How to close it</th></tr></thead>
<tbody>
<tr><td>Consumables</td><td>Grease, cleaner, clips and tape used on every job</td><td>Add a consumables line to standard services</td></tr>
<tr><td>Extra labour</td><td>"While you are at it, check the horn"</td><td>Add it to the job, even at zero value</td></tr>
<tr><td>Parts not written down</td><td>A bulb taken from the shelf during the rush</td><td>No part leaves the store without a job number</td></tr>
<tr><td>Old prices</td><td>Vendor raised the rate and the price list did not change</td><td>Review prices whenever a purchase cost changes</td></tr>
<tr><td>Discounts</td><td>Staff round the bill down for a friend</td><td>Set a limit, and ask the owner above it</td></tr>
<tr><td>Jobs never closed</td><td>Vehicle delivered, bill "to be made later"</td><td>No delivery without an invoice</td></tr>
</tbody></table></div>

<h2 id="test">The one-week leakage test</h2>
<ol>
<li>For seven days, keep a plain list of every job or customer at the entrance or front desk.</li>
<li>Keep a second list at the store of every part or product that goes out.</li>
<li>At the end of the week, tick each line against an invoice.</li>
<li>Add up the value of everything without a tick.</li>
<li>Group the misses by cause. One or two causes usually make up most of the total.</li>
</ol>
<p>Tell the team it is a process check, not a hunt for a thief. You will get honest answers that way.</p>

<h2 id="fix">Fix the process, not the person</h2>
<p>The cure is one rule: <strong>record it once, when it happens, and make the bill from that record</strong>. If the technician writes on paper, the store keeps a register and the cashier types a bill from memory, there are three chances to lose something.</p>
<p>Then keep two regular checks: a short <a href="/blog/daily-cash-closing-mismatch">daily cash closing</a>, and a stock count of ten fast-moving items each week. If stock is missing but no invoice shows it, see <a href="/blog/stock-mismatch-physical-vs-system">why physical and system stock do not match</a>.</p>

<h2 id="qelvix">How to use Qelvix for this</h2>
<ul>
<li>Open a job card for every vehicle, even for a five-minute job.</li>
<li>Add parts and labour to the job card as the work happens. Parts come out of stock at the same time.</li>
<li>Close the job and create the invoice from it, so nothing has to be remembered at the counter.</li>
<li>Look for closed jobs without an invoice before you go home. Unposted invoices are flagged in accounting.</li>
</ul>
<p>Salons and clinics can work the same way: the service or visit record becomes the bill.</p>
`,
    faqs: [
      { q: 'What is revenue leakage in a small business?', a: 'It is income you have earned but never collected, because the work was not recorded, was billed at an old price, was discounted without approval, or was never invoiced.' },
      { q: 'How often should I check for unbilled work?', a: 'Compare jobs closed with invoices raised every day, which takes a few minutes. Repeat the full one-week test every three to six months.' },
    ],
  },
  {
    slug: 'gst-credit-note-for-sales-returns', short: 'GST credit notes for returns', tag: 'Billing and GST', date: D,
    title: 'GST Credit Note: How to Handle Returns, Wrong Bills and Discounts',
    seoTitle: 'GST Credit Note: Returns, Wrong Bills, Time Limit | Qelvix',
    description: 'When to issue a GST credit note, what it must show, the 30 November time limit, credit note vs debit note, and steps for returns and wrong bills.',
    excerpt: 'A customer returned goods or you billed too much. When to use a credit note, what goes on it, and the deadline.',
    keywords: 'gst credit note, credit note format gst, credit note time limit, credit note vs debit note, sales return under gst',
    cta: { label: 'See GST billing software', href: '/gst-billing-software' },
    asideTitle: 'Fewer wrong bills to correct',
    asideText: 'Qelvix builds GST invoices from the job or sale, so there is less to retype and less to fix. Try it free for 30 days.',
    related: ['gstr-2b-itc-mismatch', 'how-to-write-a-quotation', 'daily-cash-closing-mismatch'],
    answer: 'Issue a GST credit note when goods come back, when you charged too much value or tax, or when the goods or service were deficient. It must refer to the original invoice. To reduce your GST, declare it by 30 November after the end of the financial year of the original supply, or before you file the annual return, whichever is earlier.',
    body: `
<p>Once a tax invoice has gone to the customer, do not edit or delete it. If the amount has to come down, a credit note is the correct way to do it.</p>

<h2 id="which">Which document do you need?</h2>
<div class="table-wrap"><table>
<thead><tr><th>Situation</th><th>Use</th></tr></thead>
<tbody>
<tr><td>Customer returns goods, fully or partly</td><td>Credit note</td></tr>
<tr><td>You charged too high a price or tax rate</td><td>Credit note</td></tr>
<tr><td>Service was poor and you agreed to reduce the bill</td><td>Credit note</td></tr>
<tr><td>You charged too little</td><td>Debit note, or a supplementary invoice</td></tr>
<tr><td>Wrong GSTIN or name, same amount</td><td>Amend the invoice in your next GST return. Ask your CA</td></tr>
<tr><td>E-invoice found wrong within the cancellation window (generally 24 hours)</td><td>Cancel the IRN and raise a new invoice</td></tr>
</tbody></table></div>

<h2 id="steps">How to issue one, step by step</h2>
<ol>
<li><strong>Find the original invoice</strong> and note its number and date.</li>
<li><strong>Agree the amount in writing</strong> with the customer: which items, what quantity, what value.</li>
<li><strong>Inspect returned goods.</strong> Put saleable items back into stock and damaged items aside.</li>
<li><strong>Raise the credit note</strong> with its own serial number and the same tax type (CGST and SGST, or IGST) as the original.</li>
<li><strong>Refund or adjust.</strong> Pay the money back, or set it against the next bill.</li>
<li><strong>Report it</strong> in GSTR-1 for the month you issue it.</li>
</ol>

<h2 id="fields">What a credit note must show</h2>
<ul>
<li>The words "Credit Note", a unique serial number and the date</li>
<li>Your name, address and GSTIN</li>
<li>The customer's name and address, and GSTIN if registered</li>
<li>Number and date of the original invoice</li>
<li>Taxable value, tax rate and the tax amount credited</li>
<li>Signature or digital signature</li>
</ul>

<h2 id="example">Example</h2>
<p>You sold two seat covers at ₹4,000 each plus 18% GST in the same state. One comes back. The credit note is for ₹4,000, plus CGST ₹360 and SGST ₹360, a total of ₹4,720. Your sales and your GST liability both go down by those amounts.</p>

<h2 id="deadline">The deadline, and the buyer's side</h2>
<p>For an invoice dated in FY 2026-27, declare the credit note by 30 November 2027, or before filing your annual return if that is earlier. After that you can still settle with the customer commercially, but you cannot reduce your GST.</p>
<p>If the buyer is a registered business that claimed input tax credit, they must reverse it. Tell them when you issue the note, because it will appear in their GST records. Our guide to <a href="/blog/gstr-2b-itc-mismatch">GSTR-2B and ITC mismatch</a> shows what they see.</p>

<h2 id="avoid">How to need fewer credit notes</h2>
<p>Many corrections begin with a price that was never agreed or a bill typed from memory. A clear <a href="/blog/how-to-write-a-quotation">quotation</a>, approval for extra work, and invoices built from the job record remove most of them. In Qelvix, the invoice is created from the closed job card with labour, parts and GST lines, so what was agreed is what gets billed. See also <a href="/blog/gst-invoice-mistakes">nine common GST invoice mistakes</a>.</p>
<p class="note">This is general guidance, not tax advice. Check your case with your CA.</p>
`,
    faqs: [
      { q: 'Can I issue one credit note for several invoices?', a: 'Yes. A credit note can cover one or more invoices. Keep a clear list of the invoice numbers and amounts it relates to.' },
      { q: 'Is a credit note needed if the customer is not registered under GST?', a: 'Yes, if you want to reduce the GST you already reported on that sale. The document is the same, without a customer GSTIN.' },
    ],
  },
  {
    slug: 'gstr-2b-itc-mismatch', short: 'Fix GSTR-2B ITC mismatch', tag: 'Billing and GST', date: D,
    title: 'GSTR-2B and ITC Mismatch: Why It Happens and How to Fix It',
    seoTitle: 'GSTR-2B ITC Mismatch: Causes and How to Fix | Qelvix',
    description: 'Purchase bills missing from GSTR-2B? The common causes of ITC mismatch, a monthly matching routine, IMS actions, supplier message and deadlines to watch.',
    excerpt: 'Your purchase bills and GSTR-2B do not agree. A monthly routine to find missing credit and get suppliers to correct it.',
    keywords: 'gstr 2b mismatch, itc mismatch, gstr 2b reconciliation, invoice management system gst, input tax credit not showing',
    cta: { label: 'See purchasing and vendors', href: '/modules/purchasing' },
    asideTitle: 'Keep purchases in order',
    asideText: 'Vendors, purchase orders and goods received in one place make month-end matching easier. Try Qelvix free for 30 days.',
    related: ['gst-credit-note-for-sales-returns', 'how-to-raise-a-purchase-order', 'how-to-collect-overdue-payments'],
    answer: 'An ITC mismatch means the tax on your purchase bills does not agree with GSTR-2B, the statement built from what your suppliers filed. Usually the supplier filed late, typed a wrong GSTIN or invoice number, or treated you as an unregistered buyer. Match both lists every month after the 14th, ask suppliers to correct the gaps, and claim the credit once it appears in GSTR-2B.',
    body: `
<p>You can claim input tax credit only when the invoice has been reported by your supplier and appears in your GSTR-2B. Having the paper bill is necessary, but it is not enough.</p>

<h2 id="causes">Match the symptom to the cause</h2>
<div class="table-wrap"><table>
<thead><tr><th>What you see</th><th>Likely cause</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>Bill in your books, not in 2B</td><td>Supplier has not filed, files quarterly, or used the wrong GSTIN</td><td>Send the supplier the bill details and your GSTIN</td></tr>
<tr><td>In 2B, not in your books</td><td>Bill never reached your accounts, or is not yours</td><td>Find the bill, or reject the record</td></tr>
<tr><td>Amounts differ</td><td>Typing error, or a credit note was issued</td><td>Compare with the original bill and ask for an amendment</td></tr>
<tr><td>Invoice number differs</td><td>"INV/045" against "45"</td><td>Record numbers exactly as printed</td></tr>
<tr><td>Appears in another month</td><td>Supplier reported it late</td><td>Claim it in the month it appears</td></tr>
</tbody></table></div>

<h2 id="routine">A monthly routine</h2>
<ol>
<li><strong>During the month:</strong> enter every purchase bill the day it arrives, with GSTIN, number, date, taxable value and tax.</li>
<li><strong>Before the 14th:</strong> look at the Invoice Management System (IMS) on the GST portal. You can accept, reject or keep a record pending. If you do nothing, it is treated as accepted.</li>
<li><strong>From the 14th:</strong> download GSTR-2B and match it with your purchase list by GSTIN and invoice number.</li>
<li><strong>Same day:</strong> message suppliers whose bills are missing.</li>
<li><strong>Before filing GSTR-3B:</strong> if you changed anything in IMS after the draft was made, recompute GSTR-2B. Claim only what is matched and eligible.</li>
<li><strong>Carry forward</strong> the unmatched bills to next month's list.</li>
</ol>

<h2 id="message">Message to send a supplier</h2>
<p>"Hello [Name], your invoice [No.] dated [date] for ₹[value] + GST ₹[tax] is not showing in our GSTR-2B. Our GSTIN is [GSTIN]. Please check if it was filed, and add or amend it in your next GSTR-1. Thank you."</p>
<p>If a supplier misses this month after month, change your terms: pay the taxable value now and the GST part once the invoice shows. Agree this in writing before the next order.</p>

<h2 id="deadlines">Two deadlines that cost money</h2>
<ul>
<li><strong>30 November.</strong> Credit for a financial year's invoices must be claimed by 30 November of the following year, or before the annual return is filed, whichever is earlier.</li>
<li><strong>180 days.</strong> If you do not pay the supplier within 180 days of the invoice date, you must reverse the credit with interest. You can claim it again after paying.</li>
</ul>

<h2 id="qelvix">How Qelvix fits in</h2>
<p>Matching against GSTR-2B is done with the GST portal and your CA. Qelvix helps with the half you control: a clean vendor list, <a href="/blog/how-to-raise-a-purchase-order">purchase orders</a> that move from sent to received, and stock that goes up only when goods arrive. When a supplier bill does not match an order, you find out that day and not at filing time.</p>
<p>If the difference comes from returned goods, read about <a href="/blog/gst-credit-note-for-sales-returns">GST credit notes</a>.</p>
<p class="note">GST procedures change often. Confirm the current steps with your CA before filing.</p>
`,
    faqs: [
      { q: 'When is GSTR-2B available?', a: 'A draft is generated on the 14th of the following month for monthly filers. Quarterly (QRMP) taxpayers get it on the 14th after the quarter ends.' },
      { q: 'Can I claim ITC if the invoice is not in GSTR-2B?', a: 'Not until it appears. Ask the supplier to report it, then claim the credit in the month it shows in your GSTR-2B, within the 30 November deadline.' },
    ],
  },
  {
    slug: 'stock-mismatch-physical-vs-system', short: 'Fix stock mismatch', tag: 'Inventory', date: D,
    title: 'Physical Stock Not Matching the System? How to Find and Fix It',
    seoTitle: 'Physical vs System Stock Mismatch: How to Fix It | Qelvix',
    description: 'Why physical stock and system stock do not match, how to do a stock count without closing the shop, how to trace the difference and keep it from returning.',
    excerpt: 'Seven reasons the shelf and the system disagree, and a counting method that does not need a shutdown.',
    keywords: 'stock mismatch, physical stock verification, stock reconciliation, stock count process, inventory discrepancy',
    cta: { label: 'See inventory software', href: '/inventory-management-software' },
    asideTitle: 'Stock with a reason for every change',
    asideText: 'In Qelvix each movement is a sale, a job, a purchase or an adjustment, so differences can be traced. Try it free for 30 days.',
    related: ['how-to-clear-dead-stock', 'how-to-raise-a-purchase-order', 'stop-billing-leakage'],
    answer: 'Physical and system stock differ when something moves without being recorded: unbilled sales, goods received but not entered, returns, damage, wrong units or theft. To fix it, freeze movement for a small group of items, count them without looking at the system figure, recount the differences, trace the recent entries, then adjust with a written reason. Count a few items every week.',
    body: `
<p>When people stop trusting the system figure, they walk to the shelf to check, and then nobody bothers to update the system. The way back is small, regular counts.</p>

<h2 id="causes">Seven usual causes</h2>
<ol>
<li><strong>Goods sold or used without a bill or job.</strong> The most common one in workshops. See <a href="/blog/stop-billing-leakage">billing leakage</a>.</li>
<li><strong>Purchases put on the shelf before they were entered.</strong></li>
<li><strong>Units mixed up.</strong> Bought as one box of 12 and sold as single pieces.</li>
<li><strong>Two codes for one item</strong>, or two similar items under one code.</li>
<li><strong>Customer returns</strong> placed back on the shelf without an entry.</li>
<li><strong>Damage, expiry and samples</strong> thrown out quietly.</li>
<li><strong>Theft</strong>, which should be the last suspect after the first six are ruled out.</li>
</ol>

<h2 id="count">How to count without closing the shop</h2>
<ol>
<li>Choose one rack or 20 to 30 items. Do it before opening time.</li>
<li>Finish pending entries first: open bills, goods received, returns.</li>
<li>Give the counter a list with item names and codes, but <strong>no system quantity</strong>.</li>
<li>Count. Have a second person recount only the items that differ.</li>
<li>Check nearby shelves, the display, the workshop floor and the "to return" box.</li>
<li>Trace what is left by reading the item's movements since the last correct count.</li>
<li>Adjust the system with a reason, a date and a name.</li>
</ol>

<h2 id="accuracy">Measure it</h2>
<p><strong>Stock accuracy % = items that matched ÷ items counted × 100</strong></p>
<p>If 27 of 30 items match, accuracy is 90%. Write the figure down each week. The trend tells you whether the fixes work.</p>

<h2 id="plan">Which items to count, and when</h2>
<div class="table-wrap"><table>
<thead><tr><th>Group</th><th>Examples</th><th>Count</th></tr></thead>
<tbody>
<tr><td>High value or easily lost</td><td>Batteries, perfumes, sensors</td><td>Weekly</td></tr>
<tr><td>Fast movers</td><td>Oil filters, shampoo, chargers</td><td>Every two weeks</td></tr>
<tr><td>Everything else</td><td>Slow and low-value items</td><td>Once a quarter</td></tr>
</tbody></table></div>
<p>Items that nobody has touched for months belong on another list. Read <a href="/blog/how-to-clear-dead-stock">how to clear dead stock</a>.</p>

<h2 id="qelvix">How to use Qelvix for this</h2>
<ul>
<li>Import your parts or product list once, with one code per item.</li>
<li>Add parts to the job card, or items to the bill, so stock goes down by itself.</li>
<li>Receive goods against a <a href="/blog/how-to-raise-a-purchase-order">purchase order</a>, so stock goes up by the quantity that really came.</li>
<li>After a count, make a stock adjustment with the reason. The history stays with the item.</li>
<li>Shops can use barcode scanning to avoid picking the wrong item. See <a href="/blog/barcode-billing-for-retail-shops">barcode billing for retail shops</a>.</li>
</ul>
`,
    faqs: [
      { q: 'How often should a small shop do a full stock count?', a: 'Once a year for the accounts, usually at the end of March, plus small weekly counts. With regular small counts the yearly count brings few surprises.' },
      { q: 'What is an acceptable stock difference?', a: 'It depends on what you sell. Expect an exact match for expensive items and allow a small tolerance for loose or low-value ones. A rising difference matters more than any single figure.' },
    ],
  },
  {
    slug: 'how-to-clear-dead-stock', short: 'Clear dead stock', tag: 'Inventory', date: D,
    title: 'How to Clear Dead Stock and Get Your Money Back',
    seoTitle: 'How to Clear Dead Stock: 8 Ways and a Plan | Qelvix',
    description: 'How to find dead stock, work out what it really costs you, and clear it: vendor returns, bundles, markdown steps, bulk sale and write-off, with a 60-day plan.',
    excerpt: 'Find the items nobody buys, decide what each one is worth today, and clear them in 60 days.',
    keywords: 'how to clear dead stock, dead stock management, slow moving stock, old stock clearance ideas, non moving inventory',
    cta: { label: 'See inventory and warranties', href: '/modules/inventory' },
    asideTitle: 'Buy what sells',
    asideText: 'Reorder levels, low-stock alerts and purchase orders keep money out of slow items. Try Qelvix free for 30 days.',
    related: ['stock-mismatch-physical-vs-system', 'how-to-raise-a-purchase-order', 'business-reports-to-check-every-week'],
    answer: 'Clear dead stock in three moves. List items with no sale in the last 180 days and their purchase cost. Try the option that recovers the most first: return to the vendor, swap with another dealer, bundle with a fast seller, then mark down in steps. Sell what is left in bulk or write it off, and lower the reorder quantity so it does not come back.',
    body: `
<p>Dead stock feels free because you have already paid for it. It is not. It takes shelf space, gets damaged, goes out of date and holds cash you could spend on items that sell every week.</p>

<h2 id="find">Step 1: find it</h2>
<p>Sort items by last sale date and group them. Adjust the days to your trade: fashion ages faster than bearings.</p>
<div class="table-wrap"><table>
<thead><tr><th>No sale for</th><th>Call it</th><th>Action</th></tr></thead>
<tbody>
<tr><td>60 to 90 days</td><td>Slow</td><td>Stop reordering, move it to eye level</td></tr>
<tr><td>90 to 180 days</td><td>At risk</td><td>Bundle, or a small discount</td></tr>
<tr><td>Over 180 days</td><td>Dead</td><td>Clear it with the plan below</td></tr>
</tbody></table></div>
<p>Check that the item is really there first. A "dead" item may just be a <a href="/blog/stock-mismatch-physical-vs-system">stock mismatch</a>.</p>

<h2 id="cost">Step 2: decide on today's value, not the old cost</h2>
<p>Say you hold 40 phone covers bought at ₹150 for a model few people now own. The ₹6,000 is spent either way. The question is whether ₹70 each this month (₹2,800 in hand) is better than waiting for ₹250 from a customer who may never come. It nearly always is.</p>

<h2 id="ways">Step 3: eight ways to clear it, best recovery first</h2>
<ol>
<li><strong>Return it to the vendor</strong>, or exchange it for items that move. Ask at the time of a new order, when you have the most influence.</li>
<li><strong>Swap with another dealer.</strong> A part that is dead for you may be common for a shop near a different service centre.</li>
<li><strong>Bundle it</strong> with a fast seller: "seat cover plus steering cover".</li>
<li><strong>Use it in a service.</strong> Workshops and salons can offer it as a low-cost add-on.</li>
<li><strong>Tell the right customers.</strong> A WhatsApp message to people who own that model works better than a poster for everyone.</li>
<li><strong>Mark it down in steps</strong>: 20%, then 35%, then 50%, with an end date for each.</li>
<li><strong>Sell the lot</strong> to a clearance buyer.</li>
<li><strong>Write it off or donate it.</strong> GST credit normally has to be reversed on goods that are written off, destroyed or given as free samples, so speak to your CA first.</li>
</ol>

<h2 id="plan">A 60-day plan</h2>
<ul>
<li><strong>Week 1:</strong> make the list, confirm the count, fix a lowest price for each item.</li>
<li><strong>Weeks 2 and 3:</strong> vendor returns and dealer swaps.</li>
<li><strong>Weeks 4 to 6:</strong> bundles and stepped discounts.</li>
<li><strong>Weeks 7 and 8:</strong> sell the rest as a lot, or write it off.</li>
</ul>

<h2 id="qelvix">How to use Qelvix for this</h2>
<p>Keep stock, sales and purchases in one place so the list is easy to build. Create an offer with a discount and a valid-till date for clearance items. Then lower the reorder level so a low-stock alert does not tempt you to buy the item again, and use a <a href="/blog/how-to-raise-a-purchase-order">purchase order</a> for every buy. To pick a sensible level, try the free <a href="/tools/reorder-point-calculator">reorder point calculator</a>.</p>
`,
    faqs: [
      { q: 'What is the difference between slow-moving and dead stock?', a: 'Slow-moving stock still sells, but rarely. Dead stock has not sold for a long period, often 180 days or more, and is unlikely to sell at its normal price.' },
      { q: 'Should I sell dead stock below cost?', a: 'Often yes. The purchase cost is already spent. If the item is unlikely to sell at full price, a smaller amount now that you can put into fast-moving stock is worth more than waiting.' },
    ],
  },
  {
    slug: 'reduce-appointment-no-shows', short: 'Reduce appointment no-shows', tag: 'Customer engagement', date: D,
    title: 'How to Reduce Appointment No-Shows at a Salon, Clinic or Service Centre',
    seoTitle: 'How to Reduce Appointment No-Shows: 7 Fixes | Qelvix',
    description: 'Customers book and do not turn up? Seven ways to cut appointment no-shows: confirmations, reminder timing, easy rescheduling, deposits and a waiting list.',
    excerpt: 'Work out what empty slots cost you, then fix them with confirmations, easy rescheduling, deposits and a waiting list.',
    keywords: 'reduce no shows, appointment no show, missed appointments salon, appointment reminder message, no show policy',
    cta: { label: 'See salon software', href: '/industries/salon-beauty-parlour' },
    asideTitle: 'A calendar your team can trust',
    asideText: 'Book against each person\'s real working hours, with the client\'s history on the same screen. Try Qelvix free for 30 days.',
    related: ['how-to-get-google-reviews-from-customers', 'reduce-car-service-turnaround-time', 'business-reports-to-check-every-week'],
    answer: 'Reduce no-shows by confirming every booking in writing straight away, sending a reminder the day before and another a few hours ahead, and making it easy to reschedule in one reply. Take a small deposit for long or costly slots, keep a waiting list for gaps, and track the no-show rate each week so you know which fix is working.',
    body: `
<p>People rarely skip on purpose. They forget, something comes up, or they feel awkward about cancelling. So make remembering and cancelling easy, and save penalties for repeat cases.</p>

<h2 id="cost">What no-shows cost you</h2>
<p><strong>No-show rate = missed appointments ÷ total appointments × 100</strong></p>
<p>Say a salon takes 120 bookings a week and 12 clients do not come. That is 10%. If an average bill is ₹700, up to ₹8,400 a week is lost, less any slots filled by walk-ins.</p>

<h2 id="fixes">Seven fixes, easiest first</h2>
<ol>
<li><strong>Confirm at once in writing.</strong> Date, time, person, address and how long it takes.</li>
<li><strong>Remind twice.</strong> The day before, so there is time to refill the slot, and two or three hours ahead.</li>
<li><strong>Make changing easy.</strong> "Reply 1 to confirm, 2 to change." A cancelled slot can be resold. A no-show cannot.</li>
<li><strong>Shorten the gap.</strong> The further ahead people book, the more they forget. Re-confirm anything booked over two weeks ahead.</li>
<li><strong>Keep a waiting list.</strong> When someone cancels, message the first three people on it.</li>
<li><strong>Take a deposit</strong> only for long slots such as bridal make-up, colouring or coating jobs, and adjust it in the bill.</li>
<li><strong>Have a rule for repeat cases.</strong> After two missed visits, ask for a deposit or offer walk-in only.</li>
</ol>

<h2 id="messages">Messages to copy</h2>
<p><strong>Confirmation:</strong> "Hi [Name], you are booked with [Person] on [day, date] at [time]. It takes about [minutes] minutes. Need to change it? Just reply here."</p>
<p><strong>Day before:</strong> "Hi [Name], see you tomorrow at [time] with [Person]. Reply 1 to confirm or 2 to change the time."</p>
<p><strong>After a miss:</strong> "Hi [Name], we missed you today. Shall we find another time this week?" No blame. Many will rebook.</p>

<h2 id="by-business">What works by business</h2>
<div class="table-wrap"><table>
<thead><tr><th>Business</th><th>Try first</th></tr></thead>
<tbody>
<tr><td>Salon</td><td>Name the stylist in the reminder, and take a deposit for long services</td></tr>
<tr><td>Clinic</td><td>Reminder the day before, and keep a few same-day slots. No deposit for urgent care</td></tr>
<tr><td>Service centre</td><td>Offer pick-up, and confirm the drop-off time in the morning</td></tr>
</tbody></table></div>
<p>Clinics can also read <a href="/blog/reduce-patient-waiting-time-in-clinic">how to reduce patient waiting time</a>. Long waits today cause no-shows next month. Service centres should look at <a href="/blog/reduce-car-service-turnaround-time">turnaround time</a> too.</p>

<h2 id="qelvix">How to use Qelvix for this</h2>
<p>Set each stylist's or doctor's weekly working hours, then book only into slots when they are in. Keep the customer's phone number and history on their record, so you can see who often misses. Workshops can see bay availability before promising a time. Tell us during the trial which reminders you want, and we will show you what can be set up on WhatsApp for your business type.</p>
<p>When the customer does come, <a href="/blog/how-to-get-google-reviews-from-customers">ask for a review</a> while the visit is fresh.</p>
`,
    faqs: [
      { q: 'What is a normal no-show rate?', a: 'It varies widely by business and city, so compare with your own past weeks. Measure for a month first, then aim to bring that figure down step by step.' },
      { q: 'Should I charge a no-show fee?', a: 'Start with reminders and easy rescheduling. If you do charge, say so at the time of booking and limit it to long or high-value slots.' },
    ],
  },
  {
    slug: 'reduce-car-service-turnaround-time', short: 'Reduce service turnaround time', tag: 'Garage operations', date: D,
    title: 'Vehicle Service Always Late? How to Cut Workshop Turnaround Time',
    seoTitle: 'How to Reduce Car Service Turnaround Time | Qelvix',
    description: 'Vehicles not ready on time? Find where hours are lost in your workshop, from approvals to parts, and reduce car service turnaround time with seven fixes.',
    excerpt: 'Cars spend most of their visit waiting, not being repaired. Find the waiting, then remove it.',
    keywords: 'reduce car service turnaround time, vehicle delivery delay, workshop turnaround time, service bay planning, car service delay',
    cta: { label: 'See job card software', href: '/job-card-software' },
    asideTitle: 'See what each car is waiting for',
    asideText: 'Bays, technicians, parts and status on one job card. Try Qelvix in your workshop free for 30 days.',
    related: ['reduce-repeat-repairs-in-workshop', 'how-to-use-live-service-status-link', 'handle-repair-bill-disputes'],
    answer: 'Turnaround time falls when you remove waiting, not when technicians rush. Record five times for each vehicle: arrival, work start, work finish, quality check and delivery. The biggest gap shows where to act. Usual fixes are staggered drop-offs, checking parts the evening before, faster customer approval, one job at a time per technician, and a bill that is ready before the customer arrives.',
    body: `
<p>A periodic service may need two hours of work, yet the car stays from 9 am to 6 pm. The other hours go on waiting for a bay, a part, an answer or a bill.</p>

<h2 id="measure">Step 1: measure for one week</h2>
<p>For every vehicle, write down when it arrived, when work started, when work finished, when the check was done and when it was delivered. Here is an example:</p>
<div class="table-wrap"><table>
<thead><tr><th>Stage</th><th>Time taken</th><th>Working or waiting?</th></tr></thead>
<tbody>
<tr><td>Arrival to work start</td><td>1 h 45 min</td><td>Waiting for a bay</td></tr>
<tr><td>Inspection to approval</td><td>1 h 30 min</td><td>Waiting for the customer to answer</td></tr>
<tr><td>Approval to part in hand</td><td>1 h 15 min</td><td>Waiting for a part</td></tr>
<tr><td>Actual work and inspection</td><td>2 h 15 min</td><td>Working</td></tr>
<tr><td>Quality check and bill</td><td>45 min</td><td>Mixed</td></tr>
</tbody></table></div>
<p>In this example the car was in the workshop for 7 h 30 min and was worked on for 2 h 15 min. Faster spanner work would save minutes. Faster approval would save an hour.</p>

<h2 id="fixes">Step 2: seven fixes</h2>
<ol>
<li><strong>Stagger drop-offs.</strong> Offer 8:30, 10:00 and 11:30 instead of "come in the morning".</li>
<li><strong>Check parts the evening before</strong> for every booked vehicle.</li>
<li><strong>Inspect within 30 minutes of arrival.</strong> Early findings mean early approvals.</li>
<li><strong>Ask once.</strong> Put all extra work in one message with prices. Three separate calls mean three delays.</li>
<li><strong>Keep a quick bay</strong> for oil changes and small jobs, so they do not queue behind a clutch job.</li>
<li><strong>One technician, one car.</strong> Switching between three half-finished cars slows down all of them.</li>
<li><strong>Prepare the bill during the quality check</strong>, not after the customer arrives.</li>
</ol>

<h2 id="promise">Step 3: promise a time you can keep</h2>
<p>Customers get angrier about a broken promise than a long job. Quote a delivery time after the inspection, add some buffer, and tell the customer early if it changes. A <a href="/blog/how-to-use-live-service-status-link">live service status link</a> does this without phone calls.</p>
<p>Do not save time by skipping the final check. A car that comes back uses a bay twice. See <a href="/blog/reduce-repeat-repairs-in-workshop">how to reduce repeat repairs</a>.</p>

<h2 id="qelvix">How to use Qelvix for this</h2>
<ul>
<li>Take bookings against bay availability, so the morning is spread out.</li>
<li>Assign a technician and a bay on the job card, and update the status as the work moves.</li>
<li>Set reorder levels for common service parts, so low-stock alerts arrive before the shelf is empty.</li>
<li>Check average turnaround in the reports, overall and per technician.</li>
</ul>
<p>For a view of the whole day, read <a href="/blog/a-day-in-a-car-service-workshop">a day in a six-bay workshop</a>.</p>
`,
    faqs: [
      { q: 'How long should a periodic car service take?', a: 'It depends on the model and the service schedule. Time your own common jobs for two weeks and use your own average plus a buffer when promising a delivery time.' },
      { q: 'Will more bays reduce delays?', a: 'Only if cars are really waiting for a bay. If they wait for approvals or parts, a new bay just gives you another place for a car to wait.' },
    ],
  },
  {
    slug: 'reduce-repeat-repairs-in-workshop', short: 'Reduce repeat repairs', tag: 'Garage operations', date: D,
    title: 'Same Complaint Again? How to Reduce Repeat Repairs in Your Workshop',
    seoTitle: 'How to Reduce Repeat Repairs (Comebacks) | Qelvix',
    description: 'Vehicles coming back with the same complaint cost you twice. How to track repeat repairs, find the cause, and use a quality check that prevents comebacks.',
    excerpt: 'A comeback costs the job twice and the customer once. Track them, sort them by cause and stop the common ones.',
    keywords: 'repeat repair, comeback jobs workshop, vehicle quality check, workshop quality control checklist, same problem after service',
    cta: { label: 'See the job card module', href: '/modules/jobcards' },
    asideTitle: 'A quality check that is on record',
    asideText: 'Supervisor sign-off, audit trail and full vehicle history on every job. Try Qelvix free for 30 days.',
    related: ['reduce-car-service-turnaround-time', 'handle-repair-bill-disputes', 'how-to-get-google-reviews-from-customers'],
    answer: 'To reduce repeat repairs, log every vehicle that returns with a related complaint within 30 days and record the cause: wrong diagnosis, poor workmanship, faulty part or poor communication. Then fix the most common cause first. Write complaints in the customer\'s own words, road test before and after, have someone other than the technician do the final check, and call the customer after three days.',
    body: `
<p>A repeat repair is unpaid work in a bay that could be earning. It is also when customers start asking friends for another garage. Most workshops do not know how many they have, because the second visit is written up as a new job.</p>

<h2 id="rate">Count them first</h2>
<p><strong>Repeat repair rate = jobs returned with a related complaint within 30 days ÷ jobs delivered × 100</strong></p>
<p>If 200 vehicles were delivered and 8 came back, the rate is 4%. Mark the second job as a repeat and note the first job's number.</p>

<h2 id="causes">Find the cause</h2>
<div class="table-wrap"><table>
<thead><tr><th>Cause</th><th>How it sounds</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Complaint noted badly</td><td>"I said noise when turning, not when braking"</td><td>Write the customer's words, and when, where and how often it happens</td></tr>
<tr><td>Wrong diagnosis</td><td>Part replaced, problem still there</td><td>Test drive with the customer, confirm the fault before ordering</td></tr>
<tr><td>Workmanship</td><td>Loose clip, oil drip, warning light on</td><td>Checklist and a second pair of eyes</td></tr>
<tr><td>Faulty part</td><td>Failed within days</td><td>Record the batch and vendor, and claim warranty</td></tr>
<tr><td>Not explained</td><td>"Brakes feel different" after new pads</td><td>Explain at delivery what is normal</td></tr>
</tbody></table></div>

<h2 id="check">A final check that works</h2>
<p>The person who did the work should not be the one who passes it. Give the supervisor a short list:</p>
<ul>
<li>Each complaint on the job card tested and closed, one by one</li>
<li>Wheel nuts torqued, fluid levels correct, no leaks after five minutes of idling</li>
<li>No warning lights, no tools or rags left in the bay</li>
<li>Road test on a similar route to where the fault appeared</li>
<li>Old parts kept to show the customer</li>
<li>Car clean, seat and mirrors back in position</li>
</ul>
<p>Combine this with your <a href="/blog/car-service-checklist">car service checklist</a>.</p>

<h2 id="return">When a car does come back</h2>
<ol>
<li>Take it in first, ahead of the queue. Do not argue at the counter.</li>
<li>Give it to a senior technician, with the first job's record.</li>
<li>Do not bill for your own mistake. If it is a new fault, show the customer why before quoting.</li>
<li>Call three days after delivery.</li>
</ol>
<p>If the argument is about money, see <a href="/blog/handle-repair-bill-disputes">how to handle repair bill disputes</a>.</p>

<h2 id="review">Review once a month</h2>
<p>Read the list of repeats with the team for 15 minutes. Look for patterns by part, vendor and type of job. Use it to plan training, not to shame anyone, or people will hide the next one.</p>

<h2 id="qelvix">How to use Qelvix for this</h2>
<ul>
<li>Record complaints and inspection notes on the job card.</li>
<li>Use the quality check step, so a supervisor approves the job before delivery. The audit trail shows who did it.</li>
<li>Open the vehicle's history when it returns, to see the last job, the parts fitted and the technician.</li>
<li>Print a warranty card for parts sold, with the start date and duration.</li>
<li>Ask for feedback on WhatsApp after delivery. Unhappy customers are flagged for a call before they become a bad review.</li>
</ul>
<p>A lower repeat rate also helps your <a href="/blog/reduce-car-service-turnaround-time">turnaround time</a>, because bays are not used twice for one job.</p>
`,
    faqs: [
      { q: 'What counts as a comeback job?', a: 'A vehicle that returns with the same or a related complaint within a set period, commonly 30 days. A completely different fault is a new job.' },
      { q: 'Should technicians pay for repeat repairs?', a: 'Avoid it. Deductions from wages are restricted by law, and staff will hide problems. Reward low repeat rates and train on the common causes.' },
    ],
  },
  {
    slug: 'handle-repair-bill-disputes', short: 'Prevent repair bill disputes', tag: 'Garage operations', date: D,
    title: 'Customer Says the Repair Bill Is Too High: How to Handle and Prevent It',
    seoTitle: 'How to Handle Repair Bill Disputes in a Garage | Qelvix',
    description: 'A customer refuses the repair bill at delivery. What to say, how to settle it, and an approval process with message templates that prevents bill disputes.',
    excerpt: 'What to say at the counter when a customer disputes the bill, and the approval habit that stops it happening.',
    keywords: 'repair bill dispute, customer complaint car service bill, repair estimate approval, garage customer complaint handling, extra work approval message',
    cta: { label: 'See estimates and bookings', href: '/modules/pipeline' },
    asideTitle: 'Agreed before the work starts',
    asideText: 'Estimates marked draft, sent or approved, then turned into the job. Try Qelvix free for 30 days.',
    related: ['how-to-write-a-quotation', 'reduce-repeat-repairs-in-workshop', 'how-to-collect-overdue-payments'],
    answer: 'When a customer disputes a repair bill, stay calm, go through it line by line with the job card and the old parts, and compare it with what was approved. If you added work without asking, reduce the bill. To prevent disputes, give a written estimate, get approval for each extra before doing it, and explain the invoice before asking for payment.',
    body: `
<p>Nearly every bill dispute is a surprise dispute. The customer expected ₹4,000 and sees ₹7,200. Even if every rupee is fair, it feels wrong at the counter.</p>

<h2 id="counter">At the counter: five steps</h2>
<ol>
<li><strong>Move away from the crowd.</strong> Offer a seat. An audience makes both sides stubborn.</li>
<li><strong>Listen first.</strong> "Tell me which part does not look right." Often it is one line, not the whole bill.</li>
<li><strong>Show, do not argue.</strong> Go through the job card, the replaced parts and any photos.</li>
<li><strong>Compare with the approval.</strong> If the extra work was approved, show when. If it was not, that is your mistake.</li>
<li><strong>Settle and write it down.</strong> Give a corrected bill, a goodwill reduction on labour, or agreed part payment.</li>
</ol>

<h2 id="say">What to say</h2>
<div class="table-wrap"><table>
<thead><tr><th>Customer says</th><th>Try this</th></tr></thead>
<tbody>
<tr><td>"The other garage charges half"</td><td>"They may. Let me show you which parts we used and the warranty on them."</td></tr>
<tr><td>"I never asked for this"</td><td>"Let me check the approval. If we did not ask you, you will not pay for it."</td></tr>
<tr><td>"Give me a discount"</td><td>"I cannot change the parts price, but I can take ₹[amount] off labour today."</td></tr>
<tr><td>"The problem is still there"</td><td>"Then we have not finished. Let us drive it together now."</td></tr>
</tbody></table></div>
<p>For that last case, follow the steps in <a href="/blog/reduce-repeat-repairs-in-workshop">reducing repeat repairs</a>.</p>

<h2 id="prevent">The approval habit that prevents it</h2>
<ol>
<li><strong>Written estimate before work</strong>, split into parts, labour and GST, with "extra work will be done only after your approval".</li>
<li><strong>Inspect early</strong>, so all findings go in one message.</li>
<li><strong>Get a clear yes</strong> for each extra, in writing.</li>
<li><strong>Update the total</strong> every time something is added.</li>
<li><strong>Explain the invoice before payment</strong>: what was done, why, and what can wait until next time.</li>
</ol>

<h2 id="message">Approval message to copy</h2>
<p>"Hello [Name], we checked your [vehicle, number]. The service is going as planned. We also found: 1) [front brake pads worn], ₹[amount] including GST, needed now. 2) [wiper blades], ₹[amount], can wait. New total if you approve item 1: ₹[total]. Please reply YES 1, YES BOTH or NO."</p>
<p>Splitting "needed now" from "can wait" builds more trust than any discount.</p>

<h2 id="after">If the bill has already been issued</h2>
<p>Do not edit a GST invoice after giving it to the customer. If the agreed amount is lower, issue a <a href="/blog/gst-credit-note-for-sales-returns">credit note</a> for the difference. If they will pay in parts, note the dates and follow a <a href="/blog/how-to-collect-overdue-payments">payment reminder schedule</a>.</p>

<h2 id="qelvix">How to use Qelvix for this</h2>
<ul>
<li>Make the estimate from your service list and send it. Its status shows draft, sent or approved.</li>
<li>Turn the approved estimate into the job, without retyping.</li>
<li>Record extra work and the customer's answer on the job card. Changes stay in the audit trail.</li>
<li>Create the invoice from the job card, so it matches what was agreed.</li>
</ul>
<p>Want to try it on one vehicle today? Use the free <a href="/tools/job-card-maker">job card and estimate maker</a>.</p>
`,
    faqs: [
      { q: 'Can a garage charge more than the estimate?', a: 'Only for work the customer agreed to. An estimate can change when new faults are found, but tell the customer the new total and get a yes before doing the extra work.' },
      { q: 'Is a phone call enough as approval?', a: 'It is better than nothing, but follow it with a WhatsApp message that repeats the work and the new total, so both sides have a record.' },
    ],
  },
  {
    slug: 'reduce-restaurant-food-wastage', short: 'Reduce food wastage', tag: 'Restaurants', date: D,
    title: 'How to Reduce Food Wastage in a Restaurant Kitchen',
    seoTitle: 'How to Reduce Food Wastage in a Restaurant | Qelvix',
    description: 'Practical ways to reduce restaurant food wastage in India: a waste log, prep planning from past orders, FIFO storage, portion control and menu changes.',
    excerpt: 'Log waste for two weeks, find the three items that cost the most, then fix prep, storage and portions.',
    keywords: 'reduce food wastage in restaurant, restaurant food waste, kitchen waste log, portion control restaurant, food cost control',
    cta: { label: 'See restaurant software', href: '/industries/restaurant' },
    asideTitle: 'Plan prep from real orders',
    asideText: 'An order system, billing, staff and reports for one outlet or a chain. Try Qelvix free for 30 days.',
    related: ['how-to-raise-a-purchase-order', 'business-reports-to-check-every-week', 'stock-mismatch-physical-vs-system'],
    answer: 'Cut restaurant food wastage by logging everything thrown away for two weeks with its reason and cost. Waste comes from three places: spoilage, over-preparation and plate leftovers. Fix spoilage with FIFO and smaller orders, over-preparation by planning from past sales of the same weekday, and leftovers by adjusting portions. Start with the three costliest items, not all of them.',
    body: `
<p>If ingredients cost you ₹3 lakh a month and 6% ends up in the bin, that is ₹18,000 a month. You do not need new equipment to bring it down. You need to know what is being thrown away.</p>

<h2 id="log">Step 1: keep a waste log for two weeks</h2>
<p>Put a sheet and a weighing scale beside the bin. Every entry takes ten seconds.</p>
<div class="table-wrap"><table>
<thead><tr><th>Time</th><th>Item</th><th>Quantity</th><th>Reason</th><th>Cost (₹)</th></tr></thead>
<tbody>
<tr><td>11:10 am</td><td>Coriander</td><td>400 g</td><td>Spoiled</td><td>40</td></tr>
<tr><td>3:45 pm</td><td>Cooked rice</td><td>3 kg</td><td>Made too much</td><td>150</td></tr>
<tr><td>9:30 pm</td><td>Paneer gravy</td><td>1 plate</td><td>Wrong order</td><td>110</td></tr>
<tr><td>10:45 pm</td><td>Naan pieces</td><td>1.5 kg</td><td>Left on plates</td><td>90</td></tr>
</tbody></table></div>
<p>Costs above are examples. Tell the kitchen that nobody will be fined for an entry. If they are, the log will be empty and the bin will not.</p>

<h2 id="spoilage">Step 2: stop spoilage</h2>
<ul>
<li>Label everything with the date received and use the oldest first (FIFO).</li>
<li>Order vegetables and dairy in smaller quantities more often.</li>
<li>Check quantity and quality at the door, and refuse bad produce on the spot.</li>
<li>Note fridge temperatures twice a day.</li>
<li>Put "use today" items on one shelf at eye level.</li>
</ul>
<p>A fixed <a href="/blog/how-to-raise-a-purchase-order">purchase order process</a> stops the chef and the manager from both ordering tomatoes.</p>

<h2 id="prep">Step 3: prepare from past orders, not from habit</h2>
<ol>
<li>Look at the last four same weekdays. Tuesday tells you about Tuesday, not Saturday.</li>
<li>Take the average for each main dish and add a small buffer.</li>
<li>Adjust for rain, festivals, exams and local events.</li>
<li>Cook the second batch only when the first is half gone.</li>
</ol>
<p>Example: dal orders on the last four Tuesdays were 38, 42, 35 and 41. The average is 39, so prepare 43 portions and not the usual 60.</p>

<h2 id="plates">Step 4: read the plates</h2>
<p>If the same side comes back uneaten from many tables, the portion is too large or people do not want it. Offer half portions, ask before adding extra bread, and offer to pack leftovers.</p>
<p>Wrong orders are waste too. Repeat the order to the guest, and send it to the kitchen in writing.</p>

<h2 id="menu">Step 5: let the menu help</h2>
<p>Drop slow dishes that need an ingredient nothing else uses. Use one base gravy across several dishes. Work out the true cost of each plate with the free <a href="/tools/food-cost-calculator">food cost calculator</a>.</p>

<h2 id="qelvix">How to use Qelvix for this</h2>
<p>Take every order in the order system, so you have real numbers per day to plan from, and orders reach the bill without being retyped. Managers of a chain can compare outlets in the reports. If you also want to track kitchen supplies and purchases, tell us how your store room works during the trial and we will show you what fits.</p>
<p>Review waste cost along with sales in your <a href="/blog/business-reports-to-check-every-week">weekly numbers</a>.</p>
`,
    faqs: [
      { q: 'What is a good food waste percentage for a restaurant?', a: 'There is no single figure that suits a buffet and a small cafe alike. Measure your own waste as a percentage of ingredient purchases for two weeks, then reduce it month by month.' },
      { q: 'Can leftover food be donated?', a: 'Unserved food that has been stored safely can often be given to a local food-donation group. Agree pick-up times and safe handling with them first. Food that has been on a guest\'s table should not be reused.' },
    ],
  },
  {
    slug: 'full-and-final-settlement-calculation', short: 'Full and final settlement', tag: 'Payroll and HR', date: D,
    title: 'Full and Final Settlement: How to Calculate It When Staff Leave',
    seoTitle: 'Full and Final Settlement: Calculation & Example | Qelvix',
    description: 'How to calculate full and final settlement in India: unpaid salary, leave encashment, gratuity and deductions, with an example and the two-day wage rule.',
    excerpt: 'What to pay, what to deduct and how fast, with a worked example and an exit checklist for small employers.',
    keywords: 'full and final settlement, full and final settlement calculation, f&f settlement time limit, employee exit checklist, gratuity calculation',
    cta: { label: 'See payroll and HR', href: '/modules/payroll' },
    asideTitle: 'Exit numbers without the hunt',
    asideText: 'Attendance, leave, salary and payslips in one place when someone leaves. Try Qelvix free for 30 days.',
    related: ['how-to-set-up-user-roles-and-permissions', 'move-from-excel-to-erp', 'business-reports-to-check-every-week'],
    answer: 'Full and final settlement is unpaid salary up to the last working day, plus leave encashment, pending bonus or claims, and gratuity if due, minus PF, ESI, tax, advances and agreed recoveries. Under the Code on Wages, in force since 21 November 2025, wages are payable within two working days of the exit. Gratuity has its own limit of 30 days.',
    body: `
<p>When someone leaves a small business, the settlement often waits because attendance is in one book, leave in another and the advance only in the owner's memory. Gather these first and the calculation takes ten minutes.</p>

<h2 id="pay">What to pay and what to deduct</h2>
<div class="table-wrap"><table>
<thead><tr><th>Add</th><th>Deduct</th></tr></thead>
<tbody>
<tr><td>Salary for days worked in the last month</td><td>Employee's PF share, and ESI if covered</td></tr>
<tr><td>Overtime and incentives earned</td><td>Income tax (TDS) and professional tax, where they apply</td></tr>
<tr><td>Encashment of unused leave, as per law and your policy</td><td>Salary advance or loan balance</td></tr>
<tr><td>Bonus due and approved expense claims</td><td>Notice period shortfall, if the contract allows it</td></tr>
<tr><td>Gratuity, if eligible</td><td>Unreturned items, only as law and contract allow</td></tr>
</tbody></table></div>

<h2 id="example">Worked example</h2>
<p>An employee earns ₹24,000 a month, of which ₹18,000 is basic pay. They leave on the 12th of a 30-day month after three years, with 8 days of leave to encash and a ₹2,000 advance outstanding. This firm divides leave pay by 26.</p>
<div class="table-wrap"><table>
<thead><tr><th>Item</th><th>Working</th><th>₹</th></tr></thead>
<tbody>
<tr><td>Salary for 12 days</td><td>24,000 ÷ 30 × 12</td><td>9,600</td></tr>
<tr><td>Leave encashment</td><td>18,000 ÷ 26 × 8</td><td>5,538</td></tr>
<tr><td>Employee PF</td><td>12% of (18,000 ÷ 30 × 12)</td><td>− 864</td></tr>
<tr><td>Advance</td><td>Balance</td><td>− 2,000</td></tr>
<tr><td><strong>Net settlement</strong></td><td></td><td><strong>12,274</strong></td></tr>
</tbody></table></div>
<p>There is no ESI because the salary is above the ₹21,000 limit, and no gratuity because this is a permanent employee with under five years of service. Tax is ignored here.</p>

<h2 id="gratuity">When gratuity is due</h2>
<p>Gratuity is generally payable after five years of continuous service. Under the labour codes, fixed-term employees become eligible after one year, in proportion. The usual formula is <strong>last drawn monthly wages × 15 ÷ 26 × years of service</strong>. For wages of ₹18,000 and six years, that is ₹62,308. The five-year condition does not apply on death or disablement.</p>

<h2 id="time">How fast you must pay</h2>
<p>The Code on Wages asks for wages to be paid within two working days of resignation, dismissal, removal or retrenchment. Gratuity is due within 30 days. Whether leave encashment falls under the two-day rule is debated, and states are notifying their own rules, so the safe practice is to pay everything you can at once. Confirm the rule in your state with your CA or labour consultant.</p>

<h2 id="checklist">Exit checklist</h2>
<ol>
<li>Resignation or termination letter, with the agreed last day</li>
<li>Attendance and leave balance frozen and shown to the employee</li>
<li>Handover of work, keys, tools, uniform, SIM and documents</li>
<li>Logins removed on the last day. See <a href="/blog/how-to-set-up-user-roles-and-permissions">user roles and permissions</a></li>
<li>Settlement statement signed by both sides, and paid by bank transfer</li>
<li>PF and ESI exit date updated, relieving letter and final payslip given</li>
</ol>

<h2 id="qelvix">How to use Qelvix for this</h2>
<p>Qelvix keeps attendance, leave, salary structure, payroll runs and payslips together, with PF and ESI included. When someone leaves, take the days worked and the leave balance from there and give them their last payslip. Work out gratuity and any special recoveries with your CA. If your records are still in spreadsheets, start with <a href="/blog/move-from-excel-to-erp">moving from Excel to an ERP</a>. For the monthly routine, see the <a href="/blog/payroll-process-in-india">payroll process in India</a>, and for quick deductions the <a href="/tools/pf-esi-calculator">PF and ESI calculator</a>.</p>
<p class="note">General guidance, not legal advice. State rules and contracts differ.</p>
`,
    faqs: [
      { q: 'Can an employer hold the full and final settlement?', a: 'Wages earned should not be held back to put pressure on someone who is leaving. Recover only what law and the contract allow, show it in the statement and pay the rest on time.' },
      { q: 'Is full and final settlement needed for someone who worked only two months?', a: 'Yes. They must be paid for the days worked and any dues, less legal deductions. Gratuity will not normally apply.' },
    ],
  },
];
