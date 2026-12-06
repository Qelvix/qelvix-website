// Builds every page of the site except the home page, and keeps the generated parts of the home page in step.
//
//   node scripts/build-site.mjs
//
// What it writes:
//   industries/<slug>.html, industries.html        from scripts/content/industries.mjs (+ scripts/industries-data.mjs)
//   modules/<id>.html, modules.html                from scripts/content/modules.mjs (+ modules-data.js for the sample screens)
//   platform.html, platform/<slug>.html            from scripts/content/platform.mjs
//   <slug>.html, compare/<slug>.html               keyword landing pages, from scripts/content/landing.mjs
//   blog.html, blog/<slug>.html                    from scripts/content/blog.mjs
//   about, contact, pricing, free-trial, faq, privacy-policy, terms, 404   from scripts/content/pages.mjs
//   sitemap.xml, llms.txt
//   index.html: the footer link lists, industry cards, solution chips, FAQ (+ FAQPage data) and latest guides, between
//   their <!-- name:start --> / <!-- name:end --> markers. Everything else on the home page is hand-written.
//
// The header, footer, icon sprite, contact band, demo/trial dialog and page scripts are cut out of index.html at build
// time, so every page matches the home page. If index.html changes so that a marker is gone, this script fails loudly.
//
// Content rules (see the notes at the top of each content file): no prices, always "contact for pricing"; the 30-day free
// trial is the offer; no invented testimonials, customer counts or ratings; every product claim must be something the
// app does. Lines marked VERIFY in the content files are reasonable but unconfirmed and are listed in the PR.
//
// Re-run after editing index.html or any content file, and commit the output. Vercel just serves the files.
import { mkdirSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { industries } from './content/industries.mjs';
import { modules } from './content/modules.mjs';
import { platform, platformIndex } from './content/platform.mjs';
import { landings } from './content/landing.mjs';
import { posts } from './content/blog.mjs';
import { pages, homeFaqs, generalFaqs } from './content/pages.mjs';

export const SITE = 'https://www.qelvix.in';
const TODAY = '2026-12-06';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const readText = (name) => readFileSync(join(root, name), 'utf8').replace(/\r\n/g, '\n');

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const icon = (id, cls = 'icon') => `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#i-${id}"/></svg>`;
const check = icon('check');
const arrow = icon('arrow');
const stripTags = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/* ------------------------------------------------------------------ home page: generated blocks */

function between(text, name, inner, indent = '        ') {
  const start = `<!-- ${name}:start -->`;
  const end = `<!-- ${name}:end -->`;
  const a = text.indexOf(start);
  const b = text.indexOf(end);
  if (a === -1 || b === -1 || b < a) throw new Error(`index.html is missing the ${name}:start / ${name}:end markers`);
  return text.slice(0, a + start.length) + '\n' + inner + (inner ? '\n' : '') + indent + text.slice(b);
}

const footerGroups = () => [
  { title: 'Industries', links: [...industries.map((i) => [i.label, `/industries/${i.slug}`]), ['All industries', '/industries']] },
  { title: 'Modules', links: [
    ['Job cards', '/modules/jobcards'], ['Invoicing and billing', '/modules/invoices'], ['Inventory and warranties', '/modules/inventory'],
    ['Payroll and HR', '/modules/payroll'], ['Accounting', '/modules/accounting'], ['Live vehicle tracking', '/modules/tracking'],
    ['All modules', '/modules'], ['Platform', '/platform']] },
  { title: 'Solutions', links: landings.filter((l) => l.footer).map((l) => [l.short, `/${l.path}`]) },
  { title: 'Company', links: [
    ['About us', '/about'], ['Contact', '/contact'], ['Pricing', '/pricing'], ['30-day free trial', '/free-trial'],
    ['Blog and guides', '/blog'], ['FAQ', '/faq'], ['Privacy policy', '/privacy-policy'], ['Terms of service', '/terms']] },
];

function faqHtml(faqs, indent = '        ') {
  return faqs.map((f) => `${indent}<details>
${indent}  <summary>${esc(f.q)}${icon('chevron')}</summary>
${indent}  <div class="faq-answer">${f.a.split('\n\n').map((p) => `<p>${p}</p>`).join('')}</div>
${indent}</details>`).join('\n');
}
const faqLd = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) } })),
});

function postCard(p, i, indent = '        ') {
  return `${indent}<a class="post-card" href="/blog/${p.slug}" style="--i:${i}">
${indent}  <span class="post-tag">${esc(p.tag)}</span>
${indent}  <h3>${esc(p.title)}</h3>
${indent}  <p>${esc(p.excerpt)}</p>
${indent}  <span class="module-link">Read the guide ${arrow}</span>
${indent}</a>`;
}

