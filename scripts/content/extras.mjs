// Page-specific extras for the redesigned layouts: the "before Qelvix" pains, the hero sample screen of each industry
// page, the quick-facts strip, and the pains on each keyword landing page.
//
// Rules: pains describe common problems in the trade, not claims about competitors. Sample screens carry SAMPLE DATA
// labels and made-up names. Facts only repeat things the product does (see /channel notes and product-facts).

// Quick facts shared by most pages (all confirmed by the owner).
export const trustFacts = [
  ['calendar', '30 days free', 'Full access, set up with you'],
  ['checks', 'No card needed', 'Decide after you have used it'],
  ['users', 'Setup and import help', 'We load your customers and stock'],
  ['chat', 'WhatsApp built in', 'Updates and reminders to customers'],
  ['phone', 'App and browser', 'Phone, tablet and computer'],
];

export const industryExtras = {
  garage: {
    pains: [
      'Paper job cards that go missing between the advisor and the bay',
      'Parts fitted but never added to the bill',
      'Customers calling all day to ask if the car is ready',
      'Salaries and overtime worked out in a notebook',
    ],
    mock: {
      url: 'app.qelvix.in/job-cards', title: 'Today in the workshop',
      kpis: [['Jobs today', '14'], ['In progress', '6'], ['Ready', '4', 'ready']],
      rows: [['KL-07 CD 2231', 'JC-1042 · Maruti Swift', 'Ready', 'ready'], ['KL-01 AB 9087', 'JC-1041 · Hyundai Creta', 'In progress', 'progress'], ['KL-05 XY 4410', 'JC-1039 · Honda City', 'Quality check', 'check']],
      float: ['WhatsApp sent', 'Your Swift is ready for pickup.'],
    },
    facts: [['clipboard', 'Job cards', 'Intake to delivery'], ['pin', 'Live tracking', 'No-login status link'], ['receipt', 'GST invoices', 'e-invoice and e-way bill'], ['briefcase', 'Payroll', 'PF and ESI']],
    // The animated road under the hero: a car drives through the stages of a job.
    road: {
      theme: 'road', title: 'Every car, every stage, on one screen.',
      stops: [['clipboard', 'Intake', 'Job card opened'], ['wrench', 'In the bay', 'Technician assigned'], ['checks', 'Quality check', 'Supervisor approves'], ['receipt', 'Ready and billed', 'WhatsApp sent, GST invoice']],
    },
  },
  automotive: {
    pains: [
      'Accessories and spares stock counted by hand',
      'Service history spread across old registers',
      'Offers sent to everyone instead of the right customers',
      'Bills and job cards in different apps that never match',
    ],
    mock: {
      url: 'app.qelvix.in/vehicles', title: 'Vehicles due this week',
      kpis: [['Due for service', '23'], ['Booked', '9'], ['Reminders sent', '18', 'ready']],
      rows: [['TN-09 BK 4471', 'Periodic service · 10,000 km', 'Booked', 'ready'], ['TN-22 CX 1180', 'Brake check · reminder sent', 'Waiting', 'progress'], ['TN-10 AZ 3320', 'Insurance renewal', 'Due', 'check']],
      float: ['Booking confirmed', 'Saturday 10:30 AM, Bay 2'],
    },
    facts: [['wrench', 'Service catalogue', 'Ready-made, editable'], ['package', 'Spares stock', 'Low-stock alerts'], ['bell', 'Reminders', 'On WhatsApp'], ['receipt', 'GST billing', 'e-invoice ready']],
    road: {
      theme: 'road', title: 'From a reminder to a car back on the road.',
      stops: [['bell', 'Reminder sent', 'Service due on WhatsApp'], ['calendar', 'Booked', 'Slot and bay confirmed'], ['wrench', 'Serviced', 'Parts from stock'], ['receipt', 'Billed', 'GST invoice, history saved']],
    },
  },
  'car-wash': {
    pains: [
      'Queues at the gate with no idea which bay is free',
      'Packages and memberships tracked on paper',
      'Customers waiting at the counter to ask for status',
      'Washers paid without a clear count of jobs done',
    ],
    mock: {
      url: 'app.qelvix.in/wash-bays', title: 'Wash bays right now',
      kpis: [['Washes today', '38'], ['In bays', '5'], ['Ready', '3', 'ready']],
      rows: [['Bay 1 · KA-03 MN 5521', 'Foam wash + interior', 'Drying', 'progress'], ['Bay 2 · KA-51 PQ 0912', 'Ceramic coating, day 2', 'In progress', 'progress'], ['Bay 3 · KA-05 HJ 7781', 'Express wash', 'Ready', 'ready']],
      float: ['Status link opened', 'Customer is checking from home'],
    },
    facts: [['grid', 'Bay board', 'See every bay'], ['clipboard', 'Job per vehicle', 'With photos and notes'], ['pin', 'Live status', 'No calls needed'], ['star', 'Packages', 'Loyalty and offers']],
    road: {
      theme: 'wash', title: 'Every car through the wash, live on one screen.',
      stops: [['grid', 'In the queue', 'Job card at the gate'], ['wrench', 'Foam wash', 'Bay and washer assigned'], ['star', 'Dry and detail', 'Interior and polish'], ['pin', 'Ready', 'Customer told on WhatsApp']],
    },
  },
  'doctor-clinic': {
    pains: [
      'Appointment book full of crossings-out and double bookings',
      'Patient history in files that take minutes to find',
      'Bills written by hand at the end of a long OPD',
      'Staff attendance and salaries in a separate register',
    ],
    mock: {
      url: 'app.qelvix.in/appointments', title: 'OPD today',
      kpis: [['Appointments', '42'], ['Waiting', '7'], ['Seen', '29', 'ready']],
      rows: [['10:40 · Patient P-2208', 'Dr. Menon · Follow-up', 'Waiting', 'check'], ['10:50 · Patient P-1934', 'Dr. Menon · New visit', 'In consult', 'progress'], ['11:00 · Patient P-2311', 'Dr. Iyer · Review', 'Checked in', 'ready']],
      float: ['Reminder sent', 'Appointment tomorrow at 11:00 AM'],
    },
    facts: [['users', 'Patient records', 'Visit history'], ['calendar', 'Appointments', 'Doctor calendar'], ['receipt', 'Clinic billing', 'Consults and pharmacy'], ['briefcase', 'Staff payroll', 'PF and ESI']],
    road: {
      theme: 'pulse', mover: 'medical', title: 'Every patient visit, from booking to bill.',
      stops: [['calendar', 'Booked', 'Slot in the doctor calendar'], ['users', 'Checked in', 'History on screen'], ['medical', 'With the doctor', 'Visit notes recorded'], ['receipt', 'Billed', 'Consult and pharmacy']],
    },
  },
  'salon-beauty-parlour': {
    pains: [
      'Walk-ins and bookings clashing on the same chair',
      'Stylist commission worked out at month end with a calculator',
      'Clients forgetting the products and services they had last time',
      'Packages and memberships that nobody can find',
    ],
    mock: {
      url: 'app.qelvix.in/salon/calendar', title: 'Chairs this afternoon',
      kpis: [['Bookings', '26'], ['In chair', '4'], ['Billed', '15', 'ready']],
      rows: [['2:00 PM · Riya S.', 'Hair spa · Stylist Anu', 'In chair', 'progress'], ['2:30 PM · Meera K.', 'Bridal trial · Stylist Joy', 'Confirmed', 'ready'], ['3:00 PM · Walk-in', 'Haircut · First free stylist', 'Waiting', 'check']],
      float: ['Commission updated', 'Anu: 6 services today'],
    },
    facts: [['calendar', 'Stylist calendar', 'Bookings and walk-ins'], ['receipt', 'Beauty POS', 'Services and products'], ['star', 'Memberships', 'Packages and loyalty'], ['briefcase', 'Commission', 'Worked out for you']],
    road: {
      theme: 'cut', mover: 'scissors', title: 'Every client, from booking to commission.',
      stops: [['calendar', 'Booked', 'Stylist and chair set'], ['scissors', 'In the chair', 'Services added'], ['star', 'Styled', 'Products noted'], ['receipt', 'Billed', 'Commission worked out']],
    },
  },
  restaurant: {
    pains: [
      'Orders on paper slips that go missing in the rush',
      'Staff attendance and overtime kept in a notebook',
      'Payroll, PF and ESI worked out by hand every month',
      'No clear view of how each outlet is doing',
    ],
    mock: {
      url: 'app.qelvix.in/orders', title: 'Orders this evening',
      kpis: [['Orders', '64'], ['In progress', '9'], ['Billed', '51', 'ready']],
      rows: [['Order #1182 · Dine-in', '2 biryani, 1 lime soda', 'Preparing', 'progress'], ['Order #1181 · Takeaway', 'Paneer roll, masala chai', 'Ready', 'check'], ['Order #1179 · Dine-in', 'Thali for 3', 'Billed', 'ready']],
      float: ['Shift started', '14 staff checked in at Outlet 2'],
    },
    facts: [['clipboard', 'Order system', 'Every order tracked'], ['users', 'Staff', 'Attendance and leave'], ['briefcase', 'Payroll', 'PF and ESI'], ['grid', 'Outlets', 'One account for a chain']],
    road: {
      theme: 'path', mover: 'utensils', title: 'Every order, from the counter to the books.',
      stops: [['clipboard', 'Ordered', 'Recorded once'], ['utensils', 'Preparing', 'Status for the team'], ['receipt', 'Billed', 'GST lines filled'], ['grid', 'Reported', 'Sales by outlet']],
    },
  },
  'retail-showroom': {
    pains: [
      'Stock in the system never matches the shelf',
      'Purchase orders and supplier bills on WhatsApp threads',
      'Branch sales reported on phone calls at night',
      'GST filing that starts with a pile of paper bills',
    ],
    mock: {
      url: 'app.qelvix.in/inventory', title: 'Stock watch',
      kpis: [['Items', '1,240'], ['Low stock', '12'], ['POs open', '4', 'ready']],
      rows: [['SKU-4471 · LED TV 43"', 'Main showroom · 3 left', 'Low', 'late'], ['SKU-2210 · Mixer grinder', 'Branch 2 · 18 in stock', 'OK', 'ready'], ['SKU-3302 · Air cooler', 'PO-118 · arriving Friday', 'On order', 'progress']],
      float: ['Reorder suggested', '12 items below minimum'],
    },
    facts: [['package', 'Stock', 'Across branches'], ['landmark', 'Purchasing', 'POs and vendors'], ['receipt', 'GST invoices', 'e-invoice and e-way bill'], ['grid', 'Reports', 'Sales and margins']],
    road: {
      theme: 'belt', mover: 'package', title: 'Every item, from order to sale.',
      stops: [['landmark', 'Ordered', 'Purchase order sent'], ['package', 'Received', 'Stock goes up'], ['grid', 'On the shelf', 'Low-stock alerts'], ['receipt', 'Sold', 'GST invoice, stock down']],
    },
  },
  logistics: {
    pains: [
      'Driver and staff attendance on paper at every depot',
      'Payroll with trip allowances done in spreadsheets',
      'Vehicles and assets with no service or document history',
      'Invoices and e-way bills prepared in separate tools',
    ],
    mock: {
      url: 'app.qelvix.in/attendance', title: 'Depot attendance',
      kpis: [['Staff', '64'], ['Present', '58', 'ready'], ['On leave', '4']],
      rows: [['Kochi depot', '22 of 24 present', 'On track', 'ready'], ['Coimbatore depot', '19 of 21 present', 'On track', 'ready'], ['Madurai depot', '17 of 19 present', '1 late', 'check']],
      float: ['Payroll ready', 'March salaries with PF and ESI'],
    },
    facts: [['users', 'Attendance', 'Every depot'], ['briefcase', 'Payroll', 'PF and ESI'], ['receipt', 'Invoicing', 'e-way bill ready'], ['truck', 'Assets', 'Vehicles and documents']],
    road: {
      theme: 'truck', title: 'Every trip, from depot to invoice.',
      stops: [['users', 'Crew present', 'Attendance marked'], ['truck', 'On the road', 'Vehicle and driver logged'], ['checks', 'Delivered', 'Proof of delivery'], ['receipt', 'Invoiced', 'GST invoice and e-way bill']],
    },
  },
};

