// Qelvix website assistant: the chat button at the bottom left of every page.
//
// It is not an AI model and sends nothing anywhere. It matches the visitor's question against /chat-kb.json, which
// scripts/build-site.mjs writes from the site's own FAQs, page answers and owner-confirmed facts, and shows the best
// answer with a link to the page it came from. When nothing matches well, it offers WhatsApp with the question filled in.
(function () {
  'use strict';
  var PHONE = typeof DEMO_PHONE !== 'undefined' ? DEMO_PHONE : '919947919201';
  var STARTERS = ['How much does Qelvix cost?', 'Is there a free trial?', 'Does it make GST e-invoices?', 'Is there a mobile app?', 'Which businesses is it for?'];
  var STOP = ('a an and are as at be by can do does for from get how i if in is it its me my of on or our should so that the their them there this to us we what when where which who why will with you your qelvix please tell about any have has am want need').split(' ');
  var SYN = {
    price: 'price', prices: 'price', pricing: 'price', cost: 'price', costs: 'price', charge: 'price', charges: 'price', fee: 'price', fees: 'price', rate: 'price', rates: 'price', expensive: 'price', cheap: 'price', subscription: 'price', plan: 'price', plans: 'price', rs: 'price', rupees: 'price',
    bill: 'invoice', bills: 'invoice', billing: 'invoice', invoices: 'invoice', invoicing: 'invoice', receipt: 'invoice',
    bike: 'twowheeler', bikes: 'twowheeler', scooter: 'twowheeler', motorcycle: 'twowheeler',
    car: 'vehicle', cars: 'vehicle', vehicles: 'vehicle',
    workshop: 'garage', workshops: 'garage', garages: 'garage', mechanic: 'garage',
    salary: 'payroll', salaries: 'payroll', wages: 'payroll', payslip: 'payroll',
    stock: 'inventory', spares: 'inventory', parts: 'inventory',
    android: 'mobile', iphone: 'mobile', ios: 'mobile', app: 'mobile', apps: 'mobile', phone: 'mobile',
    whatsapp: 'whatsapp', wa: 'whatsapp', message: 'whatsapp', messages: 'whatsapp', sms: 'whatsapp',
    trial: 'trial', free: 'trial', demo: 'demo', signup: 'trial', register: 'trial',
    clinic: 'clinic', clinics: 'clinic', doctor: 'clinic', doctors: 'clinic', hospital: 'clinic', patient: 'clinic', patients: 'clinic',
    salon: 'salon', salons: 'salon', parlour: 'salon', parlor: 'salon', spa: 'salon', beauty: 'salon',
    wash: 'carwash', washing: 'carwash', detailing: 'carwash',
    secure: 'security', safe: 'security', safety: 'security', privacy: 'security',
    contact: 'contact', call: 'contact', email: 'contact', number: 'contact', reach: 'contact', address: 'contact', office: 'contact', located: 'contact', location: 'contact',
  };

  var kb = null, df = {}, N = 1, loading = null;

  function tokens(text) {
    return String(text).toLowerCase()
      .replace(/<[^>]+>/g, ' ')
      .replace(/two[\s-]?wheelers?/g, 'twowheeler').replace(/car[\s-]?wash(es)?/g, 'carwash').replace(/e[\s-]?invoic\w*/g, 'einvoice').replace(/e[\s-]?way/g, 'eway')
      .split(/[^a-z0-9]+/)
      .filter(function (w) { return w && STOP.indexOf(w) === -1; })
      .map(function (w) {
        if (SYN[w]) return SYN[w];
        if (w.length > 4 && /ies$/.test(w)) w = w.slice(0, -3) + 'y';
        else if (w.length > 4 && /ing$/.test(w)) w = w.slice(0, -3);
        else if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) w = w.slice(0, -1);
        return SYN[w] || w;
      });
  }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }

  function load() {
    if (loading) return loading;
    loading = fetch('/chat-kb.json').then(function (r) { return r.json(); }).then(function (data) {
      kb = data;
      kb.faq.forEach(function (f) { f.qt = uniq(tokens(f.q)); f.at = uniq(tokens(f.a)); f.tt = uniq(tokens(f.t || '')); });
      kb.pages.forEach(function (p) { p.tt = uniq(tokens(p.t)); p.dt = uniq(tokens(p.d)); });
      N = kb.faq.length;
      kb.faq.forEach(function (f) { uniq(f.qt.concat(f.at)).forEach(function (t) { df[t] = (df[t] || 0) + 1; }); });
    }).catch(function () { kb = { faq: [], pages: [] }; });
    return loading;
  }
  function idf(t) { return Math.log(1 + N / (1 + (df[t] || 0))); }

  function answer(question) {
    var q = uniq(tokens(question));
    if (!q.length) return null;
    var here = location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
    var best = null;
    kb.faq.forEach(function (f) {
      var s = 0, hitQ = 0;
      q.forEach(function (t) {
        var w = idf(t);
        if (f.qt.indexOf(t) !== -1) { s += 3 * w; hitQ++; }
        else if (f.tt.indexOf(t) !== -1) s += 1.5 * w;
        else if (f.at.indexOf(t) !== -1) s += w;
      });
      if (!hitQ) s *= 0.5;
      // Penalise answers to a different question: words in the FAQ's question that the visitor did not use.
      f.qt.forEach(function (t) { if (q.indexOf(t) === -1) s -= 0.3 * idf(t); });
      if (f.url === here) s *= 1.15;
      if (!best || s > best.s) best = { s: s, f: f, hit: hitQ / q.length };
    });
    var pages = kb.pages.map(function (p) {
      var s = 0;
      q.forEach(function (t) { if (p.tt.indexOf(t) !== -1) s += 2 * idf(t); else if (p.dt.indexOf(t) !== -1) s += 0.5 * idf(t); });
      return { s: s, p: p };
    }).filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 3).map(function (x) { return x.p; });
    if (best && best.s >= 1.5 && best.hit >= 0.34) return { faq: best.f, pages: pages };
    return { faq: null, pages: pages };
  }

  // ---- UI ------------------------------------------------------------------------------------
  var ICON_CHAT = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.6A8 8 0 1 1 21 12Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
  var ICON_CLOSE = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  var ICON_SEND = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var wrap = document.createElement('div');
  wrap.className = 'qchat';
  wrap.innerHTML =
    '<button class="qchat-launch" type="button" aria-label="Ask Qelvix" aria-expanded="false" aria-controls="qchatPanel">' + ICON_CHAT + '<span>Ask Qelvix</span></button>' +
    '<div class="qchat-panel" id="qchatPanel" role="dialog" aria-modal="false" aria-labelledby="qchatTitle" hidden>' +
      '<div class="qchat-head"><span class="qchat-avatar">' + ICON_CHAT + '</span><div><p class="qchat-title" id="qchatTitle">Qelvix assistant</p><p class="qchat-sub">Answers from our website. A person replies on WhatsApp.</p></div>' +
      '<button class="qchat-close" type="button" aria-label="Close chat">' + ICON_CLOSE + '</button></div>' +
      '<div class="qchat-log" role="log" aria-live="polite"></div>' +
      '<div class="qchat-chips"></div>' +
      '<form class="qchat-form"><label class="visually-hidden" for="qchatInput">Your question</label><input id="qchatInput" type="text" autocomplete="off" maxlength="300" placeholder="Ask about pricing, trial, features…"><button type="submit" aria-label="Send">' + ICON_SEND + '</button></form>' +
    '</div>';
  document.body.appendChild(wrap);

  var launch = wrap.querySelector('.qchat-launch');
  var panel = wrap.querySelector('.qchat-panel');
  var log = wrap.querySelector('.qchat-log');
  var chipsEl = wrap.querySelector('.qchat-chips');
  var form = wrap.querySelector('.qchat-form');
  var input = wrap.querySelector('input');
  var started = false;

  // On phones the round button would sit over the hero text, so it appears once the visitor scrolls.
  var phone = window.matchMedia ? window.matchMedia('(max-width: 600px)') : null;
  function gate() {
    wrap.classList.toggle('is-waiting', !!(phone && phone.matches) && panel.hidden && window.scrollY < window.innerHeight * 0.5);
  }
  window.addEventListener('scroll', gate, { passive: true });
  if (phone && phone.addEventListener) phone.addEventListener('change', gate);
  gate();

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function waLink(text, label) {
    return '<a class="qchat-wa" href="https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text) + '" target="_blank" rel="noopener">' + label + '</a>';
  }
  function add(role, html) {
    var el = document.createElement('div');
    el.className = 'qchat-msg is-' + role;
    el.innerHTML = html;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }
  function chips(list) {
    chipsEl.innerHTML = list.map(function (c) { return '<button type="button" class="qchat-chip">' + esc(c) + '</button>'; }).join('');
  }
  function open(state) {
    var isOpen = state === undefined ? panel.hidden : state;
    panel.hidden = !isOpen;
    launch.setAttribute('aria-expanded', String(isOpen));
    wrap.classList.toggle('is-open', isOpen);
    if (isOpen) {
      load();
      if (!started) {
        started = true;
        add('bot', '<p>Hi! I can answer questions about Qelvix: pricing, the 30-day free trial, features and the businesses it is built for. What would you like to know?</p>');
        chips(STARTERS);
      }
      setTimeout(function () { input.focus(); }, 50);
    } else {
      launch.focus();
    }
  }
  function reply(question) {
    add('user', '<p>' + esc(question) + '</p>');
    var typing = add('bot is-typing', '<span></span><span></span><span></span>');
    load().then(function () {
      setTimeout(function () {
        typing.remove();
        var low = question.toLowerCase().trim();
        if (/^(hi|hello|hey|hai|namaste|good (morning|afternoon|evening))\b/.test(low) && low.split(/\s+/).length <= 3) {
          add('bot', '<p>Hello! Ask me anything about Qelvix, or pick a question below.</p>');
          chips(STARTERS);
          return;
        }
        if (/^(thanks|thank you|thx|ok|okay|great|cool)\b/.test(low) && low.split(/\s+/).length <= 3) {
          add('bot', '<p>You are welcome. When you are ready, you can <a href="/free-trial">start your 30-day free trial</a> or ' + waLink('Hi Qelvix, I have a question.', 'chat with us on WhatsApp') + '.</p>');
          return;
        }
        var r = answer(question);
        if (r && r.faq) {
          var f = r.faq;
          var more = f.url && f.url !== location.pathname.replace(/\.html$/, '') ? '<p class="qchat-source">From <a href="' + f.url + '">' + esc(f.t || 'our website') + '</a></p>' : '';
          add('bot', '<p>' + f.a + '</p>' + more);
          var next = kb.faq.filter(function (x) { return x !== f && x.url === f.url; }).slice(0, 2).map(function (x) { return x.q; });
          chips(next.concat(['Talk to a person']));
        } else {
          var links = r && r.pages.length ? '<p>These pages may help:</p><ul>' + r.pages.map(function (p) { return '<li><a href="' + p.url + '">' + esc(p.t.split(/ [|:] /)[0]) + '</a></li>'; }).join('') + '</ul>' : '';
          add('bot', '<p>I am not sure about that one. Our team can answer on WhatsApp.</p>' + links + '<p>' + waLink('Hi Qelvix, ' + question, 'Ask on WhatsApp') + '</p>');
          chips(STARTERS.slice(0, 3));
        }
      }, 450);
    });
  }

  launch.addEventListener('click', function () { open(); });
  wrap.querySelector('.qchat-close').addEventListener('click', function () { open(false); });
  panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); open(false); } });
  chipsEl.addEventListener('click', function (e) {
    var b = e.target.closest('.qchat-chip');
    if (!b) return;
    if (b.textContent === 'Talk to a person') {
      add('bot', '<p>Message us on WhatsApp at +91 99479 19201 and a person will reply. ' + waLink('Hi Qelvix, I have a question.', 'Open WhatsApp') + '</p>');
      return;
    }
    reply(b.textContent);
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim();
    if (!q) return;
    input.value = '';
    reply(q);
  });
})();
