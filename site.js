// Shared behaviour for the generated pages (not the home page): the trial and contact forms, the sticky trial bar on
// phones, the blog topic filter and the reading progress bar. The page script before this one defines DEMO_PHONE and
// CONTACT_EMAIL. There is no backend: forms open WhatsApp or the visitor's email app with the details filled in.
(function () {
  'use strict';
  var phone = typeof DEMO_PHONE !== 'undefined' ? DEMO_PHONE : '919947919201';
  var email = typeof CONTACT_EMAIL !== 'undefined' ? CONTACT_EMAIL : 'hello@qelvix.in';

  // ---- Lead forms ----------------------------------------------------------------------------
  document.querySelectorAll('form[data-lead-form]').forEach(function (form) {
    var error = form.querySelector('.lead-error');
    var done = form.querySelector('.lead-done');
    var isContact = form.dataset.source === 'contact';
    var isDemo = form.dataset.source === 'demo';

    function read() {
      var data = {};
      ['name', 'phone', 'business', 'type'].forEach(function (k) {
        var el = form.elements[k];
        data[k] = el ? String(el.value || '').trim() : '';
      });
      return data;
    }
    function valid() {
      var ok = true;
      ['name', 'phone'].forEach(function (k) {
        var el = form.elements[k];
        var good = el.value.trim() !== '' && (k !== 'phone' || /^[0-9+ ()-]{8,}$/.test(el.value.trim()));
        el.setAttribute('aria-invalid', String(!good));
        if (!good && ok) { el.focus(); ok = false; }
      });
      error.hidden = ok;
      return ok;
    }
    function message(d) {
      return [
        isContact ? 'Hi Qelvix, I would like to talk to you about my business.' : isDemo ? 'Hi Qelvix, I would like to book a free demo.' : 'Hi Qelvix, I would like to start the 30-day free trial.',
        'Name: ' + d.name,
        'Phone: ' + d.phone,
        d.business ? 'Business: ' + d.business : '',
        'Type of business: ' + d.type,
        'Page: ' + location.pathname,
      ].filter(Boolean).join('\n');
    }
    function finish(url) {
      window.open(url, '_blank', 'noopener');
      if (done) { done.hidden = false; done.setAttribute('tabindex', '-1'); done.focus(); }
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!valid()) return;
      finish('https://wa.me/' + phone + '?text=' + encodeURIComponent(message(read())));
    });
    var mailBtn = form.querySelector('[data-lead-email]');
    if (mailBtn) mailBtn.addEventListener('click', function () {
      if (!valid()) return;
      var d = read();
      var subject = (isContact ? 'Enquiry from ' : isDemo ? 'Demo request: ' : 'Free trial request: ') + (d.business || d.name);
      finish('mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message(d)));
    });
  });

  // ---- Sticky trial bar (phones): shown once the hero form has scrolled away -------------------
  var bar = document.querySelector('[data-sticky-cta]');
  var start = document.getElementById('start');
  if (bar && start && 'IntersectionObserver' in window) {
    var footer = document.querySelector('.site-footer');
    var formVisible = true, footerVisible = false;
    var update = function () { bar.classList.toggle('is-shown', !formVisible && !footerVisible); };
    new IntersectionObserver(function (es) { formVisible = es[0].isIntersecting || es[0].boundingClientRect.top > 0; update(); }).observe(start);
    if (footer) new IntersectionObserver(function (es) { footerVisible = es[0].isIntersecting; update(); }).observe(footer);
  }

  // ---- Blog topic filter ---------------------------------------------------------------------
  var filter = document.querySelector('[data-topic-filter]');
  var grid = document.querySelector('[data-topic-grid]');
  if (filter && grid) {
    filter.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-topic]');
      if (!btn) return;
      var topic = btn.dataset.topic;
      filter.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      grid.querySelectorAll('.post-card').forEach(function (card) { card.hidden = !!topic && card.dataset.topic !== topic; });
    });
  }

  // ---- Reading progress and the current section in the contents list (blog posts) --------------
  var progress = document.querySelector('[data-read-progress]');
  var article = document.querySelector('.post-body article');
  if (progress && article) {
    var ticking = false;
    var paint = function () {
      var r = article.getBoundingClientRect();
      var total = r.height - window.innerHeight;
      var done = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      progress.style.transform = 'scaleX(' + done.toFixed(3) + ')';
      ticking = false;
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
    paint();
  }
  var tocLinks = document.querySelectorAll('.toc a[href^="#"]');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    tocLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var tocObserver = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        tocLinks.forEach(function (a) { a.classList.remove('is-active'); });
        var link = byId[en.target.id];
        if (link) link.classList.add('is-active');
      });
    }, { rootMargin: '0px 0px -70% 0px' });
    Object.keys(byId).forEach(function (id) {
      var h = document.getElementById(id);
      if (h) tocObserver.observe(h);
    });
  }
})();