function industryHomeCards() {
  const cards = industries.map((ind, i) => `        <a class="module-card" href="/industries/${ind.slug}" aria-labelledby="ind-${ind.slug}" style="--i:${i}">
          <div class="module-top">
            <span class="module-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <span class="module-icon">${icon(ind.icon)}</span>
          </div>
          <h3 id="ind-${ind.slug}">${esc(ind.label)}</h3>
          <p>${esc(ind.blurb)}</p>
          <span class="module-link">See the ${esc(ind.short)} setup ${arrow}</span>
        </a>`);
  const n = industries.length;
  cards.push(`        <a class="module-card module-card-wide" href="/contact" aria-labelledby="ind-other" style="--i:${n}">
          <div class="module-top">
            <span class="module-num" aria-hidden="true">${String(n + 1).padStart(2, '0')}</span>
            <span class="module-icon">${icon('chat')}</span>
          </div>
          <h3 id="ind-other">Something else?</h3>
          <p>Tell us what your business does. A general setup lets you switch on only the modules you need.</p>
          <span class="module-link">Talk to us ${arrow}</span>
        </a>`);
  return cards.join('\n\n');
}

function updateHome() {
  const raw = readFileSync(join(root, 'index.html'), 'utf8');
  let t = raw.replace(/\r\n/g, '\n');
  t = between(t, 'industries', industryHomeCards());
  t = between(t, 'solutions', landings.filter((l) => l.home).map((l) => `        <li><a class="chip" href="/${l.path}">${esc(l.short)}</a></li>`).join('\n'));
  t = between(t, 'home-faq', faqHtml(homeFaqs));
  t = between(t, 'home-faq-ld', `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...faqLd(homeFaqs) })}</script>`, '');
  t = between(t, 'posts', posts.slice(0, 3).map((p, i) => postCard(p, i)).join('\n'));
  t = between(t, 'footer', footerGroups().map((g) => `      <nav class="footer-col" aria-label="${esc(g.title)}">
        <h2>${esc(g.title)}</h2>
        <ul>
${g.links.map(([label, href]) => `          <li><a href="${href}">${esc(label)}</a></li>`).join('\n')}
        </ul>
      </nav>`).join('\n'), '      ');
  if (t !== raw) writeFileSync(join(root, 'index.html'), t);
}

updateHome();

/* ------------------------------------------------------------------ shell cut from index.html */

const home = readText('index.html');
function cut(source, start, end) {
  const a = source.indexOf(start);
  if (a === -1) throw new Error(`index.html no longer contains: ${start}`);
  const b = source.indexOf(end, a);
  if (b === -1) throw new Error(`index.html no longer contains ${end} after: ${start}`);
  return source.slice(a, b + end.length);
}
const fixLinks = (html) => html.replace(/href="#(industries|modules|platform|faq|pricing)"/g, 'href="/#$1"');

const sprite = cut(home, '<svg class="sprite"', '</svg>');
const header = fixLinks(cut(home, '<header class="site-header">', '</header>'));
const footer = fixLinks(cut(home, '<footer class="site-footer">', '</footer>'));
const contactBand = cut(home, '<section class="cta" id="contact"', '</section>');

const scriptOpen = '<script>\n  // ---- Contact settings';
const dialogStart = home.indexOf('<div class="dialog-overlay" id="demoModalOverlay">');
const scriptStart = home.indexOf(scriptOpen);
if (dialogStart === -1 || scriptStart === -1) throw new Error('index.html no longer has the demo dialog or the page script');
const dialog = home.slice(dialogStart, scriptStart).trimEnd();
const tabListsAt = home.indexOf('  // ---- Tab lists', scriptStart);
const mobileMenuAt = home.indexOf('  // ---- Mobile menu', scriptStart);
const scriptEnd = home.indexOf('</script>', mobileMenuAt);
if (tabListsAt === -1 || mobileMenuAt === -1 || scriptEnd === -1) throw new Error('index.html page script sections moved');
const pageScript = '<script>\n' + home.slice(scriptStart + '<script>\n'.length, tabListsAt) + home.slice(mobileMenuAt, scriptEnd) + '</script>';
const themeScript = cut(home, '<script>\n  (function () {\n    var theme = null;', '</script>');
const fontsAndIcons = home.slice(
  home.indexOf('<link rel="preconnect" href="https://fonts.googleapis.com">'),
  home.indexOf('<link rel="stylesheet" href="styles.css">'),
).trimEnd();
if (!fontsAndIcons.includes('fonts.googleapis.com') || !fontsAndIcons.includes('rel="icon"')) throw new Error('index.html head links moved');

/** Marks the header link for the current section with aria-current. */
function headerFor(path) {
  const section = '/' + path.split('/')[0];
  return header.replace(new RegExp(`<a href="${section.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}">`), `<a href="${section}" aria-current="page">`);
}

/* ------------------------------------------------------------------ page template */

const ORG = { '@id': `${SITE}/#organization` };
const urlOf = (path) => (path ? `${SITE}/${path}` : `${SITE}/`);

/**
 * path: '' | 'about' | 'industries/garage' ...   crumbs: [[name, path], ...] after Home
 * extraLd: more schema.org nodes for the @graph. faqs: adds FAQPage data (the page must show the same questions).
 */