// "Before" pains on the keyword landing pages, plus the line that sums up the switch.
export const landingExtras = {
  'garage-billing-software': ['Parts fitted on the floor but missed on the bill', 'Typing every line again at the counter', 'GST invoices checked by hand before filing', 'No idea which bills are still unpaid'],
  'job-card-software': ['Paper job cards that get oily, torn or lost', 'Technicians unsure what to do next', 'No record of who did which job', 'Customers calling for status all day'],
  'two-wheeler-service-center-software': ['A queue of bikes at 9 AM and one register', 'Mechanics shouting job numbers across the floor', 'Service-due customers never called back', 'Spares counted at night'],
  'vehicle-service-reminder-software': ['Service-due lists that nobody has time to call', 'Customers going to the garage down the road', 'Reminders sent from a personal phone', 'No way to see which reminder brought a booking'],
  'car-detailing-software': ['Multi-day coating jobs tracked on a whiteboard', 'Packages and warranties written on paper', 'Customers asking for photos and status', 'Detailers paid without a job count'],
  'salon-billing-software': ['Commission worked out at month end with a calculator', 'Bookings and walk-ins on the same chair', 'Packages that nobody can find', 'Product sales not linked to the stylist'],
  'restaurant-chain-management-software': ['Each outlet on a different app or register', 'Sales collected on phone calls every night', 'Staff and payroll handled separately at every outlet', 'No way to compare outlets fairly'],
  'restaurant-billing-software': ['Orders typed again at the billing counter', 'GST worked out by hand on busy nights', 'Corporate and catering bills nobody follows up', 'Day-end sales collected on the phone'],
  'restaurant-order-management-system': ['Paper slips lost between the floor and the kitchen', 'Arguments about what was actually ordered', 'No idea which orders are still waiting', 'Orders and bills that never match'],
  'restaurant-staff-management-software': ['Attendance in a notebook and overtime from memory', 'PF and ESI worked out by hand', 'Staff asking for payslips every month', 'Every outlet keeping its own staff register'],
  'cafe-billing-software': ['A billing app that knows nothing about your staff', 'Salaries worked out on a calculator', 'No clear picture of the day\'s sales', 'Starting over when you open a second cafe'],
  'cloud-kitchen-software': ['Orders scattered across tablets and phones', 'Cooks and packers paid from a notebook', 'No view of which kitchen makes money', 'A new app for every new kitchen'],
  'workshop-management-software': ['Estimates on WhatsApp that never become jobs', 'A whiteboard to plan bays and technicians', 'Parts fitted but missed on the bill', 'No idea which technician is the busiest'],
  'gst-billing-software': ['A billing app that knows nothing about your work', 'E-invoices made on a separate portal by hand', 'Unpaid bills followed up from memory', 'Your accountant retyping every invoice'],
  'inventory-management-software': ['Stock counted at night in a notebook', 'Running out of the item every customer asks for', 'Sales and stock in different apps', 'No record of why the count changed'],
  'whatsapp-crm-software': ['Customer numbers scattered across staff phones', 'Enquiries that nobody follows up', '"Is it ready?" calls all day', 'Regular customers who quietly stop coming'],
  'erp-for-small-business': ['Billing in one app, stock in another, salaries in a notebook', 'Numbers that never match at month end', 'Software built for big companies and big budgets', 'Data stuck on one computer in the office'],
  'compare/garageplug-alternative': ['Payroll and attendance in a separate tool', 'Accounts kept in another system', 'Paying for features your garage does not use', 'Data split across apps'],
  'compare/autorox-alternative': ['Staff, salaries and accounts outside the workshop software', 'More tools to learn for a small team', 'Data typed twice between apps', 'Paying for features your workshop does not use'],
};

