// Blog posts. Newest first. Each post answers one search question (see `keywords`), opens with a quick answer
// (for answer engines and skimmers), uses <h2 id="..."> for the table of contents, and links to the page that sells
// the matching Qelvix feature. Tax facts are general guidance with a "check with your CA" line; no prices for Qelvix.

import { indiaPosts1 } from './blog-india-1.mjs';
import { indiaPosts2 } from './blog-india-2.mjs';
import { useCasePosts } from './blog-use-cases.mjs';
import { problemPosts } from './blog-problems.mjs';
import { howToPosts } from './blog-how-to-use.mjs';

const D = '2026-12-06';
const D2 = '2026-12-10';

const basePosts = [
  {
    slug: 'how-to-manage-multiple-restaurant-outlets', short: 'Manage multiple restaurant outlets', tag: 'Restaurants', date: D2,
    title: 'How to Manage Multiple Restaurant Outlets: A Practical Guide for Chain Owners',
    seoTitle: 'How to Manage Multiple Restaurant Outlets | Qelvix',
    description: 'How restaurant chain owners in India keep many outlets consistent: standard processes, outlet managers, daily numbers, staff and payroll, and one system.',
    excerpt: 'Standard processes, the right outlet managers, daily numbers and one system: how to run a restaurant chain without losing control.',
    keywords: 'how to manage multiple restaurant outlets, restaurant chain management, multi outlet restaurant, restaurant chain operations',
    cta: { label: 'See restaurant chain software', href: '/restaurant-chain-management-software' },
    asideTitle: 'Every outlet in one account',
    asideText: 'Qelvix gives each outlet an order system and staff management, and gives you one view of the chain. Try it free for 30 days.',
    answer: 'To manage multiple restaurant outlets, write down how each outlet should work, give every outlet a manager who owns its numbers, look at the same few figures for every outlet every day, run staff attendance and payroll the same way everywhere, and put all outlets on one system so you are not collecting numbers on the phone.',
    body: `
<p>The second outlet is where most restaurant owners feel the strain. With one outlet you are on the floor and see everything. With two or more you have to run the business through people, processes and numbers. Here is what works.</p>

<h2 id="standards">Write down how an outlet should run</h2>
<p>Customers expect the same food and service at every outlet. That only happens when the way of working is written down, not kept in the founder's head.</p>
<ul>
<li>Opening and closing checklists for each outlet.</li>
<li>Recipes and portion sizes for every menu item.</li>
<li>How orders are taken, prepared, served and billed.</li>
<li>Cleaning and food safety routines, with who is responsible.</li>
</ul>

<h2 id="managers">Give every outlet an owner</h2>
<p>Each outlet needs one manager who is accountable for its sales, staff and customer experience. Give them clear targets and the authority to act, and limit what they can see and change to their own outlet.</p>

<h2 id="numbers">Watch the same numbers everywhere</h2>
<div class="table-wrap"><table>
<thead><tr><th>Number</th><th>Why it matters</th><th>How often</th></tr></thead>
<tbody>
<tr><td>Sales and number of orders</td><td>Shows demand and average order value</td><td>Daily</td></tr>
<tr><td>Staff present against the roster</td><td>Short shifts mean slow service</td><td>Daily</td></tr>
<tr><td>Staff cost as a share of sales</td><td>The biggest cost you control after food</td><td>Monthly</td></tr>
<tr><td>Unpaid or part-paid bills</td><td>Catering and corporate orders can go unpaid</td><td>Weekly</td></tr>
<tr><td>Customer complaints</td><td>The first sign an outlet is slipping</td><td>Weekly</td></tr>
</tbody></table></div>
<p>Compare outlets on the same figures. An outlet with high sales but high staff cost may be less healthy than a quieter one.</p>

<h2 id="staff">Run staff the same way at every outlet</h2>
<p>Staff are the hardest part of a chain. Keep one staff register, record attendance and leave the same way at every outlet, and run payroll centrally so PF and ESI are handled correctly. Read our guide to <a href="/blog/restaurant-staff-management">restaurant staff management</a>.</p>

<h2 id="system">Put every outlet on one system</h2>
<p>Different apps or registers at each outlet mean numbers collected on the phone at night and never quite matching. <a href="/restaurant-chain-management-software">Qelvix restaurant chain software</a> gives each outlet an order system and staff management in one account. Managers see their own outlet, you see the whole chain, and bills and payroll post to the same accounts. See <a href="/industries/restaurant">restaurant management software</a>.</p>
`,
    faqs: [
      { q: 'When should a restaurant open a second outlet?', a: 'When the first outlet is consistently profitable, runs well without the owner on the floor every day, and its processes are written down well enough for someone else to repeat.' },
      { q: 'Should each outlet have its own software?', a: 'No. One system for all outlets gives you comparable numbers, one staff register and one set of accounts.' },
    ],
  },
  {
    slug: 'restaurant-staff-management', short: 'Restaurant staff management', tag: 'Restaurants', date: D2,
    title: 'Restaurant Staff Management: Shifts, Attendance, Payroll and Retention',
    seoTitle: 'Restaurant Staff Management: Shifts, Payroll & Tips | Qelvix',
    description: 'A practical guide to restaurant staff management in India: roles, shift planning, attendance, payroll with PF and ESI, and keeping good staff longer.',
    excerpt: 'Roles, shifts, attendance, payroll with PF and ESI, and how to keep good kitchen and service staff.',
    keywords: 'restaurant staff management, restaurant employee management, restaurant staff scheduling, restaurant payroll India, hotel staff attendance',
    cta: { label: 'See restaurant software', href: '/industries/restaurant' },
    answer: 'Good restaurant staff management means clear roles, shifts planned around busy hours, attendance recorded every day, payroll worked out from that attendance with PF and ESI where they apply, and a fair, visible system for leave and pay so good staff stay longer.',
    body: `
<p>Kitchen and service staff make or break a restaurant. Most staff problems, such as short shifts, overtime arguments and people leaving, come from unclear roles and records kept in a notebook. Here is how to fix that.</p>

<h2 id="roles">Define the roles</h2>
<div class="table-wrap"><table>
<thead><tr><th>Area</th><th>Typical roles</th></tr></thead>
<tbody>
<tr><td>Kitchen</td><td>Head chef, cooks, helpers, dishwashers</td></tr>
<tr><td>Service</td><td>Captain or supervisor, stewards, servers</td></tr>
<tr><td>Counter</td><td>Cashier, order taker, packing for takeaway</td></tr>
<tr><td>Management</td><td>Outlet manager, accounts</td></tr>
</tbody></table></div>
<p>Write down what each role does and who they report to. New staff learn faster, and everyone knows who is responsible when something goes wrong.</p>

<h2 id="shifts">Plan shifts around demand</h2>
<ul>
<li>Look at when orders peak (usually lunch and dinner) and put more people on those hours.</li>
<li>Publish the roster a week ahead so staff can plan.</li>
<li>Keep weekly offs fair and rotate weekend duty.</li>
<li>Have a backup list for sudden absences.</li>
</ul>

<h2 id="attendance">Record attendance every day</h2>
<p>Attendance is the basis for salary, overtime and leave. Record it every day, not from memory at month end. Staff marking their own check-in on a phone, with the manager able to see who is in, removes most disputes.</p>

<h2 id="payroll">Run payroll from attendance</h2>
<p>Work out salary from attendance and approved leave, add overtime and deduct advances. Once you cross the thresholds, PF and ESI apply; read our <a href="/blog/pf-and-esi-for-small-business">PF and ESI guide for small businesses</a> and check the current rules with your CA. Give every employee a payslip.</p>

<h2 id="retention">Keep good staff longer</h2>
<ul>
<li>Pay on the same date every month, with a clear payslip.</li>
<li>Make leave rules simple and apply them to everyone.</li>
<li>Train people and promote from within.</li>
<li>Recognise good work in front of the team.</li>
</ul>

<h2 id="software">Manage staff in one system</h2>
<p><a href="/industries/restaurant">Qelvix restaurant software</a> includes employee management with staff records, attendance, leave and <a href="/modules/payroll">payroll with PF and ESI</a>, and staff see their own payslips in the <a href="/modules/employeeportal">self-service portal</a>. It works for one outlet or a <a href="/restaurant-chain-management-software">restaurant chain</a>.</p>
`,
    faqs: [
      { q: 'Do restaurants need to pay PF and ESI?', a: 'Restaurants that cross the employee thresholds must register and contribute. The rules change, so confirm the current position with your CA or the official portals.' },
      { q: 'How do I stop attendance disputes?', a: 'Record attendance daily in a system staff can see, and work out salary from those records instead of from memory.' },
    ],
  },
  {
    slug: 'job-card-format-for-vehicle-service', short: 'Vehicle job card format', tag: 'Garage operations', date: D,
    updated: '2026-12-25',
    title: 'Vehicle Job Card: What It Is, Format and Free Template',
    seoTitle: 'Vehicle Job Card: Meaning, Format & Free Template | Qelvix',
    description: 'What is a job card for a vehicle? See the meaning, every field in the format, a filled example and a free template or PDF maker for car and bike service.',
    excerpt: 'The fields every car or bike service job card should have, a copy-ready template, and the mistakes that cost workshops money.',
    keywords: 'job card format, vehicle job card format, car service job card, bike service job card, garage job card template',
    cta: { label: 'See job card software', href: '/job-card-software' },
    asideTitle: 'Stop printing job cards',
    asideText: 'Qelvix job cards update stock, notify the customer on WhatsApp and become the GST invoice. Try it free for 30 days.',
    answer: 'A vehicle job card is the work order a garage opens for one car or bike visit. It should record the customer and vehicle (name, phone, registration number, model, odometer), the complaints and inspection findings, the work and labour time, the parts used, the technician and bay, estimated and actual delivery time, and sign-offs from the supervisor and the customer.',
    body: `
<p>A job card is the single most important document in a workshop. It is the instruction to the technician, the record of what was done, the basis for the bill and, if something goes wrong later, your evidence. A weak format leads to forgotten parts on the invoice, disputes with customers and no history when the vehicle comes back.</p>

<h2 id="meaning">What is a job card for a vehicle?</h2>
<p>A job card is opened when the vehicle arrives and closed when it leaves. The advisor writes what the customer reports, the technician adds the work and parts, the supervisor signs the quality check, and the cashier bills from it. It is also called a repair order, a work order or a service job card.</p>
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

<p>To fill it in on your phone and download a PDF, use the <a href="/tools/job-card-maker">free job card maker</a>.</p>

<h2 id="example">A filled job card example</h2>
<div class="table-wrap"><table>
<thead><tr><th>Field</th><th>Sample entry</th></tr></thead>
<tbody>
<tr><td>Vehicle</td><td>Petrol hatchback, 42,310 km, fuel half</td></tr>
<tr><td>Complaint</td><td>"Noise from the front when I brake"</td></tr>
<tr><td>Inspection</td><td>Front brake pads worn, small dent on left rear door (old)</td></tr>
<tr><td>Work</td><td>Replace front pads, clean calipers, road test</td></tr>
<tr><td>Parts</td><td>Front brake pad set, 1</td></tr>
<tr><td>Approval</td><td>Estimate approved by customer at 10:40 am</td></tr>
<tr><td>Close-out</td><td>Quality check done, delivered 4:15 pm</td></tr>
</tbody></table></div>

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
    slug: 'how-to-start-a-car-wash-business-in-india', updated: '2026-12-25', short: 'Start a car wash business', tag: 'Car wash', date: D,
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

<h3 id="cost">How to estimate the investment</h3>
<p>Costs differ widely by city and format, so build your own figure from quotes instead of relying on a number from the internet. List these heads:</p>
<ul>
<li><strong>One time:</strong> rent deposit, flooring and drainage, water storage and treatment, machines, signage, electrical work.</li>
<li><strong>Every month:</strong> rent, salaries, water and power, chemicals, repairs, marketing.</li>
<li><strong>Reserve:</strong> at least three months of running cost, because regulars take time to build.</li>
</ul>
<p>Then find the number of cars you need. If monthly costs are ₹1,50,000 and each wash leaves ₹250 after chemicals and water, you need 600 cars a month, or about 23 a day over 26 days. These figures are only an example. Try your own in the free <a href="/tools/break-even-calculator">break-even calculator</a>.</p>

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
      { q: 'How many cars a day does a car wash need to break even?', a: 'Divide your monthly fixed costs by what each wash leaves after chemicals and water, then divide by working days. For example, ₹1,50,000 divided by ₹250 is 600 cars a month, or about 23 a day over 26 days.' },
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
<p>A comeback costs a bay, a technician and the customer's trust. A named supervisor signing off each job catches most problems first. See <a href="/blog/reduce-repeat-repairs-in-workshop">how to reduce repeat repairs</a>.</p>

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
    seoTitle: 'How to Choose Garage Software: Buyer\'s Checklist | Qelvix',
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
    seoTitle: 'Two-Wheeler Service Centre Management Guide | Qelvix',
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

  {
    slug: 'how-to-start-a-garage-business-in-india', short: 'Start a garage business', tag: 'Garage operations', date: D,
    title: 'How to Start a Garage Business in India: Licences, Setup and First Customers',
    seoTitle: 'How to Start a Garage Business in India (Guide) | Qelvix',
    description: 'Start a car or bike garage in India: choose a format, location, licences and registrations, equipment, staff, pricing and how to win your first customers.',
    excerpt: 'Format, location, registrations, equipment, staff and the systems that bring customers back: a practical checklist for opening a workshop.',
    keywords: 'how to start a garage business in India, car garage business plan, bike service centre business, auto workshop setup, garage licence India',
    cta: { label: 'See garage management software', href: '/industries/garage' },
    asideTitle: 'Open with the right system',
    asideText: 'Start with digital job cards, GST billing and WhatsApp updates from day one. Try Qelvix free for 30 days.',
    answer: 'To start a garage in India: pick a format (general repair, two-wheeler, multi-brand car service or a specialist such as AC or denting), find a location with road access and parking, complete registrations (trade licence, shop and establishment, GST if your turnover crosses the threshold, Udyam, and pollution or fire clearances where your state requires them), buy core equipment, hire one or two skilled technicians, and set up job cards, billing and reminders from the first day.',
    body: `
<p>India has a huge and growing number of vehicles, and many owners prefer a trusted local workshop to an authorised dealer once the warranty ends. That is the opportunity. The garages that last are the ones that are organised from day one: clear job cards, honest bills, and customers who are reminded to come back.</p>

<h2 id="format">1. Choose your format</h2>
<div class="table-wrap"><table>
<thead><tr><th>Format</th><th>What it needs</th><th>Good for</th></tr></thead>
<tbody>
<tr><td>Two-wheeler service centre</td><td>Small space, fast turnaround, spares stock</td><td>Dense residential areas, high volume</td></tr>
<tr><td>Multi-brand car service</td><td>Bays, lift, diagnostics, skilled technicians</td><td>Cars out of warranty, fleets</td></tr>
<tr><td>Specialist (AC, electrical, denting and painting)</td><td>Specialist tools and one strong expert</td><td>Referrals from other garages</td></tr>
<tr><td>Car wash and detailing add-on</td><td>Water, drainage, pressure washers</td><td>Extra revenue while cars are in for service</td></tr>
</tbody></table></div>

<h2 id="location">2. Location and space</h2>
<ul>
<li>Road access and space for customers to park and for vehicles to wait.</li>
<li>Enough floor area for the number of bays you plan, plus a small parts store and a customer counter.</li>
<li>Power supply for compressors and lifts, water and drainage, and ventilation for painting work.</li>
<li>Check local zoning: some residential areas do not allow workshops.</li>
</ul>

<h2 id="registrations">3. Licences and registrations</h2>
<p>Requirements vary by state and city, so confirm the list with your local body and a chartered accountant. Most garages need:</p>
<ul>
<li><strong>Trade licence</strong> from the municipal corporation or panchayat.</li>
<li><strong>Shop and establishment registration</strong> under your state's law.</li>
<li><strong>GST registration</strong> once your turnover crosses the threshold (₹20 lakh for most service businesses, lower in some special category states), or earlier if you want to claim input tax credit or serve business customers. See our <a href="/blog/garage-gst-invoice-format">garage GST invoice guide</a>.</li>
<li><strong>Udyam (MSME) registration</strong>, which is free and helps with loans and schemes.</li>
<li><strong>Pollution control and fire clearances</strong> where your state or the size of the workshop requires them, especially for painting and washing.</li>
</ul>

<h2 id="equipment">4. Equipment to start with</h2>
<p>Start with what your format needs and add the rest as work grows: hand tool kits, an air compressor and pneumatic tools, a hydraulic lift or jacks and stands, an OBD diagnostic scanner, a battery tester and charger, a wheel balancer if you do tyres, and a pressure washer. Keep a list of every tool with its purchase date and service history; an <a href="/modules/assets">asset register</a> makes this easy.</p>

<h2 id="people">5. People</h2>
<p>One experienced technician who customers trust is worth more than three helpers. Pay clearly, record attendance and overtime from day one, and decide how you will reward good work. If you employ enough people for PF and ESI to apply, set those up properly. Our guide to <a href="/blog/pf-and-esi-for-small-business">PF and ESI for small businesses</a> explains the basics.</p>

<h2 id="pricing">6. Pricing and billing</h2>
<p>Publish a simple rate card for common jobs (general service, oil change, brake pads, wheel alignment) so customers know what to expect. Bill labour and parts separately with the correct GST on each line. Never fit a part that is not on the job card. <a href="/garage-billing-software">Garage billing software</a> that builds the invoice from the job card stops these leaks.</p>

<h2 id="customers">7. Your first customers</h2>
<ul>
<li>Create a Google Business Profile with photos, hours and your phone number, and ask happy customers for reviews.</li>
<li>Offer a free check-up camp for the neighbourhood in your first month.</li>
<li>Send the customer a live status link and a WhatsApp message when the vehicle is ready.</li>
<li>Remind every customer when their next service is due. This is where repeat business comes from; see <a href="/blog/whatsapp-service-reminders-for-garages">WhatsApp service reminders</a>.</li>
</ul>

<h2 id="systems">8. Set up systems on day one</h2>
<p>It is far easier to start organised than to fix a messy workshop later. A system like <a href="/industries/garage">Qelvix for garages</a> gives you digital job cards, GST invoices with e-invoice and e-way bill support, parts stock, staff attendance and payroll, and WhatsApp updates in one place, on your phone or computer.</p>
`,
    faqs: [
      { q: 'Do I need GST registration to start a garage?', a: 'Only once your turnover crosses the registration threshold, unless you choose to register earlier, for example to serve business customers. Check the current threshold for your state with a CA.' },
      { q: 'What licence is needed for a car workshop in India?', a: 'Usually a trade licence from the local body and shop and establishment registration, plus pollution and fire clearances where your state requires them. Requirements vary, so check locally.' },
      { q: 'How many technicians do I need to start?', a: 'Many garages start with one experienced technician and one helper per working bay, and add staff as the number of daily jobs grows.' },
    ],
  },
  {
    slug: 'pf-and-esi-for-small-business', short: 'PF and ESI basics', tag: 'Payroll and HR', date: D,
    title: 'PF and ESI for Small Businesses in India: Who Must Pay and How Much',
    seoTitle: 'PF and ESI for Small Business in India: Rates | Qelvix',
    description: 'When PF and ESI apply to a small business in India, the contribution rates for employer and employee, how to calculate them and how to stay compliant.',
    excerpt: 'Which businesses must register, what employer and employee pay, a worked example and the monthly routine that keeps you compliant.',
    keywords: 'PF and ESI for small business, ESI contribution rate, PF contribution rate, payroll compliance India, PF ESI calculation',
    cta: { label: 'See payroll with PF and ESI', href: '/modules/payroll' },
    asideTitle: 'Let payroll do the maths',
    asideText: 'Qelvix payroll works out PF and ESI from attendance and salary, and shares payslips with staff. Try it free for 30 days.',
    answer: 'PF (Employees\' Provident Fund) generally applies once an establishment has 20 or more employees, with employer and employee each contributing 12% of eligible wages up to the statutory wage ceiling. ESI generally applies to establishments with 10 or more employees in notified areas and covers employees earning up to ₹21,000 a month, with the employer paying 3.25% and the employee 0.75% of gross wages. Rules change, so confirm current figures with EPFO, ESIC or your CA.',
    body: `
<p>PF and ESI are the two social security contributions most small businesses in India deal with. Garages, clinics, salons and shops often cross the thresholds as they grow, sometimes without noticing. Here is what you need to know. This is general guidance, not legal advice: labour rules were updated under the Code on Social Security, so check the current position with your CA or the official portals.</p>

<h2 id="pf">Provident Fund (PF)</h2>
<ul>
<li><strong>Who:</strong> establishments with 20 or more employees are generally covered. Smaller businesses can register voluntarily.</li>
<li><strong>How much:</strong> the employee contributes 12% of basic pay plus dearness allowance. The employer also contributes 12%, of which part goes to the Employees' Pension Scheme (8.33%) and the rest to the employee's PF account.</li>
<li><strong>Wage ceiling:</strong> mandatory contributions are calculated up to a statutory wage ceiling. EPFO has revised rules in 2026, so check the current ceiling on the EPFO website.</li>
<li><strong>When:</strong> contributions and the monthly return (ECR) are due within 15 days of the end of the month.</li>
</ul>

<h2 id="esi">Employees' State Insurance (ESI)</h2>
<ul>
<li><strong>Who:</strong> establishments with 10 or more employees in areas where ESI is notified. It covers employees earning up to ₹21,000 a month (₹25,000 for persons with disabilities).</li>
<li><strong>How much:</strong> employer 3.25% and employee 0.75% of gross wages. Employees with a very low average daily wage are exempt from their own share; the employer still pays.</li>
<li><strong>Benefits:</strong> medical care for the employee and family, sickness and maternity benefits, and more, through ESIC.</li>
</ul>

<h2 id="example">Worked example</h2>
<p>A technician earns ₹18,000 a month gross, of which ₹12,000 is basic pay plus DA. Both PF and ESI apply.</p>
<div class="table-wrap"><table>
<thead><tr><th>Scheme</th><th>Employee pays</th><th>Employer pays</th></tr></thead>
<tbody>
<tr><td>PF (12% of ₹12,000)</td><td>₹1,440</td><td>₹1,440 (EPS ₹1,000 + PF ₹440)</td></tr>
<tr><td>ESI (on ₹18,000)</td><td>₹135 (0.75%)</td><td>₹585 (3.25%)</td></tr>
</tbody></table></div>
<p>Take-home before other deductions: ₹18,000 − ₹1,440 − ₹135 = ₹16,425. Figures are rounded for illustration.</p>

<h2 id="routine">A simple monthly routine</h2>
<ol>
<li>Close attendance, leave and overtime for the month.</li>
<li>Run payroll and check PF and ESI for each employee.</li>
<li>Pay contributions and file the returns before the due dates.</li>
<li>Share payslips that show every deduction.</li>
<li>Register new joiners on the portals from their first month.</li>
</ol>

<h2 id="mistakes">Common mistakes</h2>
<ul>
<li>Splitting salary into allowances to cut the PF base. Check what counts as wages under current rules before you do this.</li>
<li>Forgetting to register when headcount crosses the threshold.</li>
<li>Paying late. Interest and damages add up quickly.</li>
<li>Calculating by hand in a spreadsheet that nobody else understands.</li>
</ul>

<h2 id="software">Do it in payroll software</h2>
<p><a href="/modules/payroll">Qelvix payroll</a> takes attendance from the same system your staff use every day, works out PF and ESI, and creates payslips that staff can see in their <a href="/modules/employeeportal">self-service portal</a>. It suits garages, clinics, salons and <a href="/industries/logistics">logistics companies</a> with growing teams.</p>
`,
    faqs: [
      { q: 'Is PF mandatory for less than 20 employees?', a: 'Generally no, but a business can register voluntarily, and some industries are covered differently. Check with EPFO or your CA.' },
      { q: 'What is the ESI salary limit?', a: 'ESI covers employees earning up to ₹21,000 a month (₹25,000 for persons with disabilities), in establishments where ESI applies.' },
      { q: 'Can PF and ESI both apply to one employee?', a: 'Yes. An employee earning within the ESI limit in an establishment covered by both schemes contributes to both.' },
    ],
  },
  {
    slug: 'e-invoicing-for-small-business', short: 'E-invoicing guide', tag: 'Billing and GST', date: D,
    title: 'GST E-Invoicing for Small Businesses: Who Needs It, IRN and the 30-Day Rule',
    seoTitle: 'GST E-Invoicing for Small Business: Limit & IRN | Qelvix',
    description: 'Who must issue GST e-invoices in India, the ₹5 crore turnover limit, how IRN and QR codes work, the 30-day reporting rule and how e-way bills fit in.',
    excerpt: 'The turnover limit, what an IRN is, the 30-day reporting rule for larger businesses, and how to e-invoice without extra typing.',
    keywords: 'e-invoicing for small business, GST e-invoice limit, e-invoice turnover limit, IRN, e-invoice 30 day rule, e-way bill',
    cta: { label: 'See GST invoicing', href: '/modules/invoices' },
    asideTitle: 'E-invoice from the bill itself',
    asideText: 'Qelvix invoices support e-invoicing (IRN) and e-way bills, straight from your sales. Try it free for 30 days.',
    answer: 'GST e-invoicing is mandatory for businesses whose aggregate annual turnover has exceeded ₹5 crore in any financial year since 2017-18, for business-to-business invoices. Each invoice is reported to the Invoice Registration Portal (IRP), which returns an Invoice Reference Number (IRN) and a signed QR code. Since 1 April 2025, businesses with turnover of ₹10 crore or more must report each invoice within 30 days of its date.',
    body: `
<p>E-invoicing does not mean making a PDF. It means reporting each business-to-business invoice to the government's Invoice Registration Portal, which validates it and returns a unique reference. Here is what small and growing businesses need to know. This is general guidance; confirm the current rules with your CA.</p>

<h2 id="who">Who needs to e-invoice</h2>
<ul>
<li>Businesses whose aggregate annual turnover exceeded <strong>₹5 crore</strong> in any financial year from 2017-18 onwards (in force since 1 August 2023).</li>
<li>It applies to <strong>B2B</strong> invoices, credit and debit notes, and exports. Invoices to consumers (B2C) are not e-invoiced.</li>
<li>Some sectors are exempt, such as banks and insurers, goods transport agencies and passenger transport.</li>
</ul>
<p>Most garages, salons and clinics bill consumers, so e-invoicing mainly affects their business customers: fleets, companies and dealers. Once you cross the limit, you must e-invoice every B2B invoice.</p>

<h2 id="irn">How it works: IRN and QR code</h2>
<ol>
<li>You create the invoice as usual in your billing software.</li>
<li>The invoice details are sent to the IRP in the standard format.</li>
<li>The IRP checks it and returns an <strong>IRN</strong> (Invoice Reference Number) and a <strong>signed QR code</strong>.</li>
<li>You print the QR code on the invoice. The details flow into GST returns, which reduces mismatches.</li>
</ol>

<h2 id="thirty-days">The 30-day reporting rule</h2>
<p>From 1 April 2025, businesses with aggregate annual turnover of <strong>₹10 crore or more</strong> must report an invoice to the IRP within <strong>30 days</strong> of the invoice date. Late invoices are rejected, and the buyer may lose input tax credit on them. Report invoices as you create them, not at the end of the month.</p>

<h2 id="eway">Where e-way bills fit in</h2>
<p>An e-way bill is needed to move goods above the value limit (generally ₹50,000 per consignment). When you e-invoice, e-way bill details can be generated from the same data, so you do not type them twice. This matters for <a href="/industries/retail-showroom">retail showrooms</a> and <a href="/industries/logistics">logistics companies</a>.</p>

<h2 id="checklist">Getting ready</h2>
<ul>
<li>Check your aggregate turnover across all GSTINs on the same PAN.</li>
<li>Keep customer GSTINs, addresses and HSN or SAC codes correct in your masters.</li>
<li>Use billing software that supports e-invoicing so the IRN comes back onto the invoice.</li>
<li>Decide who in your team handles rejected or cancelled invoices.</li>
</ul>

<h2 id="software">E-invoicing in Qelvix</h2>
<p><a href="/modules/invoices">Qelvix invoicing</a> creates GST invoices from your job cards and sales, supports e-invoicing (IRN) and e-way bills, tracks payments, and posts everything to your <a href="/modules/accounting">accounts</a>. See also our <a href="/blog/garage-gst-invoice-format">garage GST invoice format</a>.</p>
`,
    faqs: [
      { q: 'Is e-invoicing required for B2C invoices?', a: 'No. E-invoicing applies to B2B invoices, credit and debit notes and exports. B2C invoices of businesses above the limit carry a dynamic QR code instead.' },
      { q: 'What is the current e-invoice turnover limit?', a: 'Aggregate turnover above ₹5 crore in any financial year since 2017-18. Check for later changes with your CA.' },
      { q: 'Can I cancel an e-invoice?', a: 'An IRN can be cancelled on the portal within a short window after generation (generally 24 hours). After that, issue a credit note.' },
    ],
  },
  {
    slug: 'car-service-checklist', updated: '2026-12-25', short: 'Car service checklist', tag: 'Garage operations', date: D,
    title: 'Car Service Checklist: What a Periodic Service Should Cover',
    seoTitle: 'Car Service Checklist: Full List for Every Service | Qelvix',
    description: 'Full car service checklist: what is checked, topped up and replaced in a general or periodic service, from engine oil and brakes to tyres and road test.',
    excerpt: 'Every item a periodic car service should check, grouped the way a technician works, plus how to show the customer what was done.',
    keywords: 'car service checklist, periodic maintenance checklist, car general service list, garage service checklist, car maintenance schedule India',
    cta: { label: 'See job card software', href: '/job-card-software' },
    asideTitle: 'Make the checklist a habit',
    asideText: 'Put this checklist on every Qelvix job card and let the customer see progress live. Try it free for 30 days.',
    answer: 'A periodic car service should cover engine oil and oil filter, air and cabin filters, fuel filter where due, coolant, brake fluid and other fluids, brakes, steering and suspension, battery and electricals, lights and wipers, tyres and wheel alignment, a scan for fault codes, and a road test. Follow the intervals in the vehicle\'s owner\'s manual.',
    body: `
<p>A written checklist makes every service consistent, whichever technician does it, and gives the customer proof of what was checked. Use the groups below as your template. Service intervals and parts vary by make and model, so always follow the owner's manual.</p>

<h2 id="engine">Engine and fluids</h2>
<ul>
<li>Engine oil and oil filter (replace as per interval)</li>
<li>Coolant level and condition, hoses and radiator</li>
<li>Brake fluid level and condition</li>
<li>Power steering fluid (where fitted) and washer fluid</li>
<li>Transmission or gearbox oil (check, replace as per interval)</li>
<li>Drive belts for wear and tension</li>
<li>Spark plugs (petrol) as per interval</li>
</ul>

<h2 id="filters">Filters</h2>
<ul>
<li>Air filter: clean or replace</li>
<li>Cabin (AC) filter: clean or replace</li>
<li>Fuel filter: replace as per interval, especially on diesel vehicles</li>
</ul>

<h2 id="brakes">Brakes, steering and suspension</h2>
<ul>
<li>Brake pads, discs, shoes and drums for wear</li>
<li>Handbrake adjustment</li>
<li>Steering play, tie rod ends and ball joints</li>
<li>Shock absorbers, bushes and suspension links</li>
</ul>

<h2 id="electrical">Battery and electricals</h2>
<ul>
<li>Battery terminals, charge and health test</li>
<li>Headlights, indicators, brake lights and horn</li>
<li>Wipers and washers</li>
<li>Scan for fault codes with an OBD scanner</li>
<li>AC cooling performance</li>
</ul>

<h2 id="tyres">Tyres and wheels</h2>
<ul>
<li>Tyre pressure, including the spare</li>
<li>Tread depth and uneven wear</li>
<li>Tyre rotation, wheel alignment and balancing if needed</li>
</ul>

<h2 id="types">Basic, general or major service: what is included?</h2>
<div class="table-wrap"><table>
<thead><tr><th>Item</th><th>Basic</th><th>General</th><th>Major</th></tr></thead>
<tbody>
<tr><td>Engine oil and oil filter</td><td>Replace</td><td>Replace</td><td>Replace</td></tr>
<tr><td>Air and cabin filters</td><td>Check</td><td>Clean or replace</td><td>Replace</td></tr>
<tr><td>Brakes</td><td>Look</td><td>Measure and clean</td><td>Measure, clean and service</td></tr>
<tr><td>Coolant and brake fluid</td><td>Top up</td><td>Test and top up</td><td>Replace if due</td></tr>
<tr><td>Spark plugs and fuel filter</td><td>No</td><td>Check if due</td><td>Replace if due</td></tr>
<tr><td>Fault code scan and road test</td><td>Optional</td><td>Yes</td><td>Yes</td></tr>
</tbody></table></div>
<p>Workshops name these packages differently, so write what is included next to the name. The owner's manual decides what is due.</p>

<h2 id="finish">Finishing</h2>
<ul>
<li>Underbody check for leaks and damage</li>
<li>Lubricate door hinges and locks</li>
<li>Road test by a senior technician</li>
<li>Wash and vacuum (if part of the package)</li>
<li>Reset the service reminder and note the next service due date and kilometres</li>
</ul>

<h2 id="customer">Show the customer what was done</h2>
<p>Attach the checklist to the <a href="/blog/job-card-format-for-vehicle-service">job card</a>, note anything that needs attention at the next visit, and send the summary with the bill. In <a href="/job-card-software">Qelvix job cards</a>, the customer follows the service on a live link, gets the bill on WhatsApp, and is reminded automatically when the next service is due.</p>
`,
    faqs: [
      { q: 'How often should a car be serviced in India?', a: 'Follow the owner\'s manual. Many cars specify a service every 10,000 km or 12 months, whichever comes first, but intervals vary by make, model and usage.' },
      { q: 'What is included in a car general service?', a: 'Usually an oil and oil filter change, filter checks or replacement, fluid top-ups, brake and suspension checks, a battery and electrical check, tyre checks and a road test.' },
    ],
  },
  {
    slug: 'spare-parts-inventory-management', short: 'Spare parts inventory', tag: 'Inventory', date: D,
    title: 'Spare Parts Inventory Management for Garages and Service Centres',
    seoTitle: 'Spare Parts Inventory Management for Garages | Qelvix',
    description: 'How garages and service centres can manage spare parts stock: ABC analysis, reorder levels, bin locations, counting, warranties and cutting dead stock.',
    excerpt: 'Stop running out of fast movers and sitting on dead stock: ABC analysis, reorder levels, counting routines and warranty tracking.',
    keywords: 'spare parts inventory management, garage inventory management, auto parts stock management, reorder level, dead stock',
    cta: { label: 'See inventory software', href: '/modules/inventory' },
    asideTitle: 'Stock that counts itself',
    asideText: 'Qelvix takes parts out of stock as they go on a job card and warns you before you run out. Try it free for 30 days.',
    answer: 'Good spare parts inventory management means knowing what you have and where, keeping fast-moving parts in stock with reorder levels, buying slow-moving parts only to order, counting regularly, tracking warranties, and making sure every part used on a job is billed. Software that links parts to job cards does most of this automatically.',
    body: `
<p>Parts are often the biggest amount of money sitting in a workshop. Too little stock and vehicles wait; too much and cash is stuck on shelves. Here is a practical way to get it under control.</p>

<h2 id="abc">1. Sort parts with ABC analysis</h2>
<div class="table-wrap"><table>
<thead><tr><th>Class</th><th>What it is</th><th>How to manage it</th></tr></thead>
<tbody>
<tr><td>A</td><td>The few parts that make up most of your parts sales (oil, filters, brake pads, batteries)</td><td>Never run out. Set reorder levels and review weekly.</td></tr>
<tr><td>B</td><td>Regular movers</td><td>Keep modest stock, review monthly.</td></tr>
<tr><td>C</td><td>Rarely used parts</td><td>Order only against a job. Do not stock.</td></tr>
</tbody></table></div>

<h2 id="reorder">2. Set reorder levels</h2>
<p>For each A and B part, set a minimum quantity based on how many you use while waiting for a delivery, plus a small buffer. When stock falls below it, raise a <a href="/modules/purchasing">purchase order</a>. A simple rule: reorder level = average daily use × supplier lead time in days + safety stock.</p>

<h2 id="bins">3. Give every part a place</h2>
<p>Label racks and bins and record the location against each part. Technicians find parts faster, and counting becomes easier.</p>

<h2 id="issue">4. Issue parts against job cards only</h2>
<p>The most common leak in a workshop is a part fitted but never billed. Make it a rule that parts leave the store only against a job card. When the job card becomes the invoice, every part is charged.</p>

<h2 id="count">5. Count regularly</h2>
<ul>
<li>Count A parts every week or two, and everything else monthly or quarterly.</li>
<li>Investigate differences immediately: wrong entry, unbilled part or loss.</li>
<li>Count before you close the financial year.</li>
</ul>

<h2 id="warranty">6. Track warranties</h2>
<p>Batteries, tyres and many parts carry warranties. Record the part, the vehicle and the date sold, and give the customer a warranty card. When a claim comes in, you can check it in seconds.</p>

<h2 id="dead-stock">7. Clear dead stock</h2>
<p>List parts that have not moved in six months or more. Return them to the supplier if possible, offer them to other garages, or discount them. Then stop buying them for stock. For a week-by-week plan, see <a href="/blog/how-to-clear-dead-stock">how to clear dead stock</a>.</p>

<h2 id="software">Do it with software</h2>
<p><a href="/modules/inventory">Qelvix inventory</a> keeps stock across branches, takes parts out as they are used on <a href="/modules/jobcards">job cards</a>, alerts you at low stock, prints warranty cards, and connects to purchasing and accounts.</p>
`,
    faqs: [
      { q: 'What is a reorder level?', a: 'The stock quantity at which you place a new order, so that new stock arrives before you run out. It depends on how fast you use the part and how long the supplier takes to deliver.' },
      { q: 'How do I stop parts going unbilled?', a: 'Issue parts only against a job card and generate the invoice from the job card, so every part used appears on the bill.' },
    ],
  },
  {
    slug: 'reduce-patient-waiting-time-in-clinic', short: 'Reduce clinic waiting time', tag: 'Clinics', date: D,
    title: 'How to Reduce Patient Waiting Time in Your Clinic',
    seoTitle: 'Reduce Patient Waiting Time in a Clinic: 9 Ways | Qelvix',
    description: 'Practical ways to cut waiting time in a doctor\'s clinic: appointment slots, tokens, reminders, quick check-in, ready records and faster billing.',
    excerpt: 'Nine practical changes, from appointment slots and reminders to faster check-in and billing, that shorten the queue in an OPD.',
    keywords: 'reduce patient waiting time, clinic management, OPD management, clinic appointment system, doctor clinic software',
    cta: { label: 'See clinic management software', href: '/industries/doctor-clinic' },
    asideTitle: 'Run a calmer OPD',
    asideText: 'Qelvix gives your clinic appointments, patient records and billing in one system. Try it free for 30 days.',
    answer: 'To reduce patient waiting time: book appointments in fixed slots, send reminders the day before, keep a clear token queue for walk-ins, collect patient details before the visit, have the patient\'s history ready on screen, separate quick follow-ups from new consultations, and bill at the counter in one step.',
    body: `
<p>Long waits are the most common complaint about clinics, and they are rarely the doctor's fault. Most of the delay comes from how patients arrive, check in and pay. These changes help.</p>

<h2 id="slots">1. Book appointments in slots</h2>
<p>Give each patient a time, not just a day. Allow longer slots for new patients and procedures, shorter ones for follow-ups. A shared <a href="/industries/doctor-clinic">doctor calendar</a> lets the front desk see free slots at a glance.</p>

<h2 id="reminders">2. Send reminders</h2>
<p>A reminder the day before cuts no-shows and lets patients reschedule early, so the slot can be given to someone else. WhatsApp reminders are read far more often than SMS. There are message templates in <a href="/blog/reduce-appointment-no-shows">how to reduce appointment no-shows</a>.</p>

<h2 id="tokens">3. Run a fair token queue for walk-ins</h2>
<p>Walk-ins are part of Indian OPDs. Give each a token and fit them between booked slots, so booked patients are not pushed back.</p>

<h2 id="pre-register">4. Collect details before the visit</h2>
<p>Take name, age, phone and reason for visit when the appointment is booked. Check-in then takes seconds.</p>

<h2 id="records">5. Have the history ready</h2>
<p>Searching a cupboard for a file wastes minutes per patient. Digital <a href="/industries/doctor-clinic">patient records</a> bring up past visits, prescriptions and notes instantly.</p>

<h2 id="split">6. Separate quick follow-ups</h2>
<p>Report reviews and dressing changes can run in a separate short-slot session or with a second doctor, so they do not queue behind long consultations.</p>

<h2 id="vitals">7. Take vitals while patients wait</h2>
<p>A nurse or assistant can record weight, BP and temperature before the consultation, so the doctor starts with the basics already noted.</p>

<h2 id="billing">8. Bill in one step</h2>
<p>When consultation fees and pharmacy items are billed together at one counter, patients leave faster and the day's accounts are ready at closing.</p>

<h2 id="measure">9. Measure the wait</h2>
<p>Record check-in time and consultation start time for a week. You will quickly see which sessions overrun and why.</p>

<h2 id="software">Bring it together</h2>
<p><a href="/industries/doctor-clinic">Qelvix for clinics</a> combines appointments and the doctor calendar, patient records, visit notes, clinic billing with pharmacy, staff attendance and payroll, and WhatsApp reminders.</p>
`,
    faqs: [
      { q: 'What is a good waiting time for a clinic?', a: 'Patients are generally happy when they are seen close to their appointment time. Measure your own average wait and work to reduce it steadily.' },
      { q: 'Do appointment reminders reduce no-shows?', a: 'Yes. Reminders the day before help patients remember or reschedule, which frees slots for others.' },
    ],
  },
  {
    slug: 'how-to-increase-salon-revenue', short: 'Increase salon revenue', tag: 'Salons', date: D,
    title: 'How to Increase Salon Revenue: 10 Ideas That Work',
    seoTitle: 'How to Increase Salon Revenue: 10 Practical Ideas | Qelvix',
    description: 'Ten practical ways for salons and beauty parlours to grow revenue: rebooking, memberships, packages, retail, off-peak offers, staff incentives and reminders.',
    excerpt: 'Rebooking, memberships, packages, retail, off-peak offers and staff incentives: ten ways to grow revenue without more chairs.',
    keywords: 'how to increase salon revenue, salon business tips, beauty parlour business, salon membership ideas, salon marketing',
    cta: { label: 'See salon software', href: '/industries/salon-beauty-parlour' },
    asideTitle: 'Grow with the clients you have',
    asideText: 'Qelvix tracks client history, memberships, packages and commission in one place. Try it free for 30 days.',
    answer: 'To increase salon revenue, rebook clients before they leave, sell memberships and prepaid packages, recommend retail products used in the service, fill quiet hours with off-peak offers, remind clients when they are due, reward stylists for rebooking and retail, and track which services and staff bring in the most.',
    body: `
<p>Most salons grow faster by getting more from existing clients than by finding new ones. These ideas need no extra chairs.</p>

<h2 id="rebook">1. Rebook before the client leaves</h2>
<p>Suggest the next appointment at the counter based on the service: four weeks for a haircut, six to eight for colour. A booked client almost always returns.</p>

<h2 id="memberships">2. Sell memberships</h2>
<p>A monthly or annual membership with a discount or free add-ons brings steady income and keeps clients loyal.</p>

<h2 id="packages">3. Offer prepaid packages</h2>
<p>Bridal packages, facial series and hair spa bundles are paid upfront and booked in advance. Track remaining sessions carefully so clients trust you.</p>

<h2 id="retail">4. Recommend retail products</h2>
<p>Suggest the shampoo or serum used in the service. Pay stylists a small product commission; see <a href="/blog/salon-staff-commission">salon staff commission models</a>.</p>

<h2 id="off-peak">5. Fill quiet hours</h2>
<p>Weekday afternoons are often empty. Run offers for those hours only, so you do not discount busy times.</p>

<h2 id="reminders">6. Remind clients when they are due</h2>
<p>Use the client's service history to send a WhatsApp reminder when they are due for their next cut, colour touch-up or facial.</p>

<h2 id="upsell">7. Add on, do not push</h2>
<p>A head massage with a haircut or a quick mask with a facial adds value in a few minutes. Train staff to suggest one relevant add-on.</p>

<h2 id="staff">8. Reward the right behaviour</h2>
<p>Track rebooking rate and retail sales per stylist, not just service revenue, and reward them.</p>

<h2 id="reviews">9. Ask for reviews</h2>
<p>Happy clients on Google bring new ones. Send a feedback link after each visit.</p>

<h2 id="numbers">10. Know your numbers</h2>
<p>Review revenue by service, stylist and day of the week every month. Drop or reprice what does not earn.</p>

<h2 id="software">Do it in one system</h2>
<p><a href="/industries/salon-beauty-parlour">Qelvix for salons</a> brings together the stylist calendar, beauty POS, client history, memberships and packages, commission and WhatsApp reminders. See also <a href="/salon-billing-software">salon billing software</a>.</p>
`,
    faqs: [
      { q: 'What is the best way to retain salon clients?', a: 'Rebook at the counter, remind clients when they are due, and keep a record of their preferences so every visit feels personal.' },
      { q: 'Are salon memberships worth it?', a: 'For many salons, yes. They bring predictable income and more frequent visits. Price them so the discount is covered by the extra visits.' },
    ],
  },
  {
    slug: 'car-wash-membership-and-loyalty-ideas', short: 'Car wash memberships', tag: 'Car wash', date: D,
    title: 'Car Wash Membership and Loyalty Ideas to Bring Customers Back',
    seoTitle: 'Car Wash Membership & Loyalty Program Ideas | Qelvix',
    description: 'Membership, package and loyalty ideas for car washes and detailing studios in India, with how to price them, track them and remind customers to return.',
    excerpt: 'Monthly plans, prepaid wash cards, loyalty stamps and detailing packages: how to set them up, price them and keep track.',
    keywords: 'car wash membership, car wash loyalty program, car wash packages, detailing packages, car wash customer retention',
    cta: { label: 'See car wash software', href: '/industries/car-wash' },
    asideTitle: 'Bring every car back',
    asideText: 'Qelvix keeps a wash history for every car and sends reminders and offers on WhatsApp. Try it free for 30 days.',
    answer: 'Popular car wash retention ideas are monthly wash plans, prepaid wash cards with a bonus wash, loyalty stamps (for example the sixth wash free), detailing packages spread over the year, and reminders when a customer is due. Track every plan against the vehicle number so staff can check it at the gate.',
    body: `
<p>A car wash earns most when customers come back regularly. Memberships and packages turn one-off visits into a habit. Here are formats that work and how to run them. See also <a href="/blog/how-to-start-a-car-wash-business-in-india">how to start a car wash business</a>.</p>

<h2 id="formats">Formats to choose from</h2>
<div class="table-wrap"><table>
<thead><tr><th>Format</th><th>How it works</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Monthly plan</td><td>A fixed number of washes per month for a set fee</td><td>Daily commuters, fleets</td></tr>
<tr><td>Prepaid wash card</td><td>Pay for ten washes, get one extra</td><td>Price-conscious regulars</td></tr>
<tr><td>Loyalty stamps</td><td>Every sixth or tenth wash free</td><td>Simple start, no upfront payment</td></tr>
<tr><td>Detailing package</td><td>Interior, polish and coating sessions spread across the year</td><td>Owners of new or premium cars</td></tr>
<tr><td>Family or fleet plan</td><td>One plan for several vehicles</td><td>Families, small businesses</td></tr>
</tbody></table></div>

<h2 id="pricing">Pricing without losing money</h2>
<ul>
<li>Start from the cost of one wash (water, chemicals, power, labour) and the visits you expect per member.</li>
<li>Give a discount that feels real but is covered by the extra visits.</li>
<li>Cap monthly plans by vehicle and number of washes.</li>
</ul>

<h2 id="tracking">Track it against the vehicle number</h2>
<p>Paper cards get lost and lead to arguments. Record each plan against the registration number, so staff at the gate see the remaining washes instantly and every visit is counted.</p>

<h2 id="reminders">Remind customers</h2>
<p>Send a WhatsApp message when a member has not visited for two weeks, when a package is about to expire, or after rain. Reminders bring visits back.</p>

<h2 id="experience">Make members feel special</h2>
<ul>
<li>A separate quick lane or priority slot at busy times.</li>
<li>A free interior vacuum or tyre shine on their birthday.</li>
<li>A live status link so they do not wait at the counter.</li>
</ul>

<h2 id="software">Run it in software</h2>
<p><a href="/industries/car-wash">Qelvix for car washes</a> handles wash bays, a job card and history for every vehicle, live status for customers, WhatsApp reminders and offers, with GST billing. It does not count prepaid washes for car washes as standard, so tell us during your trial if you sell them. For detailing studios, see <a href="/car-detailing-software">car detailing software</a>.</p>
`,
    faqs: [
      { q: 'Do car wash memberships work in India?', a: 'They work well for daily commuters, fleets and owners of new cars, especially when combined with reminders and a fast lane for members.' },
      { q: 'How do I track prepaid washes?', a: 'Record each package against the vehicle registration number in your software, so every visit reduces the balance automatically.' },
    ],
  },
];

export const posts = [...problemPosts, ...howToPosts, ...useCasePosts, ...indiaPosts1, ...indiaPosts2, ...basePosts];