function renderPage({ path, title, description, crumbs = [], body, extraLd = [], faqs, ogType = 'website', noindex = false, head = '', foot = '' }) {
  if (title.length > 70) throw new Error(`${path}: title is ${title.length} characters (max 70): ${title}`);
  if (description.length > 160) throw new Error(`${path}: description is ${description.length} characters (max 160)`);
  const url = urlOf(path);
  const graph = [
    { '@type': ogType === 'article' ? 'WebPage' : 'WebPage', '@id': `${url}#webpage`, url, name: title, description, inLanguage: 'en-IN', isPartOf: { '@id': `${SITE}/#website` }, publisher: ORG },
  ];
  if (crumbs.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [['Home', ''], ...crumbs].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: urlOf(p) })),
    });
  }
  if (faqs && faqs.length) graph.push(faqLd(faqs));
  graph.push(...extraLd);
  const jsonLd = { '@context': 'https://schema.org', '@graph': graph };
  const ogAlt = 'Qelvix ERP: run your whole business on one platform. Garages, car wash, clinics, salons, retail and logistics.';

  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
${noindex ? '' : `<link rel="canonical" href="${url}">\n`}<meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0A1019" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="Qelvix ERP">
<meta property="og:locale" content="en_IN">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}/branding/og-image.png?v=2">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${ogAlt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${SITE}/branding/og-image.png?v=2">
<meta name="twitter:image:alt" content="${ogAlt}">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
${themeScript}
${fontsAndIcons}
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/home.css">
<link rel="stylesheet" href="/site.css">
${head}</head>
<body class="home">
<a class="skip-link" href="#main">Skip to main content</a>

${sprite}

${headerFor(path)}

<main id="main">

${body}

  ${contactBand}

</main>

${footer}

${dialog}

${pageScript}
${foot}
</body>
</html>
`;
}

/* ------------------------------------------------------------------ components */

const crumbNav = (crumbs) => crumbs.length
  ? `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>${crumbs.map(([name, p], i) => `<span aria-hidden="true">/</span>${i === crumbs.length - 1 ? `<span aria-current="page">${esc(name)}</span>` : `<a href="/${p}">${esc(name)}</a>`}`).join('')}</nav>`
  : '';

const ctaButtons = (second = { label: 'Request a demo' }) => `<div class="cta-row">
        <button class="pill pill-accent pill-lg js-open-demo" data-intent="trial" type="button">Start 30-day free trial</button>
        ${second.href ? `<a class="pill pill-outline pill-lg" href="${second.href}">${esc(second.label)}</a>` : `<button class="pill pill-outline pill-lg js-open-demo" type="button">${esc(second.label)}</button>`}
      </div>`;

function hero({ crumbs, eyebrow, h1Lead, h1Accent, lede, second, note = true, aside = '' }) {
  const copy = `${crumbNav(crumbs)}
      <p class="eyebrow">${esc(eyebrow)}</p>
      <h1 id="hero-title">${esc(h1Lead)}${h1Accent ? ` <span class="accent">${esc(h1Accent)}</span>` : ''}</h1>
      <p class="lede">${lede}</p>
      ${ctaButtons(second)}
      ${note ? `<p class="hero-note"><strong>30 days free.</strong> Pricing is quoted for your setup: <a class="accent" href="/pricing">contact us for pricing</a>.</p>` : ''}`;
  return `  <section class="hero page-hero" aria-labelledby="hero-title">
    <div class="wrap${aside ? ' page-hero-grid' : ''}">
      ${aside ? `<div>${copy}</div>\n      ${aside}` : copy}
    </div>
  </section>`;
}

const answerBox = (title, text, bullets = []) => `<div class="answer">
        <p class="answer-title">${esc(title)}</p>
        <p>${text}</p>${bullets.length ? `\n        <ul>${bullets.map((b) => `<li>${check}${b}</li>`).join('')}</ul>` : ''}
      </div>`;

function section({ id, alt = false, eyebrow, title, sub, inner, tight = false, center = false }) {
  const hid = `${id}-title`;
  return `  <section class="section${alt ? ' section-alt' : ''}${tight ? ' section-tight' : ''}" id="${id}" aria-labelledby="${hid}">
    <div class="wrap">
      <div class="section-head reveal${center ? ' center' : ''}">
        ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
        <h2 id="${hid}">${esc(title)}</h2>
        ${sub ? `<p class="section-sub">${sub}</p>` : ''}
      </div>
      ${inner}
    </div>
  </section>`;
}

function cardGrid(cards, { linkLabel = 'See it in action' } = {}) {
  return `<div class="module-grid reveal-group">
