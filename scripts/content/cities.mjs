// India city landing pages (Dec 2026): Tier 1 metros and Tier 2 cities outside Kerala (Kerala cities live in local.mjs).
//   cities                                  the India cities hub; every city hub links up to it
//   in/{city}                               "billing software {city}", "business software {city}"  (all 20 cities)
//   in/{city}/garage-software               "garage software {city}", "garage management software {city}"  (all 20 cities)
//   in/{city}/car-wash-software             "car wash software {city}"  (Tier 1 metros only)
// Same rules as local.mjs:
//   - No published address: never imply a local office or a local team. Schema is Service + areaServed, never LocalBusiness.
//   - Every city brings its own facts (business mix, seasons, roads, areas, FAQs); the builders below only arrange them.
//   - No invented customers. Plates and names in the sample screens are SAMPLE DATA.
//   - Malayalam support is not mentioned here (only on kerala/malayalam-support).

import { deep } from './cities-deep.mjs';

const P = '<a href="/pricing">contact us for pricing</a>';
const trial = `Start with a 30-day free trial, then ${P}.`;
const HUB = ['Cities', 'cities'];

// ---------------------------------------------------------------- city facts
// tier: 1 or 2. reg: sample plate prefix. branches: two sample branch names. nearby: slugs of other city hubs (Kerala ones as 'kerala/x').
// hub / garage / wash: copy that is specific to this city.
export const cities = [
  // ================================================================ Tier 1
  {
    slug: 'bengaluru', name: 'Bengaluru', alt: 'Bangalore', state: 'Karnataka', tier: 1, reg: 'KA-03', branches: ['Whitefield', 'HSR Layout'],
    mix: 'garages, clinics, salons and cloud kitchens',
    areas: ['Koramangala', 'HSR Layout', 'Indiranagar', 'Whitefield', 'Marathahalli', 'Electronic City', 'Jayanagar', 'JP Nagar', 'BTM Layout', 'Hebbal', 'Yelahanka', 'Rajajinagar', 'Peenya', 'Sarjapur Road', 'Hosur Road'],
    nearby: ['mysuru', 'chennai', 'hyderabad'],
    hub: {
      lede: 'Bengaluru customers book from the office and want updates on their phone, not a call back. Qelvix keeps billing, stock, staff and customers in one system, from Whitefield to Jayanagar.',
      context: 'Bengaluru is India\'s tech capital, and its small businesses serve customers who live on their phones: workshops along Hosur Road and Mysore Road, clinics and salons in every layout, and cloud kitchens packed into Koramangala and HSR Layout.',
      row: { title: 'Customers who live on their phones', text: 'Tech-park customers expect to book and track online.', points: ['Bookings shared on WhatsApp', 'No-login status link', 'Invoices on the phone, not on paper'] },
      who: [
        '<strong>Workshops and service centres</strong> along Mysore Road, Hosur Road and the Outer Ring Road. See <a href="/in/bengaluru/garage-software">garage software in Bengaluru</a>.',
        '<strong>Car washes and detailing studios</strong> serving apartment societies and tech parks. See <a href="/in/bengaluru/car-wash-software">car wash software in Bengaluru</a>.',
        '<strong>Clinics and dental practices</strong> in Jayanagar, Indiranagar and the newer layouts on Sarjapur Road.',
        '<strong>Cloud kitchens, cafes and bakeries</strong> in Koramangala, HSR Layout and Indiranagar. See <a href="/cloud-kitchen-software">cloud kitchen software</a>.',
      ],
      seasons: 'Dasara and Diwali bring shopping and salon rushes, the pre-monsoon showers in May and the rains from June bring vehicle repairs, and appraisal months lift spending on detailing, grooming and dining out.',
      faq: { q: 'Can a Bengaluru business with outlets in different areas use one account?', a: 'Yes. Add each branch, give staff access to their own branch, and see every branch from the owner login. It suits a business with one outlet in Whitefield and another in Jayanagar.' },
      pains: ['Customers stuck in traffic calling for updates', 'A second outlet run on a separate app'],
    },
    garage: {
      focus: 'pickup and drop',
      lede: 'Bengaluru drivers lose hours to traffic, so they want the car picked up from home and a WhatsApp when it is ready. Qelvix runs the job cards, plans pickups and sends the updates.',
      context: 'Bengaluru has one of the largest vehicle populations in India and some of its slowest traffic, so workshops win on convenience: pickup and drop, a clear estimate before work, and updates a customer can read in a meeting.',
      points: ['Pickup and drop log on every job card', 'Estimates approved before work starts', 'Status link customers check from work'],
      row: { title: 'Pickup and drop that runs on time', text: 'Traffic makes timing everything.', points: ['Delivery log tied to the job card', 'Scheduled, out and delivered', 'Customer told when the car leaves'] },
      where: 'Bengaluru\'s workshops line Mysore Road, Hosur Road, Old Madras Road and the Outer Ring Road, with multi-brand garages in every suburb and the JC Road and Wilson Garden area as the city\'s best-known spare parts market.',
      tipTitle: 'Two-wheelers are half the work',
      tip: 'Scooters and bikes are the commuter\'s answer to traffic, and delivery riders put huge distances on them. Quick two-wheeler job cards, chain, brake and tyre parts on reorder alerts, and a reminder for the next service keep this steady work flowing.',
      faq: { q: 'Can I manage pickup and drop for Bengaluru customers?', a: 'Yes. Each job card has a pickup and delivery log, so you can see what is scheduled, out and delivered, and tell the customer on WhatsApp when the car leaves the workshop.' },
      jobs: ['Pickup · brake noise and general service', 'Scooter · chain set and tyres', 'Clutch and AC check'],
      pains: ['Pickups planned on a WhatsApp group', 'Customers calling from the office for status'],
    },
    wash: {
      focus: 'foam, steam and waterless washes',
      lede: 'Water is a real cost in Bengaluru, and customers now ask how a car is washed as well as when. Qelvix lists foam, steam and waterless washes, runs the bays and brings customers back.',
      context: 'Bengaluru car washes serve apartment societies, tech-park parking lots and busy main-road studios. Water shortages have made steam and waterless washes a selling point, and doorstep washing in gated communities is common.',
      points: ['Foam, steam and waterless washes ready to pick', 'Society and doorstep jobs on one board', 'Reminders a set number of days after each wash'],
      row: { title: 'Society and doorstep washes', text: 'Many Bengaluru customers never drive in.', points: ['Doorstep jobs on the same board', 'Washers assigned by area', 'Wash history kept per car'] },
      where: 'Bengaluru\'s wash and detailing studios sit along the Outer Ring Road, Sarjapur Road, Bellary Road and in the big residential belts of Whitefield, Electronic City and Yelahanka, with many more running doorstep teams inside apartment complexes.',
      tipTitle: 'Sell the method, not just the wash',
      tip: 'Customers who worry about water respond to a clear menu: steam wash, waterless wash and interior cleaning listed with what each includes. Put them on the service list, and send residents of the same society an offer with a valid-till date.',
      faq: { q: 'Can I keep records for apartment residents as well as walk-ins?', a: 'Yes. Every car has its own wash history, whether it was washed at the bay or at the doorstep. Automatic counting of prepaid monthly washes is not included as standard, so tell us during your trial if you sell them.' },
      jobs: ['Steam wash and interior', 'Waterless wash · doorstep', 'Ceramic coating · day 2'],
      pains: ['Doorstep jobs tracked on a notepad', 'Resident cars nobody follows up'],
    },
  },
  {
    slug: 'mumbai', name: 'Mumbai', alt: 'Bombay', state: 'Maharashtra', tier: 1, reg: 'MH-02', branches: ['Andheri', 'Thane'],
    mix: 'garages, clinics, salons and shops',
    areas: ['Andheri', 'Bandra', 'Goregaon', 'Malad', 'Borivali', 'Powai', 'Kurla', 'Ghatkopar', 'Chembur', 'Dadar', 'Lower Parel', 'Thane', 'Navi Mumbai', 'Vashi', 'Mira Road'],
    nearby: ['pune', 'ahmedabad', 'surat'],
    hub: {
      lede: 'In Mumbai, space is tight, rent is high and every customer is in a hurry. Qelvix runs billing, stock, staff and customers in one system, so a small team gets more done.',
      context: 'Mumbai is India\'s commercial capital, and its businesses run in small spaces at high speed: workshops under flyovers and in industrial estates, clinics above shops, salons in every suburb, and traders who bill all day long.',
      row: { title: 'More done in less space', text: 'A small team and a small shop, with nothing on paper.', points: ['Billing from a phone or the counter', 'Stock counted, not guessed', 'Staff and shifts on record'] },
      who: [
        '<strong>Workshops and service centres</strong> in Andheri, Kurla, Goregaon and the Thane belt. See <a href="/in/mumbai/garage-software">garage software in Mumbai</a>.',
        '<strong>Car washes and detailing studios</strong> in society basements and main-road studios. See <a href="/in/mumbai/car-wash-software">car wash software in Mumbai</a>.',
        '<strong>Clinics and diagnostic practices</strong> in Dadar, Ghatkopar and the western suburbs.',
        '<strong>Shops, showrooms and distributors</strong> who bill all day. See <a href="/gst-billing-software">GST billing software</a>.',
      ],
      seasons: 'The monsoon from June to September floods roads and brings a wave of vehicle and electrical repairs; Ganeshotsav, Navratri and Diwali bring the biggest shopping, salon and catering peaks of the year.',
      faq: { q: 'Can my staff work from their phones across Mumbai?', a: 'Yes. Qelvix runs in the browser and on the mobile app, so a technician at a customer\'s society, a manager in Thane and you in Andheri see the same records.' },
      pains: ['A small team buried in paperwork', 'Monsoon weeks with no plan'],
    },
    garage: {
      focus: 'monsoon repairs',
      lede: 'Every Mumbai monsoon sends flooded cars, wet wiring and brake jobs to the workshop at once. Qelvix keeps every job card, part and bill in order and tells customers on WhatsApp when the car is ready.',
      context: 'Mumbai garages work in tight spaces with long queues. The monsoon brings flood-damaged cars, electrical faults and brake wear all at once, and owners who track every job and part come out of it with better margins.',
      points: ['Job cards with inspection notes for flood and damage jobs', 'Parts stock with low-stock alerts', 'Estimates approved before work starts'],
      row: { title: 'Ready for the monsoon', text: 'June to September is the busiest season.', points: ['Flood and electrical jobs with inspection notes', 'Wipers, bulbs and brake parts on alerts', 'Customers told the moment it is ready'] },
      where: 'Mumbai\'s garages fill industrial estates in Andheri, Kurla, Saki Naka and Goregaon, the service roads of the Western and Eastern Express Highways, and the fast-growing Thane, Navi Mumbai and Mira Road belts.',
      tipTitle: 'Document every flood job',
      tip: 'Flood-damaged cars take days, need several approvals and often involve an insurer. Inspection notes at intake, a detailed estimate and approval before work keep the job clean. Qelvix keeps the notes, the estimate and the job card together. A full insurance claim workflow can be built on request.',
      faq: { q: 'How do I document flood-damaged cars?', a: 'Write the condition in the inspection notes on the job card at intake, send the estimate for approval, and keep the full history with the vehicle.' },
      jobs: ['Flood damage · wiring and interior', 'Brake pads and wiper blades', 'Scooter · general service'],
      pains: ['Flood jobs with nothing on record', 'Parts out of stock in the first week of rain'],
    },
    wash: {
      focus: 'society and basement washes',
      lede: 'Mumbai cars live in society basements and get muddy for four months of the year. Qelvix runs the bays and the doorstep teams, keeps a history for every car and reminds customers when it is time again.',
      context: 'Mumbai car washes serve societies, office car parks and main-road studios. The monsoon brings mud, underbody and interior cleaning; sea air near the coast makes polish and coating a year-round sell.',
      points: ['Underbody and interior services ready to pick', 'Daily society washes tracked per car', 'Reminders after each wash'],
      row: { title: 'Daily society washes, counted', text: 'Monthly daily-wash plans are a Mumbai habit.', points: ['Every car with its own history', 'Jobs assigned to a washer', 'Reminders when a car is due'] },
      where: 'Studios and wash centres run along the Western Express Highway, in Andheri, Powai, Chembur and Vashi, and many more operators run daily-wash teams across the societies of the suburbs.',
      tipTitle: 'After the monsoon, sell protection',
      tip: 'October is the time to offer polish, ceramic coating and underbody protection to cars that sat in four months of rain. Send an offer with a valid-till date to every customer who washed during the monsoon.',
      faq: { q: 'Can I track daily car cleaning for a society?', a: 'You can keep every customer and car on record, open a job for each visit and send WhatsApp reminders. Prepaid plans that count visits by themselves are not included as standard; tell us during your trial if you need them.' },
      jobs: ['Underbody wash and interior', 'Daily wash plan · society', 'Polish and coating'],
      pains: ['Daily-wash plans tracked in a diary', 'Monsoon mud and no plan to sell protection'],
    },
  },
  {
    slug: 'delhi-ncr', name: 'Delhi NCR', alt: '', state: 'Delhi', tier: 1, reg: 'DL-3C', branches: ['Gurugram', 'Noida'],
    mix: 'garages, clinics, salons and traders',
    areas: ['South Delhi', 'Dwarka', 'Rohini', 'Janakpuri', 'Lajpat Nagar', 'Karol Bagh', 'Mayur Vihar', 'Preet Vihar', 'Gurugram', 'Noida', 'Greater Noida', 'Ghaziabad', 'Faridabad', 'Okhla', 'Mayapuri'],
    nearby: ['chandigarh', 'jaipur', 'lucknow'],
    hub: {
      lede: 'Delhi NCR businesses often run outlets in two or three cities at once. Qelvix puts billing, stock, staff and customers for every branch in one system, from Gurugram to Noida.',
      context: 'Delhi NCR spans Delhi, Gurugram, Noida, Ghaziabad and Faridabad, and many businesses grow across city lines: a workshop in Mayapuri with a branch in Gurugram, a salon chain across South Delhi and Noida, traders in Karol Bagh shipping across the region.',
      row: { title: 'Branches across city lines', text: 'Delhi, Haryana and Uttar Pradesh in one account.', points: ['Branches in one account', 'Staff scoped by branch', 'Owner sees every branch'] },
      who: [
        '<strong>Workshops and service centres</strong> in Mayapuri, Okhla, Gurugram and Noida. See <a href="/in/delhi-ncr/garage-software">garage software in Delhi NCR</a>.',
        '<strong>Car washes and detailing studios</strong> fighting dust and pollution. See <a href="/in/delhi-ncr/car-wash-software">car wash software in Delhi NCR</a>.',
        '<strong>Clinics and salons</strong> across South Delhi, Dwarka and the Gurugram sectors.',
        '<strong>Traders and distributors</strong> in Karol Bagh, Chandni Chowk and the industrial areas. See <a href="/gst-billing-software">GST billing software</a>.',
      ],
      seasons: 'Diwali and the wedding season from November to February are the biggest months for salons, caterers and showrooms; the winter smog and summer dust keep car washes and AC repairs busy.',
      faq: { q: 'Can I bill from branches in different states?', a: 'Yes. Each branch is set up in Qelvix, and invoices carry the GST details you configure for it. Confirm the GST registration each state needs with your accountant.' },
      pains: ['Branches in three cities on three apps', 'Wedding-season rush handled on paper'],
    },
    garage: {
      focus: 'multi-branch workshops',
      lede: 'Delhi NCR workshops run long hours, carry big parts stocks and often have a second branch across the border. Qelvix keeps job cards, parts and billing for every branch in one place.',
      context: 'Delhi NCR has one of India\'s largest vehicle populations, the Kashmere Gate and Karol Bagh spare parts markets, and summer heat that is hard on batteries and AC systems. Garage management software here needs fast job cards, tight parts control and branch-wise reports.',
      points: ['Job cards for cars and two-wheelers', 'Parts stock with low-stock alerts', 'Branch-wise sales and job reports'],
      row: { title: 'Summer and winter jobs planned', text: 'Heat and smog both send cars in.', points: ['AC, battery and cooling jobs in summer', 'Filters and cabin filters in winter', 'Parts on low-stock alerts before the season'] },
      where: 'Workshops cluster in Mayapuri, Okhla, Naraina and Kirti Nagar, in Udyog Vihar and the sector roads of Gurugram, and in Noida\'s industrial sectors, with Kashmere Gate and Karol Bagh as the main spare parts markets.',
      tipTitle: 'Know your parts margin',
      tip: 'With big parts markets close by, customers compare part prices. Record the purchase price of every part, see the margin per job, and keep labour and parts on separate GST lines so the bill is clear.',
      faq: { q: 'Can I see reports for each branch separately?', a: 'Yes. Sales, jobs, stock and staff reports can be seen per branch or for the whole business.' },
      jobs: ['AC gas and cooling fan', 'Battery and alternator check', 'Bike · general service'],
      pains: ['Parts bought from the market with no record', 'Two branches, two sets of books'],
    },
    wash: {
      focus: 'dust, smog and detailing',
      lede: 'Delhi dust and winter smog leave cars dirty within days. Qelvix runs the bays, lists every wash and detailing service, and reminds customers when it is time to come back.',
      context: 'Delhi NCR car washes deal with dust in summer and smog residue in winter, so customers wash often and buy coatings and interior cleaning more than most cities. Software here needs fast check-in, a bay board and reminders on a short cycle.',
      points: ['Wash, interior and coating services ready to pick', 'Bay board for a busy weekend', 'Short reminder cycles for frequent washers'],
      row: { title: 'Frequent washers, kept coming', text: 'Dust brings customers back fast, if you remind them.', points: ['Reminders a set number of days after each wash', 'Offers with a valid-till date', 'Feedback after delivery'] },
      where: 'Wash and detailing studios run along the main roads of South and West Delhi, Gurugram\'s Golf Course Road and Sohna Road, and Noida\'s sector markets, with ceramic coating and PPF studios growing fastest.',
      tipTitle: 'Coating customers need a calendar',
      tip: 'Ceramic coating and PPF customers expect top-up visits. Record the coating date, set a reminder for the maintenance wash, and the next job books itself.',
      faq: { q: 'Can I track ceramic coating and PPF jobs?', a: 'Yes. Detailing, coating and PPF jobs use job cards with bays, and you can set renewal reminders. See <a href="/car-detailing-software">car detailing software</a>.' },
      jobs: ['Foam wash and interior', 'PPF · bonnet and bumper', 'Ceramic coating top-up'],
      pains: ['Coating customers never called for a top-up', 'Weekend queues and weekday empty bays'],
    },
  },
  {
    slug: 'chennai', name: 'Chennai', alt: 'Madras', state: 'Tamil Nadu', tier: 1, reg: 'TN-09', branches: ['Anna Nagar', 'OMR'],
    mix: 'garages, clinics, salons and restaurants',
    areas: ['Anna Nagar', 'T. Nagar', 'Adyar', 'Velachery', 'Tambaram', 'Porur', 'Guindy', 'Ambattur', 'Perungudi', 'OMR', 'Sholinganallur', 'Mylapore', 'Vadapalani', 'Kodambakkam', 'Chromepet'],
    nearby: ['bengaluru', 'coimbatore', 'madurai'],
    hub: {
      lede: 'Chennai businesses handle heat, a northeast monsoon and customers who expect things done right. Qelvix keeps billing, stock, staff and customers in one system across the city.',
      context: 'Chennai is the automobile hub of India, with car and component plants around Sriperumbudur and Oragadam, and a dense mix of workshops, clinics, salons and restaurants from Anna Nagar to the IT corridor on OMR.',
      row: { title: 'Ready for the northeast monsoon', text: 'Chennai\'s heavy rain comes in October to December.', points: ['Stock alerts before the rains', 'Bookings spread over the day', 'Customers updated on WhatsApp'] },
      who: [
        '<strong>Workshops and service centres</strong> in Ambattur, Guindy, Porur and along GST Road. See <a href="/in/chennai/garage-software">garage software in Chennai</a>.',
        '<strong>Car washes and detailing studios</strong> along OMR and in the western suburbs. See <a href="/in/chennai/car-wash-software">car wash software in Chennai</a>.',
        '<strong>Clinics and dental practices</strong> in Anna Nagar, Adyar and Mylapore.',
        '<strong>Restaurants, messes and sweet shops</strong> across T. Nagar, Mylapore and Velachery. See <a href="/restaurant-billing-software">restaurant billing software</a>.',
      ],
      seasons: 'The northeast monsoon from October to December floods roads and brings vehicle repairs; Pongal in January and Deepavali are the big shopping, sweets and salon peaks; the long summer keeps AC repair busy.',
      faq: { q: 'Which Chennai businesses use Qelvix?', a: 'Garages and two-wheeler service centres, car washes, clinics, salons, restaurants, showrooms and logistics companies. Each gets a setup for its own work.' },
      pains: ['Northeast monsoon rush handled on paper', 'Festival stock bought on guesswork'],
    },
    garage: {
      focus: 'cars and two-wheelers',
      lede: 'Chennai garages see heat, flooding and a huge two-wheeler population every year. Qelvix keeps job cards, parts and GST bills in one place and tells customers on WhatsApp when the vehicle is ready.',
      context: 'Chennai builds a large share of India\'s cars, and its streets are full of two-wheelers and family cars that need regular service. Garage software here has to handle both vehicle types, a summer of AC and cooling jobs, and flood repairs in the northeast monsoon.',
      points: ['Job cards for cars and two-wheelers', 'AC and cooling jobs planned for summer', 'Service-due reminders on WhatsApp'],
      row: { title: 'Summer heat and monsoon floods', text: 'Two different rushes every year.', points: ['AC gas, radiator and battery jobs in summer', 'Electrical and brake jobs after the floods', 'Parts on low-stock alerts before each season'] },
      where: 'Chennai\'s workshops cluster in Ambattur and Guindy industrial estates, along Poonamallee High Road, GST Road and the OMR, with Pudupet as the city\'s long-standing spare parts market.',
      tipTitle: 'Plan for October before it comes',
      tip: 'Garages that do well in the northeast monsoon stock wiper blades, brake parts and electrical spares in September, and send a pre-monsoon check-up reminder to every customer. Qelvix handles the reminder, the booking and the stock alert.',
      faq: { q: 'Can I send a pre-monsoon check-up reminder to all customers?', a: 'Yes. Create an offer with a valid-till date and Qelvix sends it on WhatsApp. WhatsApp charges are paid to Meta directly.' },
      jobs: ['AC gas and condenser clean', 'Bike · brake shoes and chain', 'Flood check · electricals'],
      pains: ['AC jobs queued with no parts in stock', 'Bike customers never reminded'],
    },
    wash: {
      focus: 'heat and coastal air',
      lede: 'Chennai sun fades paint and coastal air is hard on metal. Qelvix runs the bays, lists every wash, polish and coating service, and reminds customers when they are due.',
      context: 'Chennai car washes do steady wash business all year, with polish, ceramic coating and underbody protection selling well because of strong sun and salty air near the coast. Rain from October to December shifts demand to underbody and interior cleaning.',
      points: ['Wash, polish and coating services ready to pick', 'Bay board for busy weekends', 'Reminders after each wash'],
      row: { title: 'Protection sells here', text: 'Sun and sea air make coatings an easy sell.', points: ['Polish, coating and underbody on the list', 'Coating dates on record', 'Top-up reminders on WhatsApp'] },
      where: 'Wash and detailing studios run along OMR, ECR, Anna Nagar, Velachery and the western suburbs around Porur, with growing coating and PPF studios on the IT corridor.',
      tipTitle: 'Two seasons, two menus',
      tip: 'Push polish and coating in the dry months, and underbody washes and interior drying from October to December. Set up an offer for each season with a valid-till date.',
      faq: { q: 'Can I run season offers for washes and coating?', a: 'Yes. Create offers with a valid-till date and send them on WhatsApp to the customers you choose.' },
      jobs: ['Foam wash and polish', 'Underbody wash · anti-rust', 'Ceramic coating · day 1'],
      pains: ['Coating customers never reminded', 'Monsoon months with no plan to fill the bays'],
    },
  },
  {
    slug: 'hyderabad', name: 'Hyderabad', alt: '', state: 'Telangana', tier: 1, reg: 'TG-09', branches: ['Gachibowli', 'Kukatpally'],
    mix: 'garages, clinics, salons and restaurants',
    areas: ['Gachibowli', 'HITEC City', 'Madhapur', 'Kondapur', 'Kukatpally', 'Banjara Hills', 'Jubilee Hills', 'Ameerpet', 'Begumpet', 'Secunderabad', 'Dilsukhnagar', 'LB Nagar', 'Uppal', 'Miyapur', 'Attapur'],
    nearby: ['bengaluru', 'visakhapatnam', 'chennai'],
    hub: {
      lede: 'Hyderabad is growing fast in every direction, and so are its businesses. Qelvix keeps billing, stock, staff and customers in one system as you add the next branch.',
      context: 'Hyderabad\'s growth runs from the IT corridor in HITEC City and Gachibowli to fast-growing Kukatpally, Miyapur and LB Nagar, with restaurants, clinics, salons and workshops opening new branches all the time.',
      row: { title: 'Ready for the next branch', text: 'Many Hyderabad businesses open a second outlet within a few years.', points: ['Add a branch in minutes', 'Staff scoped by branch', 'Owner sees every branch'] },
      who: [
        '<strong>Workshops and service centres</strong> in Kukatpally, Begumpet, Uppal and Attapur. See <a href="/in/hyderabad/garage-software">garage software in Hyderabad</a>.',
        '<strong>Car washes and detailing studios</strong> serving the gated communities of the west. See <a href="/in/hyderabad/car-wash-software">car wash software in Hyderabad</a>.',
        '<strong>Clinics and diagnostic centres</strong> in Banjara Hills, Ameerpet and Dilsukhnagar.',
        '<strong>Restaurants and biryani outlets</strong> with several branches. See <a href="/restaurant-chain-management-software">restaurant chain software</a>.',
      ],
      seasons: 'Ramzan evenings and Sankranti, Bathukamma and Diwali bring the biggest restaurant, sweets and shopping peaks; the hot months from March to June keep AC and cooling repairs busy.',
      faq: { q: 'Can a Hyderabad restaurant chain use Qelvix for every outlet?', a: 'Yes. Orders, billing, staff and payroll run per outlet, and the owner sees all outlets together. See <a href="/restaurant-chain-management-software">restaurant chain management software</a>.' },
      pains: ['New branches opened on a new app each time', 'Ramzan and festival rush handled on paper'],
    },
    garage: {
      focus: 'heat and long commutes',
      lede: 'Hyderabad drivers cover long distances between the old city and the IT corridor, and summer heat is tough on cars. Qelvix keeps every job card, part and bill in order and updates customers on WhatsApp.',
      context: 'Hyderabad\'s spread-out city means long daily drives, and temperatures above 40°C in summer push batteries, cooling systems and AC to the limit. Garage software here needs quick job cards, parts on alert before the hot months and reminders that bring customers back.',
      points: ['Job cards for cars and two-wheelers', 'Battery, AC and cooling parts on alerts', 'Service-due reminders on WhatsApp'],
      row: { title: 'Ready for the hot months', text: 'March to June brings the same jobs every year.', points: ['AC, radiator and battery jobs on job cards', 'Parts reordered before the heat', 'Estimates approved before work'] },
      where: 'Hyderabad\'s workshops cluster in Kukatpally, Balanagar, Begumpet, Uppal and Attapur, along the Old Bombay Highway and the roads out to the Outer Ring Road.',
      tipTitle: 'A pre-summer check-up',
      tip: 'In February, send every customer a reminder for an AC and cooling check before the heat. It fills slow weeks before the rush and cuts breakdown jobs later.',
      faq: { q: 'Can I see which customers are due for a service?', a: 'Yes. Qelvix shows service-due and overdue vehicles and can send each customer a WhatsApp reminder with a Book button.' },
      jobs: ['AC compressor and gas', 'Battery replacement', 'Bike · clutch cable and service'],
      pains: ['Summer rush with no battery stock', 'Customers never reminded before the heat'],
    },
    wash: {
      focus: 'gated community washes',
      lede: 'Hyderabad\'s gated communities and tech parks are full of cars that need regular washes. Qelvix runs the bays and doorstep teams, keeps a history for every car and reminds customers.',
      context: 'Hyderabad car washes serve gated communities in Gachibowli, Kondapur and Kokapet, tech-park car parks and main-road studios. Dust and heat mean frequent washes, and the large number of new cars keeps ceramic coating and PPF in demand.',
      points: ['Wash, coating and PPF services ready to pick', 'Doorstep and in-studio jobs on one board', 'Reminders after each wash'],
      row: { title: 'New cars, new coatings', text: 'Hyderabad buys a lot of new cars.', points: ['Coating and PPF on job cards', 'Coating dates on record', 'Maintenance wash reminders'] },
      where: 'Studios run in Gachibowli, Kondapur, Madhapur, Jubilee Hills, Kukatpally and Secunderabad, with doorstep teams inside the larger gated communities of the west.',
      tipTitle: 'One route per community',
      tip: 'Regular washes for residents of one community keep your washers busy on a single route. Keep each car on record, open a job for each visit, and remind owners when the next wash is due.',
      faq: { q: 'Can my washers update jobs from their phones?', a: 'Yes. Staff use the mobile app to update each job, and the visit stays in the history of that car.' },
      jobs: ['Foam wash · doorstep', 'PPF · full front', 'Interior and AC vent cleaning'],
      pains: ['Doorstep visits never counted', 'Coating customers forgotten after delivery'],
    },
  },
  {
    slug: 'pune', name: 'Pune', alt: '', state: 'Maharashtra', tier: 1, reg: 'MH-12', branches: ['Hinjewadi', 'Kothrud'],
    mix: 'garages, clinics, salons and restaurants',
    areas: ['Hinjewadi', 'Wakad', 'Baner', 'Aundh', 'Kothrud', 'Shivajinagar', 'Hadapsar', 'Kharadi', 'Viman Nagar', 'Kalyani Nagar', 'Pimpri', 'Chinchwad', 'Bhosari', 'Katraj', 'Wagholi'],
    nearby: ['mumbai', 'nagpur', 'hyderabad'],
    hub: {
      lede: 'Pune mixes an auto-industry belt, an IT crowd and a student city. Qelvix keeps billing, stock, staff and customers in one system for the businesses that serve all three.',
      context: 'Pune and Pimpri-Chinchwad form one of India\'s biggest automobile manufacturing hubs, with Chakan and Bhosari full of suppliers, while Hinjewadi, Kharadi and Baner bring IT customers and Kothrud and Shivajinagar bring students and families.',
      row: { title: 'Serving very different customers', text: 'Factory workers, IT staff and students all expect speed.', points: ['Bookings on WhatsApp', 'Quick billing at the counter', 'Offers aimed at each group'] },
      who: [
        '<strong>Workshops and service centres</strong> in Pimpri-Chinchwad, Bhosari and Hadapsar. See <a href="/in/pune/garage-software">garage software in Pune</a>.',
        '<strong>Car washes and detailing studios</strong> in Baner, Wakad and Kharadi. See <a href="/in/pune/car-wash-software">car wash software in Pune</a>.',
        '<strong>Clinics and salons</strong> in Kothrud, Aundh and Viman Nagar.',
        '<strong>Restaurants, cafes and messes</strong> serving students and offices. See <a href="/cafe-billing-software">cafe billing software</a>.',
      ],
      seasons: 'The monsoon from June brings vehicle repairs and slower walk-ins; Ganeshotsav and Diwali are the biggest shopping, sweets and salon peaks; college terms set the rhythm for cafes and messes.',
      faq: { q: 'Can I run offers for students or IT customers separately?', a: 'Yes. Create offers with a valid-till date and send them on WhatsApp to the customers you choose.' },
      pains: ['College breaks and festival peaks handled on guesswork', 'A second outlet on a separate app'],
    },
    garage: {
      focus: 'two-wheelers and family cars',
      lede: 'Pune runs on two-wheelers, and its workshops see scooters, bikes and family cars every day. Qelvix keeps every job card, part and bill in one place and updates customers on WhatsApp.',
      context: 'Pune has one of the highest two-wheeler counts of any Indian city, plus a large auto-industry workforce that knows its vehicles. Garage software here needs fast two-wheeler job cards, parts stock that matches the work and clear estimates.',
      points: ['Fast job cards for two-wheelers and cars', 'Parts stock with low-stock alerts', 'Clear estimates approved before work'],
      row: { title: 'Two-wheelers at speed', text: 'Many small jobs a day, each billed right.', points: ['Job card in under a minute', 'Chain, brake and tyre parts on alerts', 'Service-due reminders on WhatsApp'] },
      where: 'Workshops line the Old Mumbai-Pune Highway through Pimpri-Chinchwad, the industrial areas of Bhosari and Hadapsar, and the main roads of Kothrud, Katraj and Wagholi.',
      tipTitle: 'Monsoon on the ghats',
      tip: 'Many Pune drivers take the ghat roads to Mumbai, Lonavala and the Konkan in the rains. A pre-monsoon brake, tyre and wiper check reminder fills bookings in May and cuts breakdown jobs in July.',
      faq: { q: 'Does it work for two-wheeler workshops?', a: 'Yes. Bikes and scooters use the same job cards, parts and billing as cars. See <a href="/two-wheeler-service-center-software">two-wheeler service centre software</a>.' },
      jobs: ['Scooter · general service', 'Bike · chain set and brakes', 'Car · wipers and tyres'],
      pains: ['Dozens of bike jobs a day on paper', 'Brake parts out of stock in the rains'],
    },
    wash: {
      focus: 'monsoon and coating seasons',
      lede: 'Pune\'s monsoon leaves cars muddy for months, and the dry season sells polish and coatings. Qelvix runs the bays, lists every service and reminds customers when to come back.',
      context: 'Pune car washes serve IT residents in Baner, Wakad and Kharadi, families in Kothrud and Aundh, and a large two-wheeler crowd. The monsoon shifts demand to underbody and interior cleaning; the dry months bring coating and PPF work.',
      points: ['Car and two-wheeler washes ready to pick', 'Underbody and interior cleaning listed', 'Reminders after each wash'],
      row: { title: 'Bikes and cars on one board', text: 'Pune washes plenty of two-wheelers.', points: ['Bike washes on the same bay board', 'Quick billing for small jobs', 'Reminders for regular customers'] },
      where: 'Wash and detailing studios cluster in Baner, Balewadi, Wakad, Hinjewadi, Kharadi, Viman Nagar and Kothrud, along with the main roads of Pimpri-Chinchwad.',
      tipTitle: 'Fill the bays after the rains',
      tip: 'In October, send every monsoon customer an offer for polish, coating or a deep interior clean. Most cars need it, and it fills the slow weeks before Diwali.',
      faq: { q: 'Can I wash two-wheelers and cars in the same system?', a: 'Yes. Add both as services, and they share the same bay board, billing and reminders.' },
      jobs: ['Bike wash and polish', 'Underbody wash · monsoon', 'Interior deep clean'],
      pains: ['Bike and car washes in two notebooks', 'Slow weeks after the monsoon'],
    },
  },
  {
    slug: 'kolkata', name: 'Kolkata', alt: 'Calcutta', state: 'West Bengal', tier: 1, reg: 'WB-02', branches: ['Salt Lake', 'Gariahat'],
    mix: 'garages, clinics, salons and sweet shops',
    areas: ['Salt Lake', 'New Town', 'Park Street', 'Gariahat', 'Ballygunge', 'Behala', 'Tollygunge', 'Jadavpur', 'Dum Dum', 'Lake Town', 'Howrah', 'Rajarhat', 'Garia', 'Shyambazar', 'Barasat'],
    nearby: ['delhi-ncr', 'visakhapatnam', 'lucknow'],
    hub: {
      lede: 'Kolkata businesses are often run by families across generations, and the books have to make sense to all of them. Qelvix keeps billing, stock, staff and accounts in one system.',
      context: 'Kolkata is eastern India\'s commercial centre, with a long tradition of family businesses: sweet shops, garages, clinics and wholesale traders that have run for decades, alongside newer businesses in Salt Lake, New Town and Rajarhat.',
      row: { title: 'Books the whole family trusts', text: 'One set of numbers everyone can read.', points: ['Every invoice posted to the ledger', 'Daily sales on the owner\'s phone', 'Accountant login for the CA'] },
      who: [
        '<strong>Workshops and service centres</strong> in Howrah, Behala, Tollygunge and around Mullick Bazar. See <a href="/in/kolkata/garage-software">garage software in Kolkata</a>.',
        '<strong>Car washes and detailing studios</strong> in Salt Lake and New Town. See <a href="/in/kolkata/car-wash-software">car wash software in Kolkata</a>.',
        '<strong>Clinics and diagnostic centres</strong> in Salt Lake, Ballygunge and Dum Dum.',
        '<strong>Sweet shops, bakeries and restaurants</strong> across the city. See <a href="/cafe-billing-software">bakery and cafe billing software</a>.',
      ],
      seasons: 'Durga Puja is the biggest season of the year for sweets, clothes, salons and restaurants, followed by Diwali, Christmas on Park Street and the wedding months; the monsoon brings waterlogging and vehicle repairs.',
      faq: { q: 'Can my accountant use the same system?', a: 'Yes. Invoices post to the general ledger, and your accountant can see the trial balance and reports with their own login.' },
      pains: ['Puja season stock bought on guesswork', 'Books that only one family member understands'],
    },
    garage: {
      focus: 'monsoon waterlogging',
      lede: 'Kolkata\'s monsoon floods streets and fills workshops with electrical and engine jobs. Qelvix keeps every job card, part and bill in order and tells customers on WhatsApp when the vehicle is ready.',
      context: 'Kolkata garages handle older cars that families keep for years, waterlogged streets in the monsoon and a large number of taxis and commercial vehicles. Garage software here needs clear job histories, parts control and GST billing.',
      points: ['Full service history for every vehicle', 'Parts stock with low-stock alerts', 'GST invoices with labour and parts lines'],
      row: { title: 'Older cars, longer histories', text: 'Families keep their cars for years.', points: ['Every job saved with the vehicle', 'Parts fitted and warranty noted', 'Service-due reminders'] },
      where: 'Kolkata\'s workshops cluster around Mullick Bazar, the city\'s best-known spare parts market, and in Howrah, Behala, Tollygunge, Dum Dum and along the EM Bypass.',
      tipTitle: 'Before Puja, not during',
      tip: 'Families want their cars ready for Puja travel. Send a service reminder three weeks before Durga Puja, spread the bookings, and stock the parts you know you will need.',
      faq: { q: 'Can I see the full history of an older vehicle?', a: 'Yes. Every job card, part and invoice stays with the vehicle and its owner, so you can see what was done and when.' },
      jobs: ['Monsoon check · electricals', 'Clutch overhaul', 'Pre-Puja general service'],
      pains: ['Old vehicles with no job history', 'Puja rush with no parts on the shelf'],
    },
    wash: {
      focus: 'humidity and monsoon mud',
      lede: 'Kolkata\'s humidity and monsoon mud keep cars dirty and interiors damp. Qelvix runs the bays, lists every wash and interior service and reminds customers when they are due.',
      context: 'Kolkata car washes deal with humid air, waterlogged streets for months and interiors that smell after the rains. Underbody washes, interior cleaning and odour treatment sell well, and Puja brings a rush of family cars.',
      points: ['Underbody, interior and odour services ready to pick', 'Bay board for the Puja rush', 'Reminders after each wash'],
      row: { title: 'Interiors that stay fresh', text: 'Humidity makes interior cleaning a steady sell.', points: ['Interior and odour services listed', 'Repeat-visit reminders', 'Feedback after delivery'] },
      where: 'Wash and detailing studios run in Salt Lake, New Town, Rajarhat, Lake Town, Gariahat and along the EM Bypass.',
      tipTitle: 'A Puja package',
      tip: 'Offer a Puja package of wash, interior clean and polish with a valid-till date, send it two weeks before Durga Puja, and spread the bookings across the week.',
      faq: { q: 'Can I run a festival package with an end date?', a: 'Yes. Create an offer with a valid-till date and send it on WhatsApp. WhatsApp charges are paid to Meta directly.' },
      jobs: ['Interior and odour treatment', 'Underbody wash', 'Puja package · wash and polish'],
      pains: ['Puja week with every car at once', 'Damp interiors and no service to sell'],
    },
  },
  {
    slug: 'ahmedabad', name: 'Ahmedabad', alt: '', state: 'Gujarat', tier: 1, reg: 'GJ-01', branches: ['SG Highway', 'Maninagar'],
    mix: 'garages, clinics, showrooms and traders',
    areas: ['SG Highway', 'Satellite', 'Prahlad Nagar', 'Bodakdev', 'Vastrapur', 'Navrangpura', 'Maninagar', 'Naroda', 'Vastral', 'Chandkheda', 'Gota', 'Bopal', 'Odhav', 'Vatva', 'Gandhinagar'],
    nearby: ['vadodara', 'surat', 'mumbai'],
    hub: {
      lede: 'Ahmedabad businesses watch every rupee and want to know their numbers. Qelvix keeps billing, stock, staff and accounts in one system, so the numbers are there every day.',
      context: 'Ahmedabad is Gujarat\'s business capital, with a deep trading culture, industrial estates in Odhav, Vatva and Naroda, car plants at Sanand nearby, and fast-growing western areas along SG Highway and Bopal.',
      row: { title: 'Numbers every day', text: 'Know sales, stock and dues without waiting for month end.', points: ['Daily sales on your phone', 'Outstanding dues at a glance', 'Stock value by item'] },
      who: [
        '<strong>Workshops and service centres</strong> in Odhav, Naroda, Vatva and along SG Highway. See <a href="/in/ahmedabad/garage-software">garage software in Ahmedabad</a>.',
        '<strong>Car washes and detailing studios</strong> in Bodakdev, Satellite and Bopal. See <a href="/in/ahmedabad/car-wash-software">car wash software in Ahmedabad</a>.',
        '<strong>Clinics and salons</strong> in Navrangpura, Satellite and Maninagar.',
        '<strong>Showrooms, traders and distributors</strong> who need tight stock and GST. See <a href="/inventory-management-software">inventory management software</a>.',
      ],
      seasons: 'Navratri and Diwali are the biggest months for salons, showrooms and sweets; Uttarayan in January brings its own rush; the hot summer keeps AC and cooling repairs busy.',
      faq: { q: 'Can I see who owes me money?', a: 'Yes. Every invoice shows paid, part paid or unpaid, and the outstanding list shows who owes what, so you can follow up on WhatsApp.' },
      pains: ['Dues followed up from memory', 'Navratri stock bought on guesswork'],
    },
    garage: {
      focus: 'parts margin and billing',
      lede: 'Ahmedabad customers compare prices, so garages need every part and every rupee on record. Qelvix keeps job cards, parts and GST bills together and shows the margin on each job.',
      context: 'Ahmedabad has a large car and two-wheeler population, the Sanand auto cluster nearby and customers who ask for a clear estimate. Garage software here needs accurate parts stock, clear GST bills and a view of profit per job.',
      points: ['Estimates approved before work', 'Parts stock with purchase price', 'GST invoices with labour and parts lines'],
      row: { title: 'Profit on every job', text: 'See what each job really made.', points: ['Purchase price on every part', 'Labour and parts on separate lines', 'Reports by job, technician and month'] },
      where: 'Workshops cluster in the Odhav, Naroda and Vatva industrial areas, along SG Highway and Sarkhej, and in the busy markets of Maninagar and Naranpura.',
      tipTitle: 'Summer heat, AC jobs',
      tip: 'Ahmedabad summers are among the hottest of any big city. Stock AC gas, compressors and cooling parts in March, and send an AC check reminder before April.',
      faq: { q: 'Can I see the profit on each job?', a: 'Yes. Parts carry their purchase price, labour is billed separately, and reports show revenue by job, technician and month.' },
      jobs: ['AC gas and cooling check', 'Brake pads and discs', 'Bike · general service'],
      pains: ['No idea which jobs make money', 'Parts bought with no purchase price on record'],
    },
    wash: {
      focus: 'dust and summer heat',
      lede: 'Ahmedabad dust settles on every car, and summer sun fades paint fast. Qelvix runs the bays, lists every wash, polish and coating service and reminds customers when they are due.',
      context: 'Ahmedabad car washes do steady business all year because of dust, with polish and ceramic coating in demand under strong sun. Weekends around Navratri and Diwali bring the biggest queues.',
      points: ['Wash, polish and coating services ready to pick', 'Bay board for festival weekends', 'Reminders after each wash'],
      row: { title: 'Festival weekends handled', text: 'Navratri and Diwali bring every car at once.', points: ['Bookings spread over the week', 'Bays shown waiting, washing and ready', 'Customer told on WhatsApp when it is done'] },
      where: 'Studios run along SG Highway, in Bodakdev, Prahlad Nagar, Satellite, Bopal, Gota and Chandkheda.',
      tipTitle: 'Before Navratri',
      tip: 'Send a festival wash and polish offer a week before Navratri with a valid-till date, and open booking slots across the weekdays to cut the weekend queue.',
      faq: { q: 'Can I run a Navratri or Diwali offer?', a: 'Yes. Create an offer with a valid-till date and send it on WhatsApp to the customers you choose.' },
      jobs: ['Foam wash and polish', 'Ceramic coating · day 1', 'Interior dust clean'],
      pains: ['Festival weekend queues', 'Coating customers forgotten after delivery'],
    },
  },

  // ================================================================ Tier 2
  {
    slug: 'jaipur', name: 'Jaipur', alt: '', state: 'Rajasthan', tier: 2, reg: 'RJ-14', branches: ['Malviya Nagar', 'Vaishali Nagar'],
    mix: 'garages, clinics, salons and showrooms',
    areas: ['Malviya Nagar', 'Vaishali Nagar', 'Mansarovar', 'C-Scheme', 'Raja Park', 'Tonk Road', 'Jagatpura', 'Sodala', 'Sitapura', 'Vishwakarma Industrial Area', 'Ajmer Road', 'Jhotwara', 'Pratap Nagar', 'Sanganer', 'Bani Park'],
    nearby: ['delhi-ncr', 'ahmedabad', 'indore'],
    hub: {
      lede: 'Jaipur businesses serve residents, tourists and a busy wedding trade. Qelvix keeps billing, stock, staff and customers in one system so the peak months do not catch you out.',
      context: 'Jaipur is Rajasthan\'s capital and one of India\'s busiest tourist cities, with showrooms and traders in the old city markets, fast-growing residential areas like Mansarovar and Jagatpura, and industry in Sitapura and Vishwakarma Industrial Area.',
      row: { title: 'Wedding and tourist season', text: 'October to February is the busiest stretch.', points: ['Bookings planned ahead', 'Stock alerts before the rush', 'Staff schedules on record'] },
      who: [
        '<strong>Workshops and service centres</strong> along Ajmer Road, Tonk Road and in VKI Area. See <a href="/in/jaipur/garage-software">garage software in Jaipur</a>.',
        '<strong>Salons and bridal studios</strong> busy through the wedding season. See <a href="/salon-billing-software">salon billing software</a>.',
        '<strong>Clinics and dental practices</strong> in Malviya Nagar, Vaishali Nagar and Mansarovar.',
        '<strong>Showrooms and traders</strong> in the old city markets and on Tonk Road. See <a href="/gst-billing-software">GST billing software</a>.',
      ],
      seasons: 'The wedding and tourist season from October to February is the main peak for salons, caterers and showrooms; Diwali and Teej bring shopping rushes; the long hot summer keeps AC repairs busy.',
      faq: { q: 'Can a salon in Jaipur manage bridal bookings?', a: 'Yes. Bookings, packages, stylist commission and payments are in the same system. See <a href="/salon-billing-software">salon billing software</a>.' },
      pains: ['Wedding season bookings in a diary', 'Showroom stock counted by hand'],
    },
    garage: {
      focus: 'highway and summer jobs',
      lede: 'Jaipur sits on busy highways and bakes in summer, so its workshops see heat, dust and long-distance wear. Qelvix keeps job cards, parts and GST bills in one place.',
      context: 'Jaipur garages service city cars, two-wheelers and vehicles that run the Delhi, Ajmer and Agra highways. Desert heat and dust wear out AC systems, filters and batteries. Garage software here needs quick job cards, parts on alert and service reminders.',
      points: ['Job cards for cars and two-wheelers', 'Filters, batteries and AC parts on alerts', 'Service-due reminders on WhatsApp'],
      row: { title: 'Dust and heat jobs planned', text: 'The same parts go every summer.', points: ['Air and cabin filters on reorder', 'AC and battery jobs on job cards', 'Estimates approved before work'] },
      where: 'Jaipur\'s workshops cluster in Vishwakarma Industrial Area, along Ajmer Road, Tonk Road and Sikar Road, and in Sanganer and Jhotwara.',
      tipTitle: 'Before the highway trip',
      tip: 'Many Jaipur families drive to Delhi, Agra and across Rajasthan for weddings and holidays. A pre-trip check reminder before the October season fills the bays early.',
      faq: { q: 'Can I send a pre-trip check reminder?', a: 'Yes. Create an offer with a valid-till date and send it on WhatsApp. WhatsApp charges are paid to Meta directly.' },
      jobs: ['AC and cabin filter', 'Battery and alternator', 'Pre-trip check · tyres and brakes'],
      pains: ['Filters and batteries out of stock in May', 'Customers never reminded before the season'],
    },
  },
  {
    slug: 'lucknow', name: 'Lucknow', alt: '', state: 'Uttar Pradesh', tier: 2, reg: 'UP-32', branches: ['Gomti Nagar', 'Aliganj'],
    mix: 'garages, clinics, restaurants and shops',
    areas: ['Gomti Nagar', 'Hazratganj', 'Aliganj', 'Indira Nagar', 'Aminabad', 'Alambagh', 'Chinhat', 'Jankipuram', 'Vikas Nagar', 'Ashiana', 'Rajajipuram', 'Charbagh', 'Transport Nagar', 'Faizabad Road', 'Sultanpur Road'],
    nearby: ['delhi-ncr', 'kolkata', 'indore'],
    hub: {
      lede: 'Lucknow is growing fast along Gomti Nagar and the ring roads, and its businesses are growing with it. Qelvix keeps billing, stock, staff and customers in one system.',
      context: 'Lucknow is Uttar Pradesh\'s capital, with old markets in Aminabad and Hazratganj, a famous food trade, and new growth in Gomti Nagar, Jankipuram and along the Sultanpur and Faizabad roads.',
      row: { title: 'Old market, new branch', text: 'Many Lucknow businesses add a branch in the newer areas.', points: ['Branches in one account', 'Stock moved between branches', 'Owner sees every branch'] },
      who: [
        '<strong>Workshops and service centres</strong> in Transport Nagar, Alambagh and on Faizabad Road. See <a href="/in/lucknow/garage-software">garage software in Lucknow</a>.',
        '<strong>Restaurants, sweet shops and caterers</strong> in Aminabad, Hazratganj and Gomti Nagar. See <a href="/restaurant-billing-software">restaurant billing software</a>.',
        '<strong>Clinics and diagnostic centres</strong> in Aliganj, Indira Nagar and Gomti Nagar.',
        '<strong>Shops and showrooms</strong> across the old and new city. See <a href="/gst-billing-software">GST billing software</a>.',
      ],
      seasons: 'Eid, Diwali and the wedding months from November to February are the big peaks for restaurants, caterers, sweets and salons; the hot summer keeps AC repairs busy; foggy winters bring their own vehicle jobs.',
      faq: { q: 'Can a Lucknow restaurant or caterer use Qelvix?', a: 'Yes. The restaurant setup covers orders, billing, staff and payroll. See <a href="/restaurant-billing-software">restaurant billing software</a>.' },
      pains: ['Wedding-season orders in a diary', 'A second branch run on a separate app'],
    },
    garage: {
      focus: 'summer and winter jobs',
      lede: 'Lucknow garages see scorching summers and foggy winters, and both send cars in. Qelvix keeps job cards, parts and GST bills in one place and tells customers on WhatsApp when the car is ready.',
      context: 'Lucknow has a fast-growing car and two-wheeler population as the city spreads along its ring roads. Summer brings AC and battery jobs, winter fog brings lights and electrical work. Garage software here needs quick job cards, parts on alert and reminders.',
      points: ['Job cards for cars and two-wheelers', 'Seasonal parts on low-stock alerts', 'Service-due reminders on WhatsApp'],
      row: { title: 'Two seasons, two rushes', text: 'Heat in May, fog in December.', points: ['AC and battery jobs in summer', 'Lights, fog lamps and wipers in winter', 'Parts reordered before each season'] },
      where: 'Lucknow\'s workshops cluster in Transport Nagar, Alambagh, Aishbagh and along Faizabad Road, Kanpur Road and Sitapur Road.',
      tipTitle: 'Light check before the fog',
      tip: 'Send every customer a reminder for a lights, wipers and battery check in early December. It fills the bays before the wedding rush and keeps cars safe in the fog.',
      faq: { q: 'Does it work for two-wheeler workshops?', a: 'Yes. Bikes and scooters use the same job cards, parts and billing as cars. See <a href="/two-wheeler-service-center-software">two-wheeler service centre software</a>.' },
      jobs: ['Fog lamps and wiring', 'AC gas and condenser', 'Bike · general service'],
      pains: ['Winter light jobs with no bulbs in stock', 'Customers never reminded'],
    },
  },
  {
    slug: 'surat', name: 'Surat', alt: '', state: 'Gujarat', tier: 2, reg: 'GJ-05', branches: ['Adajan', 'Varachha'],
    mix: 'garages, traders, clinics and salons',
    areas: ['Adajan', 'Vesu', 'Piplod', 'Athwa', 'Ghod Dod Road', 'Varachha', 'Katargam', 'Udhna', 'Pandesara', 'Sachin', 'Pal', 'Citylight', 'Rander', 'Kamrej', 'Sarthana'],
    nearby: ['ahmedabad', 'vadodara', 'mumbai'],
    hub: {
      lede: 'Surat runs on textiles, diamonds and fast-moving trade. Qelvix keeps billing, stock, staff and accounts in one system for the businesses that serve the city.',
      context: 'Surat is one of India\'s fastest-growing cities, built on textile markets, diamond units and a huge trading community, with industrial belts in Udhna, Pandesara and Sachin and new residential growth in Vesu, Pal and Adajan.',
      row: { title: 'Trade at speed', text: 'Many bills a day and stock that moves fast.', points: ['Fast GST billing', 'Stock in and out by item', 'Outstanding dues at a glance'] },
      who: [
        '<strong>Workshops and service centres</strong> in Udhna, Katargam and along the Ring Road. See <a href="/in/surat/garage-software">garage software in Surat</a>.',
        '<strong>Traders and distributors</strong> who need fast GST billing and stock. See <a href="/inventory-management-software">inventory management software</a>.',
        '<strong>Clinics and salons</strong> in Vesu, Adajan and Ghod Dod Road.',
        '<strong>Logistics and transport businesses</strong> moving goods for the textile trade. See <a href="/industries/logistics">logistics software</a>.',
      ],
      seasons: 'Navratri, Diwali and the wedding season are the biggest months for textiles, salons and showrooms; Uttarayan brings a January rush; the monsoon can flood parts of the city and bring vehicle repairs.',
      faq: { q: 'Does Qelvix support e-way bills for goods?', a: 'Yes. Qelvix supports e-invoicing (IRN) and e-way bills. See <a href="/gst-billing-software">GST billing software</a>.' },
      pains: ['E-way bills made by hand on a portal', 'Dues followed up from memory'],
    },
    garage: {
      focus: 'trade vehicles and family cars',
      lede: 'Surat\'s roads carry family cars, two-wheelers and a steady stream of goods vehicles. Qelvix keeps job cards, parts and GST bills in one place and updates customers on WhatsApp.',
      context: 'Surat garages service a fast-growing car and two-wheeler population plus the tempos and small trucks that move the textile trade. Garage software here needs fast job cards for any vehicle, parts control and GST bills for business customers.',
      points: ['Job cards for cars, bikes and goods vehicles', 'GST invoices for business customers', 'Parts stock with low-stock alerts'],
      row: { title: 'Business fleets served right', text: 'Traders send several vehicles a month.', points: ['Vehicles linked to one business customer', 'GST invoices with their GSTIN', 'Outstanding by customer'] },
      where: 'Workshops cluster along the Ring Road, in Udhna, Katargam, Pandesara and Sachin, and on the roads out to Kamrej and Hazira.',
      tipTitle: 'Monthly billing for fleets',
      tip: 'Traders with several tempos or cars prefer one bill a month. Link their vehicles to one customer, record each job, and track what is outstanding.',
      faq: { q: 'Can I link several vehicles to one business customer?', a: 'Yes. Vehicles are linked to their owner, so a trader\'s fleet sits under one customer with every job and invoice.' },
      jobs: ['Tempo · clutch and brakes', 'Car · general service', 'Scooter · tyres'],
      pains: ['Fleet customers billed job by job on paper', 'Parts stock that never matches'],
    },
  },
  {
    slug: 'coimbatore', name: 'Coimbatore', alt: 'Kovai', state: 'Tamil Nadu', tier: 2, reg: 'TN-37', branches: ['RS Puram', 'Saravanampatti'],
    mix: 'garages, manufacturers, clinics and shops',
    areas: ['RS Puram', 'Gandhipuram', 'Peelamedu', 'Saravanampatti', 'Singanallur', 'Ganapathy', 'Saibaba Colony', 'Race Course', 'Ukkadam', 'Kuniamuthur', 'Podanur', 'Thudiyalur', 'Kalapatti', 'Avinashi Road', 'Mettupalayam Road'],
    nearby: ['chennai', 'madurai', 'kerala/kochi'],
    hub: {
      lede: 'Coimbatore makes pumps, motors and textiles for the whole country, and its small businesses run on precision. Qelvix keeps billing, stock, staff and accounts in one system.',
      context: 'Coimbatore is one of South India\'s biggest industrial cities, known for pumps, motors, foundries and textile mills, with a large engineering workforce, fast-growing IT in Saravanampatti and Peelamedu, and strong trade links to Kerala.',
      row: { title: 'Staff and payroll in order', text: 'Many Coimbatore businesses run with large teams.', points: ['Attendance and leave', 'Payroll with PF and ESI', 'Payslips on the phone'] },
      who: [
        '<strong>Workshops and service centres</strong> on Avinashi Road, Mettupalayam Road and in Ganapathy. See <a href="/in/coimbatore/garage-software">garage software in Coimbatore</a>.',
        '<strong>Small manufacturers and job shops</strong> that need stock, purchasing and payroll. See <a href="/erp-for-small-business">ERP for small business</a>.',
        '<strong>Clinics and hospitals</strong> in RS Puram, Peelamedu and Saibaba Colony.',
        '<strong>Shops, showrooms and restaurants</strong> in Gandhipuram, Cross Cut Road and RS Puram.',
      ],
      seasons: 'Pongal and Deepavali are the biggest shopping and sweets peaks; the southwest monsoon is mild but the northeast rains in October and November bring vehicle repairs; the textile trade has its own seasonal swings.',
      faq: { q: 'Can a small manufacturer in Coimbatore use Qelvix?', a: 'Yes. Purchasing, stock, invoicing, payroll with PF and ESI, and accounts are all included. See <a href="/erp-for-small-business">ERP for small business</a>.' },
      pains: ['Payroll for a big team done in Excel', 'Purchases and stock in two different places'],
    },
    garage: {
      focus: 'precision and parts control',
      lede: 'Coimbatore customers often know their engines as well as the mechanic. Qelvix keeps detailed job cards, parts and GST bills in one place and updates customers on WhatsApp.',
      context: 'Coimbatore garages serve an engineering-minded city with a lot of two-wheelers and family cars, plus vehicles heading up the ghats to Ooty and across to Kerala. Garage software here needs detailed job cards, accurate parts stock and clear estimates.',
      points: ['Detailed job cards with parts fitted', 'Parts stock with low-stock alerts', 'Estimates approved before work'],
      row: { title: 'Hill and highway wear', text: 'Ghat roads to Ooty and Valparai wear brakes and clutches.', points: ['Brake and clutch parts on reorder', 'Pre-trip check reminders', 'Warranty noted per part'] },
      where: 'Workshops cluster along Avinashi Road, Mettupalayam Road, Trichy Road and in Ganapathy, Ukkadam and Singanallur.',
      tipTitle: 'Before the hill trip',
      tip: 'Families heading to Ooty, Kodaikanal or Valparai for holidays want a brake and cooling check first. Send a reminder before the summer and Pongal holidays.',
      faq: { q: 'Can I record which parts were fitted and their warranty?', a: 'Yes. Parts fitted are saved on the job card with the vehicle, and you can note the warranty for each one.' },
      jobs: ['Brake and clutch · hill trip', 'Bike · general service', 'Cooling system check'],
      pains: ['Parts fitted with no record', 'Hill-trip customers never reminded'],
    },
  },
  {
    slug: 'indore', name: 'Indore', alt: '', state: 'Madhya Pradesh', tier: 2, reg: 'MP-09', branches: ['Vijay Nagar', 'Rajwada'],
    mix: 'garages, clinics, restaurants and traders',
    areas: ['Vijay Nagar', 'Palasia', 'Rajwada', 'Sapna Sangeeta', 'Bhawarkua', 'Rau', 'Super Corridor', 'AB Road', 'Bhanwarkuan', 'Khajrana', 'Annapurna', 'Sudama Nagar', 'MR 10', 'Nipania', 'Pithampur'],
    nearby: ['nagpur', 'ahmedabad', 'jaipur'],
    hub: {
      lede: 'Indore is a trading city that loves good food and runs on word of mouth. Qelvix keeps billing, stock, staff and customers in one system so you can serve more people well.',
      context: 'Indore is Madhya Pradesh\'s commercial capital, known for its food streets, a strong trading community, the Pithampur industrial belt nearby and fast growth along the Super Corridor and AB Road.',
      row: { title: 'Customers who come back', text: 'Repeat customers and referrals are the business.', points: ['Customer history on record', 'Offers on WhatsApp', 'Feedback after each visit'] },
      who: [
        '<strong>Workshops and service centres</strong> on AB Road, MR 10 and towards Pithampur. See <a href="/in/indore/garage-software">garage software in Indore</a>.',
        '<strong>Restaurants, sweet shops and namkeen makers</strong> across the city. See <a href="/restaurant-billing-software">restaurant billing software</a>.',
        '<strong>Clinics and diagnostic centres</strong> in Vijay Nagar, Palasia and Annapurna.',
        '<strong>Traders and distributors</strong> around Rajwada and Siyaganj. See <a href="/gst-billing-software">GST billing software</a>.',
      ],
      seasons: 'Diwali and the wedding season are the biggest months for sweets, caterers, salons and showrooms; the monsoon from July brings vehicle repairs; Navratri and Rangpanchami bring their own rush.',
      faq: { q: 'Can I send offers to my regular customers?', a: 'Yes. Create offers with a valid-till date and send them on WhatsApp. WhatsApp charges are paid to Meta directly.' },
      pains: ['Customer numbers on staff phones', 'Festival stock bought on guesswork'],
    },
    garage: {
      focus: 'two-wheelers and service reminders',
      lede: 'Indore\'s streets are full of scooters and family cars, and loyal customers are a garage\'s best asset. Qelvix keeps job cards, parts and GST bills in one place and reminds customers when the next service is due.',
      context: 'Indore has a large two-wheeler population and many family cars, with commercial vehicles serving Pithampur and the trade routes. Garage software here needs fast two-wheeler job cards, parts on alert and reminders that bring customers back.',
      points: ['Fast job cards for two-wheelers and cars', 'Parts stock with low-stock alerts', 'Service-due reminders on WhatsApp'],
      row: { title: 'Repeat customers, on schedule', text: 'Bring them back before they go elsewhere.', points: ['Service-due and overdue lists', 'WhatsApp reminder with a Book button', 'Full history with every vehicle'] },
      where: 'Workshops cluster along AB Road, MR 10, Ring Road and in Sanwer Road industrial area, with more on the way to Pithampur and Dewas.',
      tipTitle: 'Reminders do the selling',
      tip: 'Most two-wheeler customers come back when they are reminded and drift away when they are not. Set a reminder rule by days or kilometres and let Qelvix send it on WhatsApp.',
      faq: { q: 'Does it work for two-wheeler workshops?', a: 'Yes. Bikes and scooters use the same job cards, parts and billing as cars. See <a href="/two-wheeler-service-center-software">two-wheeler service centre software</a>.' },
      jobs: ['Scooter · general service', 'Car · brake pads', 'Bike · clutch and chain'],
      pains: ['Customers who never came back', 'Bike jobs on paper slips'],
    },
  },
  {
    slug: 'nagpur', name: 'Nagpur', alt: '', state: 'Maharashtra', tier: 2, reg: 'MH-31', branches: ['Dharampeth', 'Wardha Road'],
    mix: 'garages, clinics, traders and transporters',
    areas: ['Dharampeth', 'Sitabuldi', 'Sadar', 'Civil Lines', 'Wardha Road', 'Manish Nagar', 'Pratap Nagar', 'Hingna', 'MIHAN', 'Butibori', 'Kamptee Road', 'Itwari', 'Gandhibagh', 'Nandanvan', 'Koradi Road'],
    nearby: ['pune', 'indore', 'hyderabad'],
    hub: {
      lede: 'Nagpur sits at the centre of India and its businesses move goods in every direction. Qelvix keeps billing, stock, staff and accounts in one system.',
      context: 'Nagpur is at the geographic centre of India, a logistics hub with MIHAN and the Hingna and Butibori industrial areas, wholesale markets in Itwari and Gandhibagh, and a growing residential belt along Wardha Road.',
      row: { title: 'Goods moving every day', text: 'Billing, stock and dispatch together.', points: ['GST invoices with e-way bill support', 'Stock in and out by item', 'Dispatch tracked by consignment'] },
      who: [
        '<strong>Workshops and service centres</strong> on Wardha Road, Kamptee Road and in Hingna. See <a href="/in/nagpur/garage-software">garage software in Nagpur</a>.',
        '<strong>Transporters and logistics businesses</strong> using Nagpur as a hub. See <a href="/industries/logistics">logistics software</a>.',
        '<strong>Clinics and hospitals</strong> in Dharampeth, Ramdaspeth and Sadar.',
        '<strong>Wholesalers and traders</strong> in Itwari and Gandhibagh. See <a href="/gst-billing-software">GST billing software</a>.',
      ],
      seasons: 'Summer in Nagpur is among the hottest in India, which keeps AC, cooling and battery repairs busy; the orange season in winter brings a trade peak; Diwali and the wedding months bring shopping and salon rushes.',
      faq: { q: 'Can a transport business in Nagpur use Qelvix?', a: 'Yes. The logistics setup covers consignments, dispatch, billing and driver payroll. See <a href="/industries/logistics">logistics software</a>.' },
      pains: ['E-way bills made by hand on a portal', 'Dispatch tracked on phone calls'],
    },
    garage: {
      focus: 'extreme summer heat',
      lede: 'Nagpur summers regularly cross 45°C, and that is hard on batteries, cooling and AC. Qelvix keeps job cards, parts and GST bills in one place and tells customers on WhatsApp when the vehicle is ready.',
      context: 'Nagpur garages service city cars, two-wheelers and the trucks and commercial vehicles that pass through India\'s central logistics hub. Extreme summer heat drives AC, battery and cooling jobs. Garage software here needs fast job cards, parts on alert and clear billing.',
      points: ['Job cards for cars, bikes and commercial vehicles', 'Battery and AC parts on alerts', 'GST invoices for business customers'],
      row: { title: 'Ready for the heat', text: 'April to June brings the same jobs every year.', points: ['AC gas, radiator and battery jobs', 'Parts reordered in March', 'Estimates approved before work'] },
      where: 'Workshops cluster along Wardha Road, Kamptee Road, Amravati Road and in the Hingna and Butibori industrial areas.',
      tipTitle: 'Cooling check in March',
      tip: 'Send every customer an AC and cooling check reminder in March, before the worst of the heat. It fills slow weeks and cuts roadside breakdown calls in May.',
      faq: { q: 'Can I service commercial vehicles too?', a: 'Yes. Any vehicle uses the same job cards, parts and billing, and a business customer can have several vehicles linked to them.' },
      jobs: ['AC compressor and gas', 'Radiator flush', 'Truck · brake lining'],
      pains: ['Battery stock gone by May', 'Commercial jobs billed on paper'],
    },
  },
  {
    slug: 'chandigarh', name: 'Chandigarh', alt: 'Tricity', state: 'Chandigarh', tier: 2, reg: 'CH-01', branches: ['Sector 17', 'Mohali'],
    mix: 'garages, clinics, salons and showrooms',
    areas: ['Sector 17', 'Sector 22', 'Sector 35', 'Industrial Area Phase 1', 'Industrial Area Phase 2', 'Manimajra', 'Mohali', 'Kharar', 'Zirakpur', 'Panchkula', 'Sector 43', 'Dhakoli', 'Aerocity', 'Sector 70', 'Sector 20 Panchkula'],
    nearby: ['delhi-ncr', 'jaipur', 'lucknow'],
    hub: {
      lede: 'Chandigarh, Mohali and Panchkula work as one city, and many businesses have outlets in more than one. Qelvix keeps billing, stock, staff and customers for every branch in one system.',
      context: 'The Chandigarh tricity combines a planned city of sectors with fast-growing Mohali, Zirakpur and Panchkula, high incomes, one of India\'s highest vehicle densities and a big trade in showrooms, salons and clinics.',
      row: { title: 'One business, three cities', text: 'Chandigarh, Punjab and Haryana in one account.', points: ['Branches in one account', 'Staff scoped by branch', 'Owner sees every branch'] },
      who: [
        '<strong>Workshops and service centres</strong> in Industrial Area Phase 1 and 2, Mohali and Zirakpur. See <a href="/in/chandigarh/garage-software">garage software in Chandigarh</a>.',
        '<strong>Salons and beauty studios</strong> busy with the wedding season. See <a href="/salon-billing-software">salon billing software</a>.',
        '<strong>Clinics and dental practices</strong> across the sectors and Mohali.',
        '<strong>Showrooms and retailers</strong> in Sector 17, Sector 22 and Elante. See <a href="/gst-billing-software">GST billing software</a>.',
      ],
      seasons: 'The wedding season from October to February is the biggest peak for salons, showrooms and caterers; Diwali and Lohri add their own rush; foggy winters and hot summers both bring vehicle jobs.',
      faq: { q: 'Can I bill from branches in Chandigarh, Punjab and Haryana?', a: 'Yes. Each branch is set up in Qelvix, and invoices carry the GST details you configure for it. Confirm the GST registration each state needs with your accountant.' },
      pains: ['Branches in Mohali and Panchkula on separate apps', 'Wedding-season bookings in a diary'],
    },
    garage: {
      focus: 'high vehicle ownership',
      lede: 'Chandigarh has more vehicles per household than almost anywhere in India. Qelvix keeps every job card, part and bill in one place and reminds customers when the next service is due.',
      context: 'The tricity\'s high incomes mean many families own two or three vehicles, often newer cars and SUVs, and customers expect a clean estimate and a quick update. Garage software here needs vehicle histories by owner, parts control and service reminders.',
      points: ['All of a family\'s vehicles under one customer', 'Estimates approved before work', 'Service-due reminders on WhatsApp'],
      row: { title: 'Every vehicle a family owns', text: 'Two cars and a scooter, one customer.', points: ['Vehicles linked to the owner', 'Full service history', 'Due and overdue status'] },
      where: 'Workshops cluster in Industrial Area Phase 1 and 2, Manimajra, the Mohali industrial phases, Zirakpur and the Panchkula industrial area.',
      tipTitle: 'Before the hills',
      tip: 'Tricity families drive to Shimla, Kasauli and Manali on long weekends. A pre-trip brake and tyre check reminder before summer and the snow season keeps the bays full.',
      faq: { q: 'Can I see all vehicles a customer owns?', a: 'Yes. Vehicles are linked to their owner, with each vehicle\'s last service and full job history.' },
      jobs: ['SUV · brakes and tyres', 'Car · general service', 'Scooter · battery'],
      pains: ['A family\'s three vehicles in three registers', 'Hill-trip customers never reminded'],
    },
  },
  {
    slug: 'visakhapatnam', name: 'Visakhapatnam', alt: 'Vizag', state: 'Andhra Pradesh', tier: 2, reg: 'AP-39', branches: ['Dwaraka Nagar', 'Gajuwaka'],
    mix: 'garages, clinics, shops and transporters',
    areas: ['Dwaraka Nagar', 'MVP Colony', 'Siripuram', 'Gajuwaka', 'Madhurawada', 'Rushikonda', 'Seethammadhara', 'Akkayapalem', 'NAD Junction', 'Pendurthi', 'Steel Plant', 'Autonagar', 'Marripalem', 'Kancharapalem', 'Anakapalli'],
    nearby: ['hyderabad', 'kolkata', 'chennai'],
    hub: {
      lede: 'Vizag is a port and steel city on the coast, and its businesses deal with sea air, cyclones and heavy trade. Qelvix keeps billing, stock, staff and accounts in one system.',
      context: 'Visakhapatnam is Andhra Pradesh\'s biggest city, built around its port, the steel plant and a large industrial belt, with growing IT in Madhurawada and Rushikonda and a busy coastal tourist trade.',
      row: { title: 'Ready for the cyclone season', text: 'October and November can disrupt a week of work.', points: ['Data in the cloud, not on one computer', 'Work from the mobile app', 'Customers updated on WhatsApp'] },
      who: [
        '<strong>Workshops and service centres</strong> in Autonagar, Gajuwaka and NAD Junction. See <a href="/in/visakhapatnam/garage-software">garage software in Visakhapatnam</a>.',
        '<strong>Transport and logistics businesses</strong> serving the port. See <a href="/industries/logistics">logistics software</a>.',
        '<strong>Clinics and hospitals</strong> in Dwaraka Nagar, Seethammadhara and MVP Colony.',
        '<strong>Shops, showrooms and restaurants</strong> along Beach Road and in Dwaraka Nagar.',
      ],
      seasons: 'Sankranti and Dasara are the biggest shopping peaks; the cyclone season in October and November can bring sudden closures and a rush of repairs after; summer heat and humidity keep AC repairs busy.',
      faq: { q: 'What if a storm stops work for a few days?', a: 'Qelvix runs in the browser and on the mobile app with your data in the cloud, so you can keep billing and updating customers from a phone on mobile data.' },
      pains: ['Records lost when a shop computer fails', 'Port transport billed on paper'],
    },
    garage: {
      focus: 'coastal rust and port traffic',
      lede: 'Vizag\'s salty air and port traffic are hard on vehicles. Qelvix keeps job cards, parts and GST bills in one place and updates customers on WhatsApp.',
      context: 'Visakhapatnam garages service family cars and two-wheelers exposed to sea air, plus trucks and commercial vehicles serving the port and the steel plant. Rust, brakes and suspension are common jobs. Garage software here needs fast job cards, parts control and GST bills for business customers.',
      points: ['Job cards for cars, bikes and commercial vehicles', 'Underbody and rust jobs with inspection notes', 'GST invoices for business customers'],
      row: { title: 'Rust and underbody work', text: 'Sea air eats metal.', points: ['Underbody inspection notes', 'Anti-rust coating as a service', 'Reminders for the next treatment'] },
      where: 'Vizag\'s workshops cluster in Autonagar, Gajuwaka, NAD Junction, Marripalem and along the National Highway towards Anakapalli.',
      tipTitle: 'After the cyclone',
      tip: 'After a storm, cars come in with water damage and electrical faults all at once. Inspection notes at intake, a clear estimate and approval before work keep the jobs clean.',
      faq: { q: 'How do I document water or storm damage?', a: 'Write the condition in the inspection notes on the job card at intake, send the estimate for approval, and keep the full history with the vehicle.' },
      jobs: ['Underbody anti-rust', 'Truck · suspension', 'Car · electricals after rain'],
      pains: ['Storm-damage jobs with nothing on record', 'Commercial jobs billed on paper'],
    },
  },
  {
    slug: 'mangaluru', name: 'Mangaluru', alt: 'Mangalore', state: 'Karnataka', tier: 2, reg: 'KA-19', branches: ['Hampankatta', 'Surathkal'],
    mix: 'garages, clinics, restaurants and shops',
    areas: ['Hampankatta', 'Kadri', 'Bejai', 'Kankanady', 'Falnir', 'Balmatta', 'Bunts Hostel', 'Kottara', 'Surathkal', 'Ullal', 'Pumpwell', 'Baikampady', 'Bikarnakatte', 'Thokkottu', 'Kulur'],
    nearby: ['bengaluru', 'mysuru', 'kerala/kozhikode'],
    hub: {
      lede: 'Mangaluru gets some of India\'s heaviest rain and has strong links to the Gulf. Qelvix keeps billing, stock, staff and customers in one system through every season.',
      context: 'Mangaluru is coastal Karnataka\'s commercial centre, with a major port, the Baikampady industrial area, well-known colleges and hospitals, and many families with relatives working in the Gulf.',
      row: { title: 'Built for heavy rain', text: 'June to September can bring days of downpour.', points: ['Data in the cloud, not on one computer', 'Work from the mobile app', 'Bookings spread over drier days'] },
      who: [
        '<strong>Workshops and service centres</strong> in Baikampady, Kottara and along the NH 66. See <a href="/in/mangaluru/garage-software">garage software in Mangaluru</a>.',
        '<strong>Clinics and hospitals</strong> in Kankanady, Falnir and Kadri.',
        '<strong>Restaurants, bakeries and fish traders</strong> across the city. See <a href="/restaurant-billing-software">restaurant billing software</a>.',
        '<strong>Shops and showrooms</strong> in Hampankatta and Kodialbail.',
      ],
      seasons: 'The southwest monsoon is very heavy from June to September; Dasara, Diwali and Christmas are big shopping peaks; Gulf holiday months bring a spike in vehicle purchases and showroom sales.',
      faq: { q: 'Which Mangaluru businesses use Qelvix?', a: 'Garages, car washes, clinics, salons, restaurants, showrooms and logistics businesses. Each gets a setup for its own work.' },
      pains: ['Records on one computer that failed in the rain', 'Monsoon rush handled on paper'],
    },
    garage: {
      focus: 'heavy monsoon repairs',
      lede: 'Mangaluru\'s monsoon is one of the heaviest in India, and it sends wipers, brakes and electricals to the workshop. Qelvix keeps job cards, parts and GST bills in one place.',
      context: 'Mangaluru garages service cars and two-wheelers that face months of heavy rain and salty coastal air, plus trucks from the port and the Baikampady industrial area. Garage software here needs quick job cards, monsoon parts on alert and reminders.',
      points: ['Job cards for cars, bikes and trucks', 'Monsoon parts on low-stock alerts', 'Service-due reminders on WhatsApp'],
      row: { title: 'Monsoon on the coast', text: 'Rain and salt together.', points: ['Wipers, brake parts and bulbs on alerts', 'Underbody and rust jobs', 'Pre-monsoon check reminders'] },
      where: 'Workshops cluster in Baikampady, Kottara, Kulur and Pumpwell, along the NH 66 towards Surathkal and Udupi, and on the road to Ullal.',
      tipTitle: 'Plan in May',
      tip: 'Stock wipers, brake parts and bulbs in May, and send a pre-monsoon check reminder to every customer. It spreads bookings before the rain and keeps the bays moving in July.',
      faq: { q: 'Can I send a pre-monsoon check-up reminder to all customers?', a: 'Yes. Create an offer with a valid-till date and Qelvix sends it on WhatsApp. WhatsApp charges are paid to Meta directly.' },
      jobs: ['Wiper, brakes and bulbs', 'Underbody anti-rust', 'Scooter · electricals'],
      pains: ['Wiper blades sold out in June', 'Customers never reminded before the rain'],
    },
  },
  {
    slug: 'vadodara', name: 'Vadodara', alt: 'Baroda', state: 'Gujarat', tier: 2, reg: 'GJ-06', branches: ['Alkapuri', 'Waghodia Road'],
    mix: 'garages, manufacturers, clinics and shops',
    areas: ['Alkapuri', 'Fatehgunj', 'Sayajigunj', 'Akota', 'Gotri', 'Vasna Road', 'Manjalpur', 'Karelibaug', 'Waghodia Road', 'Makarpura', 'Gorwa', 'Harni', 'Sama', 'Old Padra Road', 'Por'],
    nearby: ['ahmedabad', 'surat', 'indore'],
    hub: {
      lede: 'Vadodara combines a big industrial base with a calm, family-run business culture. Qelvix keeps billing, stock, staff and accounts in one system.',
      context: 'Vadodara is a major industrial city with refineries, engineering units and the Makarpura and Gorwa industrial estates, plus a large university and a city known for its Navratri celebrations.',
      row: { title: 'Purchasing and stock in order', text: 'Many Vadodara businesses supply industry.', points: ['Purchase orders and receipts', 'Stock by item and location', 'GST invoices with e-way bill support'] },
      who: [
        '<strong>Workshops and service centres</strong> in Makarpura, Gorwa and along the Highway. See <a href="/in/vadodara/garage-software">garage software in Vadodara</a>.',
        '<strong>Small manufacturers and suppliers</strong> to the industrial estates. See <a href="/erp-for-small-business">ERP for small business</a>.',
        '<strong>Clinics and hospitals</strong> in Alkapuri, Race Course and Gotri.',
        '<strong>Shops, showrooms and caterers</strong> busy through Navratri and the wedding months.',
      ],
      seasons: 'Navratri is the biggest event of the year for clothing, salons, caterers and showrooms, followed by Diwali and Uttarayan; the monsoon can flood parts of the city and bring a rush of vehicle repairs.',
      faq: { q: 'Can a small supplier in Vadodara use Qelvix?', a: 'Yes. Purchasing, stock, GST invoicing with e-way bill support, payroll and accounts are all included. See <a href="/erp-for-small-business">ERP for small business</a>.' },
      pains: ['Purchases and stock in two places', 'Navratri rush handled on guesswork'],
    },
    garage: {
      focus: 'flood repairs and industrial fleets',
      lede: 'Vadodara workshops see family cars, industrial fleets and a rush of flood-damaged vehicles when the river rises. Qelvix keeps job cards, parts and GST bills in one place.',
      context: 'Vadodara garages service a large car and two-wheeler population and vehicles from the city\'s industrial estates. Heavy monsoon rain can flood low-lying areas and bring water-damaged cars in all at once. Garage software here needs job cards with inspection notes, parts control and GST billing.',
      points: ['Job cards with inspection notes for flood jobs', 'Fleet vehicles linked to one customer', 'Parts stock with low-stock alerts'],
      row: { title: 'Flood jobs, documented', text: 'Water damage needs notes and approvals.', points: ['Inspection notes at intake', 'Estimate approved before work', 'Full history kept with the vehicle'] },
      where: 'Workshops cluster in the Makarpura and Gorwa industrial estates, along the National Highway and on Waghodia Road, Old Padra Road and Sama.',
      tipTitle: 'Navratri week',
      tip: 'Families want their cars clean and working for Navratri nights. Send a service reminder two weeks before, and spread bookings so the bays are not full on the first day.',
      faq: { q: 'Can I link several fleet vehicles to one company?', a: 'Yes. Vehicles are linked to their owner, so a company\'s fleet sits under one customer with every job and invoice.' },
      jobs: ['Flood check · electricals', 'Fleet van · brakes', 'Car · pre-Navratri service'],
      pains: ['Flood jobs with nothing on record', 'Fleet jobs billed one by one on paper'],
    },
  },
  {
    slug: 'madurai', name: 'Madurai', alt: '', state: 'Tamil Nadu', tier: 2, reg: 'TN-59', branches: ['Anna Nagar', 'KK Nagar'],
    mix: 'garages, clinics, textile shops and restaurants',
    areas: ['Anna Nagar', 'KK Nagar', 'Tallakulam', 'Goripalayam', 'Simmakkal', 'Periyar', 'Mattuthavani', 'Thirunagar', 'Pasumalai', 'Bypass Road', 'Kalavasal', 'Arapalayam', 'Thiruparankundram', 'Kappalur', 'Othakadai'],
    nearby: ['coimbatore', 'chennai', 'kerala/thiruvananthapuram'],
    hub: {
      lede: 'Madurai\'s temple town trade runs year round, with festival peaks that bring the whole region to the city. Qelvix keeps billing, stock, staff and customers in one system.',
      context: 'Madurai is one of South India\'s oldest trading cities, with textile, jewellery and food businesses around the Meenakshi Amman Temple, a large hospital sector, and industry at Kappalur nearby.',
      row: { title: 'Festival crowds handled', text: 'Chithirai and Pongal bring the whole region to town.', points: ['Fast GST billing at the counter', 'Stock alerts before the festival', 'Staff schedules on record'] },
      who: [
        '<strong>Workshops and service centres</strong> along Bypass Road and in Kappalur. See <a href="/in/madurai/garage-software">garage software in Madurai</a>.',
        '<strong>Clinics and hospitals</strong> in Anna Nagar, KK Nagar and Goripalayam.',
        '<strong>Textile and jewellery shops</strong> around the temple streets. See <a href="/gst-billing-software">GST billing software</a>.',
        '<strong>Restaurants, messes and sweet shops</strong> across the city. See <a href="/restaurant-billing-software">restaurant billing software</a>.',
      ],
      seasons: 'The Chithirai festival in April or May, Pongal and Deepavali are the biggest peaks for textiles, sweets and restaurants; the hot summer keeps AC repairs busy; the northeast monsoon brings rain in October and November.',
      faq: { q: 'Which Madurai businesses use Qelvix?', a: 'Garages and two-wheeler service centres, clinics, salons, restaurants, textile and jewellery shops, and logistics businesses. Each gets a setup for its own work.' },
      pains: ['Festival stock bought on guesswork', 'Bills typed again from a notebook'],
    },
    garage: {
      focus: 'two-wheelers and summer heat',
      lede: 'Madurai\'s roads are packed with two-wheelers and its summers are long and hot. Qelvix keeps job cards, parts and GST bills in one place and updates customers on WhatsApp.',
      context: 'Madurai garages service a very large two-wheeler population, family cars and vehicles travelling to Rameswaram, Kodaikanal and the southern districts. Heat wears batteries, cooling systems and tyres. Garage software here needs fast job cards, parts on alert and reminders.',
      points: ['Fast job cards for two-wheelers and cars', 'Battery and cooling parts on alerts', 'Service-due reminders on WhatsApp'],
      row: { title: 'Two-wheelers all day', text: 'Many small jobs, each billed right.', points: ['Job card in under a minute', 'Chain, brake and tyre parts on alerts', 'Reminders by days or kilometres'] },
      where: 'Workshops cluster along Bypass Road, Kalavasal, Arapalayam and the road to Kappalur, with spare parts traders near Simmakkal and Periyar.',
      tipTitle: 'Before the pilgrim trips',
      tip: 'Many Madurai families drive to Rameswaram, Kodaikanal and family temples during holidays. A pre-trip check reminder before the summer and Pongal holidays fills the bays early.',
      faq: { q: 'Does it work for two-wheeler workshops?', a: 'Yes. Bikes and scooters use the same job cards, parts and billing as cars. See <a href="/two-wheeler-service-center-software">two-wheeler service centre software</a>.' },
      jobs: ['Bike · general service', 'Car · cooling and battery', 'Scooter · tyres and brakes'],
      pains: ['Dozens of bike jobs a day on paper', 'Battery stock gone in April'],
    },
  },
  {
    slug: 'mysuru', name: 'Mysuru', alt: 'Mysore', state: 'Karnataka', tier: 2, reg: 'KA-09', branches: ['Vijayanagar', 'Kuvempunagar'],
    mix: 'garages, clinics, salons and tourist businesses',
    areas: ['Vijayanagar', 'Kuvempunagar', 'Saraswathipuram', 'Jayalakshmipuram', 'Gokulam', 'Hebbal', 'Bogadi', 'Hunsur Road', 'Bannimantap', 'Nazarbad', 'Chamundi Hill Road', 'Hinkal', 'Metagalli', 'Hootagalli', 'Srirampura'],
    nearby: ['bengaluru', 'mangaluru', 'coimbatore'],
    hub: {
      lede: 'Mysuru is a calm city that fills up every Dasara. Qelvix keeps billing, stock, staff and customers in one system so the busy weeks run as smoothly as the quiet ones.',
      context: 'Mysuru is Karnataka\'s heritage city, with tourism around the palace and Dasara, industry in Hebbal and Metagalli, a growing IT and education sector, and many families who moved here from Bengaluru for a quieter life.',
      row: { title: 'Dasara-ready', text: 'Ten days that bring the whole state to town.', points: ['Bookings planned ahead', 'Stock alerts before the rush', 'Extra staff shifts on record'] },
      who: [
        '<strong>Workshops and service centres</strong> in Hebbal, Metagalli and Hootagalli. See <a href="/in/mysuru/garage-software">garage software in Mysuru</a>.',
        '<strong>Salons and beauty parlours</strong> across Vijayanagar, Kuvempunagar and Saraswathipuram. See <a href="/salon-billing-software">salon billing software</a>.',
        '<strong>Clinics and dental practices</strong> in Jayalakshmipuram and Gokulam.',
        '<strong>Restaurants, cafes and hotels</strong> serving tourists and students. See <a href="/cafe-billing-software">cafe billing software</a>.',
      ],
      seasons: 'Dasara in September or October is the biggest event of the year for hotels, restaurants, salons and showrooms; Ugadi and Diwali bring shopping rushes; the monsoon is mild but still brings vehicle repairs.',
      faq: { q: 'Which Mysuru businesses use Qelvix?', a: 'Garages, car washes, clinics, salons, restaurants, showrooms and logistics businesses. Each gets a setup for its own work.' },
      pains: ['Dasara rush handled on paper', 'Customer numbers on staff phones'],
    },
    garage: {
      focus: 'highway and hill trips',
      lede: 'Mysuru drivers travel the Bengaluru highway and the hill roads to Ooty and Coorg. Qelvix keeps job cards, parts and GST bills in one place and reminds customers when the next service is due.',
      context: 'Mysuru garages service family cars, two-wheelers and tourist vehicles that run the Bengaluru-Mysuru expressway and the ghat roads to Ooty, Coorg and Wayanad. Garage software here needs detailed job cards, brake and tyre parts on alert, and reminders.',
      points: ['Job cards for cars, bikes and tourist vehicles', 'Brake and tyre parts on alerts', 'Service-due reminders on WhatsApp'],
      row: { title: 'Tourist vehicles kept running', text: 'Taxis and tour vans need quick turnarounds.', points: ['Vehicles linked to fleet owners', 'Jobs finished and billed fast', 'GST invoices for business customers'] },
      where: 'Workshops cluster in Hebbal and Metagalli industrial areas, on Hunsur Road, the Bengaluru-Mysuru road and around Bannimantap.',
      tipTitle: 'Before Dasara',
      tip: 'Taxis and tour vans work non-stop during Dasara. Remind fleet owners to service every vehicle three weeks before, and keep brake and tyre stock ready.',
      faq: { q: 'Can I service taxis and tour vans for one owner?', a: 'Yes. Link every vehicle to the owner, see each vehicle\'s history and bill with their GSTIN.' },
      jobs: ['Tour van · brakes and tyres', 'Car · general service', 'Bike · chain and brakes'],
      pains: ['Tour vans all due in the same week', 'Brake parts out of stock before Dasara'],
    },
  },
];

