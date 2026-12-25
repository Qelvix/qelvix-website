// Extra city-specific copy for the India city pages (Dec 2026 rewrite), merged in cities.mjs.
// Why: the first version of these pages shared most of their text, which Google can treat as doorway content.
// Each city brings its own guide paragraphs and FAQs here. Same rules as cities.mjs: no local office, no invented
// customers or statistics, no prices, Malayalam support not mentioned.
//   hub.guide     [h2, ...paragraphs]   shown on /in/{city}
//   hub.faqs      extra FAQs for /in/{city}
//   garage.guide  [h2, ...paragraphs]   shown on /in/{city}/garage-software
//   garage.faqs   extra FAQs
//   wash.guide / wash.faqs              Tier 1 only, shown on /in/{city}/car-wash-software

const wa = 'WhatsApp charges are paid to Meta directly.';

export const deep = {
  bengaluru: {
    hub: {
      guide: ['Planning for growth in Bengaluru',
        'Bengaluru businesses often open a second outlet quickly: a salon adds a branch near a new tech park, a clinic opens in a growing layout on the city edge, a cloud kitchen adds a new delivery zone. The hard part is not the second rent cheque, it is keeping prices, stock and staff in step across both places.',
        'Set up each outlet as a branch from day one, even if you only have one. Staff, bays and attendance are then already separate when the second outlet opens, and the owner login shows both side by side.'],
      faqs: [
        { q: 'Do my Bengaluru staff need a computer at the counter?', a: 'No. Qelvix runs on the mobile app and in the browser, so the counter can bill from a phone or tablet and the owner can check the day from anywhere.' },
        { q: 'Can I run two Bengaluru outlets in one account?', a: 'Yes. Each branch has its own staff, bays and roles, and the owner sees reports for both. Tell us how you share parts between outlets during the trial so we can set stock up to suit.' },
      ],
    },
    garage: {
      guide: ['Running a Bengaluru workshop on Qelvix',
        'A typical Bengaluru multi-brand garage handles a mix of hatchbacks and compact SUVs from office commuters, a steady flow of scooters, and fleet cars from cab operators. Commuters care about two things: how long the car will be away, and whether the estimate will change. Put the estimate on the job card, get it approved on WhatsApp before work starts, and record any extra work as a separate approval.',
        'The monsoon from June brings wiper, brake and electrical complaints, while the traffic itself wears clutches and brake pads all year. Keep those parts on reorder alerts so a busy week does not end with a car waiting for a part.',
        'Fleet and cab customers want a monthly statement, not a bill per visit. Record each vehicle under the operator, so every job and unpaid bill for that fleet is in one place at month end.'],
      faqs: [
        { q: 'Can I bill a cab fleet operator monthly?', a: 'Yes. Record each vehicle under the operator\'s customer account, bill every job, and see which invoices are paid, part paid or unpaid.' },
        { q: 'Can customers approve extra work on WhatsApp?', a: `Yes. Share the updated estimate on WhatsApp and note the approval on the job card before the technician starts. ${wa}` },
      ],
    },
    wash: {
      guide: ['Bengaluru car wash: regulars who return',
        'Regular washes are the backbone of a Bengaluru wash business because apartment residents want the car clean without thinking about it. Keep a history for each car, set a reminder a fixed number of days after the last wash, and let the customer book from the message. A customer who returns without being chased is worth more than three walk-ins.'],
      faqs: [{ q: 'Can washers see their doorstep jobs on a phone?', a: 'Yes. Staff can use the mobile app, so a washer sees the day\'s jobs and marks each car done from the parking lot.' }],
    },
  },

  mumbai: {
    hub: {
      guide: ['Running a small Mumbai business with fewer hands',
        'Mumbai rents push businesses into small spaces, so there is rarely a back office. The person billing is also the person answering the phone and checking stock. Software has to make each of those jobs shorter: a bill in a few taps, a stock count you can trust, and customer updates that go out without a call.',
        'Many Mumbai owners also run a second location across the harbour in Navi Mumbai or up the line in Thane. Treat each as a branch so sales, stock and staff stay separate but visible from one login.'],
      faqs: [
        { q: 'Can I bill from my phone in a small Mumbai shop?', a: 'Yes. GST invoices can be made from the mobile app and shared on WhatsApp, so a counter is optional.' },
        { q: 'Can I see a Thane or Navi Mumbai branch from the same login?', a: 'Yes. Add each location as a branch and the owner login shows sales, stock and staff for each one.' },
      ],
    },
    garage: {
      guide: ['Running a Mumbai workshop on Qelvix',
        'Mumbai garages often work out of tight sheds under flyovers or in industrial estates, with cars parked on the road while they wait. Space is the constraint, so time in the bay matters more than anywhere else. A job card that shows what is waiting for parts, what is in the bay and what is ready lets you release space sooner.',
        'The monsoon is the defining season. Flooded streets mean water-damaged electrics, starter and silencer problems, and brake work, all arriving in the same few weeks. Stock up on those parts before June and send a pre-monsoon check reminder in May.',
        'Taxi, app-cab and tempo operators bring repeat work with tight turnaround. Keep their vehicles under one account and track every job against it.'],
      faqs: [
        { q: 'Can I send a pre-monsoon check reminder to Mumbai customers?', a: `Yes. Create an offer with a valid-till date and send it on WhatsApp to customers with vehicles due. ${wa}` },
        { q: 'Can I track which cars are waiting for parts?', a: 'Yes. Each job card has a status, so you can see which vehicles are waiting for parts, in the bay, in quality check or ready.' },
      ],
    },
    wash: {
      guide: ['Mumbai car wash: basements and monsoon',
        'In Mumbai, many washes happen in society basements early in the morning, and demand changes sharply with the monsoon, when exterior washes drop and interior cleaning and anti-fungal treatment rise. Keep both kinds of service on the list, and shift your offers with the season rather than running the same message all year.'],
      faqs: [{ q: 'Can I run different offers in the monsoon?', a: 'Yes. Each offer has a valid-till date, so a monsoon interior-care offer ends on its own when the season does.' }],
    },
  },

  'delhi-ncr': {
    hub: {
      guide: ['Running a business across Delhi NCR',
        'Delhi NCR is really several cities: Delhi, Gurugram, Noida, Ghaziabad and Faridabad, each with its own customers and, for a business with branches in more than one, sometimes its own GST registration. Billing software has to keep those straight without separate apps.',
        'Winter smog and summer heat both change what customers buy, from air purifier service to AC repairs. Plan stock and staff for those swings, not just for Diwali.'],
      faqs: [
        { q: 'Can one account handle branches in Delhi, Noida and Gurugram?', a: 'Yes. Add each location as a branch. Bills, stock and staff stay separate for each branch while the owner sees all of them.' },
        { q: 'Does it support e-way bills for goods moving across NCR?', a: 'Yes. Qelvix supports e-invoice (IRN) and e-way bill. See <a href="/gst-billing-software">GST billing software</a>.' },
      ],
    },
    garage: {
      guide: ['Running a Delhi NCR workshop on Qelvix',
        'NCR workshops see a lot of CNG cars, from private hatchbacks to taxis and autos, alongside petrol SUVs and a fast-growing number of electric two-wheelers. CNG kits need periodic checks and cylinder testing, so record the kit and its due dates on the vehicle and send a reminder before they fall due.',
        'Vehicle age rules in Delhi mean many owners plan a sale or a move out of the city well in advance, and a clean service history helps them. Keeping every job card against the vehicle gives you that history in one place.',
        'Winter brings battery and starting problems, summer brings AC and cooling work. Put those parts on reorder alerts by season.'],
      faqs: [
        { q: 'Can I record CNG kit details on a vehicle?', a: 'Yes. Add the details to the vehicle record and job cards, and send a WhatsApp reminder when a check is due.' },
        { q: 'Can I share a full service history with a customer?', a: 'Yes. Every job card is stored against the vehicle, so you can see and share what was done and when.' },
      ],
    },
    wash: {
      guide: ['Delhi NCR car wash: dust and smog',
        'Dust in summer and smog in winter mean NCR cars get dirty faster than most, and interiors suffer too. Frequent washes sell well here. Set a weekly or fortnightly reminder and message customers when a wash is due instead of waiting for them to notice the dust.'],
      faqs: [{ q: 'Can I remind customers to wash every week?', a: 'Yes. Set a reminder rule for a number of days after the last wash, and Qelvix sends it on WhatsApp. Prepaid plans that count visits are not included as standard.' }],
    },
  },

  chennai: {
    hub: {
      guide: ['Running a business in Chennai',
        'Chennai customers are loyal once they trust you, and much of the business comes back through repeat visits and word of mouth. That makes customer history valuable: what they bought, when they last came, and what they are due for next.',
        'The northeast monsoon from October to December is the season to plan around in Chennai, not June. Heavy rain and occasional flooding can close roads for days, so a cloud system that runs on a phone keeps billing going even when the shop cannot open fully.'],
      faqs: [
        { q: 'Will my data be safe if the shop floods?', a: 'Your data is kept in the cloud, not on a computer in the shop, so you can carry on from a phone. Hosting depends on your requirement.' },
        { q: 'Can I remind regular Chennai customers when they are due?', a: `Yes. Set service or visit reminders and send them on WhatsApp. ${wa}` },
      ],
    },
    garage: {
      guide: ['Running a Chennai workshop on Qelvix',
        'Chennai is one of India\'s biggest car manufacturing hubs, and its garages see a wide spread of makes, plus a large two-wheeler population. Coastal humidity and salty air speed up rust and electrical faults, so underbody checks and battery terminals deserve a place on the standard service checklist.',
        'October to December brings the northeast monsoon. Flooded roads mean water entry, brake and electrical work, so plan stock and staff for those weeks the way other cities plan for June.',
        'The long hot season keeps AC jobs coming most of the year. Track AC gas and compressor work on job cards and remind customers before summer.'],
      faqs: [
        { q: 'Can I add an underbody check to every service?', a: 'Yes. Add it to your standard service items so it appears on the job card each time.' },
        { q: 'Can I plan for the October to December rain rush?', a: 'Yes. Reorder alerts on brake, electrical and wiper parts and a WhatsApp check-up offer before the season help fill and run the bays.' },
      ],
    },
    wash: {
      guide: ['Chennai car wash: salt, sun and rain',
        'Salt air near the coast and strong sun make paint protection an easy sell in Chennai, so coating and polishing jobs are worth listing clearly with their renewal dates. After the monsoon, underbody washes and interior drying are in demand. Shift your offers with the season.'],
      faqs: [{ q: 'Can I remind customers when a coating needs renewal?', a: 'Yes. Record the coating on a job card and set a reminder for the renewal date.' }],
    },
  },

  hyderabad: {
    hub: {
      guide: ['Running a business in Hyderabad',
        'Hyderabad has grown fast in the west around HITEC City, Gachibowli and Kondapur, while older business areas in the city centre and Secunderabad stay busy. Many owners now run one outlet in each, and the two sets of customers behave differently.',
        'Ramzan evenings, Bonalu and Diwali shift demand for food, salons and retail. Plan stock and staff a few weeks ahead rather than reacting in the rush.'],
      faqs: [
        { q: 'Can I run outlets in Gachibowli and Secunderabad on one account?', a: 'Yes. Add each as a branch with its own staff, bays and roles, and see both from the owner login.' },
        { q: 'Can I plan stock for festival weeks?', a: 'Yes. Low-stock alerts and purchase orders help you order before the rush instead of during it.' },
      ],
    },
    garage: {
      guide: ['Running a Hyderabad workshop on Qelvix',
        'Hyderabad\'s Outer Ring Road and long highway runs to Vijayawada and Bengaluru put serious kilometres on cars, while the IT corridor brings newer cars whose owners expect clear estimates and digital invoices.',
        'The hot dry summer is hard on batteries, tyres and AC, and the rains from June to September bring a burst of electrical and brake work. Keep those parts on reorder alerts and remind customers before each season.',
        'Many Hyderabad owners compare your estimate with an authorised service centre. A clear job card with labour and parts on separate lines, and a GST invoice to match, helps you win on trust.'],
      faqs: [
        { q: 'Can I show labour and parts separately on the estimate?', a: 'Yes. Estimates and GST invoices list labour and parts on separate lines.' },
        { q: 'Can I remind customers before a long highway trip?', a: `Yes. Send a pre-trip check offer on WhatsApp with a valid-till date. ${wa}` },
      ],
    },
    wash: {
      guide: ['Hyderabad car wash: dust and gated communities',
        'Construction dust across the growing west of the city keeps cars dirty, and large gated communities make doorstep washing efficient. Group doorstep jobs by community, assign one team, and send residents of the same society one offer with an end date.'],
      faqs: [{ q: 'Can I group doorstep washes by community?', a: 'Yes. Jobs show on one board, so you can assign a washer to a community and track each car.' }],
    },
  },

  pune: {
    hub: {
      guide: ['Running a business in Pune',
        'Pune mixes students, IT professionals and manufacturing families, each with different spending patterns. Students move with the academic year, IT areas like Hinjewadi and Kharadi with office cycles, and industrial areas like Chakan and Pimpri-Chinchwad with factory shifts.',
        'Ganeshotsav is Pune\'s biggest festival and changes footfall across the city for days. Plan staff and stock for it the way you would for Diwali.'],
      faqs: [
        { q: 'Can I run outlets in Pune and Pimpri-Chinchwad on one account?', a: 'Yes. Each outlet is a branch with its own staff, bays and roles, all visible from one owner login.' },
        { q: 'Can students pay by UPI and get a bill on WhatsApp?', a: 'Yes. Record the payment mode on the invoice and share the bill on WhatsApp.' },
      ],
    },
    garage: {
      guide: ['Running a Pune workshop on Qelvix',
        'Pune is one of India\'s automotive manufacturing centres, and many residents work in the industry, so customers often know their cars well and ask detailed questions. A job card that records every complaint and every part fitted answers those questions before they are asked.',
        'The Mumbai-Pune Expressway and ghat roads wear brakes and clutches, and the heavy monsoon on the ghats brings wiper, tyre and electrical work. Two-wheelers are everywhere, from students\' scooters to commuter bikes.',
        'Set up quick two-wheeler job cards alongside car jobs so a scooter service does not take as long to record as a full car service.'],
      faqs: [
        { q: 'Can I record each complaint the customer mentions?', a: 'Yes. Complaints are recorded at intake on the job card, and each is marked as you work through it.' },
        { q: 'Can I keep two-wheeler jobs quick to open?', a: 'Yes. Search by registration number and pick services from your list, so a repeat customer does not have to be typed in again.' },
      ],
    },
    wash: {
      guide: ['Pune car wash: monsoon mud and weekend trips',
        'Weekend drives to Lonavala, Mahabaleshwar and the ghats bring cars back muddy, especially in the monsoon. Monday and Tuesday underbody and interior jobs can fill bays that would otherwise sit empty. A post-weekend offer on WhatsApp helps.'],
      faqs: [{ q: 'Can I send an offer for Monday washes?', a: `Yes. Create the offer with a valid-till date and send it on WhatsApp. ${wa}` }],
    },
  },

  kolkata: {
    hub: {
      guide: ['Running a business in Kolkata',
        'Kolkata business runs on relationships and credit. Traders and distributors in areas like Burrabazar often sell on account, so knowing who owes what, and reminding them politely, matters as much as making the bill.',
        'Durga Puja is the single biggest season in the city. Salons, retailers and food businesses plan for it months ahead, and stock, staff and bookings all peak in the same weeks.'],
      faqs: [
        { q: 'Can I track customers who buy on credit?', a: 'Yes. Unpaid invoices stay on the customer\'s account, so you can see who owes what and follow up.' },
        { q: 'Can I plan staff for Durga Puja?', a: 'Yes. Attendance, leave and shifts are on record, so you can plan who is working through the Puja days.' },
      ],
    },
    garage: {
      guide: ['Running a Kolkata workshop on Qelvix',
        'Kolkata garages handle older cars that owners keep for many years, yellow taxis and app cabs, and a large two-wheeler population. Older cars mean more parts and more repairs rather than routine services, so parts tracking matters.',
        'Waterlogging during the monsoon brings engine, electrical and brake complaints in a rush, and the humid air is hard on batteries and wiring all year.',
        'Many workshops buy parts on credit from Mullick Bazar dealers. Record purchases against each vendor so you know what you owe and what you have.'],
      faqs: [
        { q: 'Can I track parts bought on credit from a dealer?', a: 'Yes. Purchases are recorded against each vendor, with what is paid and what is due.' },
        { q: 'Can I see the full repair history of an older car?', a: 'Yes. Every job card is kept against the vehicle, so the history is there each time it comes back.' },
      ],
    },
    wash: {
      guide: ['Kolkata car wash: monsoon and humidity',
        'Humidity and waterlogging make interior cleaning, odour removal and underbody washes as important as the exterior wash in Kolkata. List them clearly as separate services and track them per car so customers can see what was done.'],
      faqs: [{ q: 'Can I list interior and odour treatment as separate services?', a: 'Yes. Add each service to your list with its own price, and it shows on the job card and invoice.' }],
    },
  },

  ahmedabad: {
    hub: {
      guide: ['Running a business in Ahmedabad',
        'Ahmedabad\'s businesses are often family-run and careful with cost. Owners want to see the numbers themselves: what sold, what is in stock, who has paid. A simple owner view on the phone matters more than lots of features.',
        'Navratri and Diwali are the two big peaks, and Uttarayan in January brings its own rush. Plan stock for each one rather than one big order for the year.'],
      faqs: [
        { q: 'Can I check sales from my phone?', a: 'Yes. The owner login shows sales, stock and payments on the mobile app and in the browser.' },
        { q: 'Can I keep accounts in the same system as billing?', a: 'Yes. Invoices and payments post to accounts, so you do not enter them twice.' },
      ],
    },
    garage: {
      guide: ['Running an Ahmedabad workshop on Qelvix',
        'Ahmedabad garages see a lot of CNG cars and commercial vehicles, along with the city\'s many two-wheelers. The SG Highway and Sarkhej area hold many dealerships and multi-brand workshops, while older workshops work out of the eastern industrial belt.',
        'The long hot summer is hard on AC, cooling systems and batteries, and dust is constant. The monsoon is shorter than in coastal cities but still brings electrical and brake work.',
        'Price-conscious customers want a clear estimate. Approve it on WhatsApp before work starts and keep any extra work as a separate approval.'],
      faqs: [
        { q: 'Can I record CNG kit checks?', a: 'Yes. Add the kit to the vehicle record and send a reminder when a check is due.' },
        { q: 'Can I get estimates approved before starting work?', a: `Yes. Share the estimate on WhatsApp and record the approval on the job card. ${wa}` },
      ],
    },
    wash: {
      guide: ['Ahmedabad car wash: dust and festival season',
        'Dust makes frequent washing a habit in Ahmedabad, and Navratri and Diwali bring a rush of polish and interior jobs before families go out. Take bookings ahead of the festival weeks so the bays are planned, not crowded.'],
      faqs: [{ q: 'Can customers book a slot before the festival rush?', a: 'Yes. Bookings show on the board with a time, so you can spread them across the day.' }],
    },
  },

  jaipur: {
    hub: {
      guide: ['Running a business in Jaipur',
        'Jaipur owners juggle local customers, tourists and the wedding trade, and those three groups come in waves. A showroom on MI Road or in Johari Bazar may sell to all three in a single day.',
        'A cloud system helps when the owner moves between an old city shop and a newer outlet in Malviya Nagar or Vaishali Nagar: the same numbers are on the phone wherever they are.'],
      faqs: [
        { q: 'Can I bill tourists and local customers from the same counter?', a: 'Yes. Every sale gets a GST invoice, with a customer record if you want one, and the bill can go on WhatsApp.' },
        { q: 'Can I manage an old city shop and a new outlet together?', a: 'Yes. Add each as a branch with its own staff, bays and roles, and see both from one login.' },
      ],
    },
    garage: {
      guide: ['Running a Jaipur workshop on Qelvix',
        'Jaipur workshops service city cars, a large two-wheeler population, and SUVs and taxis that run tourist routes across Rajasthan. Tourist taxi operators need quick turnaround and a monthly account.',
        'Heat above 40°C in summer and dust most of the year mean filters, batteries, coolant and AC work come back again and again. Track them as standard items so the estimate is quick.',
        'Before the October tourist and wedding season, many vehicles need a full check. A WhatsApp reminder in September fills the calendar early.'],
      faqs: [
        { q: 'Can I keep a monthly account for a tourist taxi operator?', a: 'Yes. Record each vehicle under the operator and see every job and which bills are still unpaid.' },
        { q: 'Can I add filters and coolant as standard service items?', a: 'Yes. Add them to your item list so they appear on job cards and estimates in one tap.' },
      ],
    },
  },

  lucknow: {
    hub: {
      guide: ['Running a business in Lucknow',
        'Lucknow\'s business runs from the old markets of Aminabad and Chowk to the newer malls and offices of Gomti Nagar. Many owners have family shops in one and new outlets in the other.',
        'The wedding season and festivals like Diwali and Eid drive the big peaks, while winter fog and summer heat change daily footfall. Track sales by day and branch so you can see the pattern.'],
      faqs: [
        { q: 'Can I see sales by branch and by day?', a: 'Yes. Reports show sales by branch and date, from the owner login.' },
        { q: 'Can staff mark attendance at each outlet?', a: 'Yes. Attendance and leave are kept per staff member, and payroll uses them.' },
      ],
    },
    garage: {
      guide: ['Running a Lucknow workshop on Qelvix',
        'Lucknow workshops service a growing car population, many two-wheelers, and vehicles that run the expressways to Agra and Delhi. Expressway speed means tyre, brake and suspension checks matter.',
        'Dense winter fog brings headlight, fog lamp and battery work, while summer heat keeps AC jobs busy. Put those parts on reorder alerts by season.',
        'Customers here often bring the whole family\'s vehicles to one trusted garage. Keep each vehicle under the family\'s customer record so reminders reach the right person.'],
      faqs: [
        { q: 'Can one customer have several vehicles?', a: 'Yes. A customer record can hold several vehicles, each with its own job history and reminders.' },
        { q: 'Can I send a pre-winter check reminder?', a: `Yes. Send an offer with a valid-till date on WhatsApp. ${wa}` },
      ],
    },
  },

  surat: {
    hub: {
      guide: ['Running a business in Surat',
        'Surat\'s textile and diamond trades run on volume, credit and quick turnaround, and much of the city\'s retail, food and service business follows the same pace. Bills must be fast, and the owner must know who owes what.',
        'Many Surat businesses move goods across Gujarat and beyond, so e-way bills are routine. Keep them in the same system as the invoices.'],
      faqs: [
        { q: 'Can I make e-way bills from the same system?', a: 'Yes. Qelvix supports e-invoice (IRN) and e-way bill. See <a href="/gst-billing-software">GST billing software</a>.' },
        { q: 'Can I track credit sales to traders?', a: 'Yes. Unpaid invoices stay on each customer account until they are paid.' },
      ],
    },
    garage: {
      guide: ['Running a Surat workshop on Qelvix',
        'Surat workshops see private cars, many two-wheelers and a large number of goods vehicles that serve the textile markets and the highway to Mumbai and Ahmedabad. Commercial owners want vehicles back on the road fast.',
        'The heavy monsoon and low-lying areas bring water-entry and electrical work, and the humid air is hard on batteries.',
        'Fleet owners prefer one account and a monthly statement. Keep each vehicle under the owner, so the jobs and unpaid bills are easy to list at month end.'],
      faqs: [
        { q: 'Can I service goods vehicles as well as cars?', a: 'Yes. Job cards work for any vehicle, and fleet vehicles can sit under one owner account.' },
        { q: 'Can I keep a whole fleet under one customer?', a: 'Yes. Link every vehicle to the owner, and each invoice shows as paid, part paid or unpaid.' },
      ],
    },
  },

  coimbatore: {
    hub: {
      guide: ['Running a business in Coimbatore',
        'Coimbatore is an engineering and textile city with many family businesses, from pump and motor makers to retail and clinics. Owners tend to know their numbers and want software that keeps them clear rather than adds work.',
        'Pongal and Diwali are the big retail peaks. Track stock before each so popular items do not run out.'],
      faqs: [
        { q: 'Can a manufacturing unit use Qelvix for billing and stock?', a: 'Yes. GST billing, purchase orders, vendors and stock are included. Ask us about your exact process.' },
        { q: 'Can I see stock levels from my phone?', a: 'Yes. Stock and low-stock alerts show on the mobile app.' },
      ],
    },
    garage: {
      guide: ['Running a Coimbatore workshop on Qelvix',
        'Coimbatore has a strong mechanical culture, and its workshops handle cars, many two-wheelers and vehicles that run the ghat roads to Ooty and the highway to Kerala. Ghat driving wears brakes and clutches.',
        'The climate is milder than most of Tamil Nadu, but the southwest monsoon through the Palghat Gap brings rain and wind that show up as wiper, brake and electrical jobs.',
        'Customers here value a garage that explains the work. A job card with each complaint and each part fitted does that.'],
      faqs: [
        { q: 'Can I send a check-up reminder before a hill trip?', a: `Yes. Send an offer with a valid-till date on WhatsApp. ${wa}` },
        { q: 'Can I show each part fitted on the invoice?', a: 'Yes. Parts and labour appear on separate lines with GST.' },
      ],
    },
  },

  indore: {
    hub: {
      guide: ['Running a business in Indore',
        'Indore is Madhya Pradesh\'s commercial capital, with busy wholesale markets, a big food culture and growing residential areas along the Ring Road. Its businesses move quickly and many supply smaller towns around the state.',
        'Diwali and the wedding season drive the main peaks. Plan stock and staff ahead, especially if you supply other towns.'],
      faqs: [
        { q: 'Can I bill dealers in other towns?', a: 'Yes. Invoices, e-way bills and customer accounts work for any customer, wherever they are.' },
        { q: 'Can I track what each dealer owes?', a: 'Yes. Unpaid invoices stay on each customer account until paid.' },
      ],
    },
    garage: {
      guide: ['Running an Indore workshop on Qelvix',
        'Indore workshops service city cars, many two-wheelers, and vehicles that run the Agra-Mumbai highway and to nearby Pithampur, a major automotive hub. Highway and industrial traffic bring heavy wear.',
        'The hot summer is hard on AC and batteries, and the monsoon brings electrical and brake work.',
        'Keep quick two-wheeler job cards alongside car jobs, and remind customers on WhatsApp when the next service is due.'],
      faqs: [
        { q: 'Can I run two-wheeler and car jobs in the same system?', a: 'Yes. The same job cards, parts and billing work for both.' },
        { q: 'Can I send service-due reminders?', a: `Yes. Reminders go on WhatsApp when a service is due. ${wa}` },
      ],
    },
  },

  nagpur: {
    hub: {
      guide: ['Running a business in Nagpur',
        'Nagpur sits at the centre of India and is a natural hub for trade and logistics, along with its famous orange trade. Many businesses here supply or serve customers across Vidarbha.',
        'Summer heat is extreme, so many businesses shift hours and see different footfall from April to June. Track sales by day to spot the change.'],
      faqs: [
        { q: 'Can a logistics business use Qelvix?', a: 'Yes. Qelvix has a setup for logistics businesses. See <a href="/industries/logistics">logistics software</a>.' },
        { q: 'Can I see sales by day and month?', a: 'Yes. Reports show sales by date and branch.' },
      ],
    },
    garage: {
      guide: ['Running a Nagpur workshop on Qelvix',
        'Nagpur workshops see private cars, two-wheelers and a large number of trucks and commercial vehicles on the national highways that cross the city. Fleet work needs quick turnaround and one account per owner.',
        'Summer temperatures among the highest in India are very hard on batteries, coolant, tyres and AC. Stock up before April and remind customers to check before the heat.',
        'Track every job against the vehicle so a fleet owner can see what each truck has cost.'],
      faqs: [
        { q: 'Can I see the repair cost per vehicle for a fleet?', a: 'Yes. Every job card is stored against the vehicle, so costs per vehicle are easy to see.' },
        { q: 'Can I send a pre-summer check reminder?', a: `Yes. Send an offer with a valid-till date on WhatsApp. ${wa}` },
      ],
    },
  },

  chandigarh: {
    hub: {
      guide: ['Running a business in the Chandigarh tricity',
        'Chandigarh, Mohali and Panchkula work as one market but sit in different administrations, so businesses with outlets across the tricity often deal with different GST registrations. Keep each as a branch.',
        'Customers in the tricity expect a polished experience and quick digital bills. Share invoices on WhatsApp and keep payments recorded against each bill.'],
      faqs: [
        { q: 'Can I run outlets in Chandigarh, Mohali and Panchkula?', a: 'Yes. Add each as a branch with its own staff, bays and roles, all visible from one login.' },
        { q: 'Can I share bills on WhatsApp?', a: `Yes. Invoices can be shared on WhatsApp. ${wa}` },
      ],
    },
    garage: {
      guide: ['Running a Chandigarh workshop on Qelvix',
        'Chandigarh has one of the highest vehicle ownership rates in India, with many SUVs and premium cars. Owners expect clear estimates, careful work and a proper invoice.',
        'Hill trips to Shimla, Kasauli and Manali wear brakes and clutches, and cold winters bring battery and starting problems. Summer heat brings AC work.',
        'The Industrial Area phases and the Mohali side have many workshops. A tidy job card and a WhatsApp ready message help you stand out.'],
      faqs: [
        { q: 'Can I send a pre-hill-trip check reminder?', a: `Yes. Send an offer with a valid-till date on WhatsApp. ${wa}` },
        { q: 'Can customers see the status without calling?', a: 'Yes. Each job has a no-login status link the customer can open on their phone.' },
      ],
    },
  },

  visakhapatnam: {
    hub: {
      guide: ['Running a business in Visakhapatnam',
        'Vizag is a port and industrial city with a big naval and steel presence, and a growing tourist trade along the beach roads. Businesses serve both workers on shifts and visitors.',
        'The coast means cyclone season planning in October and November. A cloud system keeps billing running from a phone if the shop has to close for a day.'],
      faqs: [
        { q: 'Can I keep billing if the shop is closed for weather?', a: 'Yes. Qelvix runs on the mobile app and in the browser, so you can bill from a phone.' },
        { q: 'Can staff on shifts be tracked?', a: 'Yes. Attendance, leave and shifts are recorded, and payroll uses them.' },
      ],
    },
    garage: {
      guide: ['Running a Visakhapatnam workshop on Qelvix',
        'Vizag workshops service private cars, many two-wheelers, and trucks that serve the port and steel plant. Salt air speeds up rust and electrical faults, so underbody and battery checks belong on the standard list.',
        'Heavy rain and occasional cyclones bring water-entry and electrical work in a burst. Plan stock for those weeks.',
        'Fleet and truck owners want one account per company. Track every vehicle under it.'],
      faqs: [
        { q: 'Can I add rust and underbody checks to services?', a: 'Yes. Add them as standard service items so they appear on every job card.' },
        { q: 'Can I keep one account for a port fleet?', a: 'Yes. All vehicles sit under the fleet owner, with every job listed.' },
      ],
    },
  },

  mangaluru: {
    hub: {
      guide: ['Running a business in Mangaluru',
        'Mangaluru is a port city with strong trade, education and healthcare, and many families with members working in the Gulf. Customers often pay and track things from abroad, so digital bills on WhatsApp work well.',
        'The very heavy monsoon from June to September changes footfall across the city. Plan stock and staff for it.'],
      faqs: [
        { q: 'Can I send a bill to a family member abroad?', a: `Yes. Share the invoice on WhatsApp to any number. ${wa}` },
        { q: 'Can a clinic in Mangaluru use Qelvix?', a: 'Yes. Qelvix has a setup for clinics. See <a href="/industries/doctor-clinic">clinic software</a>.' },
      ],
    },
    garage: {
      guide: ['Running a Mangaluru workshop on Qelvix',
        'Mangaluru workshops service cars, two-wheelers and commercial vehicles on the coastal highway and the ghat roads to Bengaluru. Ghat driving wears brakes and clutches.',
        'Coastal Karnataka gets some of India\'s heaviest rain, and the salty, humid air is hard on batteries, wiring and bodywork. Pre-monsoon checks in May are worth a reminder.',
        'Many cars here belong to families with someone abroad, so the person paying may not be the one who brings the car. Share estimates and invoices on WhatsApp to both.'],
      faqs: [
        { q: 'Can I send the estimate to the owner abroad?', a: `Yes. Share it on WhatsApp to any number and record the approval on the job card. ${wa}` },
        { q: 'Can I send a pre-monsoon check reminder?', a: 'Yes. Send an offer with a valid-till date on WhatsApp.' },
      ],
    },
  },

  vadodara: {
    hub: {
      guide: ['Running a business in Vadodara',
        'Vadodara combines a large industrial belt, a big university and an old city centre. Businesses serve factory workers, students and long-time residents, each with different habits.',
        'Navratri in Vadodara is famous across India and brings a huge rush for salons, clothing and food. Plan stock and staff weeks ahead.'],
      faqs: [
        { q: 'Can a salon handle the Navratri rush?', a: 'Yes. Bookings, staff and billing are in one system. See <a href="/salon-billing-software">salon billing software</a>.' },
        { q: 'Can I see what each technician did?', a: 'Yes. Productivity reports show jobs, turnaround and revenue for each technician.' },
      ],
    },
    garage: {
      guide: ['Running a Vadodara workshop on Qelvix',
        'Vadodara workshops service city cars, two-wheelers and vehicles from the industrial belt around Makarpura, Waghodia and Nandesari, plus traffic on the Ahmedabad-Mumbai expressway.',
        'Hot summers bring AC, battery and coolant work, and the monsoon occasionally floods low-lying parts of the city, bringing electrical and engine jobs.',
        'Industrial and company fleets want one account and a monthly statement. Keep each vehicle under the company.'],
      faqs: [
        { q: 'Can I bill a company fleet monthly?', a: 'Yes. All vehicles sit under the company account, with every job and payment listed.' },
        { q: 'Can I record water-damage jobs separately?', a: 'Yes. Record the complaints at intake on the job card so the history is clear.' },
      ],
    },
  },

  madurai: {
    hub: {
      guide: ['Running a business in Madurai',
        'Madurai is one of India\'s oldest cities, with a busy temple economy, textile and jasmine trades, and many family businesses around the old city streets. Customers are loyal and value personal service.',
        'The Chithirai festival and Pongal bring the biggest crowds. Plan stock and staff for them.'],
      faqs: [
        { q: 'Can I keep customer history for regulars?', a: 'Yes. Every bill and visit is saved against the customer.' },
        { q: 'Can I bill from a phone in a small shop?', a: 'Yes. GST invoices can be made on the mobile app and shared on WhatsApp.' },
      ],
    },
    garage: {
      guide: ['Running a Madurai workshop on Qelvix',
        'Madurai workshops service many two-wheelers, cars and vehicles that run to Rameswaram, Kodaikanal and across southern Tamil Nadu. Pilgrim and tourist taxi operators need quick turnaround.',
        'The heat is intense for much of the year, so AC, battery and coolant jobs come back often. The northeast monsoon from October brings brake and electrical work.',
        'Two-wheelers are the bulk of the work, so quick two-wheeler job cards save time.'],
      faqs: [
        { q: 'Can I keep an account for a tourist taxi operator?', a: 'Yes. Record each vehicle under the operator and see all their jobs and unpaid bills.' },
        { q: 'Can I open a two-wheeler job card quickly?', a: 'Yes. Search by registration number and pick services from your list.' },
      ],
    },
  },

  mysuru: {
    hub: {
      guide: ['Running a business in Mysuru',
        'Mysuru is a heritage and tourist city with a calm pace, a strong education sector and growing industry. Many businesses serve both residents and the steady flow of tourists to the palace and Chamundi Hills.',
        'Dasara is the city\'s biggest event and brings crowds for weeks. Plan stock, staff and bookings well ahead.'],
      faqs: [
        { q: 'Can I plan staff for Dasara?', a: 'Yes. Attendance, leave and shifts are recorded, so you can plan who works through the festival.' },
        { q: 'Can I run an outlet in Mysuru and one in Bengaluru?', a: 'Yes. Add each as a branch and see both from one login.' },
      ],
    },
    garage: {
      guide: ['Running a Mysuru workshop on Qelvix',
        'Mysuru workshops service cars, many two-wheelers and tourist vehicles that run to Ooty, Coorg and Bengaluru. Hill driving wears brakes and clutches.',
        'The climate is mild, but the monsoon brings rain-related jobs, and the Bengaluru-Mysuru expressway adds highway wear.',
        'Tourist taxi operators want quick turnaround and one account. Keep each vehicle under the operator.'],
      faqs: [
        { q: 'Can I send a pre-trip reminder before Dasara?', a: `Yes. Send an offer with a valid-till date on WhatsApp. ${wa}` },
        { q: 'Can I track jobs for a taxi operator?', a: 'Yes. All of the operator\'s vehicles sit under one account.' },
      ],
    },
  },
};