${cards.map((c, i) => {
    const tag = c.href ? 'a' : 'div';
    const open = c.href ? `<a class="module-card" href="${c.href}" style="--i:${i}">` : `<div class="module-card module-card-static" style="--i:${i}">`;
    return `        ${open}
          <div class="module-top">
            <span class="module-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <span class="module-icon">${icon(c.icon || 'check')}</span>
          </div>
          <h3>${esc(c.title)}</h3>
          <p>${esc(c.text)}</p>${c.points && c.points.length ? `
          <ul class="module-points">
${c.points.map((p) => `            <li>${check}${esc(p)}</li>`).join('\n')}
          </ul>` : ''}${c.href ? `\n          <span class="module-link">${esc(c.link || linkLabel)} ${arrow}</span>` : ''}
        </${tag}>`;
  }).join('\n\n')}
      </div>`;
}

const featureRows = (rows) => `<div class="feature-rows">
${rows.map((r) => `        <div class="feature-row reveal">
          <div><h3>${esc(r.title)}</h3><p>${r.text}</p></div>
          <ul class="module-points">${r.points.map((p) => `<li>${check}<span>${p}</span></li>`).join('')}</ul>
        </div>`).join('\n')}
      </div>`;

const stepList = (items, four = false) => `<ol class="steps${four ? ' steps-4' : ''} reveal-group">
${items.map((s, i) => `        <li class="step" style="--i:${i}"><h3>${esc(s.title)}</h3><p>${s.text}</p></li>`).join('\n')}
      </ol>`;

const faqBlock = (faqs) => `<div class="faq reveal">
${faqHtml(faqs)}
      </div>`;

const chips = (links) => `<ul class="chip-list">
${links.map(([label, href]) => `        <li><a class="chip" href="${href}">${esc(label)}</a></li>`).join('\n')}
      </ul>`;

function offerBand(heading = 'Try it free for 30 days. Pricing quoted for your setup.') {
  return `  <section class="section" aria-labelledby="offer-title">
    <div class="wrap">
      <div class="offer reveal">
        <div>
          <p class="eyebrow">Free trial</p>
          <h2 id="offer-title">${esc(heading)}</h2>
          <p>We set up Qelvix for your business and you use it free for 30 days. After that it is a monthly subscription for the modules you choose. Contact us for pricing any time.</p>
          <div class="cta-row">
            <button class="pill pill-accent pill-lg js-open-demo" data-intent="trial" type="button">Start free trial</button>
            <a class="pill pill-outline pill-lg" href="/pricing">Contact for pricing</a>
          </div>
        </div>
        <ul class="offer-list">
          <li>${check}30 days free, full access</li>
          <li>${check}Setup and data import help</li>
          <li>${check}WhatsApp customer updates included</li>
          <li>${check}Works on phone, tablet and computer</li>
        </ul>
      </div>
    </div>
  </section>`;
}

const postGrid = (list) => `<div class="post-grid reveal-group">
${list.map((p, i) => postCard(p, i)).join('\n')}
      </div>`;

const relatedPosts = (slugs) => posts.filter((p) => slugs.includes(p.slug));

const softwareLd = (name, description, url) => ({
  '@type': 'SoftwareApplication',
  name,
  description,
  url,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web browser, mobile app',
  publisher: ORG,
  isPartOf: { '@id': `${SITE}/#software` },
});

/* ------------------------------------------------------------------ page builders */

const out = []; // [path, html]
const sitemap = [['', 1.0]];
function emit(path, html, priority = 0.7) {
  out.push([path, html]);
  if (priority !== null) sitemap.push([path, priority]);
}

// ---- Industries
for (const ind of industries) {
  const path = `industries/${ind.slug}`;
  const others = industries.filter((o) => o.slug !== ind.slug).map((o) => [o.label, `/industries/${o.slug}`]);
  const body = [
    hero({ crumbs: [['Industries', 'industries'], [ind.label, path]], eyebrow: ind.eyebrow, h1Lead: ind.h1Lead, h1Accent: ind.h1Accent, lede: esc(ind.lede),
      aside: `<div class="reveal">${answerBox(ind.answerTitle, ind.answer, ind.answerPoints)}</div>` }),
    section({ id: 'what-is-included', alt: true, eyebrow: "What's inside", title: ind.cardsTitle, sub: esc(ind.cardsSub), inner: cardGrid(ind.cards) }),
    ind.workflow ? section({ id: 'workflow', eyebrow: 'How it works', title: ind.workflowTitle, sub: ind.workflowSub, inner: stepList(ind.workflow, ind.workflow.length === 4) }) : '',
    ind.rows ? section({ id: 'why', alt: true, eyebrow: 'Why Qelvix', title: ind.rowsTitle, inner: featureRows(ind.rows) }) : '',
    offerBand(),
    section({ id: 'faq', alt: true, eyebrow: 'FAQ', title: ind.faqTitle || `${ind.label}: common questions`, inner: faqBlock(ind.faqs) }),
    section({ id: 'related', eyebrow: 'Keep exploring', title: 'Related pages', inner: `${ind.related ? chips(ind.related) : ''}
      <div class="also"><h3 class="also-title">Qelvix for other kinds of business</h3>${chips(others)}</div>${ind.posts ? `
      <div class="also"><h3 class="also-title">Guides</h3>${postGrid(relatedPosts(ind.posts))}</div>` : ''}` }),
  ].filter(Boolean).join('\n\n');
  emit(path, renderPage({ path, title: ind.title, description: ind.description, crumbs: [['Industries', 'industries'], [ind.label, path]], body, faqs: ind.faqs,
    extraLd: [softwareLd(`Qelvix ERP for ${ind.label.toLowerCase()}`, ind.description, urlOf(path))] }), 0.9);
}
{
  const path = 'industries';
  const body = [
    hero({ crumbs: [['Industries', path]], eyebrow: 'Industries', h1Lead: 'Business software for', h1Accent: 'Indian service businesses.',
      lede: 'Qelvix is one platform with a setup for each kind of business. Pick yours to see the screens it switches on, the jobs it handles and the questions owners ask.' }),
    section({ id: 'list', alt: true, eyebrow: 'Pick your industry', title: 'Seven setups, one platform.', inner: cardGrid(industries.map((i) => ({ icon: i.icon, title: i.label, text: i.blurb, href: `/industries/${i.slug}`, link: `See the ${i.short} setup` }))) }),
    section({ id: 'solutions', eyebrow: 'Popular searches', title: 'Looking for something specific?', inner: chips(landings.map((l) => [l.short, `/${l.path}`])) }),
    offerBand(),
  ].join('\n\n');
  emit(path, renderPage({ path, title: 'Industries: Garage, Car Wash, Clinic & Salon Software | Qelvix', description: 'Qelvix ERP setups for garages, automotive businesses, car washes, doctor clinics, salons, retail showrooms and logistics companies in India.', crumbs: [['Industries', path]], body }), 0.8);
}