export const landingIcons = {
  'garage-billing-software': 'receipt', 'job-card-software': 'clipboard', 'two-wheeler-service-center-software': 'wrench',
  'vehicle-service-reminder-software': 'bell', 'car-detailing-software': 'star', 'salon-billing-software': 'scissors', 'restaurant-chain-management-software': 'utensils', 'restaurant-billing-software': 'receipt', 'restaurant-order-management-system': 'clipboard', 'restaurant-staff-management-software': 'users', 'cafe-billing-software': 'receipt', 'cloud-kitchen-software': 'utensils',
  'workshop-management-software': 'wrench', 'gst-billing-software': 'receipt', 'inventory-management-software': 'package', 'whatsapp-crm-software': 'chat',
  'erp-for-small-business': 'grid', 'compare/garageplug-alternative': 'checks', 'compare/autorox-alternative': 'checks',
};

// The flow strip on each module page: something moves through the module's four stages.
export const moduleFlows = {
  jobcards: ['How a job card moves', [['users', 'Intake', 'Complaint recorded'], ['wrench', 'Assigned', 'Bay and technician'], ['checks', 'Quality check', 'Supervisor signs off'], ['receipt', 'Delivered', 'Invoice created']]],
  customers: ['One record for every customer', [['users', 'Added', 'Phone and vehicle'], ['clipboard', 'Visits', 'Every job on file'], ['bell', 'Reminders', 'Service due on WhatsApp'], ['star', 'Loyal', 'Comes back again']]],
  tracking: ['What the customer sees', [['clipboard', 'Job opened', 'Link and QR shared'], ['wrench', 'In progress', 'Live status'], ['checks', 'Quality check', 'Almost ready'], ['pin', 'Ready', 'WhatsApp sent']]],
  pipeline: ['From enquiry to job', [['chat', 'Enquiry', 'Call or WhatsApp'], ['receipt', 'Estimate', 'Shared for approval'], ['calendar', 'Booked', 'Slot confirmed'], ['clipboard', 'Job card', 'No retyping']]],
  invoices: ['From finished job to paid bill', [['clipboard', 'Job closed', 'Work approved'], ['receipt', 'Invoice', 'GST lines filled'], ['chat', 'Shared', 'PDF on WhatsApp'], ['landmark', 'Paid', 'Posted to accounts']]],
  inventory: ['Where every part goes', [['landmark', 'Received', 'Against a purchase'], ['package', 'In stock', 'Bin and quantity'], ['wrench', 'Used on a job', 'Stock goes down'], ['bell', 'Low stock', 'Reorder alert']]],
  purchasing: ['From reorder to stock', [['bell', 'Low stock', 'Reorder suggested'], ['briefcase', 'Purchase order', 'Sent to the vendor'], ['package', 'Received', 'Stock updated'], ['landmark', 'Bill paid', 'Vendor ledger']]],
  payroll: ['From attendance to payslip', [['calendar', 'Attendance', 'Daily check-in'], ['clipboard', 'Payroll run', 'Leave and overtime'], ['checks', 'PF and ESI', 'Deductions worked out'], ['receipt', 'Payslips', 'Shared with staff']]],
  employeeportal: ['What staff do on their phone', [['calendar', 'Clock in', 'From the portal'], ['clipboard', 'My jobs', 'Assigned work'], ['briefcase', 'Leave', 'Request and approval'], ['receipt', 'Payslip', 'Download any month']]],
  accounting: ['How the books keep themselves', [['receipt', 'Invoice', 'Sale recorded'], ['landmark', 'Auto-posted', 'Ledger entries'], ['checks', 'Reconciled', 'Payments matched'], ['grid', 'Reports', 'Trial balance']]],
  reports: ['From daily work to decisions', [['clipboard', 'Jobs and bills', 'Recorded as you work'], ['grid', 'Dashboards', 'Revenue and turnaround'], ['users', 'Staff', 'Productivity'], ['star', 'Decisions', 'What to change']]],
  assets: ['The life of an asset', [['briefcase', 'Bought', 'Added to the register'], ['wrench', 'In use', 'Assigned and tracked'], ['clipboard', 'Serviced', 'Maintenance logged'], ['landmark', 'Depreciated', 'Book value updated']]],
  marketing: ['How a reminder brings a customer back', [['users', 'Service due', 'Found automatically'], ['bell', 'Reminder', 'Sent on WhatsApp'], ['calendar', 'Booked', 'Slot confirmed'], ['star', 'Back again', 'Offer redeemed']]],
  delivery: ['Every delivery, start to finish', [['package', 'Packed', 'Order ready'], ['truck', 'Out', 'Driver assigned'], ['pin', 'On the way', 'Tracked'], ['checks', 'Delivered', 'Proof recorded']]],
  security: ['Who sees what', [['users', 'User added', 'Role chosen'], ['checks', 'Checked', 'On the server'], ['grid', 'Their branch only', 'Scoped access'], ['clipboard', 'Logged', 'Audit trail']]],
};

