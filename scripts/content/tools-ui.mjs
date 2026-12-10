// Markup helpers for the free tools (/tools/*). The behaviour is in /tools.js, the look in /tools.css.
// Inputs carry name="..." that tools.js reads; result cells carry data-out="...".
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const icon = (id, cls = 'icon') => `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#i-${id}"/></svg>`;
let uid = 0;
const nextId = (name) => `tf-${name}-${++uid}`;

/** A labelled input. opts: type, value, step, min, max, prefix, suffix, hint, placeholder, wide, attrs, list. */
export function field(name, label, o = {}) {
  const id = nextId(name);
  const type = o.type || 'number';
  const attrs = [
    `id="${id}"`, `name="${name}"`, `type="${type}"`,
    o.value !== undefined ? `value="${esc(o.value)}"` : '',
    type === 'number' ? `inputmode="decimal" step="${o.step || 'any'}" min="${o.min ?? 0}"` : '',
    o.max !== undefined ? `max="${o.max}"` : '',
    o.placeholder ? `placeholder="${esc(o.placeholder)}"` : '',
    o.autocomplete ? `autocomplete="${o.autocomplete}"` : type === 'number' || type === 'date' ? '' : 'autocomplete="off"',
    o.today !== undefined ? `data-today="${o.today}"` : '',
    o.attrs || '',
  ].filter(Boolean).join(' ');
  const input = type === 'textarea'
    ? `<textarea id="${id}" name="${name}" rows="${o.rows || 3}"${o.placeholder ? ` placeholder="${esc(o.placeholder)}"` : ''}>${esc(o.value || '')}</textarea>`
    : `<input ${attrs}>`;
  return `<div class="tf${o.wide ? ' tf-wide' : ''}"${o.panel ? ` data-${o.panel}` : ''}${o.hidden ? ' hidden' : ''}>
            <label class="tf-label" for="${id}">${esc(label)}</label>
            <span class="tf-box">${o.prefix ? `<span class="tf-affix">${esc(o.prefix)}</span>` : ''}${input}${o.suffix ? `<span class="tf-affix">${esc(o.suffix)}</span>` : ''}</span>${o.hint ? `\n            <span class="tf-hint">${o.hint}</span>` : ''}
          </div>`;
}

export function select(name, label, options, o = {}) {
  const id = nextId(name);
  return `<div class="tf${o.wide ? ' tf-wide' : ''}">
            <label class="tf-label" for="${id}">${esc(label)}</label>
            <span class="tf-box"><select id="${id}" name="${name}">${options.map((x) => { const [v, l] = Array.isArray(x) ? x : [x, x]; return `<option value="${esc(v)}"${String(v) === String(o.value) ? ' selected' : ''}>${esc(l)}</option>`; }).join('')}</select></span>${o.hint ? `\n            <span class="tf-hint">${o.hint}</span>` : ''}
          </div>`;
}

export function check(name, label, o = {}) {
  return `<label class="tf-check${o.wide ? ' tf-wide' : ''}"><input type="checkbox" name="${name}"${o.checked ? ' checked' : ''}><span>${label}</span></label>`;
}

/** Segmented buttons that set a hidden input. options: [[value, label], ...] */
export function choice(name, label, options, value) {
  return `<div class="tf tf-wide" role="group" aria-label="${esc(label)}">
            <span class="tf-label" aria-hidden="true">${esc(label)}</span>
            <input type="hidden" name="${name}" value="${esc(value)}">
            <span class="seg">${options.map(([v, l]) => `<button type="button" class="seg-btn" data-set="${name}" data-value="${esc(v)}" aria-pressed="${String(v) === String(value)}">${esc(l)}</button>`).join('')}</span>
          </div>`;
}

export const line = (label, key, cls = '') => `<div class="calc-line${cls ? ' ' + cls : ''}"><span>${label}</span><strong data-out="${key}">-</strong></div>`;
export const big = (label, key, sub = '') => `<div class="calc-big"><p class="calc-big-label">${label}</p><p class="calc-big-value" data-out="${key}">-</p>${sub ? `<p class="calc-big-sub" data-out="${sub}"></p>` : ''}</div>`;

/** A calculator: inputs on the left, the result card on the right, and the Qelvix nudge under it. */
export function calc(tool, { inputs, result, resultTitle = 'Result', nudge, wide = false }) {
  return `<div class="tool-app${wide ? ' tool-app-wide' : ''}" data-tool="${tool}">
        <form class="calc-grid" onsubmit="return false" aria-label="Calculator">
          <fieldset class="calc-inputs">
            <legend class="sr-only">Your numbers</legend>
          ${inputs}
          </fieldset>
          <div class="calc-result" aria-live="polite">
            <p class="calc-result-title">${esc(resultTitle)}</p>
            ${result}
          </div>
        </form>
        ${nudgeCard(nudge)}
      </div>`;
}

export function nudgeCard(n) {
  if (!n) return '';
  return `<div class="tool-nudge" data-nudge hidden>
          <span class="tool-nudge-icon">${icon(n.icon || 'star')}</span>
          <div><p class="tool-nudge-title">${esc(n.title)}</p><p>${n.text}</p></div>
          <button class="pill pill-accent js-open-demo" data-intent="trial" type="button">Try Qelvix free</button>
        </div>`;
}

export const STATES = ['Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh', 'Chhattisgarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'];
const stateSelect = (name, label, hint) => select(name, label, [['', 'Select state'], ...STATES], { hint });
export const GST_RATES = [[0, '0%'], [3, '3%'], [5, '5%'], [18, '18%'], [40, '40%'], [12, '12% (old)'], [28, '28% (old)']];