// ---- Modules
const mctx = {};
vm.createContext(mctx);
vm.runInContext(readText('modules-data.js') + '\n;globalThis.__MODULES = MODULES;', mctx);
const MOD = mctx.__MODULES;
const demoScript = (id) => `<script src="/modules-data.js"></script>
<script>
  // Sample screens for this module (modules-data.js). The first screen is in the HTML already; this makes the list clickable.
  (function () {
    var mod = MODULES[${JSON.stringify(id)}];
    var side = document.getElementById('modSidebar');
    var body = document.getElementById('modBody');
    var url = document.getElementById('modUrl');
    if (!mod || !side) return;
    side.querySelectorAll('.module-sidebar-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = mod.features.find(function (x) { return x.id === btn.dataset.featureId; });
        if (!f) return;
        body.innerHTML = f.html;
        url.textContent = 'app.qelvix.in/${id}/' + f.id;
        side.querySelectorAll('.module-sidebar-item').forEach(function (b) {
          var on = b === btn; b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on));
        });
      });
    });
  })();
</script>`;
for (const m of modules) {
  const data = MOD[m.id];
  if (!data) throw new Error(`modules-data.js has no module ${m.id}`);
  const path = `modules/${m.id}`;
  const first = data.features[0];
  const sidebar = data.features.map((f, i) => `<button type="button" class="module-sidebar-item${i === 0 ? ' active' : ''}" aria-pressed="${i === 0}" data-feature-id="${esc(f.id)}"><span class="material-symbols-outlined" aria-hidden="true">${f.icon}</span>${esc(f.label)}</button>`).join('');
  const demo = `<div class="module-demo-frame reveal">
        <div class="module-shell">
          <div class="module-sidebar" id="modSidebar" aria-label="Sample screens">${sidebar}</div>
          <div class="module-panel">
            <div class="mockup-bar"><span class="mockup-dot" style="background:#ff5f57"></span><span class="mockup-dot" style="background:#febc2e"></span><span class="mockup-dot" style="background:#28c840"></span><span class="mockup-url" id="modUrl">app.qelvix.in/${m.id}/${esc(first.id)}</span><span class="sample-tag">SAMPLE DATA</span></div>
            <div class="module-panel-body" id="modBody">${first.html}</div>
          </div>
        </div>
        <p class="module-demo-note">Sample screens with sample data. Pick a screen on the left to switch.</p>
      </div>`;
  const others = modules.filter((o) => o.id !== m.id).map((o) => [o.short, `/modules/${o.id}`]);
  const body = [
    hero({ crumbs: [['Modules', 'modules'], [m.short, path]], eyebrow: m.eyebrow, h1Lead: m.h1Lead, h1Accent: m.h1Accent, lede: esc(m.lede) }),
    section({ id: 'demo', alt: true, eyebrow: 'See it', title: m.demoTitle || `See ${m.short.toLowerCase()} in Qelvix`, inner: demo }),
    `  <section class="section section-tight" aria-label="In short">
    <div class="wrap">${answerBox(m.answerTitle, m.answer, m.answerPoints)}</div>
  </section>`,
    section({ id: 'features', alt: true, eyebrow: 'Features', title: m.rowsTitle, inner: featureRows(m.rows) }),
    m.usedBy ? section({ id: 'used-by', eyebrow: 'Who uses it', title: `Who uses the ${m.short.toLowerCase()} module`, inner: chips(m.usedBy.map((s) => { const i = industries.find((x) => x.slug === s); return [i.label, `/industries/${s}`]; })) }) : '',
    offerBand(),
    section({ id: 'faq', alt: true, eyebrow: 'FAQ', title: `${m.short}: common questions`, inner: faqBlock(m.faqs) }),
    section({ id: 'related', eyebrow: 'Connected modules', title: 'Works with the rest of Qelvix', inner: `${m.related ? chips(m.related) : ''}<div class="also"><h3 class="also-title">Other modules</h3>${chips(others)}</div>` }),
  ].filter(Boolean).join('\n\n');
  emit(path, renderPage({ path, title: m.title, description: m.description, crumbs: [['Modules', 'modules'], [m.short, path]], body, faqs: m.faqs,
    head: '<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20,400,0,0" rel="stylesheet">\n',
    foot: demoScript(m.id), extraLd: [softwareLd(`Qelvix ${m.short}`, m.description, urlOf(path))] }), 0.8);
}
{
  const path = 'modules';
  const body = [
    hero({ crumbs: [['Modules', path]], eyebrow: 'Modules', h1Lead: 'Fifteen connected modules.', h1Accent: 'Switch on what you need.',
      lede: 'Every Qelvix module shares the same customers, staff and accounts, so nothing is typed twice. Start with the few you need and add more as you grow.' }),
    section({ id: 'list', alt: true, eyebrow: 'All modules', title: 'Front desk, shop floor and back office.', inner: cardGrid(modules.map((m) => ({ icon: m.icon, title: m.short, text: m.card, href: `/modules/${m.id}`, link: 'See the module' }))) }),
    offerBand(),
  ].join('\n\n');
  emit(path, renderPage({ path, title: 'ERP Modules: Job Cards, Billing, Inventory, Payroll | Qelvix', description: 'All 15 Qelvix ERP modules: job cards, GST invoicing, inventory, purchasing, payroll and HR, accounting, CRM, reminders, reports and more.', crumbs: [['Modules', path]], body }), 0.8);
}