const bySlug = Object.fromEntries(cities.map((c) => [c.slug, c]));
const cityName = (c) => (c.alt && c.alt !== 'Tricity' ? `${c.name} (${c.alt})` : c.name);
const hubLink = (s) => (s.startsWith('kerala/') ? `/${s}` : `/in/${s}`);
const hubName = (s) => (s.startsWith('kerala/') ? { 'kerala/kochi': 'Kochi', 'kerala/kozhikode': 'Kozhikode', 'kerala/thiruvananthapuram': 'Thiruvananthapuram' }[s] : bySlug[s].name);
const garageLink = (s) => (s.startsWith('kerala/') ? `/${s}/garage-software` : `/in/${s}/garage-software`);
const listAnd = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}` : xs[0]);
const fit = (...options) => options.find((t) => t.length <= 62) || options[options.length - 1];
const fitD = (...options) => options.find((t) => t.length <= 160) || options[options.length - 1];

const setupFaq = (city) => ({ q: `How is Qelvix set up for a business in ${city}?`, a: 'We set it up with you over calls and WhatsApp, load your customers, items and staff, and you run real work on it during the 30-day free trial. You do not need to visit an office or install anything.' });
const netFaq = { q: 'What if the shop internet goes down?', a: 'Qelvix runs in the browser and on the mobile app, so you can carry on from a phone on mobile data while the broadband is fixed. Your data is kept in the cloud, not on one computer.' };
const gstFaq = { q: 'Does it handle GST and e-invoices?', a: 'Yes. GST invoices with e-invoice (IRN) and e-way bill support. See <a href="/gst-billing-software">GST billing software</a>.' };
// Rotating pools: the shared rows and FAQs differ from city to city, so no two pages carry the same block.
const pick = (c, pool, k = 1) => { const i = cities.indexOf(c); return Array.from({ length: k }, (_, j) => pool[(i + j * 3) % pool.length]); };
const guideHtml = (g) => (g ? `<h2>${g[0]}</h2>\n${g.slice(1).map((t) => `<p>${t}</p>`).join('\n')}` : '');
const hubRows = [
  { title: 'Customers kept informed', text: 'Fewer calls to the front desk.', points: ['No-login status link', 'WhatsApp "ready" message', 'Reminders for the next visit'] },
  { title: 'Books that add up', text: 'Billing, stock and staff connected.', points: ['GST invoices', 'Payroll with PF and ESI', 'Accounts posted for you'] },
  { title: 'Stock you can trust', text: 'Counted as you sell, not at night.', points: ['Low-stock alerts', 'Purchase orders to vendors', 'A reason for every stock change'] },
  { title: 'Staff on record', text: 'Attendance and salaries without a register.', points: ['Attendance and leave', 'Payroll with PF and ESI', 'Payslips on the phone'] },
  { title: 'Every rupee followed up', text: 'Unpaid bills do not slip away.', points: ['Unpaid invoices per customer', 'Payment modes recorded', 'Reports by day and branch'] },
];
const garageRows = [
  { title: 'Customers kept informed', text: 'They check status instead of calling you.', points: ['No-login status link and QR code', 'WhatsApp at each stage', 'Ready-for-pickup alert'] },
  { title: 'Customers who come back', text: 'Repeat service is where the margin is.', points: ['Service-due reminders on WhatsApp', 'Book with one tap', 'Offers with a valid-till date'] },
  { title: 'Parts that are there when needed', text: 'No car waiting for a part you thought you had.', points: ['Reorder alerts on fast movers', 'Purchase orders to dealers', 'Parts used per job'] },
  { title: 'Technicians paid right', text: 'Attendance and payroll in the same system.', points: ['Attendance and leave', 'Payroll with PF and ESI', 'Jobs per technician'] },
  { title: 'Bills that match the work', text: 'Every part and hour on the invoice.', points: ['Labour and parts on separate lines', 'GST invoice from the job card', 'Paid and unpaid tracked'] },
];
const washRows = [
  { title: 'Busy weekends under control', text: 'Bays and job cards show what is waiting, washing and ready.', points: ['Wash bays next to detailing bays', 'Bookings spread through the day', 'Status link for every car'] },
  { title: 'Washers paid right', text: 'Attendance and payroll in the same system.', points: ['Attendance and leave', 'Payroll with PF and ESI', 'Jobs done per staff member'] },
  { title: 'Customers who come back', text: 'A reminder brings the car back before it is dirty.', points: ['Reminders after each wash', 'Wash history for every car', 'Offers with a valid-till date'] },
];
const hubPosts = ['what-is-erp-for-small-business', 'how-to-choose-gst-billing-software', 'excel-vs-business-software', 'msme-digitalisation-india', 'cloud-erp-vs-on-premise', 'inventory-management-techniques', 'staff-attendance-tracking', 'payroll-process-in-india', 'gst-invoice-mistakes', 'business-software-free-trial-checklist', 'e-invoicing-for-small-business', 'whatsapp-business-api-for-small-business'];
const garagePosts = ['how-to-choose-garage-management-software', 'job-card-format-for-vehicle-service', 'whatsapp-service-reminders-for-garages', 'how-to-increase-garage-profit', 'spare-parts-inventory-management', 'car-service-checklist', 'garage-gst-invoice-format', 'two-wheeler-service-center-management', 'how-to-start-a-garage-business-in-india'];
const washPosts = ['how-to-start-a-car-wash-business-in-india', 'car-wash-membership-and-loyalty-ideas', 'car-wash-management-software', 'staff-attendance-tracking', 'whatsapp-business-api-for-small-business'];
const hubRelated = [['ERP for small business in India', '/erp-for-small-business'], ['GST billing software', '/gst-billing-software'], ['Inventory management software', '/inventory-management-software'], ['WhatsApp CRM software', '/whatsapp-crm-software'], ['Salon billing software', '/salon-billing-software'], ['Restaurant billing software', '/restaurant-billing-software']];
const garageRelated = [['Job card software', '/job-card-software'], ['Two-wheeler service centre software', '/two-wheeler-service-center-software'], ['Garage billing software', '/garage-billing-software'], ['Workshop management software', '/workshop-management-software'], ['Vehicle service reminder software', '/vehicle-service-reminder-software']];
const garageGstFaq = { q: 'Does it make GST invoices for garages?', a: 'Yes. Labour and parts appear on separate lines with GST, and e-invoice and e-way bill are supported. See the <a href="/blog/garage-gst-invoice-format">garage GST invoice format</a>.' };
const plate = (c, i) => `${c.reg} ${['AB 4410', 'C 3381', 'BT 7702'][i]}`;

function cityHub(c) {
  const n = c.name;
  const nb = c.nearby.map((s) => `<a href="${hubLink(s)}">${hubName(s)}</a>`);
  return {
    path: `in/${c.slug}`, short: `Business software in ${n}`, footer: false, home: false, nav: false, priority: 0.7, timeline: false,
    crumbs: [HUB, [n, `in/${c.slug}`]], areaServed: [n, ...c.areas.slice(0, 5)], serviceType: 'Billing and ERP software',
    title: fit(`Billing & Business Software in ${cityName(c)} | Qelvix`, `Billing & Business Software in ${n} | Qelvix`, `Business Software in ${n} | Qelvix`),
    description: fitD(`Billing and business software for ${n}: GST billing, stock, payroll and WhatsApp updates for ${c.mix}. 30-day free trial.`,
      `Business software for ${n}: GST billing, stock, payroll and WhatsApp updates for ${c.mix}. Free trial.`),
    eyebrow: `Business software in ${n}`, h1Lead: 'Billing and business software', h1Accent: `for ${n}.`,
    lede: c.hub.lede,
    answerTitle: `What billing software suits a ${n} business?`,
    answer: `${c.hub.context} Billing software for a ${n} business should make GST invoices fast, keep stock right and keep customers informed without phone calls. Qelvix does that, plus job cards, payroll with PF and ESI, and accounts, set up for your trade.`,
    answerPoints: ['GST billing with e-invoice and e-way bill', 'Job cards and bookings for service businesses', 'WhatsApp updates so customers stop calling'],
    rowsTitle: `What ${n} businesses use Qelvix for`,
    rows: [c.hub.row, ...pick(c, hubRows, 2)],
    prose: `<h2>Who uses business software in ${n}</h2>
