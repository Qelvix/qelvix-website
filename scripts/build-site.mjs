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
//   tools.html, tools/<slug>.html                  free calculators and document makers, from scripts/content/tools.mjs (+ /tools.js, /tools.css)
//   sitemap.xml, llms.txt
//   index.html: the footer link lists, demo video player, industry cards, solution chips, FAQ (+ FAQPage data) and latest guides, between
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
// Guides linked from the header menu. Pinned so a new post does not change the menu on every page.
const NAV_POSTS = ['what-is-erp-for-small-business', 'car-wash-management-software'];
import { pages, homeFaqs, generalFaqs } from './content/pages.mjs';
import { tools, toolCategories } from './content/tools.mjs';
import { depth, keralaDepth, guideLinks } from './content/depth.mjs';
import { trustFacts, industryExtras, landingExtras, landingIcons, moduleFlows, landingVisuals } from './content/extras.mjs';

export const SITE = 'https://www.qelvix.in';
// Build date. A page only takes this as its last-modified date when its HTML really changed (see pageDate below).
const TODAY = new Date().toISOString().slice(0, 10);
const HOME_MODIFIED = '2026-12-06'; // the home page body is edited by hand in index.html: update this with it
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const readText = (name) => readFileSync(join(root, name), 'utf8').replace(/\r\n/g, '\n');

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const icon = (id, cls = 'icon') => `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#i-${id}"/></svg>`;
const check = icon('check');
const arrow = icon('arrow');
const stripTags = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

// The product demo video. Same player on the home page (between the demo-video markers), /demo and /demo-video. The last two get the
// "jump to" buttons. /demo-video is the watch page: the video is its main content, so it alone carries the VideoObject data.
const demoVideo = {
  src: '/media/qelvix-demo.mp4', poster: '/media/qelvix-demo-poster.jpg', uploadDate: '2026-12-23T09:30:00+05:30', duration: 'PT1M20S',
  chapters: [[13, 'Job cards'], [21, 'Customer tracking'], [27, 'GST invoices'], [33, 'Stock and purchasing'], [39, 'Attendance and leave'], [45, 'Payroll'], [51, 'Accounts and GST reports'], [57, 'Dashboards']], chaptersEnd: 64,
};
const clock = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
function videoPlayer({ chapters = false, after = '' } = {}) {
  return `<div class="video-box reveal" data-video>
        <div class="video-frame">
          <video controls playsinline preload="none" width="1920" height="1080" poster="${demoVideo.poster}" aria-label="Qelvix product demo video, 1 minute 20 seconds">
            <source src="${demoVideo.src}" type="video/mp4">
            <a href="${demoVideo.src}">Download the Qelvix demo video</a>
          </video>
          <button class="video-play" type="button" hidden><span class="video-play-label">${icon('play')}Watch the demo (${clock(80)})</span></button>
        </div>${chapters ? `
        <ul class="video-chapters" aria-label="Jump to a part of the video">
${demoVideo.chapters.map(([t, label]) => `          <li><button type="button" data-seek="${t}"><time>${clock(t)}</time>${esc(label)}</button></li>`).join('\n')}
        </ul>` : ''}${after ? `\n        ${after}` : ''}
      </div>
      <script src="/video.js" defer></script>`;
}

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
    ['Start 30-day free trial', '/free-trial'], ['Book a free demo', '/demo'], ['Watch the demo video', '/demo-video'], ['Pricing', '/pricing'], ['Contact us', '/contact'], ['About us', '/about'],
    ['Blog and guides', '/blog'], ['Free business tools', '/tools'], ['FAQ', '/faq'], ['Privacy policy', '/privacy-policy'], ['Terms of service', '/terms']] },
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
  // The "something else" card spans two columns only when that fills the last row of the 3-column grid.
  cards.push(`        <a class="module-card${n % 3 === 1 ? ' module-card-wide' : ''}" href="/contact" aria-labelledby="ind-other" style="--i:${n}">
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

/* Header menus. Each menu is a button that opens a panel (see the Mobile menu script and the .nav-* styles in site.css). */
const NAV_TOOLS = ['gst-invoice-generator', 'gst-calculator', 'salary-slip-generator', 'job-card-maker', 'pf-esi-calculator', 'quotation-maker'];
const NAV_PRODUCT_MODULES = ['jobcards', 'invoices', 'inventory', 'payroll', 'accounting', 'tracking', 'customers', 'reports'];
function navMenus() {
  const mod = (id) => modules.find((m) => m.id === id);
  return [
    { id: 'industries', label: 'Industries', intro: ['Built for your trade', 'One platform with a setup for each kind of business.', ['All industries', '/industries']],
      groups: [{ title: 'Industries', links: industries.map((i) => [i.label, `/industries/${i.slug}`, i.icon]) }] },
    { id: 'product', label: 'Product', intro: ['Fifteen connected modules', 'Switch on what you need today and add the rest as you grow.', ['All modules', '/modules']],
      groups: [
        { title: 'Popular modules', links: NAV_PRODUCT_MODULES.map((id) => [mod(id).short, `/modules/${id}`, mod(id).icon]) },
        { title: 'Platform', links: [['Platform overview', '/platform', 'grid'], ...platform.map((x) => [x.short, `/platform/${x.slug}`, x.icon])] },
      ] },
    { id: 'solutions', label: 'Solutions', intro: ['Start free for 30 days', 'Software for the job you search for, set up with you.', ['Start free trial', '/free-trial']],
      groups: [
        { title: 'Solutions', links: landings.filter((l) => !l.path.startsWith('compare/') && l.nav !== false).map((l) => [l.short, `/${l.path}`, landingIcons[l.path] || 'check']) },
        { title: 'Compare', links: landings.filter((l) => l.path.startsWith('compare/')).map((l) => [l.short, `/${l.path}`, 'checks']) },
      ] },
    { id: 'resources', label: 'Resources', intro: ['Free tools and guides', 'Calculators, invoice makers and how-tos for Indian businesses.', ['All free tools', '/tools']],
      groups: [
        { title: 'Free tools', links: NAV_TOOLS.map((slug) => { const t = tools.find((x) => x.slug === slug); return [t.short, `/tools/${slug}`, t.icon]; }) },
        { title: 'Guides and company', links: [['Blog and guides', '/blog', 'clipboard'], ...NAV_POSTS.map((slug) => posts.find((x) => x.slug === slug)).map((p) => [p.short || p.title, `/blog/${p.slug}`, 'clipboard']), ['FAQ', '/faq', 'chat'], ['About us', '/about', 'users'], ['Contact', '/contact', 'phone']] },
      ] },
  ];
}
function navHtml() {
  const I = '        ';
  return navMenus().map((m) => `${I}<div class="nav-item">
${I}  <button class="nav-trigger" type="button" aria-expanded="false" aria-controls="menu-${m.id}">${m.label}${icon('chevron')}</button>
${I}  <div class="nav-menu${m.groups.length > 1 ? ' nav-menu-wide' : ''}" id="menu-${m.id}">
${I}    <div class="nav-menu-intro">
${I}      <p class="nav-menu-title">${esc(m.intro[0])}</p>
${I}      <p>${esc(m.intro[1])}</p>
${I}      <a class="nav-menu-all" href="${m.intro[2][1]}">${esc(m.intro[2][0])} ${arrow}</a>
${I}    </div>
${m.groups.map((g) => `${I}    <div class="nav-group">
${I}      <p class="nav-group-title">${esc(g.title)}</p>
${I}      <ul>
${g.links.map(([label, href, ic]) => `${I}        <li><a class="nav-link" href="${href}"><span class="nav-link-icon">${icon(ic)}</span>${esc(label)}</a></li>`).join('\n')}
${I}      </ul>
${I}    </div>`).join('\n')}
${I}  </div>
${I}</div>`).join('\n') + `\n${I}<a class="nav-plain" href="/pricing">Pricing</a>`;
}

function updateHome() {
  const raw = readFileSync(join(root, 'index.html'), 'utf8');
  let t = raw.replace(/\r\n/g, '\n');
  t = between(t, 'nav', navHtml());
  t = between(t, 'industries', industryHomeCards());
  t = between(t, 'demo-video', `      ${videoPlayer({ after: '<div class="cta-row"><a class="pill pill-outline pill-lg js-open-demo" href="/demo">Book a free demo</a></div>' })}`, '      ');
  t = between(t, 'solutions', landings.filter((l) => l.home).map((l) => `        <li><a class="chip" href="/${l.path}">${esc(l.short)}</a></li>`).join('\n'));
  t = between(t, 'home-faq', faqHtml(homeFaqs));
  t = between(t, 'home-faq-ld', `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...faqLd(homeFaqs) })}</script>`, '');
  t = between(t, 'posts', posts.slice(0, 3).map((p, i) => postCard(p, i)).join('\n'));
  // Each group is a <details> so phones can fold the footer (closed by the small script after the groups); on wider screens CSS keeps them open.
  t = between(t, 'footer', footerGroups().map((g) => `      <nav class="footer-col" aria-label="${esc(g.title)}">
        <details open>
          <summary><h2>${esc(g.title)}</h2><svg class="icon" aria-hidden="true" focusable="false"><use href="#i-chevron"/></svg></summary>
          <ul>
${g.links.map(([label, href]) => `            <li><a href="${href}">${esc(label)}</a></li>`).join('\n')}
          </ul>
        </details>
      </nav>`).join('\n') + `
      <script>if (window.matchMedia('(max-width: 640px)').matches) document.querySelectorAll('.footer-col details').forEach(function (d) { d.open = false; });</script>`, '      ');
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

/** Marks the current page's link in the header menus, and the menu that holds the current section. */
const NAV_SECTION = { industries: 'industries', modules: 'product', platform: 'product', compare: 'solutions', blog: 'resources', tools: 'resources', faq: 'resources', about: 'resources', contact: 'resources' };
function headerFor(path) {
  let h = header.split(`href="/${path}"`).join(`href="/${path}" aria-current="page"`);
  const first = path.split('/')[0];
  const menu = NAV_SECTION[first] || (landings.some((l) => l.path === path) ? 'solutions' : null);
  if (menu) h = h.replace(`aria-controls="menu-${menu}"`, `aria-controls="menu-${menu}" data-current="true"`);
  return h;
}

/* ------------------------------------------------------------------ page template */

const ORG = { '@id': `${SITE}/#organization` };
const urlOf = (path) => (path ? `${SITE}/${path}` : `${SITE}/`);

/**
 * path: '' | 'about' | 'industries/garage' ...   crumbs: [[name, path], ...] after Home
 * extraLd: more schema.org nodes for the @graph. faqs: adds FAQPage data (the page must show the same questions).
 */
function renderPage({ path, title, description, crumbs = [], body, extraLd = [], faqs, ogType = 'website', noindex = false, head = '', foot = '', bodyClass = '' }) {
  if (title.length > 62) throw new Error(`${path}: title is ${title.length} characters (max 62): ${title}`);
  if (description.length > 160) throw new Error(`${path}: description is ${description.length} characters (max 160)`);
  const url = urlOf(path);
  const graph = [
    { '@type': ogType === 'article' ? 'WebPage' : 'WebPage', '@id': `${url}#webpage`, url, name: title, description, inLanguage: 'en-IN', dateModified: TODAY, isPartOf: { '@id': `${SITE}/#website` }, publisher: ORG },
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
  const ogAlt = 'Qelvix ERP: run your whole business on one platform. Garages, car wash, clinics, salons, restaurants, retail and logistics.';

  // Wide tables scroll sideways on phones: make the scroll area reachable and named for keyboard and screen readers.
  body = body.replace(/<div class="((?:table|compare)-wrap)([^"]*)">/g, '<div class="$1$2" tabindex="0" role="region" aria-label="Table, scroll sideways to see every column">');
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
${noindex ? '' : `<link rel="canonical" href="${url}">\n`}<meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#060B16" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="Qelvix">
<meta property="og:locale" content="en_IN">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}/branding/og-image.png?v=4">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${ogAlt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${SITE}/branding/og-image.png?v=4">
<meta name="twitter:image:alt" content="${ogAlt}">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
${themeScript}
${fontsAndIcons}
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/home.css">
<link rel="stylesheet" href="/site.css">
<link rel="stylesheet" href="/design.css">
${head}</head>
<body class="home${bodyClass ? ' ' + bodyClass : ''}">
<a class="skip-link" href="#main">Skip to main content</a>