// ---- Platform
{
  const path = 'platform';
  const p = platformIndex;
  const body = [
    hero({ crumbs: [['Platform', path]], eyebrow: p.eyebrow, h1Lead: p.h1Lead, h1Accent: p.h1Accent, lede: esc(p.lede),
      aside: `<div class="reveal">${answerBox(p.answerTitle, p.answer, p.answerPoints)}</div>` }),
    section({ id: 'pillars', alt: true, eyebrow: 'The platform', title: p.cardsTitle, inner: cardGrid(platform.map((x) => ({ icon: x.icon, title: x.short, text: x.card, href: `/platform/${x.slug}`, link: 'Learn more' }))) }),
    section({ id: 'why', eyebrow: 'Why it matters', title: p.rowsTitle, inner: featureRows(p.rows) }),
    offerBand(),
    section({ id: 'faq', alt: true, eyebrow: 'FAQ', title: 'Platform questions', inner: faqBlock(p.faqs) }),
  ].join('\n\n');
  emit(path, renderPage({ path, title: p.title, description: p.description, crumbs: [['Platform', path]], body, faqs: p.faqs }), 0.8);
}
for (const x of platform) {
  const path = `platform/${x.slug}`;
  const others = platform.filter((o) => o.slug !== x.slug).map((o) => [o.short, `/platform/${o.slug}`]);
  const body = [
    hero({ crumbs: [['Platform', 'platform'], [x.short, path]], eyebrow: x.eyebrow, h1Lead: x.h1Lead, h1Accent: x.h1Accent, lede: esc(x.lede),
      aside: `<div class="reveal">${answerBox(x.answerTitle, x.answer, x.answerPoints)}</div>` }),
    section({ id: 'features', alt: true, eyebrow: 'How it works', title: x.rowsTitle, inner: featureRows(x.rows) }),
    offerBand(),
    section({ id: 'faq', alt: true, eyebrow: 'FAQ', title: `${x.short}: common questions`, inner: faqBlock(x.faqs) }),
    section({ id: 'related', eyebrow: 'Keep exploring', title: 'Related pages', inner: `${x.related ? chips(x.related) : ''}<div class="also"><h3 class="also-title">More of the platform</h3>${chips(others)}</div>` }),
  ].join('\n\n');
  emit(path, renderPage({ path, title: x.title, description: x.description, crumbs: [['Platform', 'platform'], [x.short, path]], body, faqs: x.faqs }), 0.7);
}