<ul>
${c.hub.who.map((w) => `<li>${w}</li>`).join('\n')}
</ul>
<h2>${n}'s busy seasons</h2>
<p>${c.hub.seasons} Planning stock and staff for those weeks is where a connected system pays off.</p>
${guideHtml(deep[c.slug].hub.guide)}
<h2>Areas we serve around ${n}</h2>
<p>Qelvix is cloud software, so it works anywhere in ${n} and ${n.startsWith(c.state) ? 'the region' : c.state}: ${listAnd(c.areas)}. Also see ${listAnd(nb)}, or <a href="/cities">every city we serve</a>.</p>`,
    faqs: [c.hub.faq, ...deep[c.slug].hub.faqs, ...pick(c, [setupFaq(n), netFaq, gstFaq], 1), { q: 'What does it cost?', a: trial }],
    related: [[`Garage software in ${n}`, `/in/${c.slug}/garage-software`], ...(c.wash ? [[`Car wash software in ${n}`, `/in/${c.slug}/car-wash-software`]] : []),
      ...c.nearby.slice(0, 2).map((s) => [hubName(s), hubLink(s)]), ...pick(c, hubRelated, 2)],
    posts: pick(c, hubPosts, 3),
    pains: [...c.hub.pains, 'Customer numbers on staff phones', 'Bills, stock and salaries that never match'].filter((p, i, a) => a.indexOf(p) === i).slice(0, 4),
    visual: {
      mock: { url: 'app.qelvix.in/dashboard', title: 'Branches today',
        kpis: [['Branches', '2'], ['Invoices', String(40 + (n.length * 3) % 30)], ['Staff present', String(14 + n.length % 11), 'ready']],
        rows: [[c.branches[0], '31 invoices · 2 unpaid', 'Open', 'ready'], [c.branches[1], '24 invoices · stock alert', 'Reorder', 'check'], ['Payroll', 'Attendance closed for both', 'Done', 'progress']],
        float: ['Status sent', 'Customer told on WhatsApp'] },
      road: { theme: 'path', mover: 'pin', title: `Across ${n}, one system.`,
        stops: [['users', 'Walk-in', 'Or WhatsApp enquiry'], ['clipboard', 'Job or sale', 'Recorded once'], ['receipt', 'Billed', 'GST invoice'], ['grid', 'Owner view', 'Every branch']] },
    },
  };
}

function cityGarage(c) {
  const n = c.name; const g = c.garage;
  const nb = c.nearby.map((s) => `<a href="${garageLink(s)}">${hubName(s)}</a>`);
  return {
    path: `in/${c.slug}/garage-software`, short: `Garage software in ${n}`, footer: false, home: false, nav: false, priority: 0.7, timeline: false,
    crumbs: [HUB, [n, `in/${c.slug}`], ['Garage software', `in/${c.slug}/garage-software`]], areaServed: [n, ...c.areas.slice(5, 10)],
    serviceType: 'Garage management software', type: 'Garage or service centre',
    title: fit(`Garage Management Software in ${cityName(c)} | Qelvix`, `Garage Management Software in ${n} | Qelvix`, `Garage Software in ${n} | Qelvix`),
    description: fitD(`Garage management software for ${n} workshops: ${g.focus}, job cards, parts stock, GST billing and WhatsApp updates. Free 30-day trial.`,
      `Garage software for ${n} workshops: ${g.focus}, job cards, parts stock, GST billing and WhatsApp updates. Free trial.`),
    eyebrow: `Garage software in ${n}`, h1Lead: 'Garage management software', h1Accent: `for ${n} workshops.`,
    lede: g.lede,
    answerTitle: `What do ${n} garages need from garage management software?`,
    answer: `${g.context} Qelvix covers it, and adds GST billing and payroll for your technicians in the same system.`,
    answerPoints: g.points,
    rowsTitle: `Built for a ${n} workshop`,
    rows: [g.row, ...pick(c, garageRows, 2)],
    prose: `<h2>Garages in ${n}</h2>
