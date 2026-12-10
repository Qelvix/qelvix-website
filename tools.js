// Free tools (/tools/*): calculators and document makers that run fully in the browser. Nothing is sent anywhere:
// documents are saved in this browser (localStorage) so the visitor's business details are filled in next time, and
// "Download PDF" uses the browser's print dialog (Save as PDF). Each widget is a [data-tool] element built by
// scripts/build-site.mjs from scripts/content/tools.mjs.
(function () {
  'use strict';

  /* ---------------------------------------------------------------- helpers */
  var $ = function (sel, el) { return (el || document).querySelector(sel); };
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
  var num = function (v) { var n = parseFloat(String(v == null ? '' : v).replace(/[,₹\s]/g, '')); return isFinite(n) ? n : 0; };
  var round2 = function (n) { return Math.round((n + Number.EPSILON) * 100) / 100; };
  var inr = function (n, dp) {
    dp = dp == null ? 2 : dp;
    return '₹' + Number(round2(n)).toLocaleString('en-IN', { minimumFractionDigits: dp, maximumFractionDigits: dp });
  };
  var plain = function (n, dp) { return Number(n).toLocaleString('en-IN', { maximumFractionDigits: dp == null ? 2 : dp }); };
  var pct = function (n) { return (isFinite(n) ? round2(n) : 0).toLocaleString('en-IN', { maximumFractionDigits: 2 }) + '%'; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var nl = function (s) { return esc(s).replace(/\n/g, '<br>'); };
  var today = function (plusDays) { var d = new Date(); d.setDate(d.getDate() + (plusDays || 0)); return d.toISOString().slice(0, 10); };
  var dateIN = function (iso) { if (!iso) return ''; var d = new Date(iso + 'T00:00:00'); return isNaN(d) ? iso : d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }); };
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem('qx-tool-' + k) || 'null'); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem('qx-tool-' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
    del: function (k) { try { localStorage.removeItem('qx-tool-' + k); } catch (e) { /* ignore */ } },
  };

  // Amount in words, Indian system (lakh, crore).
  var ONES = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  var TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  function two(n) { return n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : ''); }
  function three(n) { return (n >= 100 ? ONES[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' : '') : '') + (n % 100 ? two(n % 100) : ''); }
  function intWords(n) {
    if (n === 0) return 'Zero';
    var out = [];
    var crore = Math.floor(n / 10000000); n %= 10000000;
    var lakh = Math.floor(n / 100000); n %= 100000;
    var thousand = Math.floor(n / 1000); n %= 1000;
    if (crore) out.push(intWords(crore) + ' Crore');
    if (lakh) out.push(two(lakh) + ' Lakh');
    if (thousand) out.push(two(thousand) + ' Thousand');
    if (n) out.push(three(n));
    return out.join(' ');
  }
  function rupeesInWords(amount) {
    amount = round2(Math.abs(amount));
    var r = Math.floor(amount);
    var p = Math.round((amount - r) * 100);
    return 'Rupees ' + intWords(r) + (p ? ' and ' + two(p) + ' Paise' : '') + ' Only';
  }

  // Inputs: values by name inside a root.
  function val(root, name) { var el = root.querySelector('[name="' + name + '"]'); if (!el) return ''; return el.type === 'checkbox' ? el.checked : el.value; }
  function setOut(root, key, html) { $$('[data-out="' + key + '"]', root).forEach(function (el) { el.innerHTML = html; }); }
  function onInput(root, fn) { root.addEventListener('input', fn); root.addEventListener('change', fn); fn(); }

  // Segmented choices (rate chips, modes): buttons with data-set="name" data-value="x" write into the hidden input.
  function bindChoices(root) {
    $$('[data-set]', root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var input = root.querySelector('[name="' + btn.dataset.set + '"]');
        if (!input) return;
        input.value = btn.dataset.value;
        $$('[data-set="' + btn.dataset.set + '"]', root).forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
    });
  }

  // After someone gets a result out of a tool, show the matching Qelvix nudge once.
  function nudge(root) { var n = root.querySelector('[data-nudge]') || document.querySelector('[data-nudge]'); if (n && n.hidden) { n.hidden = false; } }

  /* ---------------------------------------------------------------- calculators */
  var CALC = {};

  CALC['gst-calculator'] = function (root) {
    onInput(root, function () {
      var amount = num(val(root, 'amount'));
      var rate = val(root, 'rate') === 'custom' ? num(val(root, 'custom')) : num(val(root, 'rate'));
      var custom = root.querySelector('[data-custom]');
      if (custom) custom.hidden = val(root, 'rate') !== 'custom';
      var mode = val(root, 'mode');
      var inter = val(root, 'supply') === 'inter';
      var base = mode === 'remove' ? amount / (1 + rate / 100) : amount;
      var tax = base * rate / 100;
      var total = base + tax;
      setOut(root, 'base', inr(base));
      setOut(root, 'tax', inr(tax));
      setOut(root, 'total', inr(total));
      var ln = function (l, v) { return '<div class="calc-line"><span>' + l + '</span><strong>' + inr(v) + '</strong></div>'; };
      setOut(root, 'split', inter ? ln('IGST @ ' + pct(rate), tax) : ln('CGST @ ' + pct(rate / 2), tax / 2) + ln('SGST/UTGST @ ' + pct(rate / 2), tax / 2));
      setOut(root, 'words', amount ? rupeesInWords(total) : '');
      var link = root.querySelector('[data-invoice-link]');
      if (link) link.href = '/tools/gst-invoice-generator?amount=' + round2(base) + '&rate=' + rate;
    });
  };

  // EPF, EPS, EDLI, admin and ESI for one employee. Every rate and ceiling is an input so the tool stays right when rules change.
  function payrollCalc(o) {
    var pfWage = o.restrict ? Math.min(o.pfWages, o.pfCeiling) : o.pfWages;
    var epsWage = Math.min(o.pfWages, o.pfCeiling); // pension is always on wages up to the ceiling
    var r = {};
    r.eeEpf = o.pfOn ? pfWage * o.eeRate / 100 : 0;
    r.eps = o.pfOn ? epsWage * o.epsRate / 100 : 0;
    r.erTotal = o.pfOn ? pfWage * o.erRate / 100 : 0;
    r.erEpf = Math.max(0, r.erTotal - r.eps);
    r.edli = o.pfOn ? epsWage * o.edliRate / 100 : 0;
    r.admin = o.pfOn ? pfWage * o.adminRate / 100 : 0;
    r.esiCovered = o.esiOn && o.gross > 0 && o.gross <= o.esiCeiling;
    r.eeEsi = r.esiCovered ? Math.ceil(o.gross * o.esiEe / 100) : 0;
    r.erEsi = r.esiCovered ? Math.ceil(o.gross * o.esiEr / 100) : 0;
    r.eeTotal = r.eeEpf + r.eeEsi;
    r.erCost = r.erTotal + r.edli + r.admin + r.erEsi;
    return r;
  }
  function payrollInputs(root) {
    return {
      pfWages: num(val(root, 'pf_wages')), gross: num(val(root, 'gross')),
      pfOn: val(root, 'pf_on') !== false, esiOn: val(root, 'esi_on') !== false,
      restrict: !!val(root, 'restrict'),
      pfCeiling: num(val(root, 'pf_ceiling')) || 25000, esiCeiling: num(val(root, 'esi_ceiling')) || 21000,
      eeRate: num(val(root, 'ee_rate') || 12), erRate: num(val(root, 'er_rate') || 12), epsRate: num(val(root, 'eps_rate') || 8.33),
      edliRate: num(val(root, 'edli_rate') || 0.5), adminRate: num(val(root, 'admin_rate') || 0.5),
      esiEe: num(val(root, 'esi_ee') || 0.75), esiEr: num(val(root, 'esi_er') || 3.25),
    };
  }
  CALC['pf-esi-calculator'] = function (root) {
    onInput(root, function () {
      var o = payrollInputs(root);
      if (!o.gross || o.gross < o.pfWages) o.gross = Math.max(o.gross, o.pfWages);
      var r = payrollCalc(o);
      setOut(root, 'ee_epf', inr(r.eeEpf)); setOut(root, 'ee_esi', inr(r.eeEsi)); setOut(root, 'ee_total', inr(r.eeTotal));
      setOut(root, 'er_epf', inr(r.erEpf)); setOut(root, 'er_eps', inr(r.eps)); setOut(root, 'er_edli', inr(r.edli)); setOut(root, 'er_admin', inr(r.admin));
      setOut(root, 'er_esi', inr(r.erEsi)); setOut(root, 'er_cost', inr(r.erCost));
      setOut(root, 'ctc', inr(o.gross + r.erCost));
      setOut(root, 'take_home', inr(o.gross - r.eeTotal));
      setOut(root, 'esi_note', !o.esiOn ? 'ESI switched off.' : r.esiCovered ? 'Covered by ESI: gross wages are within ' + inr(o.esiCeiling, 0) + ' a month.' : 'Not covered by ESI: gross wages are above ' + inr(o.esiCeiling, 0) + ' a month.');
    });
  };

  CALC['profit-margin-calculator'] = function (root) {
    onInput(root, function () {
      var mode = val(root, 'mode');
      $$('[data-mode-panel]', root).forEach(function (p) { p.hidden = p.dataset.modePanel !== mode; });
      var gst = num(val(root, 'gst'));
      var incl = !!val(root, 'incl');
      var cost, price;
      if (mode === 'price') {
        cost = num(val(root, 'cost2'));
        var target = num(val(root, 'target'));
        price = target < 100 ? cost / (1 - target / 100) : 0;
        setOut(root, 'price_ex', inr(price));
        setOut(root, 'price_inc', inr(price * (1 + gst / 100)));
        setOut(root, 'markup2', pct(cost ? (price - cost) / cost * 100 : 0));
        setOut(root, 'profit2', inr(price - cost));
        return;
      }
      cost = num(val(root, 'cost'));
      price = num(val(root, 'price'));
      if (incl) price = price / (1 + gst / 100);
      var profit = price - cost;
      setOut(root, 'price_net', inr(price));
      setOut(root, 'profit', inr(profit));
      setOut(root, 'margin', pct(price ? profit / price * 100 : 0));
      setOut(root, 'markup', pct(cost ? profit / cost * 100 : 0));
      root.classList.toggle('is-loss', profit < 0);
    });
  };

  CALC['break-even-calculator'] = function (root) {
    onInput(root, function () {
      var fixed = num(val(root, 'rent')) + num(val(root, 'salaries')) + num(val(root, 'emi')) + num(val(root, 'other'));
      var price = num(val(root, 'price'));
      var variable = num(val(root, 'variable'));
      var days = num(val(root, 'days')) || 26;
      var contribution = price - variable;
      var units = contribution > 0 ? fixed / contribution : 0;
      setOut(root, 'fixed', inr(fixed, 0));
      setOut(root, 'contribution', contribution > 0 ? inr(contribution) + ' (' + pct(price ? contribution / price * 100 : 0) + ')' : 'Price must be above variable cost');
      setOut(root, 'units', contribution > 0 ? plain(Math.ceil(units), 0) : '—');
      setOut(root, 'per_day', contribution > 0 ? plain(Math.ceil(units / days), 0) : '—');
      setOut(root, 'revenue', contribution > 0 ? inr(Math.ceil(units) * price, 0) : '—');
    });
  };

  CALC['reorder-point-calculator'] = function (root) {
    onInput(root, function () {
      var avg = num(val(root, 'avg_use'));
      var maxUse = num(val(root, 'max_use')) || avg;
      var lead = num(val(root, 'lead'));
      var maxLead = num(val(root, 'max_lead')) || lead;
      var safety = Math.max(0, maxUse * maxLead - avg * lead);
      var rop = avg * lead + safety;
      var annual = avg * (num(val(root, 'days')) || 365);
      var orderCost = num(val(root, 'order_cost'));
      var unit = num(val(root, 'unit_cost'));
      var hold = num(val(root, 'hold_pct')) / 100 * unit;
      var eoq = hold > 0 && orderCost > 0 ? Math.sqrt(2 * annual * orderCost / hold) : 0;
      setOut(root, 'safety', plain(Math.ceil(safety), 0));
      setOut(root, 'rop', plain(Math.ceil(rop), 0));
      setOut(root, 'eoq', eoq ? plain(Math.round(eoq), 0) : '—');
      setOut(root, 'orders', eoq ? plain(annual / eoq, 1) : '—');
      setOut(root, 'max_stock', eoq ? plain(Math.ceil(safety + eoq), 0) : '—');
    });
  };

  CALC['food-cost-calculator'] = function (root) {
    var rows = root.querySelector('[data-rows]');
    var tpl = root.querySelector('template');
    root.addEventListener('click', function (e) {
      if (e.target.closest('[data-add-row]')) { rows.appendChild(tpl.content.cloneNode(true)); root.dispatchEvent(new Event('input')); }
      var del = e.target.closest('[data-del-row]');
      if (del && rows.children.length > 1) { del.closest('.calc-row').remove(); root.dispatchEvent(new Event('input')); }
    });
    onInput(root, function () {
      var batch = 0;
      $$('.calc-row', rows).forEach(function (r) {
        var cost = num(val(r, 'qty')) * num(val(r, 'price'));
        batch += cost;
        var c = r.querySelector('[data-row-cost]'); if (c) c.textContent = inr(cost);
      });
      var portions = num(val(root, 'portions')) || 1;
      var target = num(val(root, 'target')) || 30;
      var gst = num(val(root, 'gst'));
      var per = batch / portions;
      var price = per / (target / 100);
      setOut(root, 'batch', inr(batch));
      setOut(root, 'per', inr(per));
      setOut(root, 'price', inr(price));
      setOut(root, 'price_round', inr(Math.ceil(price / 5) * 5, 0));
      setOut(root, 'price_gst', inr(Math.ceil(price / 5) * 5 * (1 + gst / 100)));
      var current = num(val(root, 'menu_price'));
      setOut(root, 'current', current ? pct(per / current * 100) + ' food cost at ' + inr(current, 0) : 'Add your current menu price to compare');
    });
  };

  CALC['erp-savings-calculator'] = function (root) {
    onInput(root, function () {
      var days = num(val(root, 'days')) || 26;
      var billing = num(val(root, 'bills')) * days * num(val(root, 'bill_min')) * (num(val(root, 'bill_save')) / 100) / 60;
      var calls = num(val(root, 'calls')) * days * num(val(root, 'call_min')) / 60;
      var payroll = num(val(root, 'payroll_hrs')) * (num(val(root, 'payroll_save')) / 100);
      var stock = num(val(root, 'stock_hrs')) * (num(val(root, 'stock_save')) / 100);
      var hours = billing + calls + payroll + stock;
      var rate = num(val(root, 'hour_cost'));
      setOut(root, 'billing', plain(billing, 1) + ' hrs');
      setOut(root, 'calls', plain(calls, 1) + ' hrs');
      setOut(root, 'payroll', plain(payroll, 1) + ' hrs');
      setOut(root, 'stock', plain(stock, 1) + ' hrs');
      setOut(root, 'hours', plain(hours, 0) + ' hours');
      setOut(root, 'days_saved', plain(hours / 8, 1) + ' working days');
      setOut(root, 'money', inr(hours * rate, 0));
      setOut(root, 'year', inr(hours * rate * 12, 0));
    });
  };

  // E-way bill: a short set of questions and a plain answer with the reason. The thresholds are inputs on the page.
  CALC['eway-bill-checker'] = function (root) {
    onInput(root, function () {
      var value = num(val(root, 'value'));
      var move = val(root, 'move');
      var limit = move === 'intra' ? num(val(root, 'state_limit')) || 50000 : 50000;
      $$('[data-intra]', root).forEach(function (el) { el.hidden = move !== 'intra'; });
      var special = val(root, 'special');
      var exempt = val(root, 'exempt');
      var verdict, reason, cls;
      if (exempt === 'yes') {
        verdict = 'Probably not needed'; cls = 'is-ok';
        reason = 'The goods or the conveyance are in the exempt list (Rule 138(14)), so no e-way bill is needed whatever the value. Keep the invoice or delivery challan with the goods.';
      } else if (special === 'job' || special === 'handicraft') {
        verdict = 'Needed'; cls = 'is-need';
        reason = special === 'job'
          ? 'Goods sent inter-state to a job worker need an e-way bill even below ' + inr(50000, 0) + '. The principal or the registered job worker generates it.'
          : 'Inter-state movement of handicraft goods by a person exempt from registration needs an e-way bill even below ' + inr(50000, 0) + '.';
      } else if (value > limit) {
        verdict = 'Needed'; cls = 'is-need';
        reason = 'The consignment value (' + inr(value, 0) + ', including GST) is above the ' + (move === 'intra' ? 'intra-state limit of ' : 'limit of ') + inr(limit, 0) + '. Generate the e-way bill before the goods move.';
      } else {
        verdict = 'Not needed'; cls = 'is-ok';
        reason = 'The consignment value (' + inr(value, 0) + ', including GST) is not above ' + inr(limit, 0) + '. You can still generate one voluntarily. Carry the invoice or delivery challan.';
      }
      var partB = '';
      if (cls === 'is-need' && move === 'intra' && num(val(root, 'distance')) > 0 && num(val(root, 'distance')) <= 50) {
        partB = 'Within the same state and up to 50 km between your place of business and the transporter, Part B (vehicle details) can be left out.';
      }
      var days = num(val(root, 'distance')) ? Math.max(1, Math.ceil(num(val(root, 'distance')) / 200)) : 0;
      setOut(root, 'verdict', '<span class="verdict ' + cls + '">' + verdict + '</span>');
      setOut(root, 'reason', reason);
      setOut(root, 'partb', partB);
      setOut(root, 'validity', cls === 'is-need' && days ? 'Validity for ' + plain(num(val(root, 'distance')), 0) + ' km by normal cargo: about ' + days + ' day' + (days > 1 ? 's' : '') + ' (1 day per 200 km).' : '');
    });
  };

  /* ---------------------------------------------------------------- document makers */
  // Each document type: title, party labels, meta fields, item columns and whether GST applies.
  var DOCS = {
    invoice: { title: 'Tax Invoice', from: 'Billed by', to: 'Billed to', meta: [['no', 'Invoice no.'], ['date', 'Invoice date'], ['due', 'Due date']], gst: true, words: true, bank: true },
    quotation: { title: 'Quotation', from: 'Quotation from', to: 'Quotation for', meta: [['no', 'Quote no.'], ['date', 'Date'], ['valid', 'Valid till']], gst: true, words: true, bank: false },
    po: { title: 'Purchase Order', from: 'Buyer', to: 'Vendor', meta: [['no', 'PO no.'], ['date', 'PO date'], ['delivery', 'Deliver by']], gst: true, words: true, bank: false },
    challan: { title: 'Delivery Challan', from: 'Consignor', to: 'Consignee', meta: [['no', 'Challan no.'], ['date', 'Date'], ['reason', 'Purpose'], ['vehicle', 'Vehicle no.']], gst: false, words: false, bank: false },
    jobcard: { title: 'Job Card and Estimate', from: 'Workshop', to: 'Customer', meta: [['no', 'Job card no.'], ['date', 'Date in'], ['promised', 'Promised delivery']], gst: true, words: true, bank: false },
  };

  function readParty(root, p) {
    return { name: val(root, p + '_name'), gstin: String(val(root, p + '_gstin') || '').toUpperCase(), address: val(root, p + '_address'), state: val(root, p + '_state'), phone: val(root, p + '_phone') };
  }
  function partyHtml(label, x) {
    if (!x.name && !x.address) return '<div class="doc-party"><p class="doc-label">' + esc(label) + '</p><p class="doc-muted">Not filled in</p></div>';
    return '<div class="doc-party"><p class="doc-label">' + esc(label) + '</p><p class="doc-name">' + esc(x.name) + '</p>' +
      (x.address ? '<p>' + nl(x.address) + '</p>' : '') +
      (x.state ? '<p>State: ' + esc(x.state) + '</p>' : '') +
      (x.gstin ? '<p>GSTIN: ' + esc(x.gstin) + '</p>' : '') +
      (x.phone ? '<p>Phone: ' + esc(x.phone) + '</p>' : '') + '</div>';
  }
  function readItems(root) {
    return $$('.item-row', root).map(function (r) {
      return { desc: val(r, 'desc'), kind: val(r, 'kind'), hsn: val(r, 'hsn'), qty: num(val(r, 'qty')), unit: val(r, 'unit'), rate: num(val(r, 'rate')), gst: num(val(r, 'gst')), disc: num(val(r, 'disc')) };
    }).filter(function (i) { return i.desc || i.rate; });
  }
  function totals(items, intra, gstOn) {
    var t = { taxable: 0, tax: 0, byRate: {} };
    items.forEach(function (i) {
      i.amount = i.qty * i.rate * (1 - i.disc / 100);
      i.taxAmt = gstOn ? i.amount * i.gst / 100 : 0;
      t.taxable += i.amount; t.tax += i.taxAmt;
      if (gstOn && i.gst) { t.byRate[i.gst] = (t.byRate[i.gst] || 0) + i.taxAmt; }
    });
    var raw = t.taxable + t.tax;
    t.total = Math.round(raw);
    t.roundOff = t.total - raw;
    t.intra = intra;
    return t;
  }

  function renderDoc(root, type) {
    var d = DOCS[type];
    var from = readParty(root, 'from');
    var to = readParty(root, 'to');
    var gstOn = d.gst && val(root, 'gst_on') !== false;
    var pos = val(root, 'pos') || to.state;
    var intra = !from.state || !pos || from.state.trim().toLowerCase() === pos.trim().toLowerCase();
    var items = readItems(root);
    var t = totals(items, intra, gstOn);
    var cols = type === 'challan'
      ? ['#', 'Description', 'HSN', 'Qty', 'Unit', 'Value']
      : gstOn ? ['#', 'Item', type === 'jobcard' ? 'Type' : 'HSN/SAC', 'Qty', 'Rate', 'Disc.', 'GST', 'Amount'] : ['#', 'Item', 'Qty', 'Rate', 'Disc.', 'Amount'];
    var rows = items.map(function (i, n) {
      if (type === 'challan') return '<tr><td>' + (n + 1) + '</td><td>' + esc(i.desc) + '</td><td>' + esc(i.hsn) + '</td><td class="num">' + plain(i.qty) + '</td><td>' + esc(i.unit) + '</td><td class="num">' + inr(i.amount) + '</td></tr>';
      var mid = gstOn ? '<td>' + esc(type === 'jobcard' ? i.kind : i.hsn) + '</td>' : '';
      return '<tr><td>' + (n + 1) + '</td><td>' + esc(i.desc) + '</td>' + mid + '<td class="num">' + plain(i.qty) + '</td><td class="num">' + inr(i.rate) + '</td><td class="num">' + (i.disc ? pct(i.disc) : '-') + '</td>' + (gstOn ? '<td class="num">' + pct(i.gst) + '</td>' : '') + '<td class="num">' + inr(i.amount) + '</td></tr>';
    }).join('') || '<tr><td colspan="' + cols.length + '" class="doc-muted">Add items on the left</td></tr>';

    var taxLines = '';
    if (gstOn) {
      Object.keys(t.byRate).sort(function (a, b) { return a - b; }).forEach(function (r) {
        var amt = t.byRate[r];
        taxLines += intra
          ? '<tr><th>CGST @ ' + pct(r / 2) + '</th><td>' + inr(amt / 2) + '</td></tr><tr><th>SGST @ ' + pct(r / 2) + '</th><td>' + inr(amt / 2) + '</td></tr>'
          : '<tr><th>IGST @ ' + pct(r) + '</th><td>' + inr(amt) + '</td></tr>';
      });
    }
    var label = type === 'challan' ? 'Total value' : type === 'quotation' || type === 'jobcard' ? 'Estimated total' : 'Total';
    var sum = '<table class="doc-sum"><tbody>' +
      (type === 'challan' ? '' : '<tr><th>' + (gstOn ? 'Taxable value' : 'Subtotal') + '</th><td>' + inr(t.taxable) + '</td></tr>' + taxLines +
        (Math.abs(t.roundOff) >= 0.005 ? '<tr><th>Round off</th><td>' + (t.roundOff > 0 ? '+' : '-') + inr(Math.abs(t.roundOff)) + '</td></tr>' : '')) +
      '<tr class="doc-grand"><th>' + label + '</th><td>' + inr(type === 'challan' ? t.taxable : t.total) + '</td></tr></tbody></table>';

    var meta = d.meta.map(function (m) {
      var v = val(root, m[0]);
      if (!v) return '';
      return '<div><dt>' + esc(m[1]) + '</dt><dd>' + esc(/^\d{4}-\d{2}-\d{2}$/.test(v) ? dateIN(v) : v) + '</dd></div>';
    }).join('') + (gstOn && pos ? '<div><dt>Place of supply</dt><dd>' + esc(pos) + '</dd></div>' : '');

    var vehicle = '';
    if (type === 'jobcard') {
      var vf = [['reg', 'Registration no.'], ['model', 'Make and model'], ['km', 'Odometer (km)'], ['fuel', 'Fuel level'], ['advisor', 'Service advisor']].map(function (f) { var v = val(root, f[0]); return v ? '<div><dt>' + f[1] + '</dt><dd>' + esc(v) + '</dd></div>' : ''; }).join('');
      var complaints = String(val(root, 'complaints') || '').split('\n').filter(Boolean);
      vehicle = (vf ? '<dl class="doc-meta doc-vehicle">' + vf + '</dl>' : '') +
        (complaints.length ? '<div class="doc-block"><p class="doc-label">Customer complaints</p><ol>' + complaints.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ol></div>' : '');
    }

    var notes = val(root, 'notes');
    var bank = d.bank ? val(root, 'bank') : '';
    var words = d.words && t.total ? '<p class="doc-words"><span>Amount in words:</span> ' + rupeesInWords(t.total) + '</p>' : '';
    var sign = type === 'jobcard'
      ? '<div class="doc-signs"><p>Customer signature<br><span>I approve the work and estimate above.</span></p><p>For ' + esc(from.name || 'the workshop') + '<br><span>Authorised signatory</span></p></div>'
      : type === 'challan' ? '<div class="doc-signs"><p>Received by<br><span>Name, signature and date</span></p><p>For ' + esc(from.name || 'the consignor') + '<br><span>Authorised signatory</span></p></div>'
      : '<div class="doc-signs"><p></p><p>For ' + esc(from.name || 'your business') + '<br><span>Authorised signatory</span></p></div>';

    var paper = root.querySelector('.doc-paper');
    paper.innerHTML = '<header class="doc-head"><div>' + (from.name ? '<p class="doc-brand">' + esc(from.name) + '</p>' : '') + '<h3 class="doc-title">' + esc(d.title) + '</h3></div><dl class="doc-meta">' + meta + '</dl></header>' +
      '<div class="doc-parties">' + partyHtml(d.from, from) + partyHtml(d.to, to) + '</div>' + vehicle +
      '<div class="doc-table-wrap"><table class="doc-table"><thead><tr>' + cols.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
      sum + words +
      (bank ? '<div class="doc-block"><p class="doc-label">Payment details</p><p>' + nl(bank) + '</p></div>' : '') +
      (notes ? '<div class="doc-block"><p class="doc-label">' + (type === 'quotation' ? 'Terms' : 'Notes') + '</p><p>' + nl(notes) + '</p></div>' : '') +
      sign + '<p class="doc-foot">Made with the free ' + esc(d.title.toLowerCase()) + ' maker at qelvix.in</p>';
    return { title: d.title, no: val(root, 'no'), from: from, to: to, total: type === 'challan' ? t.taxable : t.total, items: items };
  }

  function renderReceipt(root) {
    var from = readParty(root, 'from');
    var amount = num(val(root, 'amount'));
    var mode = val(root, 'mode');
    var rows = [['Received from', val(root, 'payer')], ['Payment mode', mode], [mode === 'Cash' ? '' : 'Reference / UTR / cheque no.', val(root, 'ref')], ['Against', val(root, 'against')], ['Balance due', val(root, 'balance') ? inr(num(val(root, 'balance'))) : '']]
      .filter(function (r) { return r[0] && r[1]; });
    root.querySelector('.doc-paper').innerHTML =
      '<header class="doc-head"><div>' + (from.name ? '<p class="doc-brand">' + esc(from.name) + '</p>' : '') + '<h3 class="doc-title">Payment Receipt</h3></div><dl class="doc-meta">' +
      (val(root, 'no') ? '<div><dt>Receipt no.</dt><dd>' + esc(val(root, 'no')) + '</dd></div>' : '') + (val(root, 'date') ? '<div><dt>Date</dt><dd>' + dateIN(val(root, 'date')) + '</dd></div>' : '') + '</dl></header>' +
      (from.address || from.gstin || from.phone ? '<div class="doc-parties">' + partyHtml('Issued by', from) + '</div>' : '') +
      '<div class="doc-receipt-amount"><p class="doc-label">Amount received</p><p class="doc-big">' + inr(amount) + '</p>' + (amount ? '<p class="doc-words">' + rupeesInWords(amount) + '</p>' : '') + '</div>' +
      '<dl class="doc-meta doc-rows">' + rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' +
      (val(root, 'notes') ? '<div class="doc-block"><p class="doc-label">Notes</p><p>' + nl(val(root, 'notes')) + '</p></div>' : '') +
      '<div class="doc-signs"><p></p><p>For ' + esc(from.name || 'your business') + '<br><span>Received with thanks</span></p></div><p class="doc-foot">Made with the free receipt maker at qelvix.in</p>';
    return { title: 'Payment Receipt', no: val(root, 'no'), from: from, to: { name: val(root, 'payer') }, total: amount, items: [] };
  }

  function renderSlip(root) {
    var from = readParty(root, 'from');
    var earn = $$('.earn-row', root).map(function (r) { return { label: val(r, 'label'), amount: num(val(r, 'amount')) }; }).filter(function (e) { return e.label || e.amount; });
    var gross = earn.reduce(function (s, e) { return s + e.amount; }, 0);
    var basic = earn.length ? earn[0].amount : 0; // first row is basic + DA
    var o = { pfWages: basic, gross: gross, pfOn: !!val(root, 'pf_on'), esiOn: !!val(root, 'esi_on'), restrict: true, pfCeiling: num(val(root, 'pf_ceiling')) || 25000, esiCeiling: 21000,
      eeRate: 12, erRate: 12, epsRate: 8.33, edliRate: 0.5, adminRate: 0.5, esiEe: 0.75, esiEr: 3.25 };
    if (val(root, 'pf_full')) o.restrict = false;
    var r = payrollCalc(o);
    var ded = [['Provident fund (EPF)', r.eeEpf], ['ESI', r.eeEsi], ['Professional tax', num(val(root, 'pt'))], ['Income tax (TDS)', num(val(root, 'tds'))], ['Advance / loan', num(val(root, 'advance'))], ['Other deductions', num(val(root, 'other_ded'))]].filter(function (x) { return x[1]; });
    var totalDed = ded.reduce(function (s, x) { return s + x[1]; }, 0);
    var net = gross - totalDed;
    var month = val(root, 'month');
    var monthLabel = month ? new Date(month + '-01T00:00:00').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) : '';
    var emp = [['Employee', val(root, 'emp_name')], ['Employee ID', val(root, 'emp_id')], ['Designation', val(root, 'designation')], ['Date of joining', dateIN(val(root, 'doj'))], ['Paid days', val(root, 'paid_days')], ['UAN', val(root, 'uan')], ['ESI IP no.', val(root, 'esic')], ['PAN', String(val(root, 'pan') || '').toUpperCase()], ['Bank account', val(root, 'bank_ac')]].filter(function (x) { return x[1]; });
    var len = Math.max(earn.length, ded.length);
    var lines = '';
    for (var i = 0; i < len; i++) {
      lines += '<tr><td>' + esc(earn[i] ? earn[i].label : '') + '</td><td class="num">' + (earn[i] ? inr(earn[i].amount) : '') + '</td><td>' + esc(ded[i] ? ded[i][0] : '') + '</td><td class="num">' + (ded[i] ? inr(ded[i][1]) : '') + '</td></tr>';
    }
    root.querySelector('.doc-paper').innerHTML =
      '<header class="doc-head"><div>' + (from.name ? '<p class="doc-brand">' + esc(from.name) + '</p>' : '') + '<h3 class="doc-title">Salary Slip' + (monthLabel ? ' · ' + esc(monthLabel) : '') + '</h3>' + (from.address ? '<p class="doc-muted">' + nl(from.address) + '</p>' : '') + '</div></header>' +
      '<dl class="doc-meta doc-grid">' + emp.map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="doc-table-wrap"><table class="doc-table doc-slip"><thead><tr><th>Earnings</th><th class="num">Amount</th><th>Deductions</th><th class="num">Amount</th></tr></thead><tbody>' + lines +
      '<tr class="doc-subtotal"><td>Gross earnings</td><td class="num">' + inr(gross) + '</td><td>Total deductions</td><td class="num">' + inr(totalDed) + '</td></tr></tbody></table></div>' +
      '<table class="doc-sum"><tbody><tr class="doc-grand"><th>Net pay</th><td>' + inr(net) + '</td></tr></tbody></table>' +
      (net > 0 ? '<p class="doc-words"><span>Net pay in words:</span> ' + rupeesInWords(Math.round(net)) + '</p>' : '') +
      (r.erTotal || r.erEsi ? '<p class="doc-muted doc-small">Employer contributions (not deducted from pay): EPF and EPS ' + inr(r.erTotal) + (r.erEsi ? ', ESI ' + inr(r.erEsi) : '') + '.</p>' : '') +
      '<div class="doc-signs"><p>Employee signature</p><p>For ' + esc(from.name || 'the employer') + '<br><span>Authorised signatory</span></p></div><p class="doc-foot">This is a computer-generated salary slip. Made with the free salary slip maker at qelvix.in</p>';
    return { title: 'Salary Slip', no: monthLabel, from: from, to: { name: val(root, 'emp_name') }, total: net, items: [] };
  }

  function docTool(root) {
    var type = root.dataset.doc;
    var form = root.querySelector('.doc-form');
    var key = 'doc-' + type;
    var render = type === 'receipt' ? renderReceipt : type === 'slip' ? renderSlip : function (r) { return renderDoc(r, type); };

    // Restore: this document's last state, else just the business details shared by every maker.
    function rowsFrom(list, container, tplSel, fill) {
      var tpl = root.querySelector(tplSel);
      if (!list || !list.length || !tpl) return;
      container.innerHTML = '';
      list.forEach(function (data) {
        var frag = tpl.content.cloneNode(true);
        var row = frag.firstElementChild;
        Object.keys(data).forEach(function (k) { var el = row.querySelector('[name="' + k + '"]'); if (el) el.value = data[k]; });
        container.appendChild(frag);
        if (fill) fill(row);
      });
    }
    function snapshot() {
      var s = { fields: {}, items: [], earn: [] };
      $$('[name]', form).forEach(function (el) {
        if (el.closest('.item-row') || el.closest('.earn-row')) return;
        s.fields[el.name] = el.type === 'checkbox' ? el.checked : el.value;
      });
      $$('.item-row', form).forEach(function (r) { var o = {}; $$('[name]', r).forEach(function (el) { o[el.name] = el.value; }); s.items.push(o); });
      $$('.earn-row', form).forEach(function (r) { var o = {}; $$('[name]', r).forEach(function (el) { o[el.name] = el.value; }); s.earn.push(o); });
      return s;
    }
    function restore(s) {
      if (!s) return;
      Object.keys(s.fields || {}).forEach(function (k) {
        var el = form.querySelector('[name="' + k + '"]');
        if (!el || el.closest('.item-row')) return;
        if (el.type === 'checkbox') el.checked = !!s.fields[k]; else el.value = s.fields[k];
      });
      rowsFrom(s.items, form.querySelector('[data-items]'), 'template[data-item]');
      rowsFrom(s.earn, form.querySelector('[data-earn]'), 'template[data-earn-row]');
    }
    var saved = store.get(key);
    if (saved) restore(saved);
    else {
      var biz = store.get('business');
      if (biz) Object.keys(biz).forEach(function (k) { var el = form.querySelector('[name="' + k + '"]'); if (el && !el.value) el.value = biz[k]; });
    }
    // Dates default to today; links from the GST calculator can pre-fill the first line.
    $$('input[type="date"][data-today]', form).forEach(function (el) { if (!el.value) el.value = today(num(el.dataset.today)); });
    $$('input[type="month"]', form).forEach(function (el) { if (!el.value) el.value = today().slice(0, 7); });
    var qs = new URLSearchParams(location.search);
    if (qs.get('amount')) {
      var first = form.querySelector('.item-row');
      if (first) {
        first.querySelector('[name="rate"]').value = qs.get('amount');
        var g = first.querySelector('[name="gst"]'); if (g && qs.get('rate')) g.value = qs.get('rate');
        var dsc = first.querySelector('[name="desc"]'); if (dsc && !dsc.value) dsc.value = 'Item or service';
      }
    }

    var last = null;
    var saveTimer = null;
    function update() {
      last = render(root);
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () {
        var s = snapshot();
        store.set(key, s);
        var biz = {};
        Object.keys(s.fields).forEach(function (k) { if (/^from_/.test(k) && s.fields[k]) biz[k] = s.fields[k]; });
        if (Object.keys(biz).length) store.set('business', biz);
      }, 400);
    }
    form.addEventListener('input', update);
    form.addEventListener('change', update);
    form.addEventListener('submit', function (e) { e.preventDefault(); });

    root.addEventListener('click', function (e) {
      var add = e.target.closest('[data-add]');
      if (add) {
        var which = add.dataset.add;
        var tpl = root.querySelector(which === 'earn' ? 'template[data-earn-row]' : 'template[data-item]');
        var box = form.querySelector(which === 'earn' ? '[data-earn]' : '[data-items]');
        box.appendChild(tpl.content.cloneNode(true));
        var inputs = box.lastElementChild.querySelectorAll('input');
        if (inputs[0]) inputs[0].focus();
        update();
      }
      var del = e.target.closest('[data-del]');
      if (del) {
        var row = del.closest('.item-row, .earn-row');
        if (row && row.parentNode.children.length > 1) { row.remove(); update(); }
      }
      if (e.target.closest('[data-print]')) {
        update();
        var oldTitle = document.title;
        document.title = [last.title, last.no, last.to && last.to.name].filter(Boolean).join(' - ');
        document.body.classList.add('is-printing-doc');
        var done = function () { document.title = oldTitle; document.body.classList.remove('is-printing-doc'); window.removeEventListener('afterprint', done); };
        window.addEventListener('afterprint', done);
        window.print();
        setTimeout(done, 1500);
        nudge(root);
      }
      if (e.target.closest('[data-share]')) {
        update();
        var lines = [last.title + (last.no ? ' ' + last.no : '') + (last.from.name ? ' from ' + last.from.name : '')];
        if (last.to && last.to.name) lines.push('For: ' + last.to.name);
        last.items.slice(0, 15).forEach(function (i) { lines.push('• ' + (i.desc || 'Item') + (i.qty ? ' x ' + plain(i.qty) : '') + (i.amount != null ? ': ' + inr(i.amount + (i.taxAmt || 0)) : '')); });
        if (last.total) lines.push((root.dataset.doc === 'slip' ? 'Net pay: ' : 'Total: ') + inr(last.total));
        var to = String(val(root, 'to_phone') || '').replace(/\D/g, '');
        if (to.length === 10) to = '91' + to;
        window.open('https://wa.me/' + (to.length >= 11 ? to : '') + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
        nudge(root);
      }
      if (e.target.closest('[data-reset]')) {
        store.del(key);
        $$('[name]', form).forEach(function (el) {
          if (/^from_/.test(el.name)) return; // keep the business details
          if (el.type === 'checkbox') el.checked = el.defaultChecked; else el.value = el.defaultValue;
        });
        ['[data-items]', '[data-earn]'].forEach(function (sel) { var box = form.querySelector(sel); if (box) while (box.children.length > 1) box.lastElementChild.remove(); });
        $$('.item-row [name], .earn-row [name]', form).forEach(function (el) { el.value = el.defaultValue; });
        $$('input[type="date"][data-today]', form).forEach(function (el) { el.value = today(num(el.dataset.today)); });
        update();
      }
    });
    update();
  }

  /* ---------------------------------------------------------------- boot */
  $$('[data-tool]').forEach(function (root) {
    bindChoices(root);
    var name = root.dataset.tool;
    if (name === 'doc') docTool(root);
    else if (CALC[name]) CALC[name](root);
    // A calculator counts as used once someone changes an input; then the Qelvix nudge appears.
    if (name !== 'doc') {
      var touched = false;
      root.addEventListener('input', function () { if (!touched) { touched = true; setTimeout(function () { nudge(root); }, 1200); } });
    }
  });

  // Hub page: filter the tool list by category.
  var filter = document.querySelector('[data-tool-filter]');
  if (filter) {
    filter.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-cat]');
      if (!btn) return;
      $$('button', filter).forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      $$('[data-tool-card]').forEach(function (c) { c.hidden = !!btn.dataset.cat && c.dataset.cat !== btn.dataset.cat; });
    });
  }
})();