${sprite}

${headerFor(path)}

<main id="main">

${body}

</main>

${footer}

${dialog}

${pageScript}
<script src="/site.js" defer></script>
<script src="/chat.js" defer></script>
${foot}
</body>
</html>
`;
}

/* ------------------------------------------------------------------ components */
// Each page type composes its own sections from these. They share the home page's tokens, type and cards, not its layout.

const crumbNav = (crumbs) => crumbs.length
  ? `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>${crumbs.map(([name, p], i) => `<span aria-hidden="true">/</span>${i === crumbs.length - 1 ? `<span aria-current="page">${esc(name)}</span>` : `<a href="/${p}">${esc(name)}</a>`}`).join('')}</nav>`
  : '';

const ctaButtons = (second = { label: 'Book a demo', href: '/demo' }) => `<div class="cta-row">
        <button class="pill pill-accent pill-lg js-open-demo" data-intent="trial" type="button">Start 30-day free trial ${arrow}</button>
        ${second.href ? `<a class="pill pill-outline pill-lg${second.href === '/demo' ? ' js-open-demo' : ''}" href="${second.href}">${esc(second.label)}</a>` : `<button class="pill pill-outline pill-lg js-open-demo" type="button">${esc(second.label)}</button>`}
      </div>`;

const heroTrust = `<ul class="hero-trust" aria-label="What you get">${['30 days free', 'No card needed', 'We set it up with you'].map((t) => `<li>${check}${t}</li>`).join('')}</ul>`;

const h1Html = (lead, accent) => `<h1 id="hero-title">${esc(lead)}${accent ? ` <span class="accent">${esc(accent)}</span>` : ''}</h1>`;

/** Hero. variant: 'split' (copy + visual), 'center' (centred copy, optional visual below), 'plain' (left copy only). */
function hero({ crumbs, eyebrow, h1Lead, h1Accent, lede, second, note = true, aside = '', variant, buttons = true, after = '' }) {
  const v = variant || (aside ? 'split' : 'plain');
  const copy = `${crumbNav(crumbs)}
      <p class="eyebrow">${esc(eyebrow)}</p>
      ${h1Html(h1Lead, h1Accent)}
      <p class="lede">${lede}</p>
      ${buttons ? ctaButtons(second) : ''}
      ${buttons ? heroTrust : ''}
      ${note ? `<p class="hero-note">Pricing is quoted for your setup: <a class="accent" href="/pricing">contact us for pricing</a>.</p>` : ''}`;
  if (v === 'split') {
    return `  <section class="hero page-hero" aria-labelledby="hero-title">
    <div class="wrap page-hero-grid">
      <div class="page-hero-copy">${copy}</div>
      ${aside}
    </div>
  </section>`;
  }
  return `  <section class="hero page-hero${v === 'center' ? ' page-hero-center' : ''}" aria-labelledby="hero-title">
    <div class="wrap">
      <div class="page-hero-copy">${copy}</div>${after ? `\n      ${after}` : ''}
    </div>
  </section>`;
}

const answerBox = (title, text, bullets = []) => `<div class="answer">
        <p class="answer-title">${esc(title)}</p>
        <p>${text}</p>${bullets.length ? `\n        <ul>${bullets.map((b) => `<li>${check}${b}</li>`).join('')}</ul>` : ''}
      </div>`;

function section({ id, alt = false, eyebrow, title, sub, inner, tight = false, center = false, cls = '' }) {
  const hid = `${id}-title`;
  return `  <section class="section${alt ? ' section-alt' : ''}${tight ? ' section-tight' : ''}${cls ? ' ' + cls : ''}" id="${id}" aria-labelledby="${hid}">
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

const videoLd = () => ({ '@type': 'VideoObject', '@id': `${SITE}/demo-video#video`, name: 'Qelvix ERP product demo', description: 'An 80-second look at Qelvix ERP using a sample workshop: job cards, customer tracking, GST invoices, stock and purchasing, attendance, payroll, accounts and reports.',
  thumbnailUrl: [`${SITE}${demoVideo.poster}`], contentUrl: `${SITE}${demoVideo.src}`, uploadDate: demoVideo.uploadDate, duration: demoVideo.duration, inLanguage: 'en-IN', publisher: ORG, mainEntityOfPage: { '@id': `${SITE}/demo-video#webpage` },
  hasPart: demoVideo.chapters.map(([start, name], i) => ({ '@type': 'Clip', name, startOffset: start, endOffset: demoVideo.chapters[i + 1]?.[0] ?? demoVideo.chaptersEnd, url: `${SITE}/demo-video?t=${start}` })) });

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

const faqBlock = (faqs) => `<div class="faq reveal-group">
${faqHtml(faqs)}
      </div>`;

const chips = (links) => `<ul class="chip-list">
${links.map(([label, href]) => `        <li><a class="chip" href="${href}">${esc(label)}</a></li>`).join('\n')}
      </ul>`;