<p>${g.where}</p>
<h3>${g.tipTitle}</h3>
<p>${g.tip}</p>
${guideHtml(deep[c.slug].garage.guide)}
<h3>Areas we serve</h3>
<p>${listAnd(c.areas)}. See also garage software in ${listAnd(nb)}, and the full <a href="/industries/garage">garage management software</a> feature list.</p>`,
    faqs: [g.faq, ...deep[c.slug].garage.faqs, ...pick(c, [setupFaq(n), garageGstFaq, netFaq], 1),
      { q: 'What does garage software cost?', a: trial }],
    related: [['Garage management software (India)', '/industries/garage'], [`Business software in ${n}`, `/in/${c.slug}`], ...(c.wash ? [[`Car wash software in ${n}`, `/in/${c.slug}/car-wash-software`]] : []),
      ...pick(c, garageRelated, 2)],
    posts: pick(c, garagePosts, 3),
    pains: [...g.pains, 'Paper job cards lost in the rush', 'Customers calling to ask if the vehicle is ready'],
    visual: {
      mock: { url: 'app.qelvix.in/job-cards', title: 'Open job cards',
        kpis: [['Open', String(10 + n.length % 9)], ['Two-wheelers', String(4 + n.length % 5)], ['Ready', String(3 + n.length % 4), 'ready']],
        rows: [[plate(c, 0), g.jobs[0], 'In progress', 'progress'], [plate(c, 1), g.jobs[1], 'Ready', 'ready'], [plate(c, 2), g.jobs[2], 'Quality check', 'check']],
        float: ['WhatsApp sent', 'Your vehicle is ready for pickup'] },
      road: { theme: 'road', title: `Every vehicle in ${n}, intake to WhatsApp.`,
        stops: [['clipboard', 'Intake', 'Complaints recorded'], ['wrench', 'In the bay', 'Technician assigned'], ['receipt', 'Billed', 'GST invoice'], ['bell', 'Ready', 'Told on WhatsApp']] },
    },
  };
}

function cityWash(c) {
  const n = c.name; const w = c.wash;
  const others = cities.filter((x) => x.wash && x.slug !== c.slug && c.nearby.includes(x.slug)).map((x) => `<a href="/in/${x.slug}/car-wash-software">${x.name}</a>`);
  return {
    path: `in/${c.slug}/car-wash-software`, short: `Car wash software in ${n}`, footer: false, home: false, nav: false, priority: 0.7, timeline: false,
    crumbs: [HUB, [n, `in/${c.slug}`], ['Car wash software', `in/${c.slug}/car-wash-software`]], areaServed: [n, ...c.areas.slice(10, 15)],
    serviceType: 'Car wash management software', type: 'Car wash or detailing',
    title: fit(`Car Wash Software in ${cityName(c)} | Qelvix ERP`, `Car Wash Software in ${n} | Qelvix ERP`, `Car Wash Software in ${n} | Qelvix`),
    description: fitD(`Car wash software for ${n}: ${w.focus}, wash bays, detailing jobs, staff payroll and WhatsApp reminders. Free 30-day trial.`,
      `Car wash software for ${n}: ${w.focus}, wash bays, detailing and WhatsApp reminders. Free trial.`),
    eyebrow: `Car wash software in ${n}`, h1Lead: 'Car wash software', h1Accent: `for ${n}.`,
    lede: w.lede,
    answerTitle: `What should car wash software do in ${n}?`,
    answer: `Car wash software tracks each vehicle from arrival to handover, shows which bay is free, records the services done, bills the customer and brings them back. ${w.context} Qelvix lists all these services ready to pick, and runs staff attendance and payroll too.`,
    answerPoints: w.points,
    rowsTitle: `A ${n} car wash that runs itself`,
    rows: [w.row, ...pick(c, washRows, 2)],
    prose: `<h2>Car washes in ${n}</h2>