// ---- Keyword landing pages
for (const l of landings) {
  const path = l.path;
  const crumbs = l.path.startsWith('compare/') ? [['Compare', 'compare/garageplug-alternative'], [l.short, path]] : [[l.short, path]];
  const crumbList = l.path.startsWith('compare/') ? [[l.short, path]] : crumbs;
  const body = [
    hero({ crumbs: crumbList, eyebrow: l.eyebrow, h1Lead: l.h1Lead, h1Accent: l.h1Accent, lede: esc(l.lede),
      aside: `<div class="reveal">${answerBox(l.answerTitle, l.answer, l.answerPoints)}</div>` }),
    l.compare ? section({ id: 'compare', alt: true, eyebrow: 'Side by side', title: l.compare.title, sub: l.compare.sub, inner: `<div class="compare-wrap reveal"><table class="compare">
          <thead><tr>${l.compare.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
          <tbody>${l.compare.rows.map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>
        <p class="compare-note">${l.compare.note}</p>` }) : '',
    l.rows ? section({ id: 'features', alt: !l.compare, eyebrow: l.rowsEyebrow || 'What you get', title: l.rowsTitle, inner: featureRows(l.rows) }) : '',
    l.steps ? section({ id: 'how', alt: !!l.compare, eyebrow: 'How it works', title: l.stepsTitle, inner: stepList(l.steps, l.steps.length === 4) }) : '',
    l.prose ? `  <section class="section" aria-label="More detail"><div class="wrap"><div class="prose reveal">${l.prose}</div></div></section>` : '',
    offerBand(),
    section({ id: 'faq', alt: true, eyebrow: 'FAQ', title: l.faqTitle || 'Common questions', inner: faqBlock(l.faqs) }),
    section({ id: 'related', eyebrow: 'Keep exploring', title: 'Related pages', inner: `${chips(l.related)}${l.posts ? `<div class="also"><h3 class="also-title">Guides</h3>${postGrid(relatedPosts(l.posts))}</div>` : ''}` }),
  ].filter(Boolean).join('\n\n');
  emit(path, renderPage({ path, title: l.title, description: l.description, crumbs: crumbList, body, faqs: l.faqs,
    extraLd: l.compare ? [] : [softwareLd(`Qelvix ERP: ${l.short}`, l.description, urlOf(path))] }), l.priority || 0.8);
}