function offerBand(heading = 'Try it free for 30 days. Pricing quoted for your setup.') {
  return `  <section class="section" aria-labelledby="offer-title">
    <div class="wrap">
      <div class="offer reveal" data-reveal="scale">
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

/**
 * The three guides at the end of a post: the ones it names in `related`, then guides that name this post, then the
 * same topic, then the newest. Reads both ways so older posts link to newer ones without editing them.
 */
function moreGuides(p) {
  const named = (p.related || []).map((slug) => {
    const hit = posts.find((o) => o.slug === slug);
    if (!hit || hit === p) throw new Error(`blog/${p.slug}: related post ${slug} is not another post`);
    return hit;
  });
  const links = (o) => (o.related || []).includes(p.slug) || o.body.includes(`"/blog/${p.slug}"`);
  const others = posts.filter((o) => o !== p);
  return [...new Set([...named, ...others.filter(links), ...others.filter((o) => o.tag === p.tag), ...others])].slice(0, 3);
}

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

/* ---- new layout pieces */

/** A small sample screen of the app, built from the home page's .dash styles. */
function appMock(m, label) {
  return `<div class="hero-mock reveal" data-reveal="right">
        <div class="dash" role="group" aria-label="${esc(label)}: a sample screen with sample data">
          <div class="dash-chrome"><span class="dash-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="dash-url">${esc(m.url)}</span><span class="dash-sample">SAMPLE DATA</span></div>
          <div class="dash-main"><div class="dash-view is-active">
            <div class="dash-toolbar"><p class="dash-title">${esc(m.title)}</p><span class="dash-btn">${icon('plus')}New</span></div>
            <div class="dash-kpis dash-kpis-3">${m.kpis.map(([l, v, st]) => `<div class="dash-kpi${st ? ` is-${st}` : ''}"><p class="dash-kpi-label">${esc(l)}</p><p class="dash-kpi-value">${esc(v)}</p></div>`).join('')}</div>
            <div class="dash-card"><ul class="dash-jobs">${m.rows.map(([a, b, s, st]) => `<li class="dash-job"><div class="dash-job-main"><span class="dash-plate">${esc(a)}</span><span class="dash-job-meta">${esc(b)}</span></div><span class="status status-${st}">${esc(s)}</span></li>`).join('')}</ul></div>
          </div></div>
        </div>
        <div class="mock-float" aria-hidden="true"><span class="mock-float-icon">${check}</span><div><p class="mock-float-title">${esc(m.float[0])}</p><p>${esc(m.float[1])}</p></div></div>
      </div>`;
}

/** Hero visual for hub pages: a panel of icon tiles that light up one after another (decorative; the links are below). */
function heroTiles(items, { title, cols = 4 } = {}) {
  return `<div class="hero-tiles reveal" data-reveal="scale" aria-hidden="true" style="--cols:${cols};--count:${items.length}">
        ${title ? `<p class="hero-tiles-title">${esc(title)}</p>` : ''}
        <div class="hero-tiles-grid">${items.map(([ic, label], i) => `<span class="hero-tile" style="--i:${i}"><span class="hero-tile-icon">${icon(ic)}</span><span class="hero-tile-label">${esc(label)}</span></span>`).join('')}</div>
      </div>`;
}

/** Page-specific hero visuals for the company pages (decorative, aria-hidden). */
function heroVisual(kind) {
  if (kind === 'pricing') {
    const rows = [['clipboard', 'Job cards', true], ['receipt', 'Invoicing and billing', true], ['package', 'Inventory', true], ['users', 'Payroll and HR', false], ['landmark', 'Accounting', true], ['bell', 'Marketing and reminders', false]];
    return `<div class="plan-card reveal" data-reveal="scale" aria-hidden="true">
        <div class="plan-head"><p class="plan-title">Build your plan</p><span class="dash-sample">EXAMPLE</span></div>
        <ul class="plan-rows">${rows.map(([ic, label, on], i) => `<li class="plan-row${on ? ' is-on' : ''}" style="--i:${i}"><span class="plan-icon">${icon(ic)}</span><span>${esc(label)}</span><span class="plan-toggle"><i></i></span></li>`).join('')}</ul>
        <div class="plan-foot"><span><strong>4 modules</strong> · 1 branch</span><span class="plan-quote">Price quoted on WhatsApp ${arrow}</span></div>
      </div>`;
  }
  if (kind === 'faq') {
    return `<div class="chat-card reveal" data-reveal="scale" aria-hidden="true">
        <p class="chat-bubble is-q" style="--i:0">Is there a free trial?</p>
        <p class="chat-bubble is-a" style="--i:1">Yes, 30 days with full access. We set it up with you. No card needed.</p>
        <p class="chat-bubble is-q" style="--i:2">Does it make GST e-invoices?</p>
        <p class="chat-bubble is-a" style="--i:3">Yes. E-invoice (IRN) and e-way bills, built from the job card.</p>
      </div>`;
  }
  if (kind === 'industries') return heroTiles(industries.map((i) => [i.icon, i.label]), { title: 'One platform, set up for your trade', cols: 4 });
  if (kind === 'modules') return heroTiles(modules.map((m) => [m.icon, m.short]), { title: 'Switch on what you need', cols: 5 });
  if (kind === 'platform') return heroTiles(platform.map((x) => [x.icon, x.short]).concat([['receipt', 'GST e-invoice'], ['phone', 'Mobile app'], ['grid', '15 modules']]), { title: 'Under every module', cols: 4 });
  return '';
}

const factStrip = (facts, cls = '') => `<ul class="fact-strip${cls ? ' ' + cls : ''} reveal-group">
${facts.map(([ic, strong, text], i) => `        <li style="--i:${i}"><span class="fact-icon">${icon(ic)}</span><span><strong>${esc(strong)}</strong><span>${esc(text)}</span></span></li>`).join('\n')}
      </ul>`;

/** Before and after, side by side. */
const versus = (pains, gains, { before = 'Without Qelvix', after = 'With Qelvix' } = {}) => `<div class="versus">
        <div class="versus-card is-before reveal" data-reveal="left">
          <p class="versus-label">${esc(before)}</p>
          <ul>${pains.map((p) => `<li>${icon('close')}<span>${p}</span></li>`).join('')}</ul>
        </div>
        <div class="versus-arrow" aria-hidden="true">${arrow}</div>
        <div class="versus-card is-after reveal" data-reveal="right">
          <p class="versus-label">${esc(after)}</p>
          <ul>${gains.map((p) => `<li>${check}<span>${p}</span></li>`).join('')}</ul>
        </div>
      </div>`;

/** A section whose heading stays in view on the left while the content scrolls on the right. */
function splitSection({ id, alt = false, eyebrow, title, sub, inner, aside = '' }) {
  const hid = `${id}-title`;
  return `  <section class="section${alt ? ' section-alt' : ''}" id="${id}" aria-labelledby="${hid}">
    <div class="wrap split-sticky">
      <div class="split-head reveal" data-reveal="left">
        ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
        <h2 id="${hid}">${esc(title)}</h2>
        ${sub ? `<p class="section-sub">${sub}</p>` : ''}${aside}
      </div>
      <div class="split-body">
      ${inner}
      </div>
    </div>
  </section>`;
}

const timeline = (steps, labels) => `<ol class="timeline">
${steps.map((s, i) => `        <li class="timeline-item reveal"><span class="timeline-dot" aria-hidden="true">${labels ? esc(labels[i]) : String(i + 1).padStart(2, '0')}</span><div><h3>${esc(s.title)}</h3><p>${s.text}</p></div></li>`).join('\n')}
      </ol>`;

/** Module cards in a bento grid: the first card is large and lists its points. */
const bento = (cards) => `<div class="bento reveal-group">
${cards.map((c, i) => `        <${c.href ? `a href="${c.href}"` : 'div'} class="bento-card${i === 0 ? ' is-lead' : ''}" style="--i:${i}">
          <span class="module-icon">${icon(c.icon || 'check')}</span>
          <h3>${esc(c.title)}</h3>
          <p>${esc(c.text)}</p>${i === 0 && c.points ? `
          <ul class="module-points">${c.points.map((p) => `<li>${check}${esc(p)}</li>`).join('')}</ul>` : ''}${c.href ? `
          <span class="module-link">${esc(c.link || 'Learn more')} ${arrow}</span>` : ''}
        </${c.href ? 'a' : 'div'}>`).join('\n')}
      </div>`;

/** Alternating rows: text on one side, the row's points in a panel on the other. */
const zigzag = (rows) => `<div class="zigzag">
${rows.map((r, i) => `        <div class="zz-row${i % 2 ? ' is-flipped' : ''}">
          <div class="zz-copy reveal" data-reveal="${i % 2 ? 'right' : 'left'}">
            <span class="zz-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <h3>${esc(r.title)}</h3>
            <p>${r.text}</p>
          </div>
          <ul class="zz-panel reveal" data-reveal="${i % 2 ? 'left' : 'right'}">${r.points.map((p) => `<li>${check}<span>${p}</span></li>`).join('')}</ul>
        </div>`).join('\n')}
      </div>`;

/** Feature tiles: each row becomes a tile with its points. */
const tiles = (rows) => `<div class="tiles reveal-group">
${rows.map((r, i) => `        <div class="tile" style="--i:${i}">
          <span class="tile-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <h3>${esc(r.title)}</h3>
          <p>${r.text}</p>
          <ul class="module-points">${r.points.map((p) => `<li>${check}<span>${p}</span></li>`).join('')}</ul>
        </div>`).join('\n')}
      </div>`;

const askAside = `
        <div class="split-ask">
          <p>Still have a question?</p>
          <a class="pill pill-outline" href="https://wa.me/919947919201" target="_blank" rel="noopener">${icon('chat')}Ask on WhatsApp</a>
        </div>`;

const faqSplit = (faqs, title = 'Common questions', { alt = false, eyebrow = 'FAQ' } = {}) => splitSection({ id: 'faq', alt, eyebrow, title, aside: askAside, inner: faqBlock(faqs) });

/** Columns of plain links, used for "related" sections in place of chips. */
const linkCols = (cols) => `<div class="link-cols reveal-group">
${cols.filter((c) => c.links.length).map((c, i) => `        <div class="link-col" style="--i:${i}">
          <h3>${esc(c.title)}</h3>
          <ul>${c.links.map(([label, href]) => `<li><a href="${href}">${esc(label)}${arrow}</a></li>`).join('')}</ul>
        </div>`).join('\n')}
      </div>`;

/** Closing call to action, in place of the home page's contact band. */
const endCta = ({ title = 'Run your business on one platform.', text = 'Start your 30-day free trial. We set it up with you and help you load your data. Pricing is quoted for the modules you choose.', second = { label: 'Talk to us', href: '/contact' } } = {}) => `  <section class="end-cta-section" aria-labelledby="end-cta-title">
    <div class="wrap">
      <div class="end-cta reveal" data-reveal="scale">
        <div>
          <h2 id="end-cta-title">${esc(title)}</h2>
          <p>${text}</p>
        </div>
        <div class="end-cta-actions">
          <button class="pill pill-ink pill-lg js-open-demo" data-intent="trial" type="button">Start 30-day free trial</button>
          <a class="pill pill-ink-outline pill-lg" href="${second.href}">${esc(second.label)}</a>
        </div>
      </div>
    </div>
  </section>`;


/** A road with a small car that drives through the stages of a job (garage page). Decorative: the stops are real text. */
const CAR_SVG = `<svg class="car" viewBox="0 0 120 48" aria-hidden="true" focusable="false">
          <path class="car-body" d="M8 34c0-5 3-8 8-9l10-2 14-11c3-2 6-3 10-3h26c4 0 7 1 10 4l11 10 11 2c5 1 8 4 8 9v4c0 2-1 3-3 3H11c-2 0-3-1-3-3z"/>
          <path class="car-glass" d="M44 14c2-2 4-2 7-2h11v12H34zM67 12h9c3 0 5 1 7 3l8 9H67z"/>
          <rect class="car-light" x="106" y="28" width="6" height="4" rx="2"/>
          <rect class="car-stripe" x="20" y="30" width="80" height="3" rx="1.5"/>
          <g transform="translate(32 40)"><g class="wheel"><circle r="8"/><circle class="hub" r="3"/><path d="M0-7v4M0 3v4M-7 0h4M3 0h4"/></g></g>
          <g transform="translate(92 40)"><g class="wheel"><circle r="8"/><circle class="hub" r="3"/><path d="M0-7v4M0 3v4M-7 0h4M3 0h4"/></g></g>
        </svg>`;
const ECG = 'M0 20h60l8-12 10 26 10-30 8 16h64l8-12 10 26 10-30 8 16h64l8-12 10 26 10-30 8 16h64l8-12 10 26 10-30 8 16h4';
const WHEELS = (xs) => xs.map((x) => `<g transform="translate(${x} 40)"><g class="wheel"><circle r="8"/><circle class="hub" r="3"/><path d="M0-7v4M0 3v4M-7 0h4M3 0h4"/></g></g>`).join('');
const TRUCK_SVG = `<svg class="car truck" viewBox="0 0 120 48" aria-hidden="true" focusable="false">
          <rect class="truck-box" x="4" y="6" width="74" height="30" rx="4"/>
          <rect class="car-stripe" x="12" y="18" width="58" height="3" rx="1.5"/>
          <path class="car-body" d="M80 14h18c3 0 5 1 7 3l8 10c2 2 3 4 3 7v4c0 2-1 3-3 3H80z"/>
          <path class="car-glass" d="M86 18h11c2 0 3 1 4 2l6 8H86z"/>
          <rect class="car-light" x="111" y="31" width="5" height="4" rx="2"/>
          <rect class="truck-base" x="4" y="36" width="112" height="5" rx="2"/>
          ${WHEELS([22, 52, 98])}
        </svg>`;
/** The animated strip under the hero: something moves through the four stages of a job. theme: road, truck, wash, pulse, cut, belt, path. */
function roadSection(road, { id = 'road', moverIcon } = {}) {
  const theme = road.theme || 'path';
  const vehicle = theme === 'road' || theme === 'wash' ? CAR_SVG : theme === 'truck' ? TRUCK_SVG : '';
  const mover = vehicle
    ? `<span class="road-car">${vehicle}<span class="road-puff"><i></i><i></i><i></i></span>${theme === 'wash' ? '<span class="road-bubbles"><i></i><i></i><i></i><i></i><i></i><i></i></span>' : ''}</span>`
    : `<span class="road-car road-badge"><span class="road-badge-icon">${icon(road.mover || moverIcon || 'check')}</span><span class="road-trail"><i></i><i></i><i></i></span></span>`;
  const decor = theme === 'pulse'
    ? '<svg class="road-ecg" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="ecg-base" d="' + ECG + '"/><path class="ecg-run" d="' + ECG + '"/></svg>'
    : theme === 'belt' ? '<span class="road-rollers"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>' : '';
  return `  <section class="road-section" aria-labelledby="${id}-title">
    <div class="wrap">
      <p class="road-title reveal" id="${id}-title">${esc(road.title)}</p>
      <div class="road road-${theme} reveal">
        <ol class="road-stops">
${road.stops.map(([ic, label, sub], i) => `          <li class="road-stop" style="--n:${i}"><span class="road-stop-icon">${icon(ic)}</span><span class="road-stop-text"><strong>${esc(label)}</strong><span>${esc(sub)}</span></span></li>`).join('\n')}
        </ol>
        <div class="road-track" aria-hidden="true"><span class="road-lane"></span>${decor}
        ${mover}</div>
      </div>
    </div>
  </section>`;
}

/* ---- conversion pieces for the trial landing pages */

const BUSINESS_TYPES = ['Garage or service centre', 'Two-wheeler service centre', 'Car wash or detailing', 'Car accessories or automotive', 'Doctor clinic', 'Salon or beauty parlour', 'Retail showroom', 'Logistics', 'Other'];

/** The trial form. site.js opens WhatsApp (or email) with the details; there is no backend. */
function leadForm({ source, title = 'Start your 30-day free trial', sub = 'Leave your number. We call you back and set up Qelvix for your business.', button = 'Start my free trial', type } = {}) {
  return `<form class="lead-card" id="start" data-lead-form data-source="${esc(source)}" novalidate>
        <p class="lead-badge">${icon('calendar')}30 days free · no card</p>
        <h2 class="lead-title">${esc(title)}</h2>
        <p class="lead-sub">${esc(sub)}</p>
        <div class="lead-fields">
          <label class="lead-field"><span>Your name</span><input name="name" type="text" autocomplete="name" required></label>
          <label class="lead-field"><span>Phone or WhatsApp number</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required pattern="[0-9+ ()-]{8,}"></label>
          <label class="lead-field"><span>Business name</span><input name="business" type="text" autocomplete="organization"></label>
          <label class="lead-field"><span>Type of business</span><select name="type">${BUSINESS_TYPES.map((t) => `<option${t === type ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
        </div>
        <p class="lead-error" role="alert" hidden>Please add your name and a phone number we can reach.</p>
        <button class="pill pill-accent pill-lg lead-submit" type="submit">${esc(button)} ${arrow}</button>
        <p class="lead-note">Sends your details on WhatsApp. <button class="lead-email" type="button" data-lead-email>Send by email instead</button></p>
        <div class="lead-done" role="status" hidden>
          <span class="lead-done-icon">${check}</span>
          <p class="lead-title">Thanks, we have your details.</p>
          <p class="lead-sub">Send the message that just opened and we will get back to you to set up your trial.</p>
        </div>
      </form>`;
}

const WA_LINK = 'https://wa.me/919947919201';
const trialButtons = `<div class="cta-row">
          <button class="pill pill-accent pill-lg js-open-demo" data-intent="trial" type="button">Start 30-day free trial ${arrow}</button>
          <a class="pill pill-wa pill-lg" href="${WA_LINK}?text=${encodeURIComponent('Hi Qelvix, I would like to know more.')}" target="_blank" rel="noopener">${icon('chat')}Chat on WhatsApp</a>
        </div>`;

function trialHero({ crumbs, eyebrow, h1Lead, h1Accent, lede, checks, source, type, formTitle, visual }) {
  if (visual) {
    return `  <section class="hero page-hero lp-hero" aria-labelledby="hero-title">
    <div class="wrap page-hero-grid">
      <div class="page-hero-copy">
        ${crumbNav(crumbs)}
        <p class="eyebrow">${esc(eyebrow)}</p>
        ${h1Html(h1Lead, h1Accent)}
        <p class="lede">${lede}</p>
        ${trialButtons}
        ${heroTrust}
        <p class="hero-note">Pricing is quoted for the modules you choose: <a class="accent" href="/pricing">contact us for pricing</a>.</p>
      </div>
      ${appMock(visual.mock, 'Qelvix')}
    </div>
  </section>`;
  }
  return `  <section class="hero page-hero lp-hero" aria-labelledby="hero-title">
    <div class="wrap lp-hero-grid">
      <div class="page-hero-copy">
        ${crumbNav(crumbs)}
        <p class="lp-badge"><span>${icon('star')}</span>${esc(eyebrow)}</p>
        ${h1Html(h1Lead, h1Accent)}
        <p class="lede">${lede}</p>
        <ul class="hero-checks">${checks.map((c) => `<li>${check}${c}</li>`).join('')}</ul>
        <p class="hero-note">Pricing is quoted for the modules you choose: <a class="accent" href="/pricing">contact us for pricing</a>.</p>
      </div>
      <div class="lp-form-wrap reveal" data-reveal="right">
      ${leadForm({ source, type, title: formTitle })}
      </div>
    </div>
  </section>`;
}

const trustBar = () => `  <section class="trust-bar" aria-label="What the free trial includes">
    <div class="wrap">
      ${factStrip(trustFacts, 'fact-strip-5')}
    </div>
  </section>`;

const TRIAL_DAYS = [
  { title: 'We set up your company', text: 'Tell us your business type and the modules you want to try. We create your account with the right setup.' },
  { title: 'Bring your data', text: 'Send your customers, vehicles or stock in Excel and we help you load them. Your team gets their logins.' },
  { title: 'Run your real work', text: 'Open job cards, send bills and WhatsApp updates, and run attendance for a month. Ask us anything on WhatsApp.' },
  { title: 'Decide, no pressure', text: 'If Qelvix fits, we quote a monthly subscription for the modules you keep. If not, you simply stop. No card was ever taken.' },
];
const trialTimeline = (title = 'Your 30 days, step by step.') => section({ id: 'trial-plan', eyebrow: 'How the free trial works', title, center: true, cls: 'section-trial',
  inner: `<ol class="trial-track reveal-group">
${TRIAL_DAYS.map((s, i) => `        <li class="trial-step" style="--i:${i}"><span class="trial-day">${['Day 1', 'First week', 'Weeks 1 to 4', 'Day 30'][i]}</span><h3>${esc(s.title)}</h3><p>${s.text}</p></li>`).join('\n')}
      </ol>` });

const midCta = (title = 'Every feature on this page is in your free trial.', popup = false) => `  <section class="mid-cta-section" aria-label="Start your free trial">
    <div class="wrap">
      <div class="mid-cta reveal" data-reveal="scale">
        <p class="mid-cta-title">${esc(title)}</p>
        <div class="mid-cta-actions">
          ${popup ? `<button class="pill pill-accent pill-lg js-open-demo" data-intent="trial" type="button">Start free trial ${arrow}</button>` : `<a class="pill pill-accent pill-lg" href="#start">Start free trial ${arrow}</a>`}
          <a class="pill pill-wa pill-lg" href="${WA_LINK}" target="_blank" rel="noopener">${icon('chat')}Chat on WhatsApp</a>
        </div>
      </div>
    </div>
  </section>`;

const stickyCtaPopup = `<aside class="sticky-cta" data-sticky-cta aria-label="Start free trial">
  <button class="pill pill-accent js-open-demo" data-intent="trial" type="button">Start 30-day free trial</button>
  <a class="icon-btn sticky-wa" href="https://wa.me/919947919201" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${icon('chat')}</a>
</aside>`;
const stickyCta = `<aside class="sticky-cta" data-sticky-cta aria-label="Start free trial">
  <a class="pill pill-accent" href="#start">Start 30-day free trial</a>
  <a class="icon-btn sticky-wa" href="https://wa.me/919947919201" target="_blank" rel="noopener" aria-label="WhatsApp us">${icon('chat')}</a>
</aside>`;

const compareTable = (c) => `<div class="compare-wrap reveal"><table class="compare">
          <thead><tr>${c.head.map((h, i) => `<th scope="col"${i === 1 ? ' class="is-us"' : ''}>${esc(h)}</th>`).join('')}</tr></thead>
          <tbody>${c.rows.map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((x, i) => `<td${i === 0 ? ' class="is-us"' : ''}>${x}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>
        <p class="compare-note">${c.note}</p>`;

const trialChecks = ['30 days free with full access', 'We set it up and load your data', 'No card needed. Cancel by simply not continuing'];

/* ------------------------------------------------------------------ page builders */

const out = []; // [path, html]
const sitemap = [['', 1.0]];
function emit(path, html, priority = 0.7) {
  out.push([path, html]);
  if (priority !== null) sitemap.push([path, priority]);
}
// In-depth text from scripts/content/depth.mjs, and the extra questions that come with it (kept above the closing price question).
const depthUsed = new Set();
const depthSection = (path, opts = {}) => {
  const d = depth[path];
  if (!d) return '';
  depthUsed.add(path);
  return splitSection({ id: 'in-depth', eyebrow: 'In detail', title: d.title, inner: `<div class="prose reveal">${d.html}</div>`, ...opts });
};
const withDepthFaqs = (path, faqs, extra = depth[path]?.faqs) => (extra ? [...faqs.slice(0, -1), ...extra, faqs[faqs.length - 1]] : faqs);
for (const l of landings) {
  const k = keralaDepth[l.path];
  if (k) { l.prose += k.html; l.faqs = withDepthFaqs(l.path, l.faqs, k.faqs); } else l.faqs = withDepthFaqs(l.path, l.faqs);
  // The support-language page is linked from every other Kerala page, without naming the language there.
  if (l.path.startsWith('kerala/') && l.path !== 'kerala/malayalam-support') l.related = [...l.related, ['Support in your language', '/kerala/malayalam-support']];
}
for (const i of industries) i.faqs = withDepthFaqs(`industries/${i.slug}`, i.faqs);
for (const m of modules) m.faqs = withDepthFaqs(`modules/${m.id}`, m.faqs);
for (const x of platform) x.faqs = withDepthFaqs(`platform/${x.slug}`, x.faqs);
for (const p of Object.keys(keralaDepth)) if (!landings.some((l) => l.path === p)) throw new Error(`depth.mjs: no Kerala page ${p}`);
const ONE_SYSTEM = 'Everything in one system, on your phone or computer';
const industryLinks = (except) => industries.filter((o) => o.slug !== except).map((o) => [o.label, `/industries/${o.slug}`]);

// ---- Industries: product hero with a sample screen, before/after, a sticky workflow timeline, a module bento, reasons in a zigzag.
for (const ind of industries) {
  const path = `industries/${ind.slug}`;
  const x = industryExtras[ind.slug];
  if (!x) throw new Error(`extras.mjs has no industry ${ind.slug}`);
  const crumbs = [['Industries', 'industries'], [ind.label, path]];
  const body = [
    hero({ crumbs, eyebrow: ind.eyebrow, h1Lead: ind.h1Lead, h1Accent: ind.h1Accent, lede: esc(ind.lede), aside: appMock(x.mock, `Qelvix for ${ind.label.toLowerCase()}`) }),
    x.road ? roadSection(x.road) : '',
    `  <section class="fact-band" aria-label="At a glance">
    <div class="wrap">
      ${factStrip(x.facts)}
    </div>
  </section>`,
    section({ id: 'why-switch', eyebrow: 'Why owners switch', title: `Running a ${ind.short} on paper and apps costs you every day.`, center: true,
      inner: `${versus(x.pains, [...ind.answerPoints, ONE_SYSTEM])}
      <div class="answer answer-wide reveal"><p class="answer-title">${esc(ind.answerTitle)}</p><p>${ind.answer}</p></div>` }),
    ind.workflow ? splitSection({ id: 'workflow', alt: true, eyebrow: 'How it works', title: ind.workflowTitle, sub: ind.workflowSub, inner: timeline(ind.workflow) }) : '',
    section({ id: 'what-is-included', eyebrow: "What's inside", title: ind.cardsTitle, sub: esc(ind.cardsSub), inner: bento(ind.cards.map((c) => ({ ...c, link: c.href ? 'See the module' : undefined }))) }),
    ind.rows ? section({ id: 'why', alt: true, eyebrow: 'Why Qelvix', title: ind.rowsTitle, inner: zigzag(ind.rows) }) : '',
    depthSection(path),
    faqSplit(ind.faqs, ind.faqTitle || `${ind.label}: common questions`, { alt: true }),
    section({ id: 'related', tight: true, eyebrow: 'Keep exploring', title: 'Related pages', inner: linkCols([
      { title: 'Solutions', links: ind.related || [] },
      { title: 'Other industries', links: industryLinks(ind.slug).slice(0, 6) },
      { title: 'Guides', links: ind.posts ? relatedPosts(ind.posts).map((p) => [p.short || p.title, `/blog/${p.slug}`]) : [] },
    ]) }),
    endCta({ title: `Try Qelvix in your ${ind.short} free for 30 days.` }),
  ].filter(Boolean).join('\n\n');
  emit(path, renderPage({ path, title: ind.title, description: ind.description, crumbs, body, faqs: ind.faqs, bodyClass: 'page-industry',
    extraLd: [softwareLd(`Qelvix ERP for ${ind.label.toLowerCase()}`, ind.description, urlOf(path))] }), 0.9);
}
{
  const path = 'industries';
  const list = `<div class="index-list reveal-group">
${industries.map((i, n) => `        <a class="index-row" href="/industries/${i.slug}" style="--i:${n}">
          <span class="module-icon">${icon(i.icon)}</span>
          <span class="index-row-copy"><strong>${esc(i.label)}</strong><span>${esc(i.blurb)}</span></span>
          <span class="index-row-facts">${(industryExtras[i.slug]?.facts || []).slice(0, 3).map((f) => `<span>${esc(f[1])}</span>`).join('')}</span>
          <span class="index-row-arrow">${arrow}</span>
        </a>`).join('\n')}
      </div>`;
  const body = [
    hero({ crumbs: [['Industries', path]], variant: 'center', eyebrow: 'Industries', h1Lead: 'Business software for', h1Accent: 'Indian service businesses.',
      lede: 'Qelvix is one platform with a setup for each kind of business. Pick yours to see the screens it switches on, the jobs it handles and the questions owners ask.', after: heroVisual('industries') }),
    `  <section class="section section-tight" aria-label="Industries">
    <div class="wrap">
      ${list}
    </div>
  </section>`,
    section({ id: 'not-listed', alt: true, eyebrow: 'Not listed?', title: 'One platform, switched on for your trade.', center: true,
      sub: 'Every business type uses the same fifteen modules. A general setup lets you switch on only the ones you need. Tell us what you do and we will set it up with you.',
      inner: `<div class="center reveal">${chips(landings.filter((l) => !l.crumbs).map((l) => [l.short, `/${l.path}`]).concat([['Kerala', '/kerala/erp-software']])).replace('chip-list', 'chip-list chip-list-center')}</div>` }),
    endCta(),
  ].join('\n\n');
  emit(path, renderPage({ path, title: 'Industries: Garage, Clinic, Salon & Restaurant | Qelvix', description: 'Qelvix ERP setups for garages, automotive businesses, car washes, doctor clinics, salons, restaurants, retail showrooms and logistics companies in India.', crumbs: [['Industries', path]], body, bodyClass: 'page-hub',
    extraLd: [{ '@type': 'ItemList', name: 'Qelvix industry setups', itemListElement: industries.map((i, n) => ({ '@type': 'ListItem', position: n + 1, name: i.label, url: `${SITE}/industries/${i.slug}` })) }] }), 0.8);
}

// ---- Modules: centred hero with the sample app as a product shot, a short answer, feature tiles, who uses it.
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
const MODULE_GROUPS = [
  ['Front desk', 'Bookings, customers and follow-ups.', ['customers', 'pipeline', 'tracking', 'marketing']],
  ['Shop floor', 'Jobs, stock and deliveries.', ['jobcards', 'inventory', 'purchasing', 'delivery', 'assets']],
  ['Back office', 'Billing, staff, accounts and control.', ['invoices', 'accounting', 'payroll', 'employeeportal', 'reports', 'security']],
];
for (const m of modules) {
  const data = MOD[m.id];
  if (!data) throw new Error(`modules-data.js has no module ${m.id}`);
  const path = `modules/${m.id}`;
  const crumbs = [['Modules', 'modules'], [m.short, path]];
  const first = data.features[0];
  const sidebar = data.features.map((f, i) => `<button type="button" class="module-sidebar-item${i === 0 ? ' active' : ''}" aria-pressed="${i === 0}" data-feature-id="${esc(f.id)}"><span class="material-symbols-outlined" aria-hidden="true">${f.icon}</span>${esc(f.label)}</button>`).join('');
  const demo = `<div class="module-demo-frame product-shot reveal" data-reveal="scale">
        <div class="module-shell">
          <div class="module-sidebar" id="modSidebar" aria-label="Sample screens">${sidebar}</div>
          <div class="module-panel">
            <div class="mockup-bar"><span class="mockup-dot" style="background:#ff5f57"></span><span class="mockup-dot" style="background:#febc2e"></span><span class="mockup-dot" style="background:#28c840"></span><span class="mockup-url" id="modUrl">app.qelvix.in/${m.id}/${esc(first.id)}</span><span class="sample-tag">SAMPLE DATA</span></div>
            <div class="module-panel-body" id="modBody">${first.html}</div>
          </div>
        </div>
        <p class="module-demo-note">Sample screens with sample data. Pick a screen on the left to switch.</p>
      </div>`;
  const group = MODULE_GROUPS.find((g) => g[2].includes(m.id));
  const used = (m.usedBy || []).map((s) => industries.find((x) => x.slug === s)).filter(Boolean);
  const body = [
    hero({ crumbs, variant: 'center', eyebrow: m.eyebrow, h1Lead: m.h1Lead, h1Accent: m.h1Accent, lede: esc(m.lede), note: false, after: demo }),
    moduleFlows[m.id] ? roadSection({ theme: 'path', title: moduleFlows[m.id][0], stops: moduleFlows[m.id][1] }, { id: 'flow', moverIcon: m.icon }) : '',
    `  <section class="section section-tight" aria-label="In short">
    <div class="wrap answer-split">
      <div class="reveal" data-reveal="left">${answerBox(m.answerTitle, m.answer)}</div>
      <ul class="icon-list reveal-group">${(m.answerPoints || []).map((p, i) => `<li style="--i:${i}"><span class="fact-icon">${check}</span><span>${p}</span></li>`).join('')}</ul>
    </div>
  </section>`,
    section({ id: 'features', alt: true, eyebrow: 'Features', title: m.rowsTitle, inner: tiles(m.rows) }),
    depthSection(path),
    used.length ? section({ id: 'used-by', eyebrow: 'Who uses it', title: `Who uses the ${m.short.toLowerCase()} module`, center: true,
      inner: `<div class="used-by reveal-group">${used.map((i, n) => `<a class="used-by-item" href="/industries/${i.slug}" style="--i:${n}"><span class="module-icon">${icon(i.icon)}</span>${esc(i.label)}</a>`).join('')}</div>` }) : '',
    faqSplit(m.faqs, `${m.short}: common questions`, { alt: !used.length }),
    section({ id: 'related', alt: true, tight: true, eyebrow: 'Connected modules', title: 'Works with the rest of Qelvix', inner: linkCols([
      { title: 'Related', links: m.related || [] },
      { title: group ? `${group[0]} modules` : 'Modules', links: (group ? group[2] : []).filter((id) => id !== m.id).map((id) => { const o = modules.find((z) => z.id === id); return [o.short, `/modules/${id}`]; }) },
      { title: 'Platform', links: platform.map((p) => [p.short, `/platform/${p.slug}`]) },
    ]) }),
    endCta({ title: `Try ${m.short.toLowerCase()} free for 30 days.` }),
  ].filter(Boolean).join('\n\n');
  emit(path, renderPage({ path, title: m.title, description: m.description, crumbs, body, faqs: m.faqs, bodyClass: 'page-module',
    head: '<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20,400,0,0" rel="stylesheet">\n',
    foot: demoScript(m.id), extraLd: [softwareLd(`Qelvix ${m.short}`, m.description, urlOf(path))] }), 0.8);
}
{
  const path = 'modules';
  const groups = `<div class="module-groups">
${MODULE_GROUPS.map(([title, sub, ids], gi) => `        <div class="module-group reveal" data-reveal="${['left', 'scale', 'right'][gi]}">
          <p class="eyebrow">${esc(title)}</p>
          <p class="module-group-sub">${esc(sub)}</p>
          <ul>${ids.map((id) => { const o = modules.find((z) => z.id === id); return `<li><a href="/modules/${id}"><span class="nav-link-icon">${icon(o.icon)}</span><span><strong>${esc(o.short)}</strong><span>${esc(o.card)}</span></span></a></li>`; }).join('')}</ul>
        </div>`).join('\n')}
      </div>`;
  const body = [
    hero({ crumbs: [['Modules', path]], variant: 'center', eyebrow: 'Modules', h1Lead: 'Fifteen connected modules.', h1Accent: 'Switch on what you need.',
      lede: 'Every Qelvix module shares the same customers, staff and accounts, so nothing is typed twice. Start with the few you need and add more as you grow.', after: heroVisual('modules') }),
    `  <section class="section section-tight" aria-label="All modules">
    <div class="wrap">
      ${groups}
    </div>
  </section>`,
    section({ id: 'how-they-connect', alt: true, eyebrow: 'Connected', title: 'One job, every module.', center: true, sub: 'A job card becomes an invoice, the invoice posts to your accounts, the parts come out of stock, and the technician’s work counts towards payroll. No retyping.',
      inner: timeline([
        { title: 'Job card', text: 'Complaint, labour and parts recorded on the floor.' },
        { title: 'Invoice', text: 'Lines carried into a GST invoice with e-invoice support.' },
        { title: 'Stock and accounts', text: 'Parts leave stock and the bill posts to your ledger.' },
        { title: 'Payroll and reports', text: 'Attendance and work feed payroll; owners see it all in reports.' },
      ]).replace('class="timeline"', 'class="timeline timeline-row"') }),
    endCta(),
  ].join('\n\n');
  emit(path, renderPage({ path, title: 'Modules: Job Cards, Billing, Inventory & Payroll | Qelvix', description: 'All 15 Qelvix ERP modules: job cards, GST invoicing, inventory, purchasing, payroll and HR, accounting, CRM, reminders, reports and more.', crumbs: [['Modules', path]], body, bodyClass: 'page-hub',
    extraLd: [{ '@type': 'ItemList', name: 'Qelvix ERP modules', itemListElement: modules.map((m, n) => ({ '@type': 'ListItem', position: n + 1, name: m.short, url: `${SITE}/modules/${m.id}` })) }] }), 0.8);
}

// ---- Platform: centred heroes, a wide answer, pillars as a bento, reasons in a zigzag.
{
  const path = 'platform';
  const p = platformIndex;
  const body = [
    hero({ crumbs: [['Platform', path]], variant: 'center', eyebrow: p.eyebrow, h1Lead: p.h1Lead, h1Accent: p.h1Accent, lede: esc(p.lede), note: false, after: heroVisual('platform') }),
    `  <section class="section section-tight" aria-label="In short">
    <div class="wrap"><div class="reveal">${answerBox(p.answerTitle, p.answer, p.answerPoints).replace('class="answer"', 'class="answer answer-wide answer-cols"')}</div></div>
  </section>`,
    section({ id: 'pillars', alt: true, eyebrow: 'The platform', title: p.cardsTitle, inner: bento(platform.map((x) => ({ icon: x.icon, title: x.short, text: x.card, href: `/platform/${x.slug}`, points: x.answerPoints }))) }),
    section({ id: 'why', eyebrow: 'Why it matters', title: p.rowsTitle, inner: zigzag(p.rows) }),
    faqSplit(p.faqs, 'Platform questions', { alt: true }),
    endCta(),
  ].join('\n\n');
  emit(path, renderPage({ path, title: p.title, description: p.description, crumbs: [['Platform', path]], body, faqs: p.faqs, bodyClass: 'page-platform' }), 0.8);
}
for (const x of platform) {
  const path = `platform/${x.slug}`;
  const crumbs = [['Platform', 'platform'], [x.short, path]];
  const others = platform.filter((o) => o.slug !== x.slug).map((o) => [o.short, `/platform/${o.slug}`]);
  const badge = `<div class="platform-badge reveal" data-reveal="right" aria-hidden="true"><span class="platform-badge-icon">${icon(x.icon)}</span>${(x.answerPoints || []).slice(0, 3).map((pt, i) => `<span class="platform-badge-chip" style="--i:${i}">${check}${pt}</span>`).join('')}</div>`;
  const body = [
    hero({ crumbs, eyebrow: x.eyebrow, h1Lead: x.h1Lead, h1Accent: x.h1Accent, lede: esc(x.lede), aside: badge, note: false }),
    `  <section class="section section-tight section-alt" aria-label="In short">
    <div class="wrap"><div class="reveal">${answerBox(x.answerTitle, x.answer).replace('class="answer"', 'class="answer answer-wide"')}</div></div>
  </section>`,
    section({ id: 'features', eyebrow: 'How it works', title: x.rowsTitle, inner: zigzag(x.rows) }),
    depthSection(path, { alt: true }),
    faqSplit(x.faqs, `${x.short}: common questions`),
    section({ id: 'related', tight: true, eyebrow: 'Keep exploring', title: 'Related pages', inner: linkCols([{ title: 'Related', links: x.related || [] }, { title: 'More of the platform', links: others }]) }),
    endCta(),
  ].join('\n\n');
  emit(path, renderPage({ path, title: x.title, description: x.description, crumbs, body, faqs: x.faqs, bodyClass: 'page-platform' }), 0.7);
}

// ---- Keyword landing pages: built to convert. Trial form in the hero, trust bar, before/after, features, the 30-day plan.
function trialPage({ path, crumbs, eyebrow = '30-day free trial', h1Lead, h1Accent, lede, pains, gains, rows, rowsTitle, rowsEyebrow, compare, steps, stepsTitle, prose, faqs, faqTitle, related, postSlugs, type, formTitle, visual, showTrialTimeline = true }) {
  return [
    trialHero({ crumbs, eyebrow, h1Lead, h1Accent, lede, checks: trialChecks, source: path, type, formTitle, visual }),
    visual && visual.road ? roadSection(visual.road, { id: 'flow' }) : '',
    trustBar(),
    pains ? section({ id: 'why-switch', eyebrow: 'Sound familiar?', title: 'What changes when you switch', center: true, inner: versus(pains, gains, { before: 'Today', after: 'With Qelvix' }) }) : '',
    compare ? section({ id: 'compare', alt: true, eyebrow: 'Side by side', title: compare.title, sub: compare.sub, inner: compareTable(compare) }) : '',
    rows ? section({ id: 'features', alt: !compare, eyebrow: rowsEyebrow || 'What you get', title: rowsTitle, inner: zigzag(rows) }) : '',
    midCta(undefined, !!visual),
    steps ? splitSection({ id: 'how', eyebrow: 'How it works', title: stepsTitle, inner: timeline(steps) }) : '',
    prose ? `  <section class="section" aria-label="More detail"><div class="wrap"><div class="prose reveal">${prose}</div></div></section>` : '',
    path ? depthSection(path) : '',
    showTrialTimeline ? trialTimeline() : '',
    faqs ? faqSplit(faqs, faqTitle || 'Common questions', { alt: true }) : '',
    related ? section({ id: 'related', tight: true, eyebrow: 'Keep exploring', title: 'Related pages', inner: linkCols([
      { title: 'Related', links: related },
      { title: 'Guides', links: postSlugs ? relatedPosts(postSlugs).map((p) => [p.short || p.title, `/blog/${p.slug}`]) : [] },
    ]) }) : '',
    `  <section class="section lp-final" aria-labelledby="final-title">
    <div class="wrap lp-final-grid">
      <div class="reveal" data-reveal="left">
        <p class="eyebrow">Ready when you are</p>
        <h2 id="final-title">Start your 30 days free today.</h2>
        <p class="section-sub">No card. We set it up with you and help load your data. Pricing is quoted for the modules you keep: <a class="accent" href="/pricing">contact us for pricing</a>.</p>
        <ul class="hero-checks">${trustFacts.slice(0, 4).map(([, s, t]) => `<li>${check}<span><strong>${esc(s)}.</strong> ${esc(t)}</span></li>`).join('')}</ul>
      </div>
      <div class="reveal" data-reveal="right">${visual ? `<button class="lp-final-card js-open-demo" data-intent="trial" type="button">
        <span class="lp-final-icon">${icon('calendar')}</span>
        <span class="lp-final-copy"><strong>Start your free trial</strong><span>Name and number. It takes a minute.</span></span>
        ${arrow}
      </button>` : `<a class="lp-final-card" href="#start">
        <span class="lp-final-icon">${icon('calendar')}</span>
        <span class="lp-final-copy"><strong>Back to the trial form</strong><span>Name and number. It takes a minute.</span></span>
        ${arrow}
      </a>`}
      <a class="lp-final-card" href="https://wa.me/919947919201" target="_blank" rel="noopener">
        <span class="lp-final-icon">${icon('chat')}</span>
        <span class="lp-final-copy"><strong>Prefer to talk first?</strong><span>WhatsApp +91 99479 19201</span></span>
        ${arrow}
      </a></div>
    </div>
  </section>`,
  ].filter(Boolean).join('\n\n');
}
const LANDING_TYPE = { 'two-wheeler-service-center-software': 'Two-wheeler service centre', 'car-detailing-software': 'Car wash or detailing', 'salon-billing-software': 'Salon or beauty parlour', 'erp-for-small-business': 'Other' };
for (const l of landings) {
  const path = l.path;
  // Local (Kerala and city) pages carry their own crumbs, pains, visual and areaServed; see scripts/content/local.mjs.
  const crumbList = l.crumbs || [[l.short, path]];
  const pains = l.pains || landingExtras[path];
  if (!pains) throw new Error(`extras.mjs has no landing ${path}`);
  const visual = l.visual || landingVisuals[path];
  if (!visual) throw new Error(`extras.mjs has no landingVisuals for ${path}`);
  const faqs = [{ q: l.answerTitle, a: l.answer }, ...l.faqs].filter((f, i, a) => a.findIndex((g) => g.q === f.q) === i);
  const body = trialPage({ path, crumbs: crumbList, eyebrow: l.compare ? 'Switch and try it free for 30 days' : '30-day free trial · set up with you', h1Lead: l.h1Lead, h1Accent: l.h1Accent, lede: l.ledeHtml || esc(l.lede),
    pains, gains: [...l.answerPoints, ONE_SYSTEM].slice(0, 4), rows: l.rows, rowsTitle: l.rowsTitle, rowsEyebrow: l.rowsEyebrow, compare: l.compare,
    steps: l.steps, stepsTitle: l.stepsTitle, prose: l.prose ? `<div class="answer"><p class="answer-title">${esc(l.answerTitle)}</p><p>${l.answer}</p></div>${l.prose}` : null,
    faqs, faqTitle: l.faqTitle, related: l.related, postSlugs: l.posts, type: l.type || LANDING_TYPE[path], visual, showTrialTimeline: l.timeline !== false });
  const extraLd = l.compare ? [] : [softwareLd(`Qelvix ERP: ${l.short}`, l.description, urlOf(path))];
  // City and state pages: a Service with areaServed. There is no published address, so never LocalBusiness.
  if (l.areaServed) extraLd.push({ '@type': 'Service', name: l.short, serviceType: l.serviceType || l.short, url: urlOf(path), provider: ORG,
    areaServed: l.areaServed.map((name) => ({ '@type': /Kerala|India/.test(name) ? (name === 'India' ? 'Country' : 'State') : 'City', name })) });
  emit(path, renderPage({ path, title: l.title, description: l.description, crumbs: crumbList, body, faqs, bodyClass: 'page-landing', foot: stickyCtaPopup, extraLd }), l.priority || 0.8);
}
{
  // The free trial page uses the same conversion layout.
  const path = 'free-trial';
  const faqs = generalFaqs.filter((f) => /trial|cost|import|phone|data safe/i.test(f.q));
  const body = trialPage({ path, crumbs: [['Free trial', path]], eyebrow: 'Free for 30 days · no card', h1Lead: 'Try Qelvix free', h1Accent: 'for 30 days.', formTitle: 'Claim your 30 days free',
    lede: 'Run your real jobs, bills and staff on Qelvix for a month. We set it up for your business and help you load your data. No card needed.',
    rowsEyebrow: 'What you can try', rowsTitle: 'Everything is switched on for your trial.',
    rows: [
      { title: 'Job cards, bookings and live status', text: 'Open jobs, assign technicians or stylists, and send customers a no-login status link.', points: ['<a href="/modules/jobcards">Job cards</a> from intake to delivery', 'Bookings and estimates', '<a href="/platform/whatsapp-updates">WhatsApp updates</a> to customers'] },
      { title: 'GST billing, stock and purchasing', text: 'Turn finished work into GST invoices and keep stock right without counting at night.', points: ['<a href="/modules/invoices">GST invoices</a> with e-invoice and e-way bill', '<a href="/modules/inventory">Stock</a> with low-stock alerts', 'Purchase orders and vendors'] },
      { title: 'Staff, payroll and accounts', text: 'Attendance, salaries with PF and ESI, and accounts that post themselves.', points: ['<a href="/modules/payroll">Payroll</a> and payslips', 'Staff self-service portal', '<a href="/modules/accounting">Accounting</a> and reports'] },
    ],
    faqs, faqTitle: 'Free trial questions', related: [['Pricing', '/pricing'], ['All modules', '/modules'], ['All industries', '/industries'], ['Contact', '/contact']] });
  emit(path, renderPage({ path, title: 'Start 30-Day Free Trial | Qelvix ERP', description: 'Try Qelvix ERP free for 30 days: job cards, GST billing, inventory, payroll and WhatsApp updates, set up for your business. No card needed.',
    crumbs: [['Free trial', path]], body, faqs, bodyClass: 'page-landing', foot: stickyCta }), 0.9);
}

// ---- Blog: featured guide, topic filter and the grid. Posts keep the reading layout with a sticky side card.
{
  const path = 'blog';
  const tags = [...new Set(posts.map((p) => p.tag))];
  const [lead, ...rest] = posts;
  const body = [
    hero({ crumbs: [['Blog', path]], variant: 'center', eyebrow: 'Blog and guides', h1Lead: 'Practical guides for', h1Accent: 'Indian service businesses.',
      lede: 'Formats, checklists and how-tos for garages, car washes, salons, clinics, restaurants and shops: fix everyday problems, bill correctly and bring customers back.', buttons: false, note: false }),
    `  <section class="section section-tight" aria-labelledby="featured-title">
    <div class="wrap">
      <a class="post-featured reveal" data-reveal="scale" href="/blog/${lead.slug}">
        <span class="post-featured-art" aria-hidden="true"><span class="post-featured-icon">${icon('clipboard')}</span><span class="post-featured-lines"><i></i><i></i><i></i><i></i></span></span>
        <span class="post-featured-copy">
          <span class="post-tag">Featured · ${esc(lead.tag)}</span>
          <h2 id="featured-title">${esc(lead.title)}</h2>
          <p>${esc(lead.excerpt)}</p>
          <span class="module-link">Read the guide ${arrow}</span>
        </span>
      </a>
    </div>
  </section>`,
    `  <section class="section section-alt" id="posts" aria-labelledby="posts-title">
    <div class="wrap">
      <div class="blog-head reveal">
        <h2 id="posts-title">All guides</h2>
        <div class="topic-filter" role="group" aria-label="Filter by topic" data-topic-filter>
          <button class="chip" type="button" aria-pressed="true" data-topic="">All</button>
          ${tags.map((t) => `<button class="chip" type="button" aria-pressed="false" data-topic="${esc(t)}">${esc(t)}</button>`).join('\n          ')}
        </div>
      </div>
      <div class="post-grid reveal-group" data-topic-grid>
${rest.map((p, i) => postCard(p, i).replace('<a class="post-card"', `<a class="post-card" data-topic="${esc(p.tag)}"`)).join('\n')}
      </div>
    </div>
  </section>`,
    endCta({ title: 'Put these guides to work.', text: 'Qelvix runs job cards, GST billing, reminders and payroll for you. Try it free for 30 days. Pricing is quoted for the modules you choose.' }),
  ].join('\n\n');
  emit(path, renderPage({ path, title: 'Garage, Car Wash, Salon & Clinic Business Guides | Qelvix', description: 'Free guides for Indian service businesses: vehicle job card format, garage GST invoice format, starting a car wash, salon commission and more.', crumbs: [['Blog', path]], body, bodyClass: 'page-blog',
    extraLd: [{ '@type': 'Blog', '@id': `${SITE}/blog#blog`, name: 'Qelvix blog', url: `${SITE}/blog`, publisher: ORG, blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE}/blog/${p.slug}`, datePublished: p.date })) }] }), 0.7);
}
const guideLink = (p) => {
  if (!guideLinks[p.cta.href]) throw new Error(`depth.mjs has no guideLinks for ${p.cta.href} (${p.slug})`);
  return guideLinks[p.cta.href];
};
for (const p of posts) {
  const path = `blog/${p.slug}`;
  const toc = [...p.body.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map((m) => `<li><a href="#${m[1]}">${m[2]}</a></li>`).join('');
  const words = stripTags(p.body).split(' ').length;
  const minutes = Math.max(3, Math.round(words / 200));
  const more = moreGuides(p);
  const body = [
    `  <div class="read-progress" aria-hidden="true"><span data-read-progress></span></div>
  <section class="hero page-hero post-hero" aria-labelledby="hero-title">
    <div class="wrap">
      ${crumbNav([['Blog', 'blog'], [p.short || p.title, path]])}
      <p class="eyebrow">${esc(p.tag)}</p>
      <h1 id="hero-title">${esc(p.title)}</h1>
      <p class="lede">${esc(p.excerpt)}</p>
      <p class="prose-meta"><span>By the Qelvix team</span><span>Published <time datetime="${p.date}">${new Date(p.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</time></span>${p.updated ? `<span>Updated <time datetime="${p.updated}">${new Date(p.updated).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</time></span>` : ''}<span>${minutes} min read</span></p>
    </div>
  </section>`,
    `  <section class="section section-alt post-body" aria-label="Article">
    <div class="wrap layout-aside">
      <article class="prose">
        <div class="answer"><p class="answer-title">Quick answer</p><p>${p.answer}</p></div>
        ${toc ? `<details class="toc-mobile"><summary>On this page</summary><ol>${toc}</ol></details>` : ''}
${p.body}
        <p class="note guide-link">${guideLink(p)}</p>
      </article>
      <aside class="aside-card" aria-label="Try Qelvix">
        ${toc ? `<nav class="toc" aria-label="On this page"><p>On this page</p><ol>${toc}</ol></nav>` : ''}
        <div class="aside-try">
          <h2>${esc(p.asideTitle || 'Run this in Qelvix')}</h2>
          <p>${esc(p.asideText || 'Qelvix ERP does this for you, with WhatsApp updates for your customers. Try it free for 30 days.')}</p>
          <button class="pill pill-accent js-open-demo" data-intent="trial" type="button">Start free trial</button>
          <a class="pill pill-outline" href="${p.cta.href}">${esc(p.cta.label)}</a>
        </div>
      </aside>
    </div>
  </section>`,
    p.faqs ? faqSplit(p.faqs, 'Common questions') : '',
    section({ id: 'more', alt: !!p.faqs, eyebrow: 'Keep reading', title: 'More guides', inner: postGrid(more) }),
    endCta({ title: 'Stop doing this by hand.', text: 'Qelvix runs it for you, with WhatsApp updates for your customers. Try it free for 30 days. Pricing is quoted for the modules you choose.', second: { label: p.cta.label, href: p.cta.href } }),
  ].filter(Boolean).join('\n\n');
  emit(path, renderPage({ path, title: p.seoTitle || p.title, description: p.description, crumbs: [['Blog', 'blog'], [p.short || p.title, path]], body, faqs: p.faqs, ogType: 'article', bodyClass: 'page-post',
    head: `<meta property="article:published_time" content="${p.date}">\n`,
    extraLd: [{ '@type': 'BlogPosting', '@id': `${urlOf(path)}#article`, headline: p.title, description: p.description, datePublished: p.date, dateModified: p.updated || p.date, inLanguage: 'en-IN',
      author: { '@type': 'Organization', name: 'Qelvix', url: `${SITE}/` }, publisher: ORG, mainEntityOfPage: { '@id': `${urlOf(path)}#webpage` }, image: `${SITE}/branding/og-image.png`, wordCount: words, keywords: p.keywords }] }), 0.6);
}

for (const path of Object.keys(depth)) if (!depthUsed.has(path)) throw new Error(`depth.mjs: no page ${path}`);

// ---- Company and legal pages
const blocks = { videoPlayer, videoLd, heroVisual, heroTiles, hero, section, splitSection, answerBox, cardGrid, featureRows, stepList, faqBlock, faqSplit, chips, offerBand, postGrid, bento, zigzag, tiles, timeline, versus, factStrip, linkCols, endCta, leadForm, trustFacts, esc, icon, check, arrow, generalFaqs, industries, modules, landings };
for (const pg of pages) {
  if (pg.path === 'free-trial') continue; // built above with the landing layout
  const body = pg.body(blocks);
  emit(pg.path, renderPage({ path: pg.path, title: pg.title, description: pg.description, crumbs: pg.crumbs, body, faqs: pg.faqs, noindex: pg.noindex, extraLd: typeof pg.extraLd === 'function' ? pg.extraLd(blocks) : pg.extraLd || [], bodyClass: `page-${pg.kind || 'company'}` }), pg.noindex ? null : (pg.priority || 0.6));
}

// ---- Free tools: the tool itself is the hero; each tool brings its own sections. Every page sells Qelvix next to the tool.
{
  const toolBlocks = { ...blocks, splitSection, stepList, bento };
  const toolHead = '<link rel="stylesheet" href="/tools.css">\n';
  const toolFoot = `${stickyCtaPopup}\n<script src="/tools.js" defer></script>`;
  const catName = Object.fromEntries(toolCategories);
  const toolBadges = `<ul class="tool-badges" aria-label="About this tool">${['Free, no signup', 'Works on your phone', 'Nothing is uploaded'].map((t) => `<li>${check}${t}</li>`).join('')}</ul>`;
  const toolLd = (t, url) => ({ '@type': 'WebApplication', '@id': `${url}#app`, name: `${t.short} by Qelvix`, url, description: t.description,
    applicationCategory: 'BusinessApplication', operatingSystem: 'Any (runs in the web browser)', browserRequirements: 'Requires JavaScript', isAccessibleForFree: true, inLanguage: 'en-IN', publisher: ORG });
  const promoSection = (t) => `  <section class="section section-alt tool-promo" id="qelvix" aria-labelledby="qelvix-title">
    <div class="wrap">
      <div class="section-head reveal center">
        <p class="eyebrow">Made by Qelvix ERP</p>
        <h2 id="qelvix-title">${esc(t.promo.title)}</h2>
        <p class="section-sub">This ${esc(t.short.toLowerCase())} is free to use as often as you like. Qelvix is the business software that does the same job every day, connected to your customers, stock, staff and accounts.</p>
      </div>
      ${versus(t.promo.tool, t.promo.qelvix, { before: 'This free tool', after: 'Qelvix ERP' })}
      <div class="cta-row cta-row-center reveal">
        <button class="pill pill-accent pill-lg js-open-demo" data-intent="trial" type="button">Start 30-day free trial ${arrow}</button>
        <a class="pill pill-outline pill-lg" href="${t.promo.link[1]}">${esc(t.promo.link[0])}</a>
      </div>
      <p class="hero-note center">No card needed. We set it up with you. Pricing is quoted for the modules you choose: <a class="accent" href="/pricing">contact us for pricing</a>.</p>
    </div>
  </section>`;
  for (const t of tools) {
    const path = `tools/${t.slug}`;
    const crumbs = [['Free tools', 'tools'], [t.short, path]];
    if (t.title.length > 62) throw new Error(`${path}: title too long`);
    const own = t.sections(toolBlocks);
    const others = tools.filter((o) => o.slug !== t.slug).sort((a, b) => (b.cat === t.cat) - (a.cat === t.cat)).slice(0, 6);
    const body = [
      `  <section class="hero page-hero tool-hero" aria-labelledby="hero-title">
    <div class="wrap">
      <div class="tool-hero-copy">
        ${crumbNav(crumbs)}
        <p class="eyebrow">${esc(t.eyebrow)}</p>
        ${h1Html(t.h1Lead, t.h1Accent)}
        <p class="lede">${esc(t.lede)}</p>
        ${toolBadges}
      </div>
      ${t.widget()}
    </div>
  </section>`,
      promoSection(t),
      own[0],
      midCta(`Doing this every day? Qelvix does it for you. Free for 30 days.`, true),
      ...own.slice(1),
      faqSplit(t.faqs, `${t.short}: common questions`, { alt: own.length % 2 === 1 }),
      section({ id: 'related', tight: true, eyebrow: 'Keep exploring', title: 'More free tools and related pages', inner: linkCols([
        { title: 'Related', links: t.related },
        { title: 'More free tools', links: others.map((o) => [o.short, `/tools/${o.slug}`]) },
        { title: 'Qelvix ERP', links: [['Start 30-day free trial', '/free-trial'], ['Book a free demo', '/demo'], ['All modules', '/modules'], ['All industries', '/industries'], ['All free tools', '/tools']] },
      ]) }),
      endCta({ title: 'Use the free tool today. Let Qelvix do it every day.', text: 'Qelvix runs billing, job cards, stock, payroll and accounts in one system, with WhatsApp updates for your customers. Try it free for 30 days. Pricing is quoted for the modules you choose.', second: { label: 'Book a free demo', href: '/demo' } }),
    ].filter(Boolean).join('\n\n');
    emit(path, renderPage({ path, title: t.title, description: t.description, crumbs, body, faqs: t.faqs, bodyClass: `page-tool tool-${t.slug}`, head: toolHead, foot: toolFoot,
      extraLd: [toolLd(t, urlOf(path))] }), 0.8);
  }
  // Hub
  const path = 'tools';
  const cards = `<div class="tool-filter" role="group" aria-label="Filter tools by topic" data-tool-filter>
        <button class="chip" type="button" aria-pressed="true" data-cat="">All tools</button>
        ${toolCategories.map(([id, name]) => `<button class="chip" type="button" aria-pressed="false" data-cat="${id}">${esc(name)}</button>`).join('\n        ')}
      </div>
      <div class="tool-cards reveal-group">
${tools.map((t, i) => `        <a class="tool-card" href="/tools/${t.slug}" data-tool-card data-cat="${t.cat}" style="--i:${i}">
          <span class="module-icon">${icon(t.icon)}</span>
          <span class="tool-card-cat">${esc(catName[t.cat])}</span>
          <h3>${esc(t.short)}</h3>
          <p>${esc(t.card)}</p>
          <span class="module-link">Open the tool ${arrow}</span>
        </a>`).join('\n')}
      </div>`;
  const hubFaqs = [
    { q: 'Are these business tools really free?', a: 'Yes. Every calculator and document maker here is free, with no signup and no limit on use. They are made by Qelvix, the business software for Indian small businesses.' },
    { q: 'Is my data uploaded anywhere?', a: 'No. The tools run in your browser. Document makers save your business details on your own device so they are filled in next time. Nothing is sent to Qelvix.' },
    { q: 'How do I save an invoice or payslip as a PDF?', a: 'Tap Download PDF and choose "Save as PDF" in the print window. On a phone, use the print or share option.' },
    { q: 'What is Qelvix?', a: `Qelvix ERP is cloud software that runs job cards, GST billing, stock, purchasing, payroll and accounts in one system, with WhatsApp updates for customers. It has a 30-day free trial; after that it is a monthly subscription for the modules you choose. <a href="/pricing">Contact us for pricing</a>.` },
  ];
  const body = [
    hero({ crumbs: [['Free tools', path]], variant: 'center', eyebrow: 'Free business tools', h1Lead: 'Free tools for', h1Accent: 'Indian small businesses.',
      lede: 'GST calculator, invoice, quotation, receipt and salary slip makers, PF and ESI, margin, break-even and stock calculators. Free, no signup, and they work on your phone.',
      buttons: false, note: false, after: heroTiles(tools.slice(0, 8).map((t) => [t.icon, t.short]), { title: `${tools.length} free tools`, cols: 4 }) }),
    `  <section class="section section-tight" id="all-tools" aria-labelledby="all-tools-title">
    <div class="wrap">
      <h2 id="all-tools-title" class="sr-only">All free tools</h2>
      ${cards}
    </div>
  </section>`,
    section({ id: 'next-step', alt: true, eyebrow: 'When you outgrow the tools', title: 'From a free tool to a system that does it for you', center: true,
      inner: timeline([
        { title: 'Use the free tools', text: 'Make invoices, quotes and payslips and work out GST, PF and margins, as often as you need.' },
        { title: 'Notice the repeat work', text: 'Typing the same customers, items and staff again and again is the sign you need a system.' },
        { title: 'Try Qelvix free for 30 days', text: 'We set it up for your business and help load your data. No card needed.' },
        { title: 'Keep what works', text: 'A monthly subscription for the modules you choose. Contact us for pricing.' },
      ]).replace('class="timeline"', 'class="timeline timeline-row"') }),
    midCta('Billing, job cards, stock and payroll in one system. Try Qelvix free.', true),
    faqSplit(hubFaqs, 'Free tools: common questions'),
    endCta(),
  ].join('\n\n');
  emit(path, renderPage({ path, title: 'Free Business Tools: GST, Invoice & Payroll | Qelvix', description: `${tools.length} free tools for Indian businesses: GST calculator, GST invoice generator, quotation, receipt and salary slip makers, PF and ESI and margin calculators.`,
    crumbs: [['Free tools', path]], body, faqs: hubFaqs, bodyClass: 'page-hub page-tools', head: toolHead, foot: toolFoot,
    extraLd: [{ '@type': 'ItemList', name: 'Free business tools by Qelvix', itemListElement: tools.map((t, n) => ({ '@type': 'ListItem', position: n + 1, name: t.short, url: `${SITE}/tools/${t.slug}` })) }] }), 0.8);
}

/* ------------------------------------------------------------------ write */

for (const dir of ['industries', 'modules', 'platform', 'blog', 'compare', 'tools']) mkdirSync(join(root, dir), { recursive: true });
// VERIFY notes are for the owner, not visitors: collect them, then take them out of the published HTML.
const verify = new Set();
const pageDate = {};
for (const [path, html] of out) {
  const clean = html.replace(/\s*<!-- VERIFY:?\s*([^>]*?)\s*-->/g, (_, note) => { verify.add(`${path}: ${note || '(see source)'}`); return ''; });
  const file = join(root, `${path}.html`);
  const webPageDate = /"dateModified":"(\d{4}-\d{2}-\d{2})"(?=,"isPartOf")/;
  const old = existsSync(file) ? readFileSync(file, 'utf8') : '';
  const oldDate = (old.match(webPageDate) || [])[1];
  // The shared footer is left out: a new footer link does not make every page "updated".
  const content = (t) => t.replace(webPageDate, '').replace(/<footer[\s\S]*<\/footer>/, '');
  const same = oldDate && content(old) === content(clean);
  pageDate[path] = same ? oldDate : TODAY;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, clean.replace(webPageDate, `"dateModified":"${pageDate[path]}"`));
}
if (verify.size) console.log(`To confirm (VERIFY notes, removed from the HTML):\n  ${[...verify].join('\n  ')}`);

// chat-kb.json: what the website assistant (chat.js) answers from. Only site content and owner-confirmed facts.
{
  const faq = [];
  const seen = new Set();
  const add = (q, a, url, title) => {
    const key = q.toLowerCase().trim();
    if (seen.has(key)) return;
    seen.add(key);
    faq.push({ q, a: a.replace(/\s*<!--[\s\S]*?-->/g, '').trim(), url: url === null ? undefined : `/${url}`, t: title });
  };
  const own = [
    ['How do I contact Qelvix? What is your phone number or email?', 'WhatsApp or call <a href="tel:+919947919201">+91 99479 19201</a> (also <a href="tel:+919744735749">+91 97447 35749</a>), or email <a href="mailto:hello@qelvix.in">hello@qelvix.in</a>. WhatsApp is the fastest way to reach us.', 'contact', 'Contact'],
    ['How long is the free trial? What is included in the trial?', 'The free trial is 30 days with full access. We set up Qelvix for your business and help you load your customers and stock. No card needed. See the <a href="/free-trial">free trial</a>.', 'free-trial', '30-day free trial'],
    ['Can I use Qelvix for my business? Is it right for my clinic, salon, garage or shop?', `Qelvix has setups for ${industries.map((i) => i.label.toLowerCase()).join(', ')}, and a general setup for other businesses. Pick yours on the <a href="/industries">industries page</a> or tell us about your business on WhatsApp.`, 'industries', 'Industries'],
    ['Can my customers track their vehicle service status?', 'Yes. Every job has a live status page that customers open from a link or QR code with no login, and they also get WhatsApp updates as the job moves.', 'modules/tracking', 'Live vehicle tracking'],
    ['Can I get a demo?', 'Yes. Book one on the <a href="/demo">free demo page</a>, tap <strong>Book a demo</strong> at the top of any page, or message us on WhatsApp with your business type, and we will show you Qelvix set up for your kind of business.', 'contact', 'Contact'],
    ['How do I start the free trial? How do I sign up?', 'Fill in the short form on the <a href="/free-trial">free trial page</a> or tap <strong>Free trial</strong> at the top. We set up your company, help you load your data, and you use Qelvix free for 30 days. No card needed.', 'free-trial', '30-day free trial'],
    ['What modules does Qelvix have? What features are there?', `Qelvix has ${modules.length} connected modules: ${modules.map((m) => m.short.toLowerCase()).join(', ')}. You switch on the ones you need. See <a href="/modules">all modules</a>.`, 'modules', 'Modules'],
    ['Which industries do you support?', `Qelvix has setups for ${industries.map((i) => i.label.toLowerCase()).join(', ')}. See <a href="/industries">all industries</a>.`, 'industries', 'Industries'],
    ['Where is your office? What is your address?', 'We work with businesses across India remotely, so we do not list an office address. Reach us on WhatsApp at +91 99479 19201 or email hello@qelvix.in.', 'contact', 'Contact'],
    ['Is there a mobile app? Does it work on Android or iPhone?', 'Yes. Qelvix has a mobile app, and it also runs in the browser at app.qelvix.in on any phone, tablet or computer.', 'platform/cloud-and-mobile', 'Cloud and mobile access'],
    ['Does Qelvix support GST e-invoice and e-way bill?', 'Yes. Qelvix makes GST invoices and supports e-invoicing (IRN) and e-way bills.', 'modules/invoices', 'Invoicing and billing'],
    ['Does payroll handle PF and ESI?', 'Yes. Qelvix payroll handles PF and ESI, with attendance, payroll runs and payslips.', 'modules/payroll', 'Payroll and HR'],
    ['Do WhatsApp messages cost extra?', 'WhatsApp updates are built into Qelvix. Meta charges for WhatsApp Business messages, and you pay those charges directly to Meta.', 'platform/whatsapp-updates', 'WhatsApp customer updates'],
  ];
  own.forEach(([q, a, u, t]) => add(q, a, u, t));
  generalFaqs.forEach((f) => add(f.q, f.a, 'faq', 'FAQ'));
  for (const pg of pages) (pg.faqs || []).forEach((f) => add(f.q, f.a, pg.path, pg.title.split(/[|:]/)[0].trim()));
  for (const i of industries) { add(i.answerTitle, i.answer, `industries/${i.slug}`, i.label); i.faqs.forEach((f) => add(f.q, f.a, `industries/${i.slug}`, i.label)); }
  for (const m of modules) { add(m.answerTitle, m.answer, `modules/${m.id}`, m.short); m.faqs.forEach((f) => add(f.q, f.a, `modules/${m.id}`, m.short)); }
  add(platformIndex.answerTitle, platformIndex.answer, 'platform', 'Platform');
  platformIndex.faqs.forEach((f) => add(f.q, f.a, 'platform', 'Platform'));
  for (const x of platform) { add(x.answerTitle, x.answer, `platform/${x.slug}`, x.short); x.faqs.forEach((f) => add(f.q, f.a, `platform/${x.slug}`, x.short)); }
  for (const l of landings) { add(l.answerTitle, l.answer, l.path, l.short); l.faqs.forEach((f) => add(f.q, f.a, l.path, l.short)); }
  for (const t of tools) t.faqs.forEach((f) => add(f.q, f.a, `tools/${t.slug}`, t.short));
  for (const p of posts) { add(p.title, `${p.answer} <a href="/blog/${p.slug}">Read the full guide</a>.`, `blog/${p.slug}`, p.short || p.title); (p.faqs || []).forEach((f) => add(f.q, f.a, `blog/${p.slug}`, p.short || p.title)); }
  const pagesIndex = out.filter(([path, html]) => !html.includes('noindex')).map(([path, html]) => ({
    url: `/${path}`, t: (html.match(/<title>([^<]+)<\/title>/) || [])[1].replace(/&amp;/g, '&'), d: (html.match(/<meta name="description" content="([^"]+)"/) || [])[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"'),
  }));
  writeFileSync(join(root, 'chat-kb.json'), JSON.stringify({ faq, pages: pagesIndex }));
  console.log(`chat-kb.json: ${faq.length} answers, ${pagesIndex.length} pages.`);
}

// Sitemaps: sitemap.xml is an index that points to one sub-sitemap for the blog and one for every other page.
const urlset = (list) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${list.map(([p, pr]) => `  <url><loc>${urlOf(p)}</loc><lastmod>${lastmodOf(p)}</lastmod><priority>${pr.toFixed(1)}</priority></url>`).join('\n')}
</urlset>
`;
const lastmodOf = (p) => pageDate[p] || HOME_MODIFIED;
const isBlog = ([p]) => p === 'blog' || p.startsWith('blog/');
const isTool = ([p]) => p === 'tools' || p.startsWith('tools/');
const subSitemaps = [['sitemap-pages.xml', sitemap.filter((u) => !isBlog(u) && !isTool(u))], ['sitemap-blog.xml', sitemap.filter(isBlog)], ['sitemap-tools.xml', sitemap.filter(isTool)]];
for (const [name, list] of subSitemaps) writeFileSync(join(root, name), urlset(list));
writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${subSitemaps.map(([name, list]) => `  <sitemap><loc>${SITE}/${name}</loc><lastmod>${list.reduce((m, [p]) => (lastmodOf(p) > m ? lastmodOf(p) : m), '')}</lastmod></sitemap>`).join('\n')}
</sitemapindex>
`);

// llms.txt: a plain summary for AI answer engines (llmstxt.org format), with links to the pages that answer most questions.
const line = (title, path, note) => `- [${title}](${urlOf(path)})${note ? `: ${note}` : ''}`;
writeFileSync(join(root, 'llms.txt'), `# Qelvix ERP

> Qelvix ERP is cloud business management software for small and growing businesses in India: garages and two-wheeler service centres, car washes and detailing studios, doctor clinics, salons and beauty parlours, restaurants and restaurant chains, retail showrooms and logistics companies. It connects job cards, bookings, GST-ready invoicing, inventory, purchasing, payroll and HR, and accounting, and keeps customers updated with a no-login live status link and WhatsApp messages. It supports GST invoicing with e-invoice (IRN) and e-way bills, and PF and ESI in payroll. It has a mobile app and also runs in a web browser on phones, tablets and computers. Qelvix offers a 30-day free trial, then a monthly subscription based on the modules a business chooses. Prices are not published: contact Qelvix for pricing. WhatsApp messaging charges set by Meta are paid directly to Meta.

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

## Free tools
${line('All free business tools', 'tools', 'Free calculators and document makers, no signup.')}
${tools.map((t) => line(t.short, `tools/${t.slug}`, t.card)).join('\n')}

## Company
${line('Pricing', 'pricing', 'No public price list; contact Qelvix for a quote. 30-day free trial.')}
${line('Free trial', 'free-trial', '30 days, set up with you.')}
${line('Demo video', 'demo-video', '80 seconds, with a sample workshop.')}
${line('About Qelvix', 'about')}
${line('FAQ', 'faq')}
${line('Contact', 'contact')}

## Guides
${posts.map((p) => line(p.title, `blog/${p.slug}`, p.excerpt)).join('\n')}
`);

console.log(`Wrote ${out.length} pages, sitemap.xml index (${subSitemaps.map(([n, l]) => `${n}: ${l.length} URLs`).join(', ')}) and llms.txt.`);
