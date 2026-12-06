// Blog posts. Newest first. Each post answers one search question (see `keywords`), opens with a quick answer
// (for answer engines and skimmers), uses <h2 id="..."> for the table of contents, and links to the page that sells
// the matching Qelvix feature. Tax facts are general guidance with a "check with your CA" line; no prices for Qelvix.

const D = '2026-12-06';

export const posts = [
  {
    slug: 'job-card-format-for-vehicle-service', short: 'Vehicle job card format', tag: 'Garage operations', date: D,
    title: 'Vehicle Job Card Format: Every Field a Garage Needs (Free Template)',
    seoTitle: 'Vehicle Service Job Card Format: Free Template & Fields | Qelvix',
    description: 'A complete job card format for car and bike service: customer, vehicle, complaints, inspection, labour, parts, sign-off. Copy the template or go digital.',
    excerpt: 'The fields every car or bike service job card should have, a copy-ready template, and the mistakes that cost workshops money.',
    keywords: 'job card format, vehicle job card format, car service job card, bike service job card, garage job card template',
    cta: { label: 'See job card software', href: '/job-card-software' },
    asideTitle: 'Stop printing job cards',
    asideText: 'Qelvix job cards update stock, notify the customer on WhatsApp and become the GST invoice. Try it free for 30 days.',
    answer: 'A vehicle job card should record the customer and vehicle (name, phone, registration number, model, odometer), the complaints and inspection findings, the work and labour time, the parts used, the technician and bay, estimated and actual delivery time, and sign-offs from the supervisor and the customer.',
    body: `
<p>A job card is the single most important document in a workshop. It is the instruction to the technician, the record of what was done, the basis for the bill and, if something goes wrong later, your evidence. A weak format leads to forgotten parts on the invoice, disputes with customers and no history when the vehicle comes back.</p>

<h2 id="fields">The fields every job card needs</h2>
<p>Group the fields into six blocks. The template below works for cars and two-wheelers.</p>
<div class="table-wrap"><table>
<thead><tr><th>Block</th><th>Fields</th></tr></thead>
<tbody>
<tr><td>Header</td><td>Job card number, date and time in, branch, service advisor</td></tr>
<tr><td>Customer</td><td>Name, mobile number (WhatsApp), address, GSTIN for business customers</td></tr>
<tr><td>Vehicle</td><td>Registration number, make and model, variant and fuel, odometer reading, fuel level, VIN or chassis number (optional)</td></tr>
<tr><td>Complaints and inspection</td><td>Customer complaints in their words, inspection findings, existing dents and scratches, items left in the vehicle</td></tr>
<tr><td>Work</td><td>Labour items with time, parts with quantity, technician, bay, estimated cost, estimated delivery</td></tr>
<tr><td>Close-out</td><td>Quality check by, customer approval for extra work, delivery time, customer signature</td></tr>
</tbody></table></div>

<h2 id="template">Copy-ready job card template</h2>
<p>Print this layout on A4 or A5, or use it as the checklist for your software.</p>
<div class="note">
<p><strong>JOB CARD No.</strong> ______ &nbsp; <strong>Date/Time in:</strong> ______ &nbsp; <strong>Advisor:</strong> ______</p>
<p><strong>Customer:</strong> ______ &nbsp; <strong>Mobile:</strong> ______ &nbsp; <strong>GSTIN:</strong> ______</p>
<p><strong>Reg. No.:</strong> ______ &nbsp; <strong>Make/Model:</strong> ______ &nbsp; <strong>Odometer:</strong> ______ km &nbsp; <strong>Fuel:</strong> E / ¼ / ½ / ¾ / F</p>
<p><strong>Complaints:</strong> 1. ______ 2. ______ 3. ______</p>
<p><strong>Inspection notes / existing damage:</strong> ______</p>
<p><strong>Labour:</strong> item, hours, rate &nbsp; | &nbsp; <strong>Parts:</strong> part no., name, qty, rate</p>
<p><strong>Technician:</strong> ______ &nbsp; <strong>Bay:</strong> ______ &nbsp; <strong>Est. cost:</strong> ______ &nbsp; <strong>Est. delivery:</strong> ______</p>
<p><strong>Extra work approved by customer (time):</strong> ______</p>
<p><strong>QC by:</strong> ______ &nbsp; <strong>Delivered on:</strong> ______ &nbsp; <strong>Customer signature:</strong> ______</p>
</div>

<h2 id="mistakes">Five job card mistakes that cost money</h2>
<ol>
<li><strong>No odometer or fuel reading.</strong> These settle most "you used my car" disputes in seconds.</li>
<li><strong>Complaints rewritten by the advisor.</strong> Write what the customer said, then add your diagnosis separately.</li>
<li><strong>Parts not written at the moment they are used.</strong> Parts fitted but missing from the card are parts you never bill.</li>
<li><strong>Extra work done without approval.</strong> Record who approved additional work and when, or expect an argument at the counter.</li>
<li><strong>No quality check sign-off.</strong> A named person checking the work catches comebacks before the customer does.</li>
</ol>

<h2 id="paper-vs-digital">Paper or digital job cards?</h2>
<p>Paper works for a few vehicles a day. Past that, the problems add up: cards get lost or smudged, the bill is typed again from the card, nobody knows which bay is free, and the customer has to call to ask whether the vehicle is ready.</p>
<p>A digital job card fixes each of these. In <a href="/job-card-software">Qelvix job card software</a>, the card is searchable by registration number, parts used come out of stock automatically, the customer follows the job on a live link and on WhatsApp, and the closed card becomes the <a href="/garage-billing-software">GST invoice</a> without retyping.</p>

<h2 id="two-wheelers">Job cards for two-wheelers</h2>
<p>Bike workshops handle more vehicles per day with smaller bills, so speed matters more than detail. Keep the same blocks, but use a checklist for routine service items (engine oil, oil filter, air filter, chain lubrication and adjustment, brake check, battery, tyre pressure) and tick them off. See our guide to <a href="/blog/two-wheeler-service-center-management">running a two-wheeler service centre</a>.</p>
`,
    faqs: [
      { q: 'What is a job card in vehicle service?', a: 'It is the work order for one vehicle visit: customer and vehicle details, complaints, work and parts, technician, and sign-offs. It is the basis for the invoice.' },
      { q: 'Is a job card the same as an invoice?', a: 'No. The job card records the work; the invoice charges for it with GST. In good software the invoice is generated from the job card.' },
      { q: 'Should the customer sign the job card?', a: 'Yes, at intake for the complaints and estimate, and again at delivery. It protects both sides.' },
    ],
  },
  {
    slug: 'garage-gst-invoice-format', short: 'Garage GST invoice format', tag: 'Billing and GST', date: D,
    title: 'Garage GST Invoice Format: What to Include for Car and Bike Repairs',
    seoTitle: 'Garage GST Invoice Format for Vehicle Repair (India) | Qelvix',
    description: 'What a garage GST invoice must show: GSTIN, invoice number, labour with SAC, parts with HSN, tax lines and place of supply. With a sample layout.',
    excerpt: 'The mandatory fields on a garage tax invoice, how to show labour and parts, and a sample layout you can check your bills against.',
    keywords: 'garage invoice format GST, car service bill format, vehicle repair invoice GST, SAC code for vehicle repair',
    cta: { label: 'See garage billing software', href: '/garage-billing-software' },
    asideTitle: 'GST bills from the job card',
    asideText: 'Qelvix builds the invoice from the job card with labour, parts and GST lines. Try it free for 30 days.',
    answer: 'A garage GST invoice must show your name, address and GSTIN, a unique serial number and date, the customer\'s name and address (and GSTIN if registered), labour and parts as separate lines with their SAC or HSN codes, quantity and value, the taxable value, the GST rate and amount (CGST and SGST, or IGST), place of supply, and a signature. Check rates and HSN digits with your CA.',
    body: `
<p>Most garage bills mix two kinds of supply: <strong>services</strong> (labour, servicing, repair) and <strong>goods</strong> (spare parts, oil, consumables). Under GST they are usually shown as separate lines, each with its own code and tax rate. Getting the format right keeps your input tax credit customers happy and your returns clean.</p>
<p class="note">This guide is general information, not tax advice. GST rules and rates change; confirm the details for your business with your chartered accountant.</p>

<h2 id="mandatory-fields">Mandatory fields on a tax invoice</h2>
<p>Under the CGST Rules, a tax invoice must carry:</p>
<ul>
<li>Your business name, address and <strong>GSTIN</strong></li>
<li>A <strong>consecutive serial number</strong>, unique for the financial year</li>
<li><strong>Date</strong> of issue</li>
<li>Customer name and address, and the customer's <strong>GSTIN</strong> if they are registered (fleet owners, companies)</li>
<li><strong>HSN code</strong> for goods and <strong>SAC code</strong> for services (the number of digits required depends on your turnover)</li>
<li>Description, quantity and unit, total value, discount, and <strong>taxable value</strong></li>
<li><strong>Tax rate and amount</strong>: CGST and SGST for a customer in your state, or IGST for inter-state</li>
<li><strong>Place of supply</strong>, with state name and code where required</li>
<li>Signature or digital signature of the supplier</li>
</ul>

<h2 id="labour-and-parts">Showing labour and parts</h2>
<p>Labour for maintenance and repair of motor vehicles is generally classified under SAC <strong>998714</strong>. Parts carry the HSN code of each part. Many vehicles and auto parts moved to the 18% GST slab from 22 September 2025 under the GST rate changes, but rates still depend on the item, so take the rate for each part from its HSN classification and your CA's advice.</p>
<p>Show the vehicle registration number and the job card number on the invoice too. They are not GST requirements, but they link the bill to the work and settle questions later.</p>

<h2 id="sample">Sample garage invoice layout</h2>
<div class="table-wrap"><table>
<thead><tr><th>#</th><th>Description</th><th>HSN/SAC</th><th>Qty</th><th>Taxable value</th><th>GST</th></tr></thead>
<tbody>
<tr><td>1</td><td>General service labour</td><td>998714</td><td>1.5 hrs</td><td>₹ ___</td><td>__% CGST + __% SGST</td></tr>
<tr><td>2</td><td>Brake pad set (front)</td><td>Part HSN</td><td>1</td><td>₹ ___</td><td>__% CGST + __% SGST</td></tr>
<tr><td>3</td><td>Engine oil 5W-30</td><td>Part HSN</td><td>4 L</td><td>₹ ___</td><td>__% CGST + __% SGST</td></tr>
</tbody></table></div>
<p>Header: your name, address, GSTIN, invoice number, date. Customer block: name, address, GSTIN if any, vehicle number, job card number. Footer: total taxable value, total tax, invoice total in figures and words, payment received and balance, signature.</p>

<h2 id="e-invoicing">Do garages need e-invoicing?</h2>
<p>E-invoicing (generating an IRN on the government portal) applies to B2B invoices of businesses above the notified turnover threshold, which has been ₹5 crore aggregate turnover since August 2023. Most independent garages are below it, but multi-branch groups and dealers may not be. Check with your CA. Qelvix supports e-invoicing and e-way bills if you need them.</p>

<h2 id="software">Make every bill right automatically</h2>
<p>Typing the bill from a paper job card is where parts get missed and rates get wrong. <a href="/garage-billing-software">Qelvix garage billing</a> builds the invoice from the job card with labour, parts and GST lines, tracks paid and partial payments, and posts to your accounts. Start from a correct <a href="/blog/job-card-format-for-vehicle-service">job card format</a> and the invoice follows.</p>
`,
    faqs: [
      { q: 'What is the SAC code for vehicle repair services?', a: 'Maintenance and repair of motor vehicles is generally classified under SAC 998714. Confirm with your CA for your specific services.' },
      { q: 'Should labour and parts be shown separately on a garage bill?', a: 'Yes, usually. Labour is a service with a SAC code and parts are goods with HSN codes, and they can carry different rates.' },
      { q: 'Can I issue a bill of supply instead of a tax invoice?', a: 'A bill of supply is for composition dealers or exempt supplies. A registered regular-scheme garage issues tax invoices. Ask your CA which applies to you.' },
    ],
  },
  {
    slug: 'how-to-start-a-car-wash-business-in-india', short: 'Start a car wash business', tag: 'Car wash', date: D,
    title: 'How to Start a Car Wash Business in India: A Practical Checklist',
    seoTitle: 'How to Start a Car Wash Business in India: Checklist | Qelvix',
    description: 'Checklist to start a car wash or detailing business in India: format, location, equipment, water, registrations, service menu and repeat customers.',
    excerpt: 'Choosing a format and location, equipment and water, registrations, building a service menu and the systems that bring customers back.',
    keywords: 'how to start car wash business in india, car wash business plan, car detailing business india, car wash setup',
    cta: { label: 'See car wash software', href: '/industries/car-wash' },
    asideTitle: 'Run your wash on Qelvix',
    asideText: 'Wash bays, job cards, live status for customers, billing and reminders. Try it free for 30 days.',
    answer: 'To start a car wash in India: choose a format (wash-only, wash and detailing, or mobile), find a location with road access, space for queueing and a reliable water supply, buy equipment sized to your volume, register the business and GST and get local permissions, build a clear service menu, and set up systems for bookings, billing and repeat visits before you open.',
    body: `
<p>A car wash looks simple: water, soap and a crew. The ones that last get three things right: a location with steady traffic, a service menu that moves customers from a basic wash to higher-value detailing, and a system that brings each car back every few weeks.</p>

<h2 id="format">1. Pick your format</h2>
<ul>
<li><strong>Wash-only bay</strong>: high volume, low ticket, needs traffic and speed.</li>
<li><strong>Wash and detailing studio</strong>: fewer cars, higher tickets from polishing, interior cleaning, ceramic coating and PPF.</li>
<li><strong>Mobile or doorstep wash</strong>: low rent, but logistics and water handling at the customer's location.</li>
</ul>
<p>Many owners start with wash and basic detailing, then add coating and film work as the crew gains skill.</p>

<h2 id="location">2. Choose the location</h2>
<p>Look for visibility from a busy road, easy entry and exit, space for cars to wait without blocking traffic, a drainage connection, and a water source you can rely on in summer. Residential clusters and office areas give repeat weekend and weekday trade respectively.</p>

<h2 id="equipment">3. Equipment and water</h2>
<p>Typical starter equipment: pressure washers, foam lance or foam machine, vacuum cleaners, air compressor, microfibre cloths, chemicals for exterior and interior, and for detailing a dual-action polisher and lighting. Plan water storage and, where possible, water recycling; some cities restrict commercial water use, and recycling cuts cost.</p>

<h2 id="registrations">4. Registrations and permissions</h2>
<p>Common steps include registering the business (proprietorship, partnership or company), GST registration if your turnover crosses the threshold or you want input credit, shop and establishment registration under your state's rules, and local permissions for trade, water and effluent where applicable. Requirements vary by state and city, so confirm with your local authority and CA.</p>

<h2 id="menu">5. Build a service menu</h2>
<p>Customers buy from a menu, not a price list. Group services into tiers:</p>
<div class="table-wrap"><table>
<thead><tr><th>Tier</th><th>Example services</th></tr></thead>
<tbody>
<tr><td>Wash</td><td>Exterior wash, foam wash, steam wash</td></tr>
<tr><td>Clean</td><td>Interior vacuum, upholstery and leather cleaning, engine bay cleaning</td></tr>
<tr><td>Restore</td><td>Machine polishing, clay bar, headlight restoration, scratch removal</td></tr>
<tr><td>Protect</td><td>Wax, ceramic coating, graphene coating, PPF, window tint film</td></tr>
</tbody></table></div>
<p>Price each service on your costs and local competition, and offer a combo that nudges the customer one tier up.</p>

<h2 id="systems">6. Set up systems before day one</h2>
<p>On a busy Sunday you need to know which bay is free, which car is next, what each customer ordered and who has paid. Set up a job card per vehicle, bay tracking, billing and a way to tell customers their car is ready. <a href="/industries/car-wash">Qelvix car wash software</a> does this, and customers follow their car on a live link instead of calling.</p>

<h2 id="repeat">7. Get repeat customers</h2>
<p>A car wash earns most of its profit from regulars. Save every customer's number and vehicle, ask for feedback after each visit, and send a reminder when the next wash or coating maintenance is due. A <a href="/vehicle-service-reminder-software">WhatsApp reminder</a> with a booking button works better than a call.</p>
`,
    faqs: [
      { q: 'How much space does a car wash need?', a: 'It depends on the number of bays and queueing. Plan for at least one wash bay, a drying and interior area, and space for waiting cars off the road.' },
      { q: 'Is a car detailing business profitable in India?', a: 'Detailing services such as polishing, ceramic coating and PPF carry higher tickets than a basic wash, so studios that build skill and trust can earn more per car. Results depend on location, pricing and repeat customers.' },
    ],
  },
  {
    slug: 'how-to-increase-garage-profit', short: 'Increase garage profit', tag: 'Garage operations', date: D,
    title: 'How to Increase Garage Profit: 9 Practical Ways for Indian Workshops',
    seoTitle: 'How to Increase Garage Profit: 9 Practical Ways | Qelvix',
    description: 'Nine practical ways to run a garage or workshop more profitably in India: bill every part, use bays well, track technician productivity, reminders and more.',
    excerpt: 'Where workshops quietly lose money, and nine fixes: from billing every part to bay planning, reminders and technician productivity.',
    keywords: 'how to manage a garage profitably, increase workshop profit, garage business tips india, automobile workshop management',
    cta: { label: 'See garage management software', href: '/industries/garage' },
    answer: 'Garages increase profit by billing every part and labour hour used, keeping bays busy with bookings, cutting comebacks with a quality check, tracking technician productivity, controlling parts stock, collecting dues on time, and bringing customers back with service reminders.',
    body: `
<p>Most workshops do not lose money on big mistakes. They lose it in small leaks: a filter not billed, a bay idle all morning, a customer who never came back. Here are nine fixes.</p>

<h2 id="bill-everything">1. Bill every part and every hour</h2>
<p>Parts fitted but not written down are the most common leak. Record parts and labour on the job card as the work happens, and generate the bill from the job card. See the <a href="/blog/job-card-format-for-vehicle-service">job card format</a>.</p>

<h2 id="bays">2. Keep bays busy</h2>
<p>An empty bay at 10 AM and a queue at 4 PM is lost revenue. Take bookings for slots and check bay availability before promising times.</p>

<h2 id="estimates">3. Estimate before you work</h2>
<p>Written estimates that the customer approves reduce arguments at the counter and make upselling honest: you show what is needed and the customer chooses.</p>

<h2 id="qc">4. Quality check every job</h2>
<p>A comeback costs a bay, a technician and the customer's trust. A named supervisor signing off each job catches most problems first.</p>

<h2 id="technicians">5. Measure technician productivity</h2>
<p>Jobs completed, average turnaround and revenue per technician show who needs training and who deserves a reward. Track it from job cards rather than memory.</p>

<h2 id="stock">6. Control parts stock</h2>
<p>Dead stock ties up cash; missing stock loses jobs. Set reorder levels for fast movers, raise purchase orders, and let parts used on jobs reduce stock automatically.</p>

<h2 id="dues">7. Collect dues</h2>
<p>Track paid, partial and unpaid invoices every week. Fleet and corporate accounts need a monthly statement and a follow-up routine.</p>

<h2 id="reminders">8. Bring customers back</h2>
<p>A reminder when service is due, sent on WhatsApp with a booking button, turns one-time customers into regulars. See <a href="/blog/whatsapp-service-reminders-for-garages">how to set up WhatsApp service reminders</a>.</p>

<h2 id="calls">9. Stop answering "is it ready?"</h2>
<p>Advisors spend hours on status calls. A live status link for each job and WhatsApp updates free that time for selling and customer care.</p>

<h2 id="one-system">Put it in one system</h2>
<p>Each fix is easier when job cards, stock, billing, staff and reminders share the same data. That is what <a href="/industries/garage">Qelvix garage management software</a> does, with reports on revenue, outstanding and technician productivity.</p>
`,
  },
  {
    slug: 'how-to-choose-garage-management-software', short: 'Choosing garage software', tag: 'Buyer\'s guide', date: D,
    title: 'How to Choose Garage Management Software in India: A Buyer\'s Checklist',
    seoTitle: 'Best Garage Management Software India: Buyer\'s Checklist | Qelvix',
    description: 'What to check before you buy garage management software in India: job cards, GST billing, stock, customer updates, payroll, multi-branch, trial and support.',
    excerpt: 'A practical checklist for comparing garage software: the features that matter, questions to ask vendors and how to run a fair trial.',
    keywords: 'best garage management software india, garage software comparison, workshop management software, auto repair software india',
    cta: { label: 'See garage management software', href: '/industries/garage' },
    answer: 'Choose garage software that handles digital job cards, GST billing from the job card, parts stock, customer status updates and reminders, and fits your size (single workshop or many branches). Ask about data import, support and total cost, and test it on your own jobs during a free trial before you commit.',
    body: `
<p>There are many garage software products in India, from free billing apps to full workshop systems. The right one depends less on the longest feature list and more on how well it fits a normal day in your workshop.</p>

<h2 id="must-haves">Must-have features</h2>
<ul>
<li><strong>Digital job cards</strong> with complaints, inspection, labour, parts, technician and bay. See <a href="/job-card-software">job card software</a>.</li>
<li><strong>GST billing from the job card</strong>, with labour and parts lines and payment tracking. See <a href="/garage-billing-software">garage billing software</a>.</li>
<li><strong>Parts inventory</strong> that updates when parts are used, with low-stock alerts.</li>
<li><strong>Customer history</strong> by vehicle registration number.</li>
<li><strong>Customer updates</strong>: a status link or WhatsApp message when the vehicle is ready.</li>
</ul>

<h2 id="nice-to-haves">Features that pay off as you grow</h2>
<ul>
<li>Bookings and bay planning</li>
<li><a href="/vehicle-service-reminder-software">Service reminders</a> on WhatsApp</li>
<li>Technician productivity reports</li>
<li>Staff attendance and payroll</li>
<li>Accounting that posts automatically, so your CA works from the same numbers</li>
<li>Multiple branches under one owner login</li>
</ul>

<h2 id="questions">Questions to ask every vendor</h2>
<ol>
<li>Can I try it free on my own jobs, and for how long?</li>
<li>Will you help me import my customers, vehicles and parts?</li>
<li>Does it work on a phone, through an app or the browser?</li>
<li>How are GST invoices formatted, and can my CA get the data they need?</li>
<li>What does it cost for my modules and branches, and what is extra (WhatsApp, users, support)?</li>
<li>Who do I call when something goes wrong, and in which language?</li>
<li>Can I export my data if I leave?</li>
</ol>

<h2 id="trial">How to run a fair trial</h2>
<p>Pick one week, put every vehicle through the software, and compare: Were any parts missed on bills? How long did intake take? Did customers call less? Could technicians use it without help? A 30-day trial gives enough time to see a full service cycle.</p>

<h2 id="types">Types of products you will find</h2>
<div class="table-wrap"><table>
<thead><tr><th>Type</th><th>Good for</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>Billing apps</td><td>Simple GST invoices</td><td>No job cards, bays or workshop flow</td></tr>
<tr><td>Garage-only systems</td><td>Workshop operations</td><td>Payroll and accounts may need other software</td></tr>
<tr><td>Connected ERP for service businesses</td><td>Workshop plus staff, stock and accounts in one</td><td>Make sure the garage screens are as good as a specialist's</td></tr>
</tbody></table></div>
<p>Qelvix is in the third group. You can compare it directly with specialists on our <a href="/compare/garageplug-alternative">GaragePlug alternative</a> and <a href="/compare/autorox-alternative">Autorox alternative</a> pages.</p>
`,
    faqs: [
      { q: 'Is free garage software good enough?', a: 'Free billing apps are fine for invoices. If you need job cards, bays, stock and customer updates, you need workshop software; try it free first.' },
      { q: 'How long does it take to switch garage software?', a: 'With help importing customers and parts, a single workshop can usually switch within a few weeks of starting a trial.' },
    ],
  },
  {
    slug: 'whatsapp-service-reminders-for-garages', short: 'WhatsApp service reminders', tag: 'Customer engagement', date: D,
    title: 'WhatsApp Service Reminders for Garages: Timing, Templates and Tips',
    seoTitle: 'WhatsApp Service Reminders for Garages: Templates & Timing',
    description: 'How garages and car washes use WhatsApp service reminders: when to send them, message templates, booking buttons, opt-out and what to measure.',
    excerpt: 'When to send service-due reminders, ready-to-use WhatsApp message templates, and how to turn a reminder into a booking.',
    keywords: 'vehicle service reminder whatsapp, garage whatsapp marketing, service due reminder message, car service reminder',
    cta: { label: 'See service reminder software', href: '/vehicle-service-reminder-software' },
    answer: 'Send a WhatsApp service reminder when the vehicle is due based on its last service (for example 90 days or a set distance), keep it short and personal with the vehicle name and number, include one clear action such as a Book button, send at most one follow-up, and always let the customer say Not now.',
    body: `
<p>Customers do not leave your garage because of bad work. Most simply forget when the next service is due and go wherever is convenient that day. A well-timed WhatsApp reminder fixes that.</p>

<h2 id="timing">When to send reminders</h2>
<div class="table-wrap"><table>
<thead><tr><th>Reminder</th><th>Typical timing</th></tr></thead>
<tbody>
<tr><td>Periodic service</td><td>A set number of days after the last service, as your workshop recommends</td></tr>
<tr><td>PPF or coating check</td><td>Before the maintenance or renewal interval</td></tr>
<tr><td>Insurance renewal</td><td>A few weeks before expiry</td></tr>
<tr><td>Seasonal</td><td>Before monsoon or long holidays</td></tr>
</tbody></table></div>
<p>Send between 10 AM and 7 PM. Avoid Sunday mornings unless you are open.</p>

<h2 id="templates">Message templates</h2>
<div class="note">
<p><strong>Service due:</strong> Hi {name}, it has been {days} days since your {vehicle} ({reg no.}) was serviced at {garage}. Shall we book the next one? [Book a slot] [Remind me later] [Not now]</p>
<p><strong>Ready for pickup:</strong> Hi {name}, your {vehicle} is ready. Track and pay here: {link}</p>
<p><strong>Feedback:</strong> Thanks for visiting {garage}, {name}! How was the service on your {vehicle}? [Loved it] [It was okay] [Not happy]</p>
</div>

<h2 id="buttons">Why buttons beat "reply YES"</h2>
<p>A button is one tap; typing is a chore. Offer the next action (pick a slot) right after the customer taps Book, and confirm the booking in the same chat.</p>

<h2 id="rules">Rules that keep customers happy</h2>
<ul>
<li>Message only customers who gave you their number for service updates.</li>
<li>One reminder and at most one follow-up. More feels like spam.</li>
<li>Always offer Not now, and respect it.</li>
<li>Use WhatsApp Business messaging rules and approved templates where required.</li>
</ul>

<h2 id="measure">What to measure</h2>
<p>Track how many reminders were sent, how many turned into bookings, and how many booked customers actually came in. Adjust timing for the reminders that do not convert.</p>

<h2 id="automate">Automate it</h2>
<p>Sending reminders by hand stops the week you get busy. In <a href="/vehicle-service-reminder-software">Qelvix</a> you set reminder rules once, and WhatsApp messages with Book, Remind me later and Not now buttons go out based on each vehicle's last completed job. Status updates and feedback requests are built in too: see <a href="/platform/whatsapp-updates">WhatsApp customer updates</a>.</p>
`,
  },
  {
    slug: 'two-wheeler-service-center-management', short: 'Two-wheeler service centre', tag: 'Two-wheelers', date: D,
    title: 'How to Run a Two-Wheeler Service Centre: Workflow, Stock and Customers',
    seoTitle: 'Two-Wheeler Service Centre Management: Practical Guide | Qelvix',
    description: 'A practical guide to running a bike and scooter service centre: fast intake, service checklists, spare parts stock, billing, delivery and reminders.',
    excerpt: 'How busy bike workshops handle the morning rush: fast intake, a standard service checklist, spares control and reminders.',
    keywords: 'two wheeler service center management, bike service centre software, two wheeler workshop, bike garage business',
    cta: { label: 'See two-wheeler software', href: '/two-wheeler-service-center-software' },
    answer: 'Run a two-wheeler service centre with fast intake by registration number, a standard service checklist, a mechanic and bay plan for the morning rush, spares stock that updates with every job, quick GST billing, a ready-for-pickup message, and reminders for the next service.',
    body: `
<p>Bike and scooter workshops live on volume. Most bikes arrive in the morning, riders want them back by evening, and margins per job are thin. The workshops that do well treat the day like a production line.</p>

<h2 id="intake">Fast intake</h2>
<p>Look up the rider by registration number or mobile, note odometer and complaints, and give them a job number. Under two minutes per bike is the goal at peak time.</p>

<h2 id="checklist">A standard service checklist</h2>
<p>Use the same checklist for every periodic service so nothing is skipped: engine oil, oil filter, air filter, spark plug, chain cleaning, lubrication and adjustment, brakes, clutch and throttle play, battery, lights and horn, tyre pressure, and a test ride. Add the complaint-specific work on top.</p>

<h2 id="planning">Plan mechanics and bays</h2>
<p>Assign bikes to mechanics as they arrive so no one is idle while others are buried. Keep a visible board, or software, showing open, in progress and ready.</p>

<h2 id="spares">Control spares</h2>
<p>Oil, filters, brake shoes, chains and spark plugs move fast. Set reorder levels, and let every part used on a job card reduce stock so the count stays true.</p>

<h2 id="billing">Billing and delivery</h2>
<p>Bill from the job card so consumables are not missed, and send a ready-for-pickup message with the amount so the rider comes prepared to pay. See the <a href="/blog/garage-gst-invoice-format">garage GST invoice format</a>.</p>

<h2 id="repeat">Repeat customers</h2>
<p>Riders forget service dates. A <a href="/blog/whatsapp-service-reminders-for-garages">WhatsApp reminder</a> when the next service is due brings them back before they try another workshop.</p>

<h2 id="software">Software for bike workshops</h2>
<p><a href="/two-wheeler-service-center-software">Qelvix two-wheeler service centre software</a> covers intake, job cards, mechanics, spares, GST billing, WhatsApp updates and reminders, plus attendance and payroll for your mechanics.</p>
`,
  },
  {
    slug: 'salon-staff-commission', short: 'Salon staff commission', tag: 'Salons', date: D,
    title: 'Salon Staff Commission: Common Models and How to Calculate Them',
    seoTitle: 'Salon Staff Commission: Models & How to Calculate | Qelvix',
    description: 'How salons and beauty parlours pay stylist commission: flat percentage, per-service rates, product commission and targets, with worked examples.',
    excerpt: 'Flat, per-service and target-based commission models for stylists, with worked examples and tips to keep it fair.',
    keywords: 'salon staff commission, stylist commission calculation, beauty parlour commission, salon incentive structure',
    cta: { label: 'See salon billing software', href: '/salon-billing-software' },
    answer: 'Most salons pay stylists a fixed salary plus commission: a flat percentage of the services they perform, a different percentage per service type, or a commission that rises after a monthly target. Calculate it from billed invoices (after discounts), keep product commission separate, and show stylists the numbers.',
    body: `
<p>Commission motivates stylists, but a confusing or unfair scheme does the opposite. Pick a simple model, calculate it from billed invoices, and make it visible.</p>

<h2 id="models">Common commission models</h2>
<div class="table-wrap"><table>
<thead><tr><th>Model</th><th>How it works</th><th>Suits</th></tr></thead>
<tbody>
<tr><td>Flat percentage</td><td>The same percentage of every service the stylist performs</td><td>Small salons, simple menus</td></tr>
<tr><td>Per-service rate</td><td>Different percentage per service (for example higher for colour or treatments)</td><td>Salons with varied services</td></tr>
<tr><td>Target-based</td><td>Base percentage, higher after a monthly target</td><td>Growing salons pushing revenue</td></tr>
<tr><td>Product commission</td><td>A separate percentage on retail products sold</td><td>Salons selling retail</td></tr>
</tbody></table></div>

<h2 id="example">Worked example</h2>
<p>A stylist with a 10% service commission and a 15% rate on colour services performs haircuts worth ₹20,000 and colour worth ₹10,000 in a month (after discounts). Commission = 10% × 20,000 + 15% × 10,000 = ₹2,000 + ₹1,500 = ₹3,500. These numbers are only an example; set your own rates.</p>

<h2 id="fair">Keep it fair</h2>
<ul>
<li>Calculate on the amount actually billed, after discounts and before tax.</li>
<li>Decide in advance how packages and memberships are credited.</li>
<li>Split commission when two stylists work on one client, and write the rule down.</li>
<li>Show each stylist their running total during the month.</li>
</ul>

<h2 id="automate">Calculate it automatically</h2>
<p>Commission worked out in a notebook at month end causes arguments. In <a href="/salon-billing-software">Qelvix salon billing</a>, you set a percentage per stylist, optionally per service; commission records are created from each invoice and marked pending or paid. Payroll runs in the same system. See <a href="/industries/salon-beauty-parlour">salon and beauty parlour software</a>.</p>
`,
    faqs: [
      { q: 'Is commission calculated before or after GST?', a: 'Usually on the taxable value, after discounts and before GST. Agree the rule with your staff and apply it consistently.' },
      { q: 'How much commission do salon stylists get in India?', a: 'It varies widely by city, salon type and salary. Set rates that fit your margins and local practice.' },
    ],
  },
];