// ---- Blog
{
  const path = 'blog';
  const tags = [...new Set(posts.map((p) => p.tag))];
  const body = [
    hero({ crumbs: [['Blog', path]], eyebrow: 'Blog and guides', h1Lead: 'Practical guides for', h1Accent: 'Indian service businesses.',
      lede: 'Formats, checklists and how-tos for garages, car washes, salons and clinics: how to run the shop floor, bill correctly and bring customers back.', note: false, second: { label: 'Contact us', href: '/contact' } }),
    section({ id: 'posts', alt: true, eyebrow: `${posts.length} guides`, title: 'Latest guides', sub: `Topics: ${tags.map(esc).join(', ')}.`, inner: postGrid(posts) }),
    offerBand(),
  ].join('\n\n');
  emit(path, renderPage({ path, title: 'Blog: Garage, Car Wash, Salon & Clinic Business Guides | Qelvix', description: 'Free guides for Indian service businesses: vehicle job card format, garage GST invoice format, starting a car wash, salon commission and more.', crumbs: [['Blog', path]], body,
    extraLd: [{ '@type': 'Blog', '@id': `${SITE}/blog#blog`, name: 'Qelvix blog', url: `${SITE}/blog`, publisher: ORG, blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE}/blog/${p.slug}`, datePublished: p.date })) }] }), 0.7);
}
for (const p of posts) {
  const path = `blog/${p.slug}`;
  const toc = [...p.body.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map((m) => `<li><a href="#${m[1]}">${m[2]}</a></li>`).join('');
  const words = stripTags(p.body).split(' ').length;
  const minutes = Math.max(3, Math.round(words / 200));
  const more = posts.filter((o) => o.slug !== p.slug).slice(0, 3);
  const body = [
    `  <section class="hero page-hero" aria-labelledby="hero-title">
    <div class="wrap">
      ${crumbNav([['Blog', 'blog'], [p.short || p.title, path]])}
      <p class="eyebrow">${esc(p.tag)}</p>
      <h1 id="hero-title">${esc(p.title)}</h1>
      <p class="lede">${esc(p.excerpt)}</p>
      <p class="prose-meta"><span>By the Qelvix team</span><span>Published <time datetime="${p.date}">${new Date(p.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</time></span><span>${minutes} min read</span></p>
    </div>
  </section>`,
    `  <section class="section section-alt" aria-label="Article">
    <div class="wrap layout-aside">
      <article class="prose">
        <div class="answer"><p class="answer-title">Quick answer</p><p>${p.answer}</p></div>
${p.body}
      </article>
      <aside class="aside-card" aria-label="Try Qelvix">
        <h2>${esc(p.asideTitle || 'Run this in Qelvix')}</h2>
        <p>${esc(p.asideText || 'Qelvix ERP does this for you, with WhatsApp updates for your customers. Try it free for 30 days.')}</p>
        <button class="pill pill-accent js-open-demo" data-intent="trial" type="button">Start free trial</button>
        <a class="pill pill-outline" href="${p.cta.href}">${esc(p.cta.label)}</a>
        ${toc ? `<nav class="toc" aria-label="On this page"><p>On this page</p><ol>${toc}</ol></nav>` : ''}
      </aside>
    </div>
  </section>`,
    p.faqs ? section({ id: 'faq', eyebrow: 'FAQ', title: 'Common questions', inner: faqBlock(p.faqs) }) : '',
    section({ id: 'more', alt: !p.faqs ? false : true, eyebrow: 'Keep reading', title: 'More guides', inner: postGrid(more) }),
  ].filter(Boolean).join('\n\n');
  emit(path, renderPage({ path, title: p.seoTitle || p.title, description: p.description, crumbs: [['Blog', 'blog'], [p.short || p.title, path]], body, faqs: p.faqs, ogType: 'article',
    head: `<meta property="article:published_time" content="${p.date}">\n`,
    extraLd: [{ '@type': 'BlogPosting', '@id': `${urlOf(path)}#article`, headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, inLanguage: 'en-IN',
      author: { '@type': 'Organization', name: 'Qelvix', url: `${SITE}/` }, publisher: ORG, mainEntityOfPage: { '@id': `${urlOf(path)}#webpage` }, image: `${SITE}/branding/og-image.png`, wordCount: words, keywords: p.keywords }] }), 0.6);
}

// ---- Company and legal pages
const blocks = { hero, section, answerBox, cardGrid, featureRows, stepList, faqBlock, chips, offerBand, postGrid, esc, icon, check, arrow, generalFaqs, industries, modules, landings };
for (const pg of pages) {
  const body = pg.body(blocks);
  emit(pg.path, renderPage({ path: pg.path, title: pg.title, description: pg.description, crumbs: pg.crumbs, body, faqs: pg.faqs, noindex: pg.noindex, extraLd: pg.extraLd || [] }), pg.noindex ? null : (pg.priority || 0.6));
}

/* ------------------------------------------------------------------ write */

for (const dir of ['industries', 'modules', 'platform', 'blog', 'compare']) mkdirSync(join(root, dir), { recursive: true });
// VERIFY notes are for the owner, not visitors: collect them, then take them out of the published HTML.
const verify = new Set();
for (const [path, html] of out) {
  const clean = html.replace(/\s*<!-- VERIFY:?\s*([^>]*?)\s*-->/g, (_, note) => { verify.add(`${path}: ${note || '(see source)'}`); return ''; });
  writeFileSync(join(root, `${path}.html`), clean);
}
if (verify.size) console.log(`To confirm (VERIFY notes, removed from the HTML):\n  ${[...verify].join('\n  ')}`);

writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map(([p, pr]) => `  <url><loc>${urlOf(p)}</loc><lastmod>${TODAY}</lastmod><priority>${pr.toFixed(1)}</priority></url>`).join('\n')}
</urlset>
`);

// llms.txt: a plain summary for AI answer engines (llmstxt.org format), with links to the pages that answer most questions.
const line = (title, path, note) => `- [${title}](${urlOf(path)})${note ? `: ${note}` : ''}`;
writeFileSync(join(root, 'llms.txt'), `# Qelvix ERP

> Qelvix ERP is cloud business management software for small and growing businesses in India: garages and two-wheeler service centres, car washes and detailing studios, doctor clinics, salons and beauty parlours, retail showrooms and logistics companies. It connects job cards, bookings, GST-ready invoicing, inventory, purchasing, payroll and HR, and accounting, and keeps customers updated with a no-login live status link and WhatsApp messages. It supports GST invoicing with e-invoice (IRN) and e-way bills, and PF and ESI in payroll. It has a mobile app and also runs in a web browser on phones, tablets and computers. Qelvix offers a 30-day free trial, then a monthly subscription based on the modules a business chooses. Prices are not published: contact Qelvix for pricing. WhatsApp messaging charges set by Meta are paid directly to Meta.

Contact: hello@qelvix.in, +91 99479 19201 (phone and WhatsApp), ${SITE}/contact

## Industries
${industries.map((i) => line(i.label, `industries/${i.slug}`, i.blurb)).join('\n')}

## Modules
${modules.map((m) => line(m.short, `modules/${m.id}`, m.card)).join('\n')}

## Platform
${line('Platform overview', 'platform', platformIndex.description)}
${platform.map((x) => line(x.short, `platform/${x.slug}`, x.card)).join('\n')}

## Solutions
${landings.map((l) => line(l.short, l.path, l.description)).join('\n')}

## Company
${line('Pricing', 'pricing', 'No public price list; contact Qelvix for a quote. 30-day free trial.')}
${line('Free trial', 'free-trial', '30 days, set up with you.')}
${line('About Qelvix', 'about')}
${line('FAQ', 'faq')}
${line('Contact', 'contact')}

## Guides
${posts.map((p) => line(p.title, `blog/${p.slug}`, p.excerpt)).join('\n')}
`);

console.log(`Wrote ${out.length} pages, sitemap.xml (${sitemap.length} URLs) and llms.txt.`);