/** Business or party details. who: 'from' | 'to'. */
function party(who, title, { gstin = true, state = true, phone = false, address = true, open = true } = {}) {
  return `<details class="doc-group"${open ? ' open' : ''}>
            <summary>${esc(title)}${icon('chevron')}</summary>
            <div class="doc-fields">
            ${field(`${who}_name`, 'Name', { type: 'text', wide: true, autocomplete: who === 'from' ? 'organization' : 'off' })}
            ${address ? field(`${who}_address`, 'Address', { type: 'textarea', wide: true, rows: 2 }) : ''}
            ${gstin ? field(`${who}_gstin`, 'GSTIN', { type: 'text', placeholder: '15 characters, optional', attrs: 'maxlength="15" spellcheck="false"' }) : ''}
            ${state ? stateSelect(`${who}_state`, 'State') : ''}
            ${phone ? field(`${who}_phone`, who === 'to' ? 'Phone (for WhatsApp)' : 'Phone', { type: 'tel', autocomplete: 'off' }) : ''}
            </div>
          </details>`;
}

const delBtn = `<button type="button" class="row-del" data-del aria-label="Remove this line">${icon('close')}</button>`;

/** One item line. cols: which inputs the document needs. */
function itemRow(cols, first) {
  const c = (name, label, html) => `<label class="ir-${name}"><span class="ir-label">${label}</span>${html}</label>`;
  const parts = {
    desc: c('desc', 'Item or service', `<input name="desc" type="text" autocomplete="off"${first ? ` value="${esc(first.desc || '')}"` : ''}>`),
    kind: c('kind', 'Type', `<select name="kind"><option>Labour</option><option>Part</option><option>Consumable</option></select>`),
    hsn: c('hsn', 'HSN/SAC', '<input name="hsn" type="text" inputmode="numeric" autocomplete="off" maxlength="8">'),
    qty: c('qty', 'Qty', `<input name="qty" type="number" inputmode="decimal" step="any" min="0" value="1">`),
    unit: c('unit', 'Unit', `<select name="unit">${['Nos', 'Pcs', 'Kg', 'Ltr', 'Mtr', 'Box', 'Set', 'Hrs'].map((u) => `<option>${u}</option>`).join('')}</select>`),
    rate: c('rate', 'Rate (₹)', `<input name="rate" type="number" inputmode="decimal" step="any" min="0"${first ? ` value="${first.rate || ''}"` : ''}>`),
    disc: c('disc', 'Disc. %', '<input name="disc" type="number" inputmode="decimal" step="any" min="0" max="100" value="0">'),
    gst: c('gst', 'GST', `<select name="gst">${GST_RATES.map(([v, l]) => `<option value="${v}"${v === (first?.gst ?? 18) ? ' selected' : ''}>${l}</option>`).join('')}</select>`),
  };
  return `<div class="item-row ir-${cols.length}">${cols.map((k) => parts[k]).join('')}${delBtn}</div>`;
}

const actions = (what) => `<div class="doc-actions">
            <button class="pill pill-accent" type="button" data-print>${icon('receipt')}Download PDF</button>
            <button class="pill pill-wa" type="button" data-share>${icon('chat')}Share on WhatsApp</button>
            <button class="pill pill-outline" type="button" data-reset>New ${esc(what)}</button>
          </div>
          <p class="doc-privacy">${icon('check')}Runs in your browser. Nothing is uploaded; your details are saved on this device for next time.</p>`;

/**
 * A document maker: the form on the left and a live A4 preview on the right.
 * spec: { doc, what, cols, meta: html, extra: html, gstToggle, notesLabel, notes, bank, first, nudge }
 */
export function docMaker(s) {
  return `<div class="tool-app tool-doc" data-tool="doc" data-doc="${s.doc}">
        <div class="doc-grid">
        <form class="doc-form" aria-label="${esc(s.what)} details" novalidate>
          ${party('from', s.fromTitle || 'Your business', { phone: s.fromPhone, gstin: s.fromGstin !== false, state: s.state !== false })}
          ${s.to === false ? '' : party('to', s.toTitle || 'Customer', { phone: true, gstin: s.toGstin !== false, state: s.state !== false, open: true })}
          <details class="doc-group" open>
            <summary>${esc(s.metaTitle || 'Document details')}${icon('chevron')}</summary>
            <div class="doc-fields">
            ${s.meta}
            </div>
          </details>
          ${s.extra || ''}
          ${s.cols ? `<div class="doc-group doc-items-group">
            <p class="doc-group-title">${esc(s.itemsTitle || 'Items')}</p>
            <div class="doc-items" data-items>
              ${itemRow(s.cols, s.first)}
            </div>
            <template data-item>${itemRow(s.cols)}</template>
            <button class="pill pill-outline pill-sm" type="button" data-add="item">${icon('plus')}Add line</button>
            ${s.gstToggle ? check('gst_on', 'Charge GST on this document', { checked: true }) : ''}
          </div>` : ''}
          ${s.body || ''}
          <details class="doc-group">
            <summary>${esc(s.notesLabel || 'Notes')}${icon('chevron')}</summary>
            <div class="doc-fields">
            ${s.bank ? field('bank', 'Bank or UPI details', { type: 'textarea', wide: true, rows: 2, placeholder: 'Account name, number, IFSC or UPI ID' }) : ''}
            ${field('notes', s.notesLabel || 'Notes', { type: 'textarea', wide: true, rows: 3, value: s.notes || '' })}
            </div>
          </details>
        </form>
        <div class="doc-side">
          <div class="doc-paper" aria-live="polite" aria-label="Preview"></div>
          ${actions(s.what)}
        </div>
        </div>
        ${nudgeCard(s.nudge)}
      </div>`;
}

export { stateSelect, party, delBtn, icon };
