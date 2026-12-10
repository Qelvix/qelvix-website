// Free tools: calculators and document makers at /tools/<slug>, plus the /tools hub.
// Each tool brings its own widget (tools-ui.mjs helpers, behaviour in /tools.js), its own page sections (sections(b)
// gets the same building blocks as pages.mjs) and FAQs. Every page promotes Qelvix with the 30-day free trial.
// Rules: never a Qelvix price; only claim what the app does (see memory/product facts). Statutory numbers (GST, EPF,
// ESI, e-way bill) were checked in December 2026; they are inputs on the page so visitors can change them.
import { field, select, check, choice, line, big, calc, docMaker, STATES } from './tools-ui.mjs';

const P = '<a href="/pricing">contact us for pricing</a>';
const table = (head, rows, note = '') => `<div class="prose tool-table reveal"><div class="table-wrap"><table>
          <thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
          <tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`).join('')}</tbody>
        </table></div>${note ? `<p class="tool-table-note">${note}</p>` : ''}</div>`;
const formulas = (list) => `<div class="formula-grid reveal-group">${list.map(([title, f, text], i) => `<div class="formula" style="--i:${i}"><p class="formula-title">${title}</p><p class="formula-eq">${f}</p>${text ? `<p>${text}</p>` : ''}</div>`).join('')}</div>`;
const checklist = (items, cols = 2) => `<ul class="tool-checklist tool-checklist-${cols} reveal-group">${items.map((x, i) => `<li style="--i:${i}"><svg class="icon" aria-hidden="true" focusable="false"><use href="#i-check"/></svg><span>${x}</span></li>`).join('')}</ul>`;

export const toolCategories = [
  ['billing', 'GST and billing'],
  ['payroll', 'Payroll'],
  ['profit', 'Profit and pricing'],
  ['stock', 'Stock'],
  ['industry', 'For your trade'],
];

export const tools = [
  /* ------------------------------------------------------------------ GST calculator */
  {
    slug: 'gst-calculator', cat: 'billing', icon: 'receipt', short: 'GST calculator',
    title: 'GST Calculator: Add or Remove GST Online | Qelvix',
    description: 'Free GST calculator for India. Add or remove GST at 5%, 18%, 40% or any rate, and see the CGST, SGST or IGST split instantly. No signup.',
    eyebrow: 'Free GST calculator', h1Lead: 'GST calculator:', h1Accent: 'add or remove GST in a second.',
    lede: 'Type an amount, pick the rate and see the taxable value, the GST and the CGST/SGST or IGST split. Works on any phone.',
    card: 'Add or remove GST at any rate and see the CGST, SGST or IGST split.',
    widget: () => calc('gst-calculator', {
      resultTitle: 'GST breakup',
      inputs: `${field('amount', 'Amount', { prefix: '₹', value: 10000, wide: true })}
          ${choice('mode', 'This amount is', [['add', 'Before GST (add GST)'], ['remove', 'Including GST (remove GST)']], 'add')}
          ${choice('rate', 'GST rate', [[0, '0%'], [3, '3%'], [5, '5%'], [18, '18%'], [40, '40%'], ['custom', 'Other']], 18)}
          ${field('custom', 'Other rate', { suffix: '%', value: 12, panel: 'custom', hidden: true })}
          ${choice('supply', 'Supply', [['intra', 'Within my state'], ['inter', 'To another state']], 'intra')}`,
      result: `${big('Total amount', 'total', 'words')}
            ${line('Taxable value', 'base')}
            ${line('Total GST', 'tax')}
            <div data-out="split"></div>
            <a class="pill pill-outline pill-sm calc-next" href="/tools/gst-invoice-generator" data-invoice-link>Make a GST invoice with this amount</a>`,
      nudge: { icon: 'receipt', title: 'Qelvix does this on every bill.', text: 'GST invoices with the right CGST, SGST or IGST, e-invoice (IRN) and e-way bills, sent to the customer on WhatsApp.' },
    }),
    promo: { title: 'Stop calculating GST bill by bill.', tool: ['Work out GST for one amount at a time', 'Copy the numbers into your billing app or book', 'Check CGST, SGST or IGST by hand'], qelvix: ['GST worked out on every invoice line, from the item master', 'CGST, SGST or IGST picked from the place of supply', 'E-invoice (IRN) and e-way bill support', 'GST invoices post straight to your accounts'], link: ['GST billing software', '/gst-billing-software'] },
    sections: (b) => [
      b.section({ id: 'formula', eyebrow: 'How it works', title: 'The GST formulas this calculator uses', center: true,
        inner: formulas([
          ['Add GST to a price', 'GST = Amount × Rate ÷ 100<br>Total = Amount + GST', 'Use this when your price is before tax. ₹10,000 at 18% is ₹1,800 GST, ₹11,800 in total.'],
          ['Remove GST from a price', 'Taxable value = Total ÷ (1 + Rate ÷ 100)<br>GST = Total − Taxable value', 'Use this when the price already includes GST. ₹11,800 at 18% holds ₹10,000 of value and ₹1,800 of GST.'],
          ['Split the GST', 'Same state: CGST = SGST = GST ÷ 2<br>Other state: IGST = GST', 'A sale inside your state carries CGST and SGST (UTGST in a union territory). A sale to another state carries IGST.'],
        ]) }),
      b.section({ id: 'rates', alt: true, eyebrow: 'GST rates in India', title: 'GST rate slabs after the 2025 rate cut', sub: 'From 22 September 2025 most goods and services moved to two main rates, 5% and 18%, with a 40% rate for a short list of luxury and sin goods. Always check the current rate for your HSN or SAC code.',
        inner: table(['Rate', 'Used for', 'Examples'], [
          ['0% (nil or exempt)', 'Essentials and exempt services', 'Fresh produce, milk, many healthcare and education services'],
          ['5%', 'Everyday goods and some services', 'Packaged food staples, many household items, restaurant service (without input tax credit)'],
          ['18%', 'The standard rate', 'Most services, including vehicle repair labour, salon services and software; many goods'],
          ['40%', 'Luxury and sin goods', 'Aerated sugary drinks, tobacco products, larger motorcycles and luxury cars'],
          ['3% and 0.25%', 'Special rates', 'Gold and jewellery (3%), rough and cut stones (0.25% or 1.5%)'],
        ], 'The 12% and 28% slabs were removed for most items in the September 2025 reform. Rates change by notification, so confirm the rate for your item before you bill.') }),
      b.section({ id: 'examples', eyebrow: 'Worked examples', title: 'GST calculations you do every day', center: true,
        inner: table(['Situation', 'Rate', 'Taxable value', 'GST', 'Total'], [
          ['Car service labour, customer in your state', '18%', '₹2,500', 'CGST ₹225 + SGST ₹225', '₹2,950'],
          ['Spare part sold for ₹1,180 including GST', '18%', '₹1,000', 'CGST ₹90 + SGST ₹90', '₹1,180'],
          ['Goods shipped to a buyer in another state', '5%', '₹40,000', 'IGST ₹2,000', '₹42,000'],
          ['Restaurant bill of ₹1,050 including GST', '5%', '₹1,000', 'CGST ₹25 + SGST ₹25', '₹1,050'],
        ]) }),
    ],
    faqs: [
      { q: 'How do I calculate GST on an amount?', a: 'Multiply the amount by the GST rate and divide by 100. For ₹10,000 at 18%, GST is ₹1,800 and the total is ₹11,800. The calculator above does this and shows the CGST and SGST or IGST split.' },
      { q: 'How do I remove GST from a price that includes GST?', a: 'Divide the total by 1 plus the rate as a decimal. For ₹11,800 at 18%: 11,800 ÷ 1.18 = ₹10,000 taxable value, so the GST is ₹1,800. Choose "Including GST" in the calculator.' },
      { q: 'When do I charge CGST and SGST, and when IGST?', a: 'Charge CGST and SGST (half the rate each) when the supplier and the place of supply are in the same state. Charge IGST at the full rate when they are in different states, and on exports and supplies to SEZs.' },
      { q: 'Are 12% and 28% GST rates still used?', a: 'For most items, no. The September 2025 reform moved most goods and services to 5% or 18% and created a 40% rate for luxury and sin goods. Some special rates remain, so check the current rate for your HSN or SAC code.' },
      { q: 'Is this GST calculator free?', a: 'Yes. It is free, needs no signup and works on your phone. Qelvix, the business software that makes it, does these calculations on every invoice automatically.' },
    ],
    related: [['GST invoice generator', '/tools/gst-invoice-generator'], ['E-way bill checker', '/tools/eway-bill-checker'], ['Profit margin calculator', '/tools/profit-margin-calculator'], ['GST billing software', '/gst-billing-software'], ['Invoicing module', '/modules/invoices']],
  },

  /* ------------------------------------------------------------------ GST invoice generator */
  {
    slug: 'gst-invoice-generator', cat: 'billing', icon: 'receipt', short: 'GST invoice generator',
    title: 'Free GST Invoice Generator: Create PDF Bills | Qelvix',
    description: 'Make a GST invoice online for free. CGST, SGST or IGST worked out, amount in words, download as PDF or share on WhatsApp. No signup needed.',
    eyebrow: 'Free GST invoice generator', h1Lead: 'Free GST invoice generator.', h1Accent: 'Bill in a minute, download as PDF.',
    lede: 'Fill in your business, your customer and the items. The tax split, totals and amount in words fill themselves in. Download the PDF or share it on WhatsApp.',
    card: 'Create a GST invoice with CGST/SGST or IGST and download it as a PDF.',
    widget: () => docMaker({ doc: 'invoice', what: 'invoice', cols: ['desc', 'hsn', 'qty', 'rate', 'disc', 'gst'], gstToggle: true, bank: true,
      metaTitle: 'Invoice details', meta: `${field('no', 'Invoice no.', { type: 'text', value: 'INV-001' })}
            ${field('date', 'Invoice date', { type: 'date', today: 0 })}
            ${field('due', 'Due date', { type: 'date', today: 15 })}
            ${select('pos', 'Place of supply', [['', 'Same as customer state'], ...STATES])}`,
      notesLabel: 'Notes and payment details', notes: 'Thank you for your business.',
      nudge: { icon: 'receipt', title: 'Want this without typing it every time?', text: 'Qelvix saves your customers and items, numbers invoices for you, supports e-invoice (IRN) and e-way bills, and sends the bill on WhatsApp.' } }),
    promo: { title: 'Turn one-off invoices into a billing system.', tool: ['Type the customer and items each time', 'Keep invoice numbers in order yourself', 'Track who has paid in a notebook'], qelvix: ['Customers, items and HSN codes saved once', 'Invoice numbers in sequence, per branch', 'E-invoice (IRN) and e-way bill support', 'Paid and partly paid bills tracked, posted to accounts'], link: ['GST billing software', '/gst-billing-software'] },
    sections: (b) => [
      b.section({ id: 'must-show', eyebrow: 'Rule 46 of the CGST Rules', title: 'What a GST tax invoice must show', sub: 'This generator includes every field below. Fill in the ones that apply to your sale.',
        inner: checklist([
          'Your name, address and GSTIN', 'A unique invoice number, up to 16 characters, in sequence for the financial year', 'The invoice date',
          'Customer name, address and GSTIN (if registered)', 'HSN code for goods or SAC code for services', 'Description, quantity and unit of each item',
          'Taxable value after any discount', 'GST rate and amount: CGST and SGST, or IGST', 'Place of supply with the state name, for inter-state sales',
          'Whether tax is payable on reverse charge', 'Signature or digital signature of you or your authorised person', 'For an unregistered customer billed ₹50,000 or more: their name, address and state',
        ]) }),
      b.section({ id: 'b2b-b2c', alt: true, eyebrow: 'B2B or B2C', title: 'Business customer or consumer: what changes', center: true,
        inner: table(['', 'B2B invoice (registered buyer)', 'B2C invoice (consumer)'], [
          ['Customer GSTIN', 'Required, so the buyer can claim input tax credit', 'Not needed'],
          ['Customer details', 'Name, address and GSTIN', 'Name and address needed when the bill is ₹50,000 or more'],
          ['E-invoice (IRN)', 'Required if your turnover is above ₹5 crore', 'Not required (a dynamic QR code applies to large businesses)'],
          ['Reported in GSTR-1', 'Invoice by invoice', 'In summary, except large inter-state bills'],
        ]) }),
      b.splitSection({ id: 'tips', eyebrow: 'Get paid faster', title: 'Small habits that make invoices work harder', inner: b.timeline([
        { title: 'Number every bill in one series', text: 'Use a prefix and a running number for the financial year, for example INV/26-27/001. Never reuse or skip a number.' },
        { title: 'Put the due date and payment details on the bill', text: 'Add your UPI ID or bank details in the notes so the customer can pay from the PDF itself.' },
        { title: 'Send it the same day, on WhatsApp', text: 'Bills sent while the job is fresh get paid sooner. Use the Share on WhatsApp button above.' },
        { title: 'Keep one record of what is unpaid', text: 'A list of open bills by customer stops payments slipping. This is where billing software saves the most time.' },
      ]) }),
    ],
    faqs: [
      { q: 'Is this GST invoice generator really free?', a: 'Yes. Make as many invoices as you like, download them as PDF and share them on WhatsApp. There is no signup and no watermark beyond a small line in the footer.' },
      { q: 'How do I download the invoice as a PDF?', a: 'Tap Download PDF. Your browser opens its print window: choose "Save as PDF" as the printer. On a phone, use the share or print option and save as PDF.' },
      { q: 'Is my data safe? Where is it stored?', a: 'Everything stays in your browser. Nothing is uploaded to Qelvix. Your business details are saved on this device so they are filled in next time.' },
      { q: 'Does this generator make e-invoices with an IRN?', a: 'No. An IRN comes from the government Invoice Registration Portal. This tool makes a normal GST tax invoice. <a href="/modules/invoices">Qelvix invoicing</a> supports e-invoicing (IRN) and e-way bills.' },
      { q: 'How does it decide between CGST/SGST and IGST?', a: 'It compares your state with the place of supply (the customer state unless you choose another). Same state gives CGST and SGST; different states give IGST.' },
    ],
    related: [['GST calculator', '/tools/gst-calculator'], ['Quotation maker', '/tools/quotation-maker'], ['Payment receipt maker', '/tools/receipt-generator'], ['E-way bill checker', '/tools/eway-bill-checker'], ['GST billing software', '/gst-billing-software'], ['Invoicing module', '/modules/invoices']],
  },

  /* ------------------------------------------------------------------ Quotation maker */
  {
    slug: 'quotation-maker', cat: 'billing', icon: 'clipboard', short: 'Quotation maker',
    title: 'Free Quotation Maker: Create a Quote PDF Online | Qelvix',
    description: 'Create a professional quotation with GST, validity date and terms. Download it as a PDF or send it on WhatsApp. Free, no signup, works on your phone.',
    eyebrow: 'Free quotation maker', h1Lead: 'Free quotation maker.', h1Accent: 'Send a clear quote before the customer moves on.',
    lede: 'Add your items and rates, set how long the price holds, add your terms and send a neat PDF quote. GST is worked out for you.',
    card: 'Make a quotation with GST, validity and terms, ready to send as a PDF.',
    widget: () => docMaker({ doc: 'quotation', what: 'quotation', cols: ['desc', 'hsn', 'qty', 'rate', 'disc', 'gst'], gstToggle: true,
      metaTitle: 'Quotation details', meta: `${field('no', 'Quote no.', { type: 'text', value: 'QT-001' })}
            ${field('date', 'Date', { type: 'date', today: 0 })}
            ${field('valid', 'Valid till', { type: 'date', today: 15 })}`,
      notesLabel: 'Terms', notes: '50% advance with order, balance on delivery.\nPrices valid till the date above.\nGST as applicable.',
      nudge: { icon: 'clipboard', title: 'Quote won? Turn it into a bill in one tap.', text: 'In Qelvix, estimates and job cards carry straight into the GST invoice, so nothing is typed twice.' } }),
    promo: { title: 'From quote to invoice without retyping.', tool: ['Each quote is a separate file', 'Retype the items when the customer says yes', 'Follow-ups depend on memory'], qelvix: ['Estimates saved against the customer', 'Approved work carries into the GST invoice', 'WhatsApp updates to the customer', 'Pipeline view of open enquiries'], link: ['Sales pipeline module', '/modules/pipeline'] },
    sections: (b) => [
      b.section({ id: 'difference', eyebrow: 'Know the documents', title: 'Quotation, proforma invoice or tax invoice?', center: true,
        inner: table(['', 'Quotation', 'Proforma invoice', 'Tax invoice'], [
          ['Purpose', 'Offer a price before the customer decides', 'Confirm terms, often to collect an advance', 'Bill a completed sale'],
          ['When', 'Before the order', 'After the order, before supply', 'At or after supply'],
          ['Legal effect', 'None for GST', 'None for GST, no tax is due on it', 'GST is due; the buyer can claim credit'],
          ['Numbering', 'Your own quote series', 'Your own proforma series', 'One sequence per financial year'],
        ]) }),
      b.section({ id: 'win', alt: true, eyebrow: 'Win more quotes', title: 'What a quote needs to get a yes', inner: b.zigzag([
        { title: 'Itemise the work', text: 'A single lump sum invites haggling. Line items show what the customer gets and make it easy to drop or add one.', points: ['One line per part or service', 'Quantity and rate on each line', 'Discount shown, not hidden'] },
        { title: 'Show the tax, not just a number', text: 'Customers compare your total with someone else\'s. Show the taxable value and GST so the comparison is fair.', points: ['Taxable value and GST separately', 'Total in words', 'GST rate on each line'] },
        { title: 'Put a date on it', text: 'A validity date protects you from old prices and gives the customer a reason to decide.', points: ['Valid till date on the quote', 'Advance and payment terms', 'What is not included'] },
      ]) }),
      b.splitSection({ id: 'follow-up', eyebrow: 'After you send it', title: 'A simple follow-up rhythm', inner: b.timeline([
        { title: 'Same day', text: 'Send the PDF on WhatsApp and ask if anything needs changing.' },
        { title: 'Day 3', text: 'Check in. Offer to adjust the scope rather than the price.' },
        { title: 'Two days before it expires', text: 'Remind the customer of the validity date.' },
        { title: 'After it expires', text: 'Mark it lost or re-quote at current prices. Note why it was lost.' },
      ]) }),
    ],
    faqs: [
      { q: 'What is the difference between a quotation and an invoice?', a: 'A quotation offers a price before the customer agrees. An invoice bills a sale that has happened and is the document GST is charged on. A quote has no GST effect.' },
      { q: 'Should a quotation include GST?', a: 'It should show GST separately so the customer knows the real total. You can switch GST off in the maker if you quote prices that include tax or are not GST registered.' },
      { q: 'How long should a quotation be valid?', a: 'Most businesses use 7 to 30 days, depending on how often their costs change. Put the date on the quote.' },
      { q: 'Can I save my quotations?', a: 'The last quotation and your business details are saved in this browser. To keep every quote with the customer and turn it into an invoice, use Qelvix free for 30 days.' },
    ],
    related: [['GST invoice generator', '/tools/gst-invoice-generator'], ['Garage job card maker', '/tools/job-card-maker'], ['Profit margin calculator', '/tools/profit-margin-calculator'], ['Sales pipeline module', '/modules/pipeline'], ['Invoicing module', '/modules/invoices']],
  },

  /* ------------------------------------------------------------------ Receipt generator */
  {
    slug: 'receipt-generator', cat: 'billing', icon: 'checks', short: 'Payment receipt maker',
    title: 'Payment Receipt Generator: Free PDF Receipt | Qelvix',
    description: 'Make a payment receipt for cash, UPI, cheque or bank transfer in seconds. Amount in words, download as PDF or send on WhatsApp. Free, no signup.',
    eyebrow: 'Free receipt maker', h1Lead: 'Payment receipt generator.', h1Accent: 'Cash, UPI or cheque, in seconds.',
    lede: 'Record a payment you received and give the customer a clean receipt with the amount in words, the payment mode and the reference number.',
    card: 'Give a receipt for cash, UPI, cheque or bank payments with the amount in words.',
    widget: () => docMaker({ doc: 'receipt', what: 'receipt', to: false, state: false, fromPhone: true,
      metaTitle: 'Payment details', meta: `${field('no', 'Receipt no.', { type: 'text', value: 'RCPT-001' })}
            ${field('date', 'Date', { type: 'date', today: 0 })}
            ${field('payer', 'Received from', { type: 'text', wide: true })}
            ${field('amount', 'Amount received', { prefix: '₹', value: 5000 })}
            ${select('mode', 'Payment mode', ['UPI', 'Cash', 'Bank transfer', 'Cheque', 'Card'])}
            ${field('ref', 'UTR, cheque or reference no.', { type: 'text' })}
            ${field('against', 'Against (invoice or purpose)', { type: 'text', placeholder: 'e.g. Invoice INV-001' })}
            ${field('balance', 'Balance still due (optional)', { prefix: '₹' })}
            ${field('to_phone', 'Payer phone (for WhatsApp)', { type: 'tel' })}`,
      nudge: { icon: 'checks', title: 'Track every payment against its bill.', text: 'Qelvix records full and part payments on each invoice and shows who still owes you, with the bill posted to your accounts.' } }),
    promo: { title: 'Know who has paid without checking your phone.', tool: ['A receipt is a separate file', 'Balances worked out by hand', 'Payments matched to bills from memory'], qelvix: ['Paid and partly paid bills tracked per invoice', 'Outstanding by customer at a glance', 'Payments post to your accounts', 'Bills and updates sent on WhatsApp'], link: ['Accounting module', '/modules/accounting'] },
    sections: (b) => [
      b.section({ id: 'vs', eyebrow: 'Receipt or invoice', title: 'A receipt proves payment. An invoice asks for it.', center: true,
        inner: b.versus(['Issued for a sale, before or at payment', 'Carries GST and is filed in your returns', 'Has to follow GST invoice rules', 'One per sale'],
          ['Issued when money comes in', 'Proves the customer paid, and how', 'Shows the mode and reference number', 'One per payment, including part payments'], { before: 'Invoice', after: 'Receipt' }) }),
      b.section({ id: 'contents', alt: true, eyebrow: 'What to include', title: 'What a good payment receipt shows', inner: checklist([
        'Your business name and contact', 'A receipt number in sequence', 'Date of payment', 'Who paid', 'The amount in figures and words',
        'Payment mode: cash, UPI, cheque, bank transfer or card', 'UTR, cheque or transaction number', 'The invoice or purpose it is against', 'Balance still due, for part payments', 'Your signature or "received with thanks"',
      ]) }),
      b.section({ id: 'advance', eyebrow: 'Advances under GST', title: 'Taking an advance? Use a receipt voucher.', inner: `<div class="reveal">${b.answerBox('Receipt voucher', 'When a registered business takes an advance for a service before supplying it, GST rules call for a <strong>receipt voucher</strong> (Rule 50) showing the advance, the GST rate and the tax on it. For goods, GST is generally not due on advances. A plain payment receipt, like the one above, is right for payments against an invoice you have already raised.').replace('class="answer"', 'class="answer answer-wide"')}</div>` }),
    ],
    faqs: [
      { q: 'Is a payment receipt mandatory?', a: 'There is no general rule to issue one for every payment, but customers often ask for it, and it is good practice for cash payments. For advances against services, GST rules need a receipt voucher.' },
      { q: 'Can I make a receipt for a UPI payment?', a: 'Yes. Choose UPI as the mode and add the UTR or transaction reference so both sides can match it to the bank statement.' },
      { q: 'How do I show a part payment?', a: 'Enter the amount received and fill in "Balance still due". The receipt shows both.' },
      { q: 'Does the receipt include GST?', a: 'No. GST is shown on the invoice, not on a payment receipt. Mention the invoice number in "Against" so the receipt links to it.' },
    ],
    related: [['GST invoice generator', '/tools/gst-invoice-generator'], ['Quotation maker', '/tools/quotation-maker'], ['Accounting module', '/modules/accounting'], ['Invoicing module', '/modules/invoices']],
  },

  /* ------------------------------------------------------------------ Delivery challan */
  {
    slug: 'delivery-challan-generator', cat: 'billing', icon: 'truck', short: 'Delivery challan maker',
    title: 'Delivery Challan Generator: Free GST Format PDF | Qelvix',
    description: 'Create a GST delivery challan for job work, approval, branch transfer or other non-sale movement. Rule 55 fields, PDF download, free, no signup.',
    eyebrow: 'Free delivery challan maker', h1Lead: 'Delivery challan generator.', h1Accent: 'For goods that move without a sale.',
    lede: 'Make a GST delivery challan with the consignor, consignee, items, HSN, quantity and value. Pick the purpose, add the vehicle number and download it.',
    card: 'Make a GST delivery challan for job work, approval or stock transfer.',
    widget: () => docMaker({ doc: 'challan', what: 'challan', cols: ['desc', 'hsn', 'qty', 'unit', 'rate'], fromTitle: 'Consignor (you)', toTitle: 'Consignee',
      itemsTitle: 'Goods (value per unit)', metaTitle: 'Challan details', meta: `${field('no', 'Challan no.', { type: 'text', value: 'DC-001' })}
            ${field('date', 'Date', { type: 'date', today: 0 })}
            ${select('reason', 'Purpose', ['Job work', 'Supply on approval', 'Branch or stock transfer', 'Goods for repair', 'Exhibition or display', 'Supply of liquid gas', 'Other'])}
            ${field('vehicle', 'Vehicle no.', { type: 'text', placeholder: 'e.g. KL07AB1234' })}`,
      notes: 'Goods sent for the purpose above. Not a sale.',
      nudge: { icon: 'package', title: 'Keep stock right when goods leave.', text: 'Qelvix keeps stock, purchasing and billing in one system, with low-stock alerts and GST invoices when the goods are sold.' } }),
    promo: { title: 'Know where your stock is, not just what you sent.', tool: ['A challan book or a one-off file', 'Stock adjusted by hand later', 'Goods out on approval are easy to forget'], qelvix: ['Stock in and out recorded as it happens', 'Low-stock alerts', 'Purchase orders and vendors in the same system', 'GST invoice when the goods are finally sold'], link: ['Inventory management software', '/inventory-management-software'] },
    sections: (b) => [
      b.section({ id: 'when', eyebrow: 'Rule 55 of the CGST Rules', title: 'When to use a delivery challan instead of an invoice', center: true,
        inner: b.cardGrid([
          { icon: 'wrench', title: 'Job work', text: 'Raw material or parts sent to a job worker for processing, and returned.' },
          { icon: 'checks', title: 'Supply on approval', text: 'Goods sent for the customer to check before buying. Invoice when they keep them.' },
          { icon: 'truck', title: 'Stock transfer', text: 'Goods moved between your own godowns or branches in the same state.' },
          { icon: 'package', title: 'Repairs and returns', text: 'Items sent for repair, testing or replacement, where there is no sale.' },
          { icon: 'star', title: 'Exhibitions', text: 'Goods taken to a trade show or display and brought back.' },
          { icon: 'grid', title: 'Liquid gas and batches', text: 'Liquid gas where the quantity is unknown at removal, and machines sent in parts.' },
        ]) }),
      b.section({ id: 'fields', alt: true, eyebrow: 'Format', title: 'What the challan must contain', inner: checklist([
        'Date and a challan number, up to 16 characters, in sequence', 'Name, address and GSTIN of the consignor', 'Name, address and GSTIN (if registered) of the consignee', 'HSN code and description of goods',
        'Quantity', 'Taxable value', 'Tax rate and amount, where the goods go to a consignee as a supply', 'Place of supply, for inter-state movement', 'Signature',
      ]) }),
      b.section({ id: 'copies', eyebrow: 'Copies', title: 'Make three copies', center: true,
        inner: table(['Copy', 'Marked', 'Who keeps it'], [
          ['Original', 'ORIGINAL FOR CONSIGNEE', 'Travels with the goods to the receiver'],
          ['Duplicate', 'DUPLICATE FOR TRANSPORTER', 'The transporter'],
          ['Triplicate', 'TRIPLICATE FOR CONSIGNOR', 'You, for your records'],
        ], 'If the movement needs an e-way bill, the challan details go into it. Check with the <a href="/tools/eway-bill-checker">e-way bill checker</a>.') }),
    ],
    faqs: [
      { q: 'What is a delivery challan under GST?', a: 'A document that goes with goods moving without a sale: job work, supply on approval, stock transfers, repairs and similar. Rule 55 of the CGST Rules lists what it must contain.' },
      { q: 'Is an e-way bill needed with a delivery challan?', a: 'If the value is above the e-way bill limit, yes. Goods sent inter-state for job work need one whatever the value. Use the <a href="/tools/eway-bill-checker">e-way bill checker</a>.' },
      { q: 'Does a delivery challan include GST?', a: 'It shows the taxable value, and the tax where goods move to a consignee as a supply. For job work and transfers in the same state, no tax is charged on the challan itself.' },
      { q: 'How many copies of a delivery challan do I need?', a: 'Three: original for the consignee, duplicate for the transporter, triplicate for you.' },
    ],
    related: [['E-way bill checker', '/tools/eway-bill-checker'], ['Purchase order generator', '/tools/purchase-order-generator'], ['GST invoice generator', '/tools/gst-invoice-generator'], ['Inventory module', '/modules/inventory']],
  },

  /* ------------------------------------------------------------------ Purchase order */
  {
    slug: 'purchase-order-generator', cat: 'stock', icon: 'package', short: 'Purchase order generator',
    title: 'Purchase Order Generator: Free PO Format PDF | Qelvix',
    description: 'Create a purchase order for your supplier with items, GST, delivery date and terms. Download as PDF or share on WhatsApp. Free, no signup needed.',
    eyebrow: 'Free purchase order maker', h1Lead: 'Purchase order generator.', h1Accent: 'Order stock in writing, every time.',
    lede: 'Tell your supplier exactly what you want, at what price and by when. The GST, totals and amount in words are worked out for you.',
    card: 'Send suppliers a clear purchase order with GST, delivery date and terms.',
    widget: () => docMaker({ doc: 'po', what: 'purchase order', cols: ['desc', 'hsn', 'qty', 'rate', 'disc', 'gst'], gstToggle: true, fromTitle: 'Your business (buyer)', toTitle: 'Supplier (vendor)',
      metaTitle: 'Order details', meta: `${field('no', 'PO no.', { type: 'text', value: 'PO-001' })}
            ${field('date', 'PO date', { type: 'date', today: 0 })}
            ${field('delivery', 'Deliver by', { type: 'date', today: 7 })}`,
      notesLabel: 'Terms', notes: 'Deliver to the address above.\nPayment within 30 days of the bill.\nPlease quote this PO number on your invoice.',
      nudge: { icon: 'package', title: 'Order before you run out.', text: 'Qelvix warns you when stock runs low and keeps purchase orders, vendors and stock in one place.' } }),
    promo: { title: 'Purchase orders that update your stock.', tool: ['POs typed one by one', 'Stock checked by walking the shelves', 'Supplier bills matched by hand'], qelvix: ['Purchase orders and vendors in one place', 'Low-stock alerts tell you what to order', 'Stock updated as goods come in', 'Bills post to your accounts'], link: ['Purchasing module', '/modules/purchasing'] },
    sections: (b) => [
      b.section({ id: 'flow', eyebrow: 'Procure to pay', title: 'Where a purchase order fits', center: true,
        inner: b.timeline([
          { title: 'Purchase order', text: 'You send the supplier the items, quantities, prices and delivery date.' },
          { title: 'Goods received', text: 'Check what arrived against the PO: quantity, condition, price.' },
          { title: 'Supplier invoice', text: 'Match the supplier\'s bill to the PO and the goods received before you pay.' },
          { title: 'Payment', text: 'Pay what was ordered and received, and nothing else.' },
        ]).replace('class="timeline"', 'class="timeline timeline-row"') }),
      b.section({ id: 'vs', alt: true, eyebrow: 'PO or invoice', title: 'Purchase order vs invoice', center: true,
        inner: table(['', 'Purchase order', 'Invoice'], [
          ['Sent by', 'The buyer', 'The seller'], ['When', 'Before the goods are supplied', 'At or after supply'],
          ['What it does', 'Places and confirms the order', 'Asks for payment and charges GST'], ['GST effect', 'None', 'Tax is due; the buyer claims input tax credit on it'],
        ]) }),
      b.section({ id: 'tips', eyebrow: 'Fewer supplier disputes', title: 'What to always put on a PO', inner: checklist([
        'A PO number the supplier must quote on their bill', 'Exact item names, part numbers or HSN codes', 'Agreed rate and discount for each line', 'GST rate, so the bill can be checked',
        'Delivery date and delivery address', 'Payment terms (for example, 30 days from the bill)', 'Who to contact about the order', 'What happens to short or damaged supply',
      ]) }),
    ],
    faqs: [
      { q: 'What is a purchase order?', a: 'A document a buyer sends a supplier to order goods or services, with the items, quantities, prices, delivery date and terms. Once the supplier accepts it, it is the agreed order.' },
      { q: 'Is a purchase order required under GST?', a: 'No. GST needs a tax invoice from the supplier, not a PO. A PO is good business practice because it lets you check the bill before you pay.' },
      { q: 'Should a purchase order show GST?', a: 'Showing the GST rate helps you check the supplier\'s invoice. Switch GST off if you agree prices including tax.' },
      { q: 'What is three-way matching?', a: 'Checking the purchase order, the goods received and the supplier invoice against each other before paying, so you only pay for what you ordered and received.' },
    ],
    related: [['Reorder point calculator', '/tools/reorder-point-calculator'], ['Delivery challan maker', '/tools/delivery-challan-generator'], ['Purchasing module', '/modules/purchasing'], ['Inventory management software', '/inventory-management-software']],
  },

  /* ------------------------------------------------------------------ E-way bill checker */
  {
    slug: 'eway-bill-checker', cat: 'billing', icon: 'truck', short: 'E-way bill checker',
    title: 'E-Way Bill Checker: Do I Need an E-Way Bill? | Qelvix',
    description: 'Answer a few questions to find out if your shipment needs an e-way bill, why, and how long it is valid. Limits, exemptions and Part B rules in one place.',
    eyebrow: 'Free e-way bill checker', h1Lead: 'Do I need an e-way bill?', h1Accent: 'Check before the goods move.',
    lede: 'Enter the consignment value and how the goods are moving. The checker tells you if an e-way bill is needed, the reason, and how long it is valid.',
    card: 'Find out if a shipment needs an e-way bill, and how long it is valid.',
    widget: () => calc('eway-bill-checker', {
      resultTitle: 'Answer',
      inputs: `${field('value', 'Consignment value including GST', { prefix: '₹', value: 65000, wide: true, hint: 'Add up every invoice or challan in the vehicle for the same consignee.' })}
          ${choice('move', 'Movement', [['inter', 'To another state'], ['intra', 'Within my state']], 'inter')}
          ${field('state_limit', 'Your state\'s intra-state limit', { prefix: '₹', value: 50000, panel: 'intra', hidden: true, hint: '₹50,000 in most states. Some, such as Maharashtra, Delhi and Tamil Nadu, use ₹1,00,000. Check your state\'s notification.' })}
          ${select('special', 'Type of movement', [['none', 'Normal sale or transfer'], ['job', 'Inter-state: goods sent to a job worker'], ['handicraft', 'Inter-state: handicraft goods (unregistered seller)']], { wide: true })}
          ${select('exempt', 'Are the goods or the transport exempt?', [['no', 'No'], ['yes', 'Yes: non-motorised transport, exempt or non-GST goods (Rule 138(14))']], { wide: true })}
          ${field('distance', 'Distance to deliver', { suffix: 'km', value: 120 })}`,
      result: `<div class="verdict-box" data-out="verdict"></div>
            <p class="calc-text" data-out="reason"></p>
            <p class="calc-text calc-muted" data-out="partb"></p>
            <p class="calc-text calc-muted" data-out="validity"></p>`,
      nudge: { icon: 'truck', title: 'Make the bill and the e-way bill together.', text: 'Qelvix GST invoicing supports e-invoice (IRN) and e-way bills, so the details are not typed twice.' },
    }),
    promo: { title: 'E-way bills from the invoice, not from scratch.', tool: ['Check the rules for each shipment', 'Retype invoice details on the portal', 'Track validity yourself'], qelvix: ['GST invoices with e-way bill support', 'E-invoice (IRN) support', 'Customers, items and HSN codes saved once', 'Bills and accounts in one system'], link: ['GST billing software', '/gst-billing-software'] },
    sections: (b) => [
      b.section({ id: 'limits', eyebrow: 'The rules', title: 'When an e-way bill is required', center: true,
        inner: table(['Movement', 'E-way bill needed when', 'Who generates it'], [
          ['Inter-state sale or transfer', 'Consignment value is above ₹50,000', 'The supplier, the buyer or the transporter'],
          ['Intra-state movement', 'Value is above your state\'s limit (₹50,000 in most states)', 'The supplier, the buyer or the transporter'],
          ['Inter-state, to a job worker', 'Always, whatever the value', 'The principal or the registered job worker'],
          ['Inter-state handicraft goods by an unregistered seller', 'Always, whatever the value', 'The seller'],
        ], 'Value means the value on the invoice, bill of supply or challan, including GST, and excluding exempt goods on a mixed invoice.') }),
      b.section({ id: 'exempt', alt: true, eyebrow: 'Exemptions', title: 'Common cases where no e-way bill is needed', inner: checklist([
        'Goods carried by non-motorised transport, such as a handcart', 'Goods exempt from GST, and goods listed in the annexure to Rule 138(14)', 'Alcohol for human consumption, petrol, diesel, crude, natural gas and ATF',
        'Empty cargo containers', 'Goods moved from a port, airport or customs station under customs control', 'Movement up to 20 km to a weighbridge and back, with a delivery challan',
      ]) }),
      b.section({ id: 'validity', eyebrow: 'Validity and Part B', title: 'How long an e-way bill lasts', center: true,
        inner: `${table(['Cargo', 'Validity'], [['Normal cargo', '1 day for every 200 km or part of it'], ['Over-dimensional cargo', '1 day for every 20 km or part of it']], 'A day ends at midnight of the next day after generation. The validity can be extended before it ends if the goods are delayed.')}
        <div class="answer answer-wide reveal"><p class="answer-title">Part A and Part B</p><p>Part A holds the invoice, buyer, seller, HSN and value. Part B holds the vehicle number. When goods move within one state and the distance from your place of business to the transporter is up to 50 km, Part B can be left out.</p></div>` }),
    ],
    faqs: [
      { q: 'What is the e-way bill limit?', a: '₹50,000 for inter-state movement, counted on the consignment value including GST. For movement within a state, each state sets its limit: ₹50,000 in most, higher in a few such as Maharashtra, Delhi and Tamil Nadu.' },
      { q: 'Do I need an e-way bill below ₹50,000?', a: 'Usually not, but you do for inter-state job work and for inter-state handicraft goods sent by an unregistered seller, whatever the value. You can always generate one voluntarily.' },
      { q: 'How long is an e-way bill valid?', a: 'One day for every 200 km for normal cargo, and one day for every 20 km for over-dimensional cargo.' },
      { q: 'Is this checker legal advice?', a: 'No. It applies the general rules in Rule 138 of the CGST Rules. State notifications change, so confirm unusual cases with your tax adviser.' },
    ],
    related: [['Delivery challan maker', '/tools/delivery-challan-generator'], ['GST invoice generator', '/tools/gst-invoice-generator'], ['GST calculator', '/tools/gst-calculator'], ['GST billing software', '/gst-billing-software']],
  },

  /* ------------------------------------------------------------------ Salary slip */
  {
    slug: 'salary-slip-generator', cat: 'payroll', icon: 'users', short: 'Salary slip generator',
    title: 'Salary Slip Generator with PF & ESI: Free PDF | Qelvix',
    description: 'Make a salary slip with earnings, PF, ESI, professional tax and net pay in words. Download as PDF or share on WhatsApp. Free payslip maker, no signup.',
    eyebrow: 'Free payslip maker', h1Lead: 'Salary slip generator.', h1Accent: 'PF and ESI worked out for you.',
    lede: 'Enter the employee and the month\'s earnings. EPF and ESI deductions are calculated on the current ceilings, and net pay is written in words.',
    card: 'Make a monthly payslip with PF, ESI, professional tax and net pay in words.',
    widget: () => docMaker({ doc: 'slip', what: 'salary slip', to: false, fromGstin: false, state: false, fromTitle: 'Employer',
      metaTitle: 'Employee and month', meta: `${field('month', 'Pay month', { type: 'month' })}
            ${field('emp_name', 'Employee name', { type: 'text' })}
            ${field('emp_id', 'Employee ID', { type: 'text' })}
            ${field('designation', 'Designation', { type: 'text' })}
            ${field('doj', 'Date of joining', { type: 'date' })}
            ${field('paid_days', 'Paid days', { value: 30, min: 0 })}
            ${field('uan', 'UAN (PF)', { type: 'text' })}
            ${field('esic', 'ESI IP number', { type: 'text' })}
            ${field('pan', 'PAN', { type: 'text', attrs: 'maxlength="10"' })}
            ${field('bank_ac', 'Bank account', { type: 'text', placeholder: 'Last 4 digits' })}
            ${field('to_phone', 'Employee phone (for WhatsApp)', { type: 'tel' })}`,
      body: `<div class="doc-group doc-items-group">
            <p class="doc-group-title">Earnings this month</p>
            <p class="tf-hint">The first line is used as basic + DA for PF.</p>
            <div class="doc-items" data-earn>
              <div class="earn-row"><label><span class="ir-label">Earning</span><input name="label" type="text" value="Basic + DA"></label><label><span class="ir-label">Amount (₹)</span><input name="amount" type="number" inputmode="decimal" step="any" min="0" value="15000"></label><button type="button" class="row-del" data-del aria-label="Remove this line"><svg class="icon" aria-hidden="true" focusable="false"><use href="#i-close"/></svg></button></div>
              <div class="earn-row"><label><span class="ir-label">Earning</span><input name="label" type="text" value="HRA"></label><label><span class="ir-label">Amount (₹)</span><input name="amount" type="number" inputmode="decimal" step="any" min="0" value="3000"></label><button type="button" class="row-del" data-del aria-label="Remove this line"><svg class="icon" aria-hidden="true" focusable="false"><use href="#i-close"/></svg></button></div>
            </div>
            <template data-earn-row><div class="earn-row"><label><span class="ir-label">Earning</span><input name="label" type="text"></label><label><span class="ir-label">Amount (₹)</span><input name="amount" type="number" inputmode="decimal" step="any" min="0"></label><button type="button" class="row-del" data-del aria-label="Remove this line"><svg class="icon" aria-hidden="true" focusable="false"><use href="#i-close"/></svg></button></div></template>
            <button class="pill pill-outline pill-sm" type="button" data-add="earn"><svg class="icon" aria-hidden="true" focusable="false"><use href="#i-plus"/></svg>Add earning</button>
          </div>
          <details class="doc-group" open>
            <summary>Deductions<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-chevron"/></svg></summary>
            <div class="doc-fields">
            ${check('pf_on', 'Deduct EPF (12% of basic + DA)', { checked: true, wide: true })}
            ${check('pf_full', 'PF on full basic, above the wage ceiling', { wide: true })}
            ${field('pf_ceiling', 'EPF wage ceiling', { prefix: '₹', value: 25000, hint: 'Raised from ₹15,000 to ₹25,000 on 17 September 2026.' })}
            ${check('esi_on', 'Deduct ESI (0.75% if gross is ₹21,000 or less)', { checked: true, wide: true })}
            ${field('pt', 'Professional tax', { prefix: '₹', value: 200 })}
            ${field('tds', 'Income tax (TDS)', { prefix: '₹' })}
            ${field('advance', 'Advance or loan recovery', { prefix: '₹' })}
            ${field('other_ded', 'Other deductions', { prefix: '₹' })}
            </div>
          </details>`,
      nudge: { icon: 'users', title: 'Make every payslip in one go.', text: 'Qelvix payroll runs attendance, PF and ESI for the whole team and makes the payslips, with a staff portal where employees see their own.' } }),
    promo: { title: 'Payroll for the whole team, not one slip at a time.', tool: ['One payslip at a time', 'Attendance counted from a register', 'PF and ESI worked out by hand'], qelvix: ['Attendance feeds payroll automatically', 'PF and ESI handled in every run', 'Payslips for everyone in one go', 'Staff see their own slips in the employee portal'], link: ['Payroll and HR module', '/modules/payroll'] },
    sections: (b) => [
      b.section({ id: 'components', eyebrow: 'Reading a payslip', title: 'What goes on a salary slip', center: true,
        inner: table(['Part', 'What it is', 'Notes'], [
          ['Basic + DA', 'The fixed core of pay', 'PF is worked out on this. Under the labour codes, wages for PF and gratuity should be at least half of total pay.'],
          ['HRA and allowances', 'House rent, conveyance, special allowance and others', 'Part of gross pay, and counted for ESI'],
          ['Overtime and incentives', 'Variable pay for the month', 'Part of gross pay'],
          ['EPF (employee)', '12% of basic + DA', 'On wages up to ₹25,000 unless both agree to more'],
          ['ESI (employee)', '0.75% of gross pay', 'Only when gross pay is ₹21,000 a month or less'],
          ['Professional tax', 'A state tax on employment', 'Amount and frequency depend on the state'],
          ['TDS', 'Income tax deducted at source', 'Based on the employee\'s projected annual income and chosen tax regime'],
        ]) }),
      b.section({ id: 'employer', alt: true, eyebrow: 'Not on the deduction side', title: 'What the employer pays on top', inner: b.tiles([
        { title: 'EPF and EPS', text: 'The employer also pays 12% of PF wages: 8.33% to the pension scheme (on wages up to the ceiling) and the rest to EPF.', points: ['Not deducted from the employee', 'Shown on the slip as information'] },
        { title: 'ESI', text: 'The employer pays 3.25% of gross wages for employees covered by ESI.', points: ['Covered when gross is ₹21,000 or less', 'Paid with the employee share'] },
        { title: 'EDLI and admin', text: 'Insurance and administration charges of about 0.5% each on PF wages.', points: ['Part of cost to company', 'See the <a href="/tools/pf-esi-calculator">PF and ESI calculator</a>'] },
      ]) }),
      b.section({ id: 'why', eyebrow: 'Why issue one', title: 'Why every employee should get a payslip', inner: checklist([
        'Labour law expects employers to give a wage slip with each payment', 'Employees need it for loans, rent agreements and visas', 'It proves PF and ESI were deducted and paid', 'It settles questions about leave and deductions before they become disputes',
      ]) }),
    ],
    faqs: [
      { q: 'How is PF calculated on a salary slip?', a: 'Employee PF is 12% of basic + DA. If basic + DA is above the ₹25,000 ceiling, PF is usually limited to 12% of ₹25,000 (₹3,000), unless employer and employee agree to contribute on the full amount.' },
      { q: 'When is ESI deducted from salary?', a: 'When the employee\'s gross pay is ₹21,000 a month or less. The employee pays 0.75% and the employer 3.25% of gross wages.' },
      { q: 'Did the PF wage ceiling change in 2026?', a: 'Yes. The EPF wage ceiling went up from ₹15,000 to ₹25,000 a month from 17 September 2026. This maker uses ₹25,000 by default and lets you change it.' },
      { q: 'Is the salary slip valid without a signature?', a: 'A computer-made slip is widely accepted. Some banks and landlords ask for a signed or stamped copy, so print it and sign if needed.' },
      { q: 'Can I make payslips for all my staff at once?', a: 'This free tool makes one slip at a time. <a href="/modules/payroll">Qelvix payroll</a> runs the whole team with attendance, PF and ESI, and makes every payslip in one go.' },
    ],
    related: [['PF and ESI calculator', '/tools/pf-esi-calculator'], ['ERP time savings calculator', '/tools/erp-savings-calculator'], ['Payroll and HR module', '/modules/payroll'], ['Employee portal', '/modules/employeeportal']],
  },

  /* ------------------------------------------------------------------ PF and ESI calculator */
  {
    slug: 'pf-esi-calculator', cat: 'payroll', icon: 'landmark', short: 'PF and ESI calculator',
    title: 'PF & ESI Calculator for Employers (2026 Rates) | Qelvix',
    description: 'Work out employee and employer EPF, EPS, EDLI, admin charges and ESI, and the total cost to company. Uses the new ₹25,000 EPF ceiling. Free.',
    eyebrow: 'Free PF and ESI calculator', h1Lead: 'PF and ESI calculator', h1Accent: 'for employers.',
    lede: 'See what to deduct from the employee, what you pay on top, and the true monthly cost of a salary. Updated for the ₹25,000 EPF wage ceiling.',
    card: 'Employee and employer PF, EPS, EDLI and ESI, and the cost to company.',
    widget: () => calc('pf-esi-calculator', {
      resultTitle: 'Monthly contributions', wide: true,
      inputs: `${field('pf_wages', 'Basic + DA (PF wages)', { prefix: '₹', value: 18000 })}
          ${field('gross', 'Gross monthly pay', { prefix: '₹', value: 20000, hint: 'Basic + DA + HRA + allowances. Used for ESI.' })}
          ${check('pf_on', 'Employee is covered by EPF', { checked: true, wide: true })}
          ${check('restrict', 'Limit PF to the wage ceiling', { checked: true, wide: true })}
          ${check('esi_on', 'Employer is registered under ESI', { checked: true, wide: true })}
          <details class="calc-more tf-wide"><summary>Rates and ceilings</summary><div class="calc-more-grid">
          ${field('pf_ceiling', 'EPF wage ceiling', { prefix: '₹', value: 25000 })}
          ${field('esi_ceiling', 'ESI wage limit', { prefix: '₹', value: 21000 })}
          ${field('ee_rate', 'Employee EPF', { suffix: '%', value: 12 })}
          ${field('er_rate', 'Employer EPF + EPS', { suffix: '%', value: 12 })}
          ${field('eps_rate', 'EPS (pension)', { suffix: '%', value: 8.33 })}
          ${field('edli_rate', 'EDLI', { suffix: '%', value: 0.5 })}
          ${field('admin_rate', 'EPF admin charge', { suffix: '%', value: 0.5 })}
          ${field('esi_ee', 'ESI employee', { suffix: '%', value: 0.75 })}
          ${field('esi_er', 'ESI employer', { suffix: '%', value: 3.25 })}
          </div></details>`,
      result: `<div class="calc-cols">
              <div><p class="calc-sub">Deducted from employee</p>${line('EPF (employee)', 'ee_epf')}${line('ESI (employee)', 'ee_esi')}${line('Total deduction', 'ee_total', 'calc-line-total')}${line('Take-home before tax', 'take_home')}</div>
              <div><p class="calc-sub">Paid by you on top</p>${line('EPF (employer)', 'er_epf')}${line('EPS (pension)', 'er_eps')}${line('EDLI', 'er_edli')}${line('Admin charge', 'er_admin')}${line('ESI (employer)', 'er_esi')}${line('Employer cost', 'er_cost', 'calc-line-total')}</div>
            </div>
            ${big('Monthly cost to company', 'ctc')}
            <p class="calc-text calc-muted" data-out="esi_note"></p>`,
      nudge: { icon: 'users', title: 'Run PF and ESI for the whole team.', text: 'Qelvix payroll handles PF and ESI on every payroll run, from attendance to payslips.' },
    }),
    promo: { title: 'Stop working out contributions in a spreadsheet.', tool: ['One employee at a time', 'Rates and ceilings to keep track of', 'Numbers copied into payslips by hand'], qelvix: ['PF and ESI in every payroll run', 'Attendance feeds the pay calculation', 'Payslips for the whole team', 'Staff self-service portal'], link: ['Payroll and HR module', '/modules/payroll'] },
    sections: (b) => [
      b.section({ id: 'rates', eyebrow: 'Rates in December 2026', title: 'EPF and ESI contribution rates', center: true,
        inner: table(['Contribution', 'Employee', 'Employer', 'On'], [
          ['EPF', '12%', '3.67% (plus anything above the EPS share)', 'Basic + DA, up to ₹25,000 by default'],
          ['EPS (pension)', '-', '8.33%', 'Basic + DA up to ₹25,000 (max ₹2,083)'],
          ['EDLI (insurance)', '-', '0.5%', 'Basic + DA up to the ceiling'],
          ['EPF admin charge', '-', '0.5%', 'PF wages'],
          ['ESI', '0.75%', '3.25%', 'Gross pay, if it is ₹21,000 or less'],
        ], 'Rates and ceilings change by notification. Every number is editable in the calculator under "Rates and ceilings".') }),
      b.section({ id: 'change', alt: true, eyebrow: 'What changed', title: 'The EPF wage ceiling went up to ₹25,000', inner: `<div class="reveal">${b.answerBox('New ceiling from 17 September 2026', 'The EPF wage ceiling rose from ₹15,000 to ₹25,000 a month. More employees are now covered by EPF, the maximum mandatory employee share rose from ₹1,800 to ₹3,000, and the employer\'s maximum pension (EPS) share rose from ₹1,250 to about ₹2,083. Check employees earning between ₹15,000 and ₹25,000, who may now need to be enrolled.').replace('class="answer"', 'class="answer answer-wide"')}</div>` }),
      b.section({ id: 'example', eyebrow: 'Worked example', title: 'Basic ₹18,000, gross ₹20,000', center: true,
        inner: table(['Item', 'Amount', 'How'], [
          ['Employee EPF', '₹2,160', '12% of ₹18,000'], ['Employee ESI', '₹150', '0.75% of ₹20,000'],
          ['Employer EPS', '₹1,499.40', '8.33% of ₹18,000'], ['Employer EPF', '₹660.60', '12% of ₹18,000 minus EPS'],
          ['EDLI + admin', '₹180', '0.5% + 0.5% of ₹18,000'], ['Employer ESI', '₹650', '3.25% of ₹20,000'],
          ['Cost to company', '₹22,990', '₹20,000 gross + ₹2,990 employer share'],
        ]) }),
      b.section({ id: 'dates', alt: true, eyebrow: 'Deadlines', title: 'When to pay', inner: b.factStrip([
        ['calendar', '15th of next month', 'EPF contributions and the ECR return'], ['calendar', '15th of next month', 'ESI contributions'], ['bell', 'Every payroll run', 'Check new joiners against both ceilings'],
      ]) }),
    ],
    faqs: [
      { q: 'What is the employer share of PF?', a: '12% of PF wages: 8.33% goes to the pension scheme (EPS) on wages up to the ceiling, and the rest (3.67% when wages are within the ceiling) to EPF. The employer also pays about 0.5% EDLI and 0.5% admin charges.' },
      { q: 'What is the EPF wage ceiling in 2026?', a: '₹25,000 a month from 17 September 2026, up from ₹15,000. Contributions on wages above the ceiling are optional unless agreed.' },
      { q: 'Who is covered by ESI?', a: 'Employees earning gross pay of ₹21,000 a month or less, in establishments covered by ESI. The employee pays 0.75% and the employer 3.25% of gross wages.' },
      { q: 'Is PF calculated on gross salary?', a: 'No. PF is on basic pay plus dearness allowance (and retaining allowance), not on HRA. Under the labour codes, wages should be at least half of total pay, which can raise the PF base.' },
    ],
    related: [['Salary slip generator', '/tools/salary-slip-generator'], ['ERP time savings calculator', '/tools/erp-savings-calculator'], ['Payroll and HR module', '/modules/payroll']],
  },

  /* ------------------------------------------------------------------ Profit margin */
  {
    slug: 'profit-margin-calculator', cat: 'profit', icon: 'star', short: 'Profit margin calculator',
    title: 'Profit Margin & Markup Calculator (GST-Aware) | Qelvix',
    description: 'Work out profit, margin and markup from cost and selling price, or find the price for a target margin. Handles prices that include GST. Free tool.',
    eyebrow: 'Free margin calculator', h1Lead: 'Profit margin and markup', h1Accent: 'calculator.',
    lede: 'Find your real margin, even when your selling price includes GST, or work backwards from the margin you want to the price you should charge.',
    card: 'Margin and markup from cost and price, or the price for a target margin.',
    widget: () => calc('profit-margin-calculator', {
      resultTitle: 'Your numbers',
      inputs: `${choice('mode', 'I want to', [['margin', 'Find my margin'], ['price', 'Find my price']], 'margin')}
          <div class="calc-panel" data-mode-panel="margin">
          ${field('cost', 'Cost price (without GST)', { prefix: '₹', value: 800 })}
          ${field('price', 'Selling price', { prefix: '₹', value: 1180 })}
          ${check('incl', 'My selling price includes GST', { checked: true, wide: true })}
          </div>
          <div class="calc-panel" data-mode-panel="price" hidden>
          ${field('cost2', 'Cost price (without GST)', { prefix: '₹', value: 800 })}
          ${field('target', 'Margin you want', { suffix: '%', value: 25, max: 99 })}
          </div>
          ${select('gst', 'GST rate on the sale', [[0, '0%'], [3, '3%'], [5, '5%'], [18, '18%'], [40, '40%']], { value: 18 })}`,
      result: `<div class="calc-panel" data-mode-panel="margin">${big('Profit margin', 'margin')}${line('Profit per unit', 'profit')}${line('Markup on cost', 'markup')}${line('Selling price without GST', 'price_net')}</div>
            <div class="calc-panel" data-mode-panel="price" hidden>${big('Price before GST', 'price_ex')}${line('Price with GST', 'price_inc')}${line('Profit per unit', 'profit2')}${line('Markup on cost', 'markup2')}</div>`,
      nudge: { icon: 'star', title: 'See margins on every sale, not one.', text: 'Qelvix keeps stock, billing and accounts together, so reports show what you really sell and earn.' },
    }),
    promo: { title: 'Know your margins without a calculator.', tool: ['One product at a time', 'Cost prices from memory', 'GST taken out by hand'], qelvix: ['Purchase costs recorded with stock', 'Sales billed with GST from the item master', 'Reports on sales and stock', 'Accounts that post themselves'], link: ['Reports module', '/modules/reports'] },
    sections: (b) => [
      b.section({ id: 'formulas', eyebrow: 'Formulas', title: 'Margin and markup, the right way round', center: true,
        inner: formulas([
          ['Profit', 'Profit = Selling price − Cost', 'Use prices without GST. GST is collected for the government, not earned.'],
          ['Margin', 'Margin % = Profit ÷ Selling price × 100', 'The share of the selling price you keep. ₹200 profit on a ₹1,000 sale is a 20% margin.'],
          ['Markup', 'Markup % = Profit ÷ Cost × 100', 'How much you add on top of cost. ₹200 on a ₹800 cost is a 25% markup.'],
          ['Price for a margin', 'Price = Cost ÷ (1 − Margin %)', 'For a 25% margin on ₹800 cost: 800 ÷ 0.75 = ₹1,066.67.'],
        ]) }),
      b.section({ id: 'convert', alt: true, eyebrow: 'Quick reference', title: 'Markup to margin', center: true,
        inner: table(['Markup on cost', 'Margin on price'], [['10%', '9.1%'], ['20%', '16.7%'], ['25%', '20%'], ['33.3%', '25%'], ['50%', '33.3%'], ['100%', '50%']], 'A 50% markup is a 33% margin, not 50%. Mixing the two is the most common pricing mistake.') }),
      b.section({ id: 'mistakes', eyebrow: 'Pricing mistakes', title: 'Where margins quietly disappear', inner: b.zigzag([
        { title: 'Counting GST as income', text: 'If your price includes GST, part of every sale is tax. Tick "includes GST" in the calculator to see the margin you really keep.', points: ['Take GST out first', 'Then compare with cost'] },
        { title: 'Using old cost prices', text: 'Supplier prices change. A margin worked out on last year\'s cost can be half what you think.', points: ['Update cost with every purchase', 'Recheck prices after a supplier increase'] },
        { title: 'Forgetting discounts', text: 'A 10% discount on a 20% margin item halves your profit, not a tenth of it.', points: ['Work margin after discount', 'Set a floor price for staff'] },
      ]) }),
    ],
    faqs: [
      { q: 'What is the difference between margin and markup?', a: 'Margin is profit as a share of the selling price. Markup is profit as a share of the cost. The same ₹200 profit on an ₹800 cost and ₹1,000 price is a 20% margin and a 25% markup.' },
      { q: 'Should I include GST when calculating margin?', a: 'No. Take GST out of the selling price first. GST is collected for the government, and you claim credit for GST on your purchases, so neither is part of your profit.' },
      { q: 'How do I find a selling price for a target margin?', a: 'Divide the cost by (1 minus the margin as a decimal). For a 30% margin on ₹700: 700 ÷ 0.7 = ₹1,000 before GST. Choose "Find my price" above.' },
    ],
    related: [['Break-even calculator', '/tools/break-even-calculator'], ['GST calculator', '/tools/gst-calculator'], ['Food cost calculator', '/tools/food-cost-calculator'], ['Reports module', '/modules/reports']],
  },

  /* ------------------------------------------------------------------ Break-even */
  {
    slug: 'break-even-calculator', cat: 'profit', icon: 'landmark', short: 'Break-even calculator',
    title: 'Break-Even Calculator for Small Business in India | Qelvix',
    description: 'Find how many sales, jobs or customers you need each month and each day to cover rent, salaries and loan EMIs. Free break-even calculator in rupees.',
    eyebrow: 'Free break-even calculator', h1Lead: 'Break-even calculator', h1Accent: 'for small businesses.',
    lede: 'Add your monthly fixed costs, your average price per sale or job and what each one costs you. See how many you need a month, and a day, to stop losing money.',
    card: 'How many sales or jobs a month and a day you need to cover your costs.',
    widget: () => calc('break-even-calculator', {
      resultTitle: 'You break even at',
      inputs: `<p class="calc-sub tf-wide">Monthly fixed costs</p>
          ${field('rent', 'Rent', { prefix: '₹', value: 40000 })}
          ${field('salaries', 'Salaries', { prefix: '₹', value: 120000 })}
          ${field('emi', 'Loan EMIs', { prefix: '₹', value: 25000 })}
          ${field('other', 'Electricity, software, other', { prefix: '₹', value: 15000 })}
          <p class="calc-sub tf-wide">Per sale or job</p>
          ${field('price', 'Average price (without GST)', { prefix: '₹', value: 2500 })}
          ${field('variable', 'Cost of each (parts, material, commission)', { prefix: '₹', value: 1100 })}
          ${field('days', 'Working days a month', { value: 26 })}`,
      result: `${big('Sales or jobs a month', 'units')}
            ${line('Per working day', 'per_day')}
            ${line('Monthly revenue needed', 'revenue')}
            ${line('Total fixed costs', 'fixed')}
            ${line('Each sale contributes', 'contribution')}`,
      nudge: { icon: 'grid', title: 'Track it against real sales every day.', text: 'Qelvix reports show jobs, sales and collections by day, so you know where you stand before the month ends.' },
    }),
    promo: { title: 'See your break-even day coming.', tool: ['Estimate once a year', 'Average price is a guess', 'No link to daily sales'], qelvix: ['Daily sales and jobs in reports', 'Real average bill value', 'Expenses and accounts in one system', 'Owners see every branch'], link: ['Reports module', '/modules/reports'] },
    sections: (b) => [
      b.section({ id: 'formula', eyebrow: 'Formula', title: 'How break-even is worked out', center: true,
        inner: formulas([
          ['Contribution per sale', 'Price − Variable cost', 'What each sale leaves after its own costs, to pay for rent and salaries.'],
          ['Break-even sales', 'Fixed costs ÷ Contribution per sale', 'The number of sales that covers every fixed cost for the month.'],
          ['Break-even revenue', 'Break-even sales × Price', 'The monthly turnover you need before you make any profit.'],
        ]) }),
      b.section({ id: 'example', alt: true, eyebrow: 'Example', title: 'A two-bay garage', center: true,
        inner: table(['', 'Amount'], [
          ['Fixed costs (rent, 4 staff, EMI, power)', '₹2,00,000 a month'], ['Average job value', '₹2,500'], ['Parts and consumables per job', '₹1,100'],
          ['Contribution per job', '₹1,400'], ['Break-even', '143 jobs a month, about 6 a day over 26 days'],
        ], 'Every job after the 143rd adds ₹1,400 to profit. Raising the average job by ₹200 drops break-even to about 125 jobs.') }),
      b.section({ id: 'lower', eyebrow: 'Lower your break-even', title: 'Four levers', inner: b.tiles([
        { title: 'Raise the average bill', text: 'Recommend the next service, sell a package, or add a consumable.', points: ['Service reminders bring repeat visits'] },
        { title: 'Cut the cost per job', text: 'Buy parts in better quantities and stop waste and pilferage.', points: ['Stock records that match the shelf'] },
        { title: 'Fill the slow days', text: 'Break-even is a daily target. Offers on slow days spread the load.', points: ['Track jobs by day'] },
        { title: 'Make fixed costs work harder', text: 'More jobs per technician per day lowers the fixed cost on each job.', points: ['See work by staff member'] },
      ]) }),
    ],
    faqs: [
      { q: 'What is a break-even point?', a: 'The level of sales where income equals all costs, so you make neither profit nor loss. Above it, every sale adds its contribution to profit.' },
      { q: 'What counts as a fixed cost?', a: 'Costs you pay whatever you sell: rent, salaries, loan EMIs, software and most electricity. Costs that rise with each sale, like parts, material and commission, are variable.' },
      { q: 'Should I use prices with or without GST?', a: 'Without GST. The GST you collect is paid to the government and is not income.' },
    ],
    related: [['Profit margin calculator', '/tools/profit-margin-calculator'], ['ERP time savings calculator', '/tools/erp-savings-calculator'], ['Reports module', '/modules/reports']],
  },

  /* ------------------------------------------------------------------ Reorder point */
  {
    slug: 'reorder-point-calculator', cat: 'stock', icon: 'package', short: 'Reorder point calculator',
    title: 'Reorder Point, Safety Stock & EOQ Calculator | Qelvix',
    description: 'Find when to reorder, how much safety stock to keep and the best order quantity (EOQ) for each item. Free inventory calculator, no signup needed.',
    eyebrow: 'Free inventory calculator', h1Lead: 'Reorder point calculator:', h1Accent: 'know when to order, and how much.',
    lede: 'Enter how fast an item sells and how long your supplier takes. Get the stock level to reorder at, the safety stock to keep and the order size that costs least.',
    card: 'Reorder point, safety stock and economic order quantity for any item.',
    widget: () => calc('reorder-point-calculator', {
      resultTitle: 'For this item',
      inputs: `${field('avg_use', 'Average sold or used per day', { value: 12 })}
          ${field('max_use', 'Most sold in a busy day', { value: 18 })}
          ${field('lead', 'Supplier lead time (days)', { value: 5 })}
          ${field('max_lead', 'Longest lead time (days)', { value: 8 })}
          <details class="calc-more tf-wide" open><summary>For the best order quantity (EOQ)</summary><div class="calc-more-grid">
          ${field('unit_cost', 'Cost per unit', { prefix: '₹', value: 250 })}
          ${field('order_cost', 'Cost of placing one order', { prefix: '₹', value: 500, hint: 'Transport, handling and admin time.' })}
          ${field('hold_pct', 'Yearly holding cost', { suffix: '% of cost', value: 20 })}
          ${field('days', 'Days you sell in a year', { value: 365 })}
          </div></details>`,
      result: `${big('Reorder when stock falls to', 'rop')}
            ${line('Safety stock to keep', 'safety')}
            ${line('Best order quantity (EOQ)', 'eoq')}
            ${line('Orders a year', 'orders')}
            ${line('Most stock you should hold', 'max_stock')}`,
      nudge: { icon: 'bell', title: 'Let the system watch the reorder level.', text: 'Qelvix inventory sends low-stock alerts, so you order on time without counting shelves.' },
    }),
    promo: { title: 'Low-stock alerts instead of shelf counts.', tool: ['Work out reorder levels item by item', 'Count stock to see where you are', 'Remember to check every week'], qelvix: ['Stock updated with every bill and purchase', 'Low-stock alerts', 'Purchase orders to vendors', 'Parts and warranties tracked'], link: ['Inventory management software', '/inventory-management-software'] },
    sections: (b) => [
      b.section({ id: 'formulas', eyebrow: 'Formulas', title: 'The three numbers behind good stock control', center: true,
        inner: formulas([
          ['Safety stock', '(Max daily use × Max lead time) − (Avg daily use × Avg lead time)', 'Covers a busy spell or a late supplier.'],
          ['Reorder point', '(Avg daily use × Lead time) + Safety stock', 'Place the order when stock reaches this level.'],
          ['Economic order quantity', '√(2 × Annual demand × Order cost ÷ Holding cost per unit)', 'The order size where ordering and holding costs are lowest together.'],
        ]) }),
      b.section({ id: 'example', alt: true, eyebrow: 'Example', title: 'Engine oil in a service centre', center: true,
        inner: table(['', 'Value'], [
          ['Average use', '12 litres a day'], ['Busy day', '18 litres'], ['Lead time', '5 days, up to 8'],
          ['Safety stock', '18 × 8 − 12 × 5 = 84 litres'], ['Reorder point', '12 × 5 + 84 = 144 litres'],
        ]) }),
      b.section({ id: 'tips', eyebrow: 'Make it work', title: 'Put reorder points to use', inner: checklist([
        'Start with the 20% of items that make most of your sales', 'Review reorder points each quarter, and before your busy season', 'Use real sales data, not guesses, for daily use',
        'Write the reorder level on the shelf or in your system', 'Track supplier lead times; a slow supplier needs more safety stock', 'Slow movers may not need safety stock at all',
      ]) }),
    ],
    faqs: [
      { q: 'What is a reorder point?', a: 'The stock level at which you place a new order, so the new stock arrives before you run out. It is daily use times lead time, plus safety stock.' },
      { q: 'How much safety stock should I keep?', a: 'A simple rule is the difference between your worst case (busiest day times longest lead time) and your normal case (average use times average lead time).' },
      { q: 'What is EOQ?', a: 'Economic order quantity: the order size that keeps the total of ordering costs and holding costs lowest. Big orders cost more to hold; small orders cost more to place.' },
    ],
    related: [['Purchase order generator', '/tools/purchase-order-generator'], ['Profit margin calculator', '/tools/profit-margin-calculator'], ['Inventory module', '/modules/inventory'], ['Inventory management software', '/inventory-management-software']],
  },

  /* ------------------------------------------------------------------ Food cost */
  {
    slug: 'food-cost-calculator', cat: 'industry', icon: 'utensils', short: 'Food cost calculator',
    title: 'Restaurant Food Cost Calculator & Menu Pricing | Qelvix',
    description: 'Cost a recipe from its ingredients, see the cost per plate and food cost %, and get a menu price for your target. Includes 5% restaurant GST. Free tool.',
    eyebrow: 'Free restaurant tool', h1Lead: 'Food cost calculator', h1Accent: 'and menu price finder.',
    lede: 'List the ingredients in a batch, the portions it makes and your target food cost. Get the cost per plate and the menu price that hits your target.',
    card: 'Cost a dish from its ingredients and set the menu price for your target.',
    widget: () => {
      const row = (n = '', q = '', p = '') => `<div class="calc-row"><label><span class="ir-label">Ingredient</span><input name="ing" type="text" value="${n}" autocomplete="off"></label><label><span class="ir-label">Qty used</span><input name="qty" type="number" inputmode="decimal" step="any" min="0" value="${q}"></label><label><span class="ir-label">Price per unit (₹)</span><input name="price" type="number" inputmode="decimal" step="any" min="0" value="${p}"></label><span class="calc-row-cost" data-row-cost>₹0.00</span><button type="button" class="row-del" data-del-row aria-label="Remove ingredient"><svg class="icon" aria-hidden="true" focusable="false"><use href="#i-close"/></svg></button></div>`;
      return calc('food-cost-calculator', {
        resultTitle: 'Per plate', wide: true,
        inputs: `<div class="tf tf-wide"><p class="tf-label">Ingredients for one batch</p><div class="calc-rows" data-rows>${row('Chicken (kg)', 1, 240)}${row('Onion (kg)', 0.5, 40)}${row('Oil (litre)', 0.15, 160)}${row('Spices and masala', 1, 35)}${row('Rice (kg)', 1, 90)}</div>
          <template>${row()}</template>
          <button class="pill pill-outline pill-sm" type="button" data-add-row><svg class="icon" aria-hidden="true" focusable="false"><use href="#i-plus"/></svg>Add ingredient</button></div>
          ${field('portions', 'Plates this batch makes', { value: 6 })}
          ${field('target', 'Target food cost', { suffix: '%', value: 30 })}
          ${field('menu_price', 'Current menu price (optional)', { prefix: '₹' })}
          ${select('gst', 'GST on the bill', [[5, '5% (most restaurants)'], [18, '18% (hotels with room tariff above ₹7,500)'], [0, 'Not registered']], { value: 5 })}`,
        result: `${big('Cost per plate', 'per')}
            ${line('Batch cost', 'batch')}
            ${line('Price for target food cost', 'price')}
            ${line('Rounded menu price', 'price_round')}
            ${line('Customer pays with GST', 'price_gst')}
            <p class="calc-text calc-muted" data-out="current"></p>`,
        nudge: { icon: 'utensils', title: 'Run the restaurant, not just the recipe sheet.', text: 'Qelvix restaurant software handles orders, billing and staff for one outlet or a chain.' },
      });
    },
    promo: { title: 'From recipe costing to a running restaurant.', tool: ['Cost one dish at a time', 'Prices typed into a billing app', 'Staff and shifts on paper'], qelvix: ['Order management for dine-in and takeaway', 'GST billing', 'Staff management and payroll', 'Every outlet of a chain in one account'], link: ['Restaurant management software', '/restaurant-chain-management-software'] },
    sections: (b) => [
      b.section({ id: 'formula', eyebrow: 'Formula', title: 'Food cost and menu price', center: true,
        inner: formulas([
          ['Cost per plate', 'Batch ingredient cost ÷ Plates', 'Include oil, garnish and spices, not just the main ingredient.'],
          ['Food cost %', 'Cost per plate ÷ Menu price (without GST) × 100', 'The share of the price that goes into ingredients.'],
          ['Menu price', 'Cost per plate ÷ Target food cost %', 'For ₹60 cost at a 30% target: 60 ÷ 0.30 = ₹200.'],
        ]) }),
      b.section({ id: 'steps', alt: true, eyebrow: 'Recipe costing', title: 'Cost a dish in five steps', inner: b.stepList([
        { title: 'Write the standard recipe', text: 'Fix the quantity of every ingredient for one batch, so every cook makes it the same.' },
        { title: 'Use the price you actually pay', text: 'Take the latest purchase price per kg or litre, after any trimming loss.' },
        { title: 'Count every item', text: 'Oil, spices, garnish, packaging for takeaway. Small items add up.' },
        { title: 'Divide by portions', text: 'Use the real number of plates the batch serves, not the ideal.' },
        { title: 'Price, then review monthly', text: 'Set the price for your target and recheck when supplier prices move.' },
      ]) }),
      b.section({ id: 'gst', eyebrow: 'GST on restaurant bills', title: 'Which GST rate applies', center: true,
        inner: table(['Where food is served', 'GST', 'Input tax credit'], [
          ['Standalone restaurants, cafes, cloud kitchens, takeaway', '5%', 'Not available'],
          ['Restaurants in hotels with room tariff above ₹7,500 a night', '18%', 'Available'],
          ['Outdoor catering', '5% or 18%', 'Depends on the option chosen'],
        ], 'Food delivered through apps such as Swiggy and Zomato: the app collects and pays the 5% GST.') }),
    ],
    faqs: [
      { q: 'What is a good food cost percentage?', a: 'Many restaurants aim for roughly 28% to 35% of the menu price, but it varies by format. Fine dining and bakeries differ from quick service. Track your own and compare month to month.' },
      { q: 'Should I include GST in the menu price for food cost?', a: 'Work out food cost on the price without GST. Most restaurants charge 5% GST on top and cannot claim input tax credit, so ingredient GST is part of your cost.' },
      { q: 'How often should I recalculate food cost?', a: 'At least monthly, and whenever a major ingredient\'s price changes, such as oil, meat or vegetables in season.' },
    ],
    related: [['Profit margin calculator', '/tools/profit-margin-calculator'], ['Break-even calculator', '/tools/break-even-calculator'], ['Restaurant billing software', '/restaurant-billing-software'], ['Restaurant industry', '/industries/restaurant']],
  },

  /* ------------------------------------------------------------------ Garage job card */
  {
    slug: 'job-card-maker', cat: 'industry', icon: 'wrench', short: 'Garage job card maker',
    title: 'Vehicle Job Card & Service Estimate Maker: Free | Qelvix',
    description: 'Make a garage job card with vehicle details, complaints, parts and labour estimate with GST, and a customer approval line. Print or send on WhatsApp.',
    eyebrow: 'Free tool for garages', h1Lead: 'Vehicle job card maker.', h1Accent: 'Write the job, the estimate and get approval.',
    lede: 'Record the vehicle, the customer\'s complaints and the parts and labour you expect. Print it for signature or send the estimate on WhatsApp for approval.',
    card: 'Garage job card with vehicle details, complaints and a parts and labour estimate.',
    widget: () => docMaker({ doc: 'jobcard', what: 'job card', cols: ['desc', 'kind', 'qty', 'rate', 'disc', 'gst'], gstToggle: true, fromTitle: 'Your workshop', toTitle: 'Customer',
      first: { desc: 'General service labour', rate: 1200, gst: 18 }, itemsTitle: 'Estimate: parts and labour',
      metaTitle: 'Job details', meta: `${field('no', 'Job card no.', { type: 'text', value: 'JC-001' })}
            ${field('date', 'Date in', { type: 'date', today: 0 })}
            ${field('promised', 'Promised delivery', { type: 'date', today: 1 })}
            ${field('advisor', 'Service advisor', { type: 'text' })}`,
      extra: `<details class="doc-group" open>
            <summary>Vehicle<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-chevron"/></svg></summary>
            <div class="doc-fields">
            ${field('reg', 'Registration no.', { type: 'text', placeholder: 'e.g. KL07AB1234' })}
            ${field('model', 'Make and model', { type: 'text' })}
            ${field('km', 'Odometer (km)', {})}
            ${select('fuel', 'Fuel level', ['', 'Empty', '1/4', '1/2', '3/4', 'Full'])}
            ${field('complaints', 'Customer complaints (one per line)', { type: 'textarea', wide: true, rows: 3, value: 'Periodic service\nNoise from front brakes' })}
            </div>
          </details>`,
      notes: 'Estimate only. Extra work will be done only after your approval.\nVehicle is left at owner\'s risk for fire, theft and natural causes.',
      nudge: { icon: 'wrench', title: 'Run the whole workshop on job cards.', text: 'Qelvix job cards assign technicians, track bays and status, send WhatsApp updates and a no-login status link, and turn into the GST invoice.' } }),
    promo: { title: 'Job cards that turn into invoices and updates.', tool: ['Paper or one-off PDF job cards', 'Customers call to ask "is it ready?"', 'Estimate retyped into the bill'], qelvix: ['Digital job cards with technician and bay', 'Customers get WhatsApp updates and a live status link', 'Parts come out of stock as they are used', 'Approved work becomes the GST invoice'], link: ['Garage management software', '/industries/garage'] },
    sections: (b) => [
      b.section({ id: 'contents', eyebrow: 'Format', title: 'What a vehicle job card should record', inner: checklist([
        'Job card number and date in', 'Customer name and phone', 'Registration number, make and model', 'Odometer reading and fuel level',
        'Customer complaints, in their words', 'Parts and labour estimate with GST', 'Promised delivery date and service advisor', 'Customer signature approving the estimate',
        'Belongings and existing damage noted at intake', 'Terms: extra work only after approval',
      ]) }),
      b.section({ id: 'docs', alt: true, eyebrow: 'Know the documents', title: 'Job card, estimate and invoice', center: true,
        inner: table(['', 'Job card', 'Estimate', 'GST invoice'], [
          ['Purpose', 'Records the job and instructions for the floor', 'Gives the customer the expected cost', 'Bills the finished work'],
          ['When', 'At vehicle intake', 'At intake, and again for extra work', 'At delivery'],
          ['Customer signs', 'Yes, to hand over the vehicle', 'Yes, to approve the cost', 'No'],
          ['GST', 'Not a tax document', 'Shown for information', 'Charged and reported'],
        ]) }),
      b.splitSection({ id: 'flow', eyebrow: 'Workflow', title: 'From intake to delivery', inner: b.timeline([
        { title: 'Intake', text: 'Walk around the vehicle, note complaints, odometer, fuel and damage, and open the job card.' },
        { title: 'Estimate and approval', text: 'Share the estimate on WhatsApp. Start work once the customer approves.' },
        { title: 'Work and extra findings', text: 'Add parts and labour as you go; send a revised estimate for anything extra.' },
        { title: 'Invoice and delivery', text: 'Turn the approved job into the GST invoice and hand over the vehicle.' },
      ]) }),
    ],
    faqs: [
      { q: 'What is a job card in a garage?', a: 'The record of a vehicle\'s visit: customer and vehicle details, complaints, the work and parts planned, the estimate and the customer\'s approval. Technicians work from it and the bill is made from it.' },
      { q: 'Can I send the estimate to the customer on WhatsApp?', a: 'Yes. Add the customer\'s phone number and tap Share on WhatsApp. The message lists the work and the estimated total.' },
      { q: 'Is the job card a GST invoice?', a: 'No. It is an internal record and estimate. Bill the finished work on a GST invoice, using the <a href="/tools/gst-invoice-generator">GST invoice generator</a>, or let Qelvix turn the job card into the invoice.' },
      { q: 'Is there a job card app for garages?', a: 'Yes. <a href="/job-card-software">Qelvix job card software</a> runs digital job cards with technician assignment, live status, WhatsApp updates and GST invoices. Try it free for 30 days.' },
    ],
    related: [['Quotation maker', '/tools/quotation-maker'], ['GST invoice generator', '/tools/gst-invoice-generator'], ['Job card software', '/job-card-software'], ['Garage industry', '/industries/garage'], ['Job cards module', '/modules/jobcards']],
  },

  /* ------------------------------------------------------------------ ERP savings */
  {
    slug: 'erp-savings-calculator', cat: 'profit', icon: 'calendar', short: 'ERP time savings calculator',
    title: 'Business Software Time & Cost Savings Calculator | Qelvix',
    description: 'Estimate the hours and money your team spends on manual billing, status calls, payroll and stock counts each month, and what software could save.',
    eyebrow: 'Free savings calculator', h1Lead: 'How much time is paperwork', h1Accent: 'costing your business?',
    lede: 'Put in your own numbers for billing, customer status calls, payroll and stock checks. See the hours and the rupees a connected system could give back each month.',
    card: 'Estimate the hours and rupees manual work costs you each month.',
    widget: () => calc('erp-savings-calculator', {
      resultTitle: 'Estimated time saved', wide: true,
      inputs: `<p class="calc-sub tf-wide">Billing</p>
          ${field('bills', 'Bills or job cards a day', { value: 20 })}
          ${field('bill_min', 'Minutes per bill today', { value: 6 })}
          ${field('bill_save', 'Time saved per bill', { suffix: '%', value: 60, max: 100, hint: 'Saved items and customers, no retyping.' })}
          <p class="calc-sub tf-wide">Customer calls</p>
          ${field('calls', '"Is it ready?" calls a day', { value: 10 })}
          ${field('call_min', 'Minutes per call', { value: 3, hint: 'Avoided with WhatsApp updates and a status link.' })}
          <p class="calc-sub tf-wide">Back office, per month</p>
          ${field('payroll_hrs', 'Hours on attendance and salaries', { value: 12 })}
          ${field('payroll_save', 'Saved', { suffix: '%', value: 70, max: 100 })}
          ${field('stock_hrs', 'Hours on stock counts and orders', { value: 16 })}
          ${field('stock_save', 'Saved', { suffix: '%', value: 50, max: 100 })}
          ${field('hour_cost', 'Cost of one staff hour', { prefix: '₹', value: 150, hint: 'Monthly salary ÷ working hours.' })}
          ${field('days', 'Working days a month', { value: 26 })}`,
      result: `${big('Hours back every month', 'hours', 'days_saved')}
            ${line('Billing', 'billing')}
            ${line('Status calls', 'calls')}
            ${line('Payroll', 'payroll')}
            ${line('Stock', 'stock')}
            ${line('Value of that time each month', 'money', 'calc-line-total')}
            ${line('Over a year', 'year')}
            <p class="calc-text calc-muted">An estimate from your own numbers, not a promise. Try Qelvix free for 30 days to measure it in your business.</p>`,
      nudge: { icon: 'calendar', title: 'Measure it on your own business, free.', text: 'Run your real jobs, bills and payroll on Qelvix for 30 days. We set it up with you. Pricing is quoted for the modules you choose.' },
    }),
    promo: { title: 'Get the hours back. Try it for 30 days.', tool: ['Paper job cards and a separate billing app', 'Phone calls for every status question', 'Salaries in a spreadsheet', 'Stock counted by hand'], qelvix: ['Job card to GST invoice without retyping', 'WhatsApp updates and a live status link', 'Attendance-based payroll with PF and ESI', 'Low-stock alerts and purchase orders'], link: ['All modules', '/modules'] },
    sections: (b) => [
      b.section({ id: 'where', eyebrow: 'Where the time goes', title: 'The four time sinks in a small business', inner: b.bento([
        { icon: 'receipt', title: 'Retyping', text: 'The same customer, vehicle and part written on the job card, the bill, the stock register and the accounts.', points: ['Job card, bill, stock and accounts', 'Every handover risks a mistake'] },
        { icon: 'phone', title: 'Status calls', text: 'Customers call to ask if the work is done. Each call breaks someone\'s work.' },
        { icon: 'users', title: 'Month-end payroll', text: 'Attendance from a register, overtime and advances by hand, PF and ESI in a spreadsheet.' },
        { icon: 'package', title: 'Stock checks', text: 'Counting shelves to find out what to order, and finding out too late.' },
      ]) }),
      b.section({ id: 'assumptions', alt: true, eyebrow: 'Assumptions', title: 'How the estimate works', center: true,
        inner: table(['Area', 'What we count', 'Default saving'], [
          ['Billing', 'Bills a day × minutes per bill × working days', '60%: saved customers and items, no retyping'],
          ['Status calls', 'Calls a day × minutes per call × working days', '100%: answered by WhatsApp updates and a status link'],
          ['Payroll', 'Monthly hours on attendance and salaries', '70%: attendance feeds payroll'],
          ['Stock', 'Monthly hours on stock checks and orders', '50%: stock updates itself; low-stock alerts'],
        ], 'Change any default to match your business. The result is an estimate, not a guarantee.') }),
      b.section({ id: 'try', eyebrow: 'Prove it', title: 'Measure the real saving in 30 days', center: true, inner: b.timeline([
        { title: 'Day 1', text: 'We set up Qelvix for your business and load your customers and stock.' },
        { title: 'Week 1', text: 'Run real jobs and bills; customers start getting WhatsApp updates.' },
        { title: 'Weeks 2 to 4', text: 'Run attendance and payroll; watch the status calls drop.' },
        { title: 'Day 30', text: 'Compare with this estimate. Keep the modules that paid off.' },
      ]).replace('class="timeline"', 'class="timeline timeline-row"') }),
    ],
    faqs: [
      { q: 'How accurate is this savings estimate?', a: 'It is only as accurate as the numbers you enter. It multiplies your own volumes and times by a saving percentage you can change. The best test is the 30-day free trial on your real work.' },
      { q: 'How much does Qelvix cost?', a: `Qelvix is a monthly subscription for the modules you choose, after a 30-day free trial. We do not publish a price list: ${P} and we will quote for your setup.` },
      { q: 'Which parts of Qelvix save the most time?', a: 'For service businesses, usually job cards that become invoices without retyping, and WhatsApp updates that stop status calls. Then payroll from attendance and stock that updates itself.' },
    ],
    related: [['Free trial', '/free-trial'], ['All modules', '/modules'], ['Break-even calculator', '/tools/break-even-calculator'], ['ERP for small business', '/erp-for-small-business']],
  },
];