<p>${w.where}</p>
<h3>${w.tipTitle}</h3>
<p>${w.tip}</p>
${guideHtml(deep[c.slug].wash.guide)}
<h3>Areas we serve</h3>
<p>${listAnd(c.areas)}.${others.length ? ` See also car wash software in ${listAnd(others)}.` : ''} Read the full <a href="/industries/car-wash">car wash management software</a> page and our ideas for <a href="/blog/car-wash-membership-and-loyalty-ideas">car wash memberships and loyalty</a>.</p>`,
    faqs: [w.faq,
      { q: 'Does it handle detailing and coating jobs too?', a: 'Yes. Detailing, ceramic coating, PPF and polishing use job cards with bays, and you can set renewal reminders. See <a href="/car-detailing-software">car detailing software</a>.' },
      ...deep[c.slug].wash.faqs,
      { q: 'What does car wash software cost?', a: trial }],
    related: [['Car wash software (India)', '/industries/car-wash'], [`Business software in ${n}`, `/in/${c.slug}`], [`Garage software in ${n}`, `/in/${c.slug}/garage-software`], ['Car detailing software', '/car-detailing-software']],
    posts: pick(c, washPosts, 3),
    pains: [...w.pains, 'A queue on Sunday and empty bays on Tuesday', 'Washers paid without a count of cars'],
    visual: {
      mock: { url: 'app.qelvix.in/bays', title: 'Bays today',
        kpis: [['Cars today', String(24 + n.length % 15)], ['Washing', String(3 + n.length % 4)], ['Ready', String(4 + n.length % 5), 'ready']],
        rows: [[plate(c, 0), w.jobs[0], 'Washing', 'progress'], [plate(c, 1), w.jobs[1], 'Ready', 'ready'], [plate(c, 2), w.jobs[2], 'In detailing', 'check']],
        float: ['Reminder sent', 'Time for your next wash'] },
      road: { theme: 'wash', title: `Every car through the wash in ${n}.`,
        stops: [['clipboard', 'Check-in', 'Services picked'], ['star', 'Washing', 'Bay assigned'], ['checks', 'Ready', 'Final check'], ['bell', 'Reminder', 'Next wash on WhatsApp']] },
    },
  };
}

// ---------------------------------------------------------------- the India cities hub
const tierList = (t) => cities.filter((c) => c.tier === t).map((c) => `<li><a href="/in/${c.slug}">${c.name}</a>: <a href="/in/${c.slug}/garage-software">garage software</a>${c.wash ? `, <a href="/in/${c.slug}/car-wash-software">car wash software</a>` : ''}</li>`).join('\n');
const citiesHub = {
  path: 'cities', short: 'Cities we serve', footer: true, home: false, nav: false, priority: 0.7,
  crumbs: [HUB], areaServed: ['India'], serviceType: 'Billing and ERP software',
  title: 'Business Software in Indian Cities | Qelvix ERP',
  description: 'Qelvix billing, garage and car wash software for businesses in Bengaluru, Mumbai, Delhi NCR, Chennai, Hyderabad, Pune and 14 more cities. 30-day free trial.',
  eyebrow: 'Cities we serve', h1Lead: 'Business software for', h1Accent: 'India\'s big and growing cities.',
  lede: 'Qelvix is cloud software, set up with you over calls and WhatsApp, so it works the same in a metro and in a fast-growing city. Pick your city to see how local businesses use it.',
  answerTitle: 'Does Qelvix work in my city?',
  answer: 'Yes. Qelvix runs in the browser and on a mobile app, and we set it up with you remotely, so it works anywhere in India. Each city page below covers the local business mix, the busy seasons and the areas we serve, with setups for garages, car washes, clinics, salons, restaurants, shops and logistics businesses.',
  answerPoints: ['Works anywhere in India, set up remotely', 'Ready setups for each trade', 'GST billing with e-invoice and e-way bill'],
  rowsTitle: 'The same system in every city',
  rows: [
    { title: 'Metros', text: 'Traffic, branches and busy customers.', points: ['Pickup and drop logs', 'Branches in one account', 'WhatsApp updates'] },
    { title: 'Growing cities', text: 'Businesses adding their second outlet.', points: ['Add a branch in minutes', 'Stock and staff by branch', 'Owner sees everything'] },
    { title: 'Every city', text: 'The back office included.', points: ['GST invoices', 'Payroll with PF and ESI', 'Accounts posted for you'] },
  ],
  prose: `<h2>Tier 1 cities</h2>