// Hero visuals for the keyword landing (solution) pages: a sample screen beside the copy, and the animated strip
// right under the hero. All names and numbers are SAMPLE DATA.
export const landingVisuals = {
  'garage-billing-software': {
    mock: { url: 'app.qelvix.in/invoices', title: 'Invoices today',
      kpis: [['Invoices', '11'], ['Paid', '8', 'ready'], ['Part paid', '2']],
      rows: [['INV-2231 · Anil K.', 'JC-1039 · labour, parts, GST', 'Paid', 'ready'], ['INV-2230 · Fathima N.', 'JC-1035 · e-invoice IRN', 'Part paid', 'check'], ['INV-2229 · George T.', 'JC-1031 · shared on WhatsApp', 'Sent', 'progress']],
      float: ['Invoice shared', 'PDF sent to the customer on WhatsApp'] },
    road: { theme: 'path', mover: 'receipt', title: 'From finished job to paid bill.',
      stops: [['clipboard', 'Job closed', 'Work approved'], ['receipt', 'Invoice', 'Labour, parts and GST'], ['chat', 'Shared', 'PDF on WhatsApp'], ['landmark', 'Paid', 'Posted to accounts']] },
  },
  'job-card-software': {
    mock: { url: 'app.qelvix.in/job-cards', title: 'Open job cards',
      kpis: [['Open', '12'], ['In bays', '5'], ['Ready', '3', 'ready']],
      rows: [['KL-07 CD 2231', 'JC-1042 · brake noise, service', 'Ready', 'ready'], ['KL-01 AB 9087', 'JC-1041 · bay 2, S. Rao', 'In progress', 'progress'], ['KL-05 XY 4410', 'JC-1039 · supervisor check', 'Quality check', 'check']],
      float: ['Status updated', 'Customer sees "Quality check" live'] },
    road: { theme: 'road', title: 'Every job card, from intake to delivery.',
      stops: [['clipboard', 'Intake', 'Complaints recorded'], ['wrench', 'In the bay', 'Technician assigned'], ['checks', 'Quality check', 'Supervisor signs off'], ['receipt', 'Delivered', 'Billed from the job card']] },
  },
  'two-wheeler-service-center-software': {
    mock: { url: 'app.qelvix.in/job-cards', title: 'Bikes in today',
      kpis: [['Bikes today', '27'], ['Washing', '4'], ['Ready', '9', 'ready']],
      rows: [['KL-11 Q 4521', 'Activa · general service', 'Ready', 'ready'], ['KL-58 B 2210', 'Pulsar · chain and brakes', 'In progress', 'progress'], ['KL-10 AK 781', 'Splendor · oil change', 'Washing', 'check']],
      float: ['WhatsApp sent', 'Your Activa is ready for pickup'] },
    road: { theme: 'road', title: 'Every bike through the service line.',
      stops: [['clipboard', 'Bike in', 'Job card in a minute'], ['wrench', 'Service', 'Mechanic assigned'], ['star', 'Wash', 'Final check'], ['bell', 'Ready', 'Owner told on WhatsApp']] },
  },
  'vehicle-service-reminder-software': {
    mock: { url: 'app.qelvix.in/reminders', title: 'Service due this week',
      kpis: [['Due', '42'], ['Reminded', '31'], ['Booked', '12', 'ready']],
      rows: [['TN-09 BK 4471', 'Periodic service · 10,000 km', 'Booked', 'ready'], ['TN-22 CX 1180', 'Reminder sent · Tue', 'Waiting', 'progress'], ['TN-10 AZ 3320', 'Due in 3 days', 'Due', 'check']],
      float: ['Customer tapped "Book"', 'Saturday 10:30 AM is confirmed'] },
    road: { theme: 'path', mover: 'bell', title: 'How a reminder becomes a booking.',
      stops: [['users', 'Service due', 'Found automatically'], ['bell', 'Reminder', 'Sent on WhatsApp'], ['calendar', 'Booked', 'One tap from the customer'], ['wrench', 'Back in', 'Job card opened']] },
  },
  'car-detailing-software': {
    mock: { url: 'app.qelvix.in/detailing', title: 'Detailing jobs',
      kpis: [['Jobs this week', '18'], ['Coating', '4'], ['Ready', '3', 'ready']],
      rows: [['KA-03 MN 5521', 'Ceramic coating · day 2', 'In progress', 'progress'], ['KA-51 PQ 0912', 'Interior detail and polish', 'Ready', 'ready'], ['KA-05 HJ 7781', 'PPF · front bumper', 'Booked', 'check']],
      float: ['Photos added', 'Before and after saved to the job'] },
    road: { theme: 'wash', title: 'Every car through the studio.',
      stops: [['clipboard', 'Check-in', 'Photos and notes'], ['wrench', 'Wash and prep', 'Clay bar and polish'], ['star', 'Coating', 'Cure time tracked'], ['checks', 'Handover', 'Billed and shared']] },
  },
  'salon-billing-software': {
    mock: { url: 'app.qelvix.in/salon', title: 'Today at the salon',
      kpis: [['Appointments', '24'], ['In chair', '5'], ['Billed', '14', 'ready']],
      rows: [['Priya M.', 'Haircut and colour · Anu', 'In chair', 'progress'], ['Rahul S.', 'Beard and facial · Vinod', 'Billed', 'ready'], ['Sneha R.', 'Bridal trial · 4:30 PM', 'Booked', 'check']],
      float: ['Bill sent', 'Commission added for Anu'] },
    road: { theme: 'cut', mover: 'scissors', title: 'Every client, from booking to commission.',
      stops: [['calendar', 'Booked', 'Stylist and time'], ['scissors', 'In the chair', 'Services added'], ['receipt', 'Billed', 'GST bill shared'], ['users', 'Commission', 'Counted for payroll']] },
  },
  'restaurant-chain-management-software': {
    mock: { url: 'app.qelvix.in/outlets', title: 'Outlets today',
      kpis: [['Outlets', '6'], ['Orders', '412'], ['Staff present', '58', 'ready']],
      rows: [['MG Road outlet', '96 orders · 11 staff in', 'Open', 'ready'], ['Kakkanad outlet', '74 orders · 9 staff in', 'Open', 'ready'], ['Airport kiosk', 'Shift change at 4 PM', 'Shift change', 'progress']],
      float: ['Payroll ready', 'Attendance closed for all outlets'] },
    road: { theme: 'path', mover: 'utensils', title: 'Every outlet, one view for the owner.',
      stops: [['clipboard', 'Orders', 'At each outlet'], ['users', 'Staff', 'Attendance by outlet'], ['receipt', 'Bills', 'GST lines filled'], ['grid', 'Chain view', 'Outlets side by side']] },
  },
  'restaurant-billing-software': {
    mock: { url: 'app.qelvix.in/bills', title: 'Bills tonight',
      kpis: [['Bills', '58'], ['Paid', '55', 'ready'], ['Unpaid', '3']],
      rows: [['Bill #2291 · Order #1182', 'Dine-in · GST 5%', 'Paid', 'ready'], ['Bill #2290 · Order #1181', 'Takeaway · UPI', 'Paid', 'ready'], ['Bill #2288 · Corporate lunch', 'E-invoice · 30 meals', 'Unpaid', 'check']],
      float: ['Day closed', 'Sales posted to the accounts'] },
    road: { theme: 'path', mover: 'receipt', title: 'From order to closed day.',
      stops: [['clipboard', 'Order', 'Recorded once'], ['receipt', 'Bill', 'GST lines filled'], ['checks', 'Paid', 'Payment recorded'], ['landmark', 'Books', 'Posted for you']] },
  },
  'restaurant-order-management-system': {
    mock: { url: 'app.qelvix.in/orders', title: 'Open orders',
      kpis: [['Open', '11'], ['Preparing', '6'], ['Ready', '3', 'ready']],
      rows: [['Order #1186 · Dine-in', 'Veg meals x2, fresh lime', 'Preparing', 'progress'], ['Order #1185 · Takeaway', 'Chicken fried rice', 'Ready', 'ready'], ['Order #1184 · Dine-in', 'Appam and stew x3', 'Ordered', 'check']],
      float: ['Order ready', 'Order #1185 marked ready'] },
    road: { theme: 'path', mover: 'utensils', title: 'Every order, from first word to final bill.',
      stops: [['clipboard', 'Ordered', 'Recorded once'], ['utensils', 'Preparing', 'Status for the team'], ['checks', 'Served', 'Marked done'], ['receipt', 'Billed', 'GST bill from the order']] },
  },
  'restaurant-staff-management-software': {
    mock: { url: 'app.qelvix.in/attendance', title: 'Staff today',
      kpis: [['Staff', '32'], ['Present', '28', 'ready'], ['On leave', '2']],
      rows: [['Kitchen', '12 of 13 present', 'On shift', 'ready'], ['Service', '11 of 12 present', 'On shift', 'ready'], ['Counter', '5 of 7 · 2 on leave', 'Short', 'check']],
      float: ['Payroll ready', 'PF and ESI worked out for 32 staff'] },
    road: { theme: 'path', mover: 'users', title: 'From check-in to payslip.',
      stops: [['calendar', 'Check-in', 'Attendance by outlet'], ['clipboard', 'Leave', 'Requested and approved'], ['checks', 'Payroll', 'PF and ESI'], ['receipt', 'Payslip', 'On the phone']] },
  },
  'cafe-billing-software': {
    mock: { url: 'app.qelvix.in/orders', title: 'At the counter',
      kpis: [['Orders', '87'], ['Billed', '84', 'ready'], ['Staff in', '6']],
      rows: [['Order #0412', 'Cappuccino, croissant', 'Billed', 'ready'], ['Order #0413', 'Cold coffee x2', 'Preparing', 'progress'], ['Order #0414', 'Black forest cake, 1 kg', 'Ordered', 'check']],
      float: ['Bill shared', 'GST bill sent as PDF'] },
    road: { theme: 'path', mover: 'receipt', title: 'Order in, bill out, team paid.',
      stops: [['clipboard', 'Order', 'At the counter'], ['receipt', 'Bill', 'GST lines filled'], ['grid', 'Sales', 'Day at a glance'], ['users', 'Staff', 'Attendance and payroll']] },
  },
  'cloud-kitchen-software': {
    mock: { url: 'app.qelvix.in/outlets', title: 'Kitchens tonight',
      kpis: [['Kitchens', '3'], ['Orders', '214'], ['Staff in', '19', 'ready']],
      rows: [['Kitchen 1 · Edappally', '92 orders · 8 staff', 'Busy', 'progress'], ['Kitchen 2 · Kakkanad', '71 orders · 6 staff', 'Open', 'ready'], ['Kitchen 3 · Vyttila', '51 orders · 5 staff', 'Open', 'ready']],
      float: ['Peak hour', '38 orders in the last 30 minutes'] },
    road: { theme: 'path', mover: 'utensils', title: 'Every order, every kitchen.',
      stops: [['clipboard', 'Order in', 'Recorded once'], ['utensils', 'Cooking', 'Status for the team'], ['package', 'Packed', 'Ready to go'], ['grid', 'Reported', 'Sales by kitchen']] },
  },
  'workshop-management-software': {
    mock: { url: 'app.qelvix.in/bookings', title: 'Workshop today',
      kpis: [['Bays in use', '6 of 8'], ['Estimates sent', '5'], ['Ready', '4', 'ready']],
      rows: [['Bay 3 · KL-07 CD 2231', 'Clutch overhaul · R. Menon', 'In progress', 'progress'], ['EST-318 · KL-41 B 9902', 'Dent and paint, rear door', 'Approved', 'ready'], ['Bay 6 · KL-39 F 1207', 'Periodic service · supervisor check', 'Quality check', 'check']],
      float: ['Estimate approved', 'Job card opened for bay 2'] },
    road: { theme: 'road', title: 'From estimate to delivery, one system.',
      stops: [['receipt', 'Estimate', 'Shared and approved'], ['wrench', 'In the bay', 'Technician assigned'], ['checks', 'Quality check', 'Supervisor signs off'], ['bell', 'Delivered', 'Customer told on WhatsApp']] },
  },
  'gst-billing-software': {
    mock: { url: 'app.qelvix.in/invoices', title: 'Invoices this week',
      kpis: [['Invoices', '64'], ['E-invoices', '9'], ['Unpaid', '5']],
      rows: [['INV-3120 · Sree Traders', 'E-invoice · IRN generated', 'Paid', 'ready'], ['INV-3119 · A. Rahman', 'Services and parts · GST 18%', 'Part paid', 'check'], ['INV-3118 · City Clinic', 'Shared as PDF on WhatsApp', 'Sent', 'progress']],
      float: ['E-invoice ready', 'IRN added to INV-3120'] },
    road: { theme: 'path', mover: 'receipt', title: 'From sale to the books.',
      stops: [['clipboard', 'Sale or job', 'Recorded once'], ['receipt', 'GST invoice', 'Tax lines filled'], ['checks', 'E-invoice', 'IRN and e-way bill'], ['landmark', 'Accounts', 'Posted automatically']] },
  },
  'inventory-management-software': {
    mock: { url: 'app.qelvix.in/inventory', title: 'Stock today',
      kpis: [['Items', '1,240'], ['Low stock', '7'], ['On order', '3', 'ready']],
      rows: [['Engine oil 5W-30, 3.5 L', '4 left · reorder at 10', 'Low', 'check'], ['Brake pads, front', 'PO-221 sent to vendor', 'On order', 'progress'], ['Air filter', '38 in stock', 'OK', 'ready']],
      float: ['Low-stock alert', 'Engine oil is below the reorder level'] },
    road: { theme: 'path', mover: 'package', title: 'Where every item goes.',
      stops: [['landmark', 'Received', 'Against a purchase'], ['package', 'In stock', 'Counted for you'], ['receipt', 'Used or sold', 'Count goes down'], ['bell', 'Low stock', 'Reorder alert']] },
  },
  'whatsapp-crm-software': {
    mock: { url: 'app.qelvix.in/customers', title: 'Customers this week',
      kpis: [['Enquiries', '23'], ['Follow-ups due', '6'], ['Reminders sent', '41', 'ready']],
      rows: [['Anjali P. · WhatsApp', 'Asked for a ceramic coating quote', 'Follow up', 'check'], ['Mohammed S.', 'Service due · reminder sent', 'Booked', 'ready'], ['Kiran V.', 'Status: quality check', 'Updated', 'progress']],
      float: ['Customer tapped "Book"', 'Saturday 11 AM is confirmed'] },
    road: { theme: 'path', mover: 'chat', title: 'From enquiry to regular customer.',
      stops: [['chat', 'Enquiry', 'Logged with a follow-up'], ['calendar', 'Booked', 'Slot confirmed'], ['bell', 'Updates', 'Sent on WhatsApp'], ['star', 'Back again', 'Reminder and offer']] },
  },
  'erp-for-small-business': {
    mock: { url: 'app.qelvix.in/dashboard', title: 'Business today',
      kpis: [['Sales today', '₹48.2k'], ['Jobs open', '17'], ['Staff present', '12', 'ready']],
      rows: [['Invoices', '9 paid · 2 part paid', 'On track', 'ready'], ['Stock', '3 items below reorder', 'Reorder', 'check'], ['Payroll', 'Attendance marked for today', 'Done', 'progress']],
      float: ['Books updated', 'Invoices posted to the ledger'] },
    road: { theme: 'path', mover: 'grid', title: 'One system, front desk to the books.',
      stops: [['users', 'Customer', 'Enquiry or walk-in'], ['clipboard', 'Job or sale', 'Recorded once'], ['receipt', 'Invoice', 'GST lines filled'], ['landmark', 'Accounts', 'Posted automatically']] },
  },
  'compare/garageplug-alternative': {
    mock: { url: 'app.qelvix.in/job-cards', title: 'Today in the workshop',
      kpis: [['Jobs today', '14'], ['In progress', '6'], ['Ready', '4', 'ready']],
      rows: [['KL-07 CD 2231', 'JC-1042 · Maruti Swift', 'Ready', 'ready'], ['KL-01 AB 9087', 'JC-1041 · Hyundai Creta', 'In progress', 'progress'], ['KL-05 XY 4410', 'JC-1039 · Honda City', 'Quality check', 'check']],
      float: ['Data imported', 'Customers and vehicles loaded for you'] },
    road: { theme: 'road', title: 'Switching takes days, not months.',
      stops: [['chat', 'Tell us', 'Your setup and modules'], ['users', 'Data in', 'We import your Excel'], ['wrench', 'Run it', 'Real jobs for 30 days'], ['checks', 'Decide', 'Keep what fits']] },
  },
  'compare/autorox-alternative': {
    mock: { url: 'app.qelvix.in/job-cards', title: 'Today in the workshop',
      kpis: [['Jobs today', '11'], ['In progress', '5'], ['Ready', '3', 'ready']],
      rows: [['MH-12 KJ 4410', 'JC-2210 · periodic service', 'Ready', 'ready'], ['MH-14 AB 1902', 'JC-2209 · AC repair', 'In progress', 'progress'], ['MH-12 PQ 7781', 'JC-2207 · accessories fitment', 'Quality check', 'check']],
      float: ['Data imported', 'Customers and vehicles loaded for you'] },
    road: { theme: 'road', title: 'Switching takes days, not months.',
      stops: [['chat', 'Tell us', 'Your setup and modules'], ['users', 'Data in', 'We import your Excel'], ['wrench', 'Run it', 'Real jobs for 30 days'], ['checks', 'Decide', 'Keep what fits']] },
  },
};