<ul>
${tierList(1)}
</ul>
<h2>Tier 2 cities</h2>
<ul>
${tierList(2)}
</ul>
<h2>Kerala</h2>
<p>See <a href="/kerala/erp-software">ERP software in Kerala</a> and the pages for <a href="/kerala/kochi">Kochi</a>, <a href="/kerala/thiruvananthapuram">Thiruvananthapuram</a> and <a href="/kerala/kozhikode">Kozhikode</a>.</p>
<p>Your city not listed? Qelvix works there too. <a href="/contact">Get in touch</a> or start the free trial.</p>`,
  faqs: [
    { q: 'Do you have an office in my city?', a: 'Qelvix is set up and supported remotely, over calls and WhatsApp, so you do not need to visit an office. Your data is kept in the cloud and works from any browser or the mobile app.' },
    netFaq,
    { q: 'What does it cost?', a: `It depends on the modules, users and branches you need. ${trial}` },
  ],
  related: [['ERP for small business in India', '/erp-for-small-business'], ['Garage management software', '/industries/garage'], ['Car wash software', '/industries/car-wash'], ['ERP software in Kerala', '/kerala/erp-software']],
  posts: ['what-is-erp-for-small-business', 'business-software-free-trial-checklist'],
  pains: ['Software that needs a consultant to visit', 'Bills, stock and salaries in three apps', 'Customer numbers on staff phones', 'Numbers that never match at month end'],
  visual: {
    mock: { url: 'app.qelvix.in/dashboard', title: 'Business today',
      kpis: [['Sales today', '₹58.1k'], ['Jobs open', '12'], ['Staff present', '16', 'ready']],
      rows: [['Main branch', '28 invoices · 1 part paid', 'On track', 'ready'], ['Stock', '3 items below reorder', 'Reorder', 'check'], ['Payroll', 'Attendance closed for the week', 'Done', 'progress']],
      float: ['Books updated', 'Today\'s invoices posted to the ledger'] },
    road: { theme: 'path', mover: 'pin', title: 'Any city, one system.',
      stops: [['users', 'Customer', 'Walk-in or WhatsApp'], ['clipboard', 'Job or sale', 'Recorded once'], ['receipt', 'GST invoice', 'Shared on WhatsApp'], ['landmark', 'Accounts', 'Posted automatically']] },
  },
};

export const cityLandings = [
  citiesHub,
  ...cities.flatMap((c) => [cityHub(c), cityGarage(c), ...(c.wash ? [cityWash(c)] : [])]),
];
