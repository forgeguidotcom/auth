/* Authenticator — Telegram mini app. All codes are generated on-device. */
(() => {
'use strict';

/* ======================================================================
   Telegram bridge
   ====================================================================== */
const tg = window.Telegram && window.Telegram.WebApp;
const inTG = !!(tg && tg.initData);
const ver = v => !!(tg && tg.isVersionAtLeast && tg.isVersionAtLeast(v));
const MOBILE = inTG && /^(android|android_x|ios)$/.test(tg.platform || '');
const CFG = window.APP_CONFIG || {};
const BOT = String(CFG.bot || '').replace(/^@/, '');
const VERSION = '4.0';
let HAPTICS = true;
const H = {
  impact(s = 'light') { if (HAPTICS) try { tg.HapticFeedback.impactOccurred(s); } catch (e) {} },
  note(t) { if (HAPTICS) try { tg.HapticFeedback.notificationOccurred(t); } catch (e) {} },
  sel() { if (HAPTICS) try { tg.HapticFeedback.selectionChanged(); } catch (e) {} }
};
if (tg) { try { tg.ready(); tg.expand(); if (ver('7.7')) tg.disableVerticalSwipes(); } catch (e) {} }

/* ======================================================================
   Helpers
   ====================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
const enc = new TextEncoder(), dec = new TextDecoder();
const toB64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); };
const fromB64 = b => Uint8Array.from(atob(b.replace(/-/g, '+').replace(/_/g, '/').replace(/\s/g, '')), c => c.charCodeAt(0));
const hexToRgb = h => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const rgba = (h, a) => { try { const [r, g, b] = hexToRgb(h); return `rgba(${r},${g},${b},${a})`; } catch (e) { return h; } };
const mix = (h, w) => { const [r, g, b] = hexToRgb(h); const m = c => Math.round(c + (255 - c) * w).toString(16).padStart(2, '0'); return '#' + m(r) + m(g) + m(b); };


/* ---------- Icons (Lucide, ISC) ---------- */
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(window.ICONS || {})[n] || ''}</svg>`;

/* ---------- Utya stickers ---------- */
const stk = (n, c = '') => `<img class="stk ${c}" src="stickers/${n}.webp" alt="" draggable="false" decoding="async">`;
['hello', 'bouncer', 'devices', 'lockpick', 'cool', 'party'].forEach(n => { const i = new Image(); i.src = `stickers/${n}.webp`; });
const FUN = Array.from({ length: 20 }, (_, i) => 'fun/' + i);
const REACT = ['laugh', 'heart', 'shades', 'hd', 'shine', 'race', 'free', 'rock', 'wink', 'yay'].map(n => 't/' + n);
let lastReact = '';
const react = () => { let n; do { n = REACT[Math.floor(Math.random() * REACT.length)]; } while (n === lastReact); lastReact = n; return n; };

/* ======================================================================
   Categories & brands
   ====================================================================== */
const CATS = {
  gaming:  { n: 'Gaming',  c: '#FF3B30', i: 'game',   k: ['roblox', 'steam', 'epic games', 'epic', 'xbox', 'playstation', 'psn', 'nintendo', 'riot', 'battle.net', 'blizzard', 'ubisoft', 'minecraft', 'rockstar', 'faceit', 'gog', 'valve', 'hoyoverse', 'mihoyo', 'ea'] },
  social:  { n: 'Social',  c: '#AF52DE', i: 'social', k: ['discord', 'instagram', 'twitter', 'x', 'x.com', 'facebook', 'meta', 'tiktok', 'snapchat', 'reddit', 'telegram', 'twitch', 'linkedin', 'pinterest', 'tumblr', 'threads', 'bluesky', 'mastodon', 'whatsapp', 'youtube', 'kick'] },
  crypto:  { n: 'Crypto',  c: '#FF9500', i: 'btc',    k: ['binance', 'coinbase', 'kraken', 'bybit', 'okx', 'kucoin', 'bitget', 'gate.io', 'mexc', 'crypto.com', 'ledger', 'metamask', 'ton', 'bitfinex', 'bitstamp', 'gemini', 'htx', 'huobi', 'tonkeeper'] },
  finance: { n: 'Finance', c: '#34C759', i: 'money',  k: ['paypal', 'stripe', 'revolut', 'wise', 'bank', 'n26', 'lydia', 'boursorama', 'monzo', 'venmo', 'klarna', 'qonto', 'shopify', 'amazon', 'ebay', 'cash app'] },
  work:    { n: 'Work',    c: '#007AFF', i: 'work',   k: ['github', 'gitlab', 'bitbucket', 'microsoft', 'azure', 'office', 'slack', 'notion', 'atlassian', 'jira', 'aws', 'cloudflare', 'vercel', 'heroku', 'digitalocean', 'figma', 'zoom', 'dropbox', 'jetbrains', 'npm', 'docker', 'okta', 'hetzner', 'ovh', 'netlify', 'godaddy', 'namecheap', 'linear', 'openai', 'anthropic'] },
  email:   { n: 'Email',   c: '#32ADE6', i: 'at',     k: ['gmail', 'google', 'outlook', 'hotmail', 'proton', 'protonmail', 'yahoo', 'icloud', 'apple', 'fastmail', 'zoho', 'tutanota', 'tuta'] },
  other:   { n: 'Other',   c: '#8E8E93', i: 'more',   k: [] }
};
const CAT_RE = Object.fromEntries(Object.entries(CATS).filter(([, c]) => c.k.length).map(([id, c]) =>
  [id, new RegExp('(^|[^a-z0-9])(' + c.k.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')([^a-z0-9]|$)')]));
function detectCat(a) {
  for (const src of [a.issuer, a.issuer ? '' : a.name]) {
    const s = (src || '').toLowerCase(); if (!s) continue;
    for (const id in CAT_RE) if (CAT_RE[id].test(s)) return id;
  }
  return 'other';
}
const BRAND = { google: '#4285F4', gmail: '#EA4335', discord: '#5865F2', roblox: '#3B3D40', github: '#24292F', gitlab: '#FC6D26', microsoft: '#00A4EF', outlook: '#0078D4', steam: '#1B2838', epic: '#313131', binance: '#F0B90B', coinbase: '#0052FF', kraken: '#5741D9', bybit: '#F7A600', okx: '#111111', paypal: '#003087', instagram: '#E1306C', twitter: '#1D9BF0', 'x': '#111111', twitch: '#9146FF', telegram: '#2AABEE', amazon: '#FF9900', aws: '#FF9900', apple: '#111111', icloud: '#3693F3', facebook: '#1877F2', reddit: '#FF4500', tiktok: '#111111', proton: '#6D4AFF', cloudflare: '#F38020', dropbox: '#0061FF', slack: '#4A154B', notion: '#111111', epicgames: '#313131', xbox: '#107C10', playstation: '#0070D1', nintendo: '#E60012', riot: '#D13639', ubisoft: '#0070FF', revolut: '#0075EB', stripe: '#635BFF', linkedin: '#0A66C2', snapchat: '#FFC300', youtube: '#FF0000', yahoo: '#6001D2', kucoin: '#23AF91', bitget: '#00C4CC', faceit: '#FF5500', mexc: '#1972E2', openai: '#10A37F', figma: '#A259FF', vercel: '#111111' };
const TG_AVA = [['#FF885E', '#FF516A'], ['#FFCD6A', '#FFA85C'], ['#82B1FF', '#665FFF'], ['#A0DE7E', '#54CB68'], ['#53EDD6', '#28C9B7'], ['#72D5FD', '#2A9EF1'], ['#E0A2F3', '#D669ED']];
function avaBg(a) {
  const s = (a.issuer || a.name || '?').toLowerCase().replace(/\s+/g, '');
  for (const b in BRAND) if (s === b || s.startsWith(b)) return `linear-gradient(150deg, ${mix(BRAND[b], .22)}, ${BRAND[b]})`;
  let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const g = TG_AVA[h % TG_AVA.length]; return `linear-gradient(150deg, ${g[0]}, ${g[1]})`;
}
const title = a => a.issuer || a.name || 'Account';
const initial = a => { const t = title(a).trim(); const m = t.match(/[\p{L}\p{N}]/u); return m ? m[0].toUpperCase() : '?'; };
function ava(a, cls = '') {
  const icn = a.icon, img = icn && icn.t === 'img' ? S.imgs.get(a.id) : null;
  if (img) return `<div class="ava img ${cls}" style="background-image:url('${img}')"></div>`;
  const bg = a.color ? `linear-gradient(150deg, ${mix(a.color, .28)}, ${a.color})` : avaBg(a);
  if (icn && icn.t === 'emoji') return `<div class="ava emo ${cls}" style="background:${bg}"><span>${esc(icn.v)}</span></div>`;
  return `<div class="ava ${cls}" style="background:${bg}">${esc(initial(a))}</div>`;
}

/* ======================================================================
   OTP engine
   ====================================================================== */
const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
function b32decode(s) {
  s = String(s).toUpperCase().replace(/[\s=\-]/g, '');
  if (!s) throw new Error('empty');
  let bits = 0, val = 0; const out = [];
  for (const c of s) {
    const i = B32.indexOf(c); if (i < 0) throw new Error('bad');
    val = (val << 5) | i; bits += 5;
    if (bits >= 8) { out.push((val >>> (bits - 8)) & 255); bits -= 8; val &= (1 << bits) - 1; }
  }
  return new Uint8Array(out);
}
function b32encode(u) {
  let bits = 0, val = 0, out = '';
  for (const b of u) { val = (val << 8) | b; bits += 8; while (bits >= 5) { out += B32[(val >>> (bits - 5)) & 31]; bits -= 5; val &= (1 << bits) - 1; } }
  if (bits > 0) out += B32[(val << (5 - bits)) & 31];
  return out;
}
const HASH = { SHA1: 'SHA-1', SHA256: 'SHA-256', SHA512: 'SHA-512' };
const STEAM = '23456789BCDFGHJKMNPQRTVWXY';
const keyCache = new Map();
async function hkey(a) {
  const k = a.secret + '|' + a.algo;
  if (!keyCache.has(k)) keyCache.set(k, crypto.subtle.importKey('raw', b32decode(a.secret), { name: 'HMAC', hash: HASH[a.algo] || 'SHA-1' }, false, ['sign']));
  return keyCache.get(k);
}
async function otpAt(a, step) {
  const buf = new ArrayBuffer(8), dv = new DataView(buf);
  dv.setUint32(0, Math.floor(step / 4294967296)); dv.setUint32(4, step >>> 0);
  const h = new Uint8Array(await crypto.subtle.sign('HMAC', await hkey(a), buf));
  const o = h[h.length - 1] & 15;
  let bin = ((h[o] & 0x7f) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3];
  if (a.type === 'steam') { let s = ''; for (let i = 0; i < 5; i++) { s += STEAM[bin % 26]; bin = Math.floor(bin / 26); } return s; }
  return String(bin % Math.pow(10, a.digits)).padStart(a.digits, '0');
}
const now = () => Date.now() + S.offset;
const stepOf = (a, t = now()) => Math.floor(t / 1000 / a.period);
function fmt(code, a) {
  if (a.type === 'steam' || code.length < 6 || S.prefs.group === false) return code;
  const cut = code.length === 8 ? 4 : 3;
  return code.slice(0, cut) + ' ' + code.slice(cut);
}

/* ---------- Parsing ---------- */
function mk(o) {
  let secret = String(o.secret || '').replace(/[\s\-]/g, '');
  const type = o.type === 'steam' ? 'steam' : 'totp';
  if (type === 'steam' && /[a-z+/=]|[018]/.test(secret) && !/^[A-Z2-7]+=*$/.test(secret)) {
    try { secret = b32encode(fromB64(secret)); } catch (e) {}
  }
  secret = secret.toUpperCase().replace(/=+$/, '');
  let bytes; try { bytes = b32decode(secret); } catch (e) { throw new Error("That key doesn't look right. It should only use letters A–Z and numbers 2–7."); }
  if (bytes.length < 5) throw new Error('That key is too short. Check you copied all of it.');
  const a = {
    id: uid(), issuer: String(o.issuer || '').trim().slice(0, 64), name: String(o.name || '').trim().slice(0, 96), secret,
    algo: HASH[o.algo] ? o.algo : 'SHA1', digits: type === 'steam' ? 5 : ([6, 7, 8].includes(+o.digits) ? +o.digits : 6),
    period: +o.period > 0 && +o.period <= 300 ? +o.period : 30, type, fav: false, uses: 0, last: 0, added: Date.now()
  };
  a.cat = o.cat && CATS[o.cat] ? o.cat : detectCat(a);
  return a;
}
function parseOtpauth(txt) {
  txt = String(txt || '').trim();
  if (/^steam:\/\//i.test(txt)) return [mk({ issuer: 'Steam', secret: txt.slice(8), type: 'steam' })];
  if (/^otpauth-migration:/i.test(txt)) return parseMigration(txt);
  if (!/^otpauth:\/\//i.test(txt)) throw new Error("That QR code isn't a 2FA code.");
  const u = new URL(txt);
  const kind = u.hostname.toLowerCase();
  if (kind === 'hotp') throw new Error('Counter-based (HOTP) codes are not supported. Most services use time-based codes.');
  if (kind !== 'totp') throw new Error("That QR code isn't a 2FA code.");
  const label = decodeURIComponent(u.pathname.replace(/^\/+/, ''));
  let issuer = u.searchParams.get('issuer') || '', name = label;
  const ci = label.indexOf(':');
  if (ci > -1) { if (!issuer) issuer = label.slice(0, ci).trim(); name = label.slice(ci + 1).trim(); }
  const steam = /^steam$/i.test(u.searchParams.get('encoder') || '') || /^steam$/i.test(issuer);
  return [mk({ issuer, name, secret: u.searchParams.get('secret') || '', type: steam ? 'steam' : 'totp',
    algo: (u.searchParams.get('algorithm') || 'SHA1').toUpperCase().replace('-', ''),
    digits: u.searchParams.get('digits') || 6, period: u.searchParams.get('period') || 30 })];
}
/* Google Authenticator "Transfer accounts" export (protobuf) */
function parseMigration(txt) {
  const u = new URL(txt);
  const data = fromB64((u.searchParams.get('data') || '').replace(/ /g, '+'));
  let p = 0;
  const varint = b => { let r = 0, m = 1, x; do { x = b[p++]; r += (x & 127) * m; m *= 128; } while (x & 128); return r; };
  const fields = (b, s, e) => { const out = []; p = s; while (p < e) { const tag = varint(b), f = Math.floor(tag / 8), w = tag & 7; let v;
    if (w === 0) v = varint(b); else if (w === 2) { const l = varint(b); v = [p, p + l]; p += l; } else if (w === 1) { p += 8; continue; } else if (w === 5) { p += 4; continue; } else break;
    out.push([f, v]); } return out; };
  const top = fields(data, 0, data.length);
  const list = []; let batch = { size: 1, index: 0 }, skipped = 0;
  for (const [f, v] of top) {
    if (f === 3) batch.size = v; if (f === 4) batch.index = v;
    if (f !== 1 || !Array.isArray(v)) continue;
    const save = p; const o = {};
    for (const [g, w] of fields(data, v[0], v[1])) {
      if (g === 1) o.secret = b32encode(data.slice(w[0], w[1]));
      else if (g === 2) o.name = dec.decode(data.slice(w[0], w[1]));
      else if (g === 3) o.issuer = dec.decode(data.slice(w[0], w[1]));
      else if (g === 4) o.algo = ({ 1: 'SHA1', 2: 'SHA256', 3: 'SHA512' })[w] || 'SHA1';
      else if (g === 5) o.digits = w === 2 ? 8 : 6;
      else if (g === 6) o.kind = w;
    }
    p = save;
    if (o.kind === 1) { skipped++; continue; }
    let name = o.name || '';
    if (o.issuer && name.startsWith(o.issuer + ':')) name = name.slice(o.issuer.length + 1).trim();
    else if (!o.issuer && name.includes(':')) { o.issuer = name.split(':')[0].trim(); name = name.slice(name.indexOf(':') + 1).trim(); }
    try { list.push(mk({ ...o, name, period: 30 })); } catch (e) { skipped++; }
  }
  list.batch = batch; list.skipped = skipped;
  if (!list.length) throw new Error(skipped ? 'Those accounts use counter-based codes, which are not supported.' : 'No accounts found in that export code.');
  return list;
}
function toUri(a) {
  const label = encodeURIComponent(a.issuer ? `${a.issuer}:${a.name}` : a.name || 'Account');
  const q = new URLSearchParams({ secret: a.secret });
  if (a.issuer) q.set('issuer', a.issuer);
  if (a.type === 'steam') q.set('encoder', 'steam');
  else { if (a.algo !== 'SHA1') q.set('algorithm', a.algo); if (a.digits !== 6) q.set('digits', a.digits); if (a.period !== 30) q.set('period', a.period); }
  return `otpauth://totp/${label}?${q}`;
}

/* ======================================================================
   Storage (Telegram CloudStorage with localStorage fallback)
   ====================================================================== */
const CLOUD = !!(inTG && tg.CloudStorage && ver('6.9'));
const kv = {
  get(keys) { return new Promise((res, rej) => {
    if (CLOUD) tg.CloudStorage.getItems(keys, (e, v) => e ? rej(e) : res(v || {}));
    else { const o = {}; keys.forEach(k => { try { o[k] = localStorage.getItem('a2f_' + k) || ''; } catch (e) { o[k] = ''; } }); res(o); }
  }); },
  set(k, v) { return new Promise((res, rej) => {
    if (CLOUD) tg.CloudStorage.setItem(k, v, e => e ? rej(e) : res());
    else { try { localStorage.setItem('a2f_' + k, v); res(); } catch (e) { rej(e); } }
  }); },
  keys() { return new Promise(res => {
    if (CLOUD) { try { tg.CloudStorage.getKeys((e, k) => res(e ? [] : k || [])); } catch (e) { res([]); } }
    else { const k = []; try { for (let i = 0; i < localStorage.length; i++) { const x = localStorage.key(i); if (x.startsWith('a2f_')) k.push(x.slice(4)); } } catch (e) {} res(k); }
  }); },
  del(keys) { return new Promise((res, rej) => {
    if (!keys.length) return res();
    if (CLOUD) tg.CloudStorage.removeItems(keys, e => e ? rej(e) : res());
    else { keys.forEach(k => { try { localStorage.removeItem('a2f_' + k); } catch (e) {} }); res(); }
  }); }
};
const CHUNK = 3800;

/* ======================================================================
   State
   ====================================================================== */
const S = {
  prefs: { onboarded: false, theme: 'light', hide: false, autolock: 300, lastBackup: 0, lastChange: 0, strength: 0, sort: 'custom', bio: false, tips: {},
    accent: 'blue', next: true, group: true, size: 'm', haptics: true, closeCopy: false, fs: false },
  imgs: new Map(), sel: null,
  meta: null, chunks: 0, dek: null, dekRaw: null, accounts: [],
  page: 'codes', cat: 'all', q: '', offset: 0, chipPos: null, picking: 0, clock: { state: 'unknown' },
  live: new Map(), reveal: new Map(), hiddenAt: 0, addMode: 'scan'
};
const ITER = 310000;

async function savePrefs() { try { await kv.set('prefs', JSON.stringify(S.prefs)); } catch (e) {} }
async function kekFrom(pass, salt, iter = ITER) {
  const base = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
const importDek = raw => crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
const PIN_ITER = 600000;
async function wrapMeta(secret, dekRaw, mode = 'pass', len) {
  if (mode === 'none') return { v: 3, mode, raw: toB64(dekRaw) };
  const iter = mode === 'pin' ? PIN_ITER : ITER;
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const kek = await kekFrom(secret, salt, iter);
  const w = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, kek, dekRaw));
  const m = { v: 3, mode, s: toB64(salt), i: iter, w: toB64(iv), k: toB64(w) };
  if (mode === 'pin') m.len = len;
  return m;
}
async function unwrapMeta(meta, secret) {
  if (meta.mode === 'none') return fromB64(meta.raw);
  const kek = await kekFrom(secret, fromB64(meta.s), meta.i);
  return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(meta.w) }, kek, fromB64(meta.k)));
}
const lockMode = () => (S.meta && S.meta.mode) || 'pass';
const lockStrength = (secret, mode, len) => mode === 'pass' ? strength(secret) : mode === 'pin' ? ({ 4: 1, 6: 2, 8: 3 })[len] || 1 : 0;
const fails = {
  get() { try { return JSON.parse(localStorage.getItem('a2fx_fails') || '{"n":0,"until":0}'); } catch (e) { return { n: 0, until: 0 }; } },
  set(v) { try { localStorage.setItem('a2fx_fails', JSON.stringify(v)); } catch (e) {} }
};
const failWait = n => n >= 9 ? 300 : n >= 7 ? 60 : n >= 5 ? 30 : 0;
async function loadMeta() {
  const r = await kv.get(['prefs', 'vmeta', 'vault_n']);
  if (r.prefs) { try { Object.assign(S.prefs, JSON.parse(r.prefs)); } catch (e) {} }
  S.meta = r.vmeta ? JSON.parse(r.vmeta) : null;
  S.chunks = parseInt(r.vault_n || '0', 10) || 0;
}
const blobN = new Map();
async function getBlob(prefix, key = S.dek) {
  const n = parseInt((await kv.get([prefix + '_n']))[prefix + '_n'] || '0', 10) || 0;
  blobN.set(prefix, n);
  if (!n) return null;
  const keys = [...Array(n).keys()].map(i => prefix + '_' + i);
  const v = await kv.get(keys);
  const all = fromB64(keys.map(k => v[k] || '').join(''));
  return dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: all.slice(0, 12) }, key, all.slice(12)));
}
async function putBlob(prefix, str) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, S.dek, enc.encode(str)));
  const all = new Uint8Array(12 + ct.length); all.set(iv); all.set(ct, 12);
  const b = toB64(all), n = Math.ceil(b.length / CHUNK), old = blobN.get(prefix) || 0;
  for (let i = 0; i < n; i++) await kv.set(prefix + '_' + i, b.slice(i * CHUNK, (i + 1) * CHUNK));
  await kv.set(prefix + '_n', String(n));
  const stale = []; for (let i = n; i < old; i++) stale.push(prefix + '_' + i);
  await kv.del(stale); blobN.set(prefix, n);
}
async function delBlob(prefix) {
  const n = blobN.get(prefix) ?? (parseInt((await kv.get([prefix + '_n']))[prefix + '_n'] || '0', 10) || 0);
  const keys = [prefix + '_n']; for (let i = 0; i < n; i++) keys.push(prefix + '_' + i);
  await kv.del(keys).catch(() => {}); blobN.delete(prefix);
}
const imgKey = a => 'im' + String(a.id).replace(/[^A-Za-z0-9]/g, '').slice(0, 30);
async function openVault(dekRaw) {
  const dek = await importDek(dekRaw);
  S.dek = dek;
  let accounts = [];
  try { const t = await getBlob('vault', dek); if (t) accounts = JSON.parse(t).a || []; }
  catch (e) { S.dek = null; throw e; }
  S.dekRaw = dekRaw; S.accounts = accounts; S.imgs.clear();
  await Promise.all(accounts.filter(a => a.icon && a.icon.t === 'img').map(async a => { try { const d = await getBlob(imgKey(a)); if (d) S.imgs.set(a.id, d); } catch (e) {} }));
}
let saveTimer = 0, saving = Promise.resolve();
function saveVault(touch = true) {
  clearTimeout(saveTimer);
  if (touch) S.prefs.lastChange = Date.now();
  saving = saving.then(async () => {
    if (!S.dek) return;
    await putBlob('vault', JSON.stringify({ a: S.accounts }));
    S.chunks = blobN.get('vault');
    if (touch) await savePrefs();
  }).catch(e => { console.error(e); toast("Couldn't save. Check your connection.", 'err', 'oops'); });
  return saving;
}
function saveImage(a, dataUrl) {
  saving = saving.then(async () => { if (dataUrl) await putBlob(imgKey(a), dataUrl); else await delBlob(imgKey(a)); }).catch(e => console.error(e));
  return saving;
}
const saveSoon = () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => saveVault(false), 1500); };

/* ---------- Biometrics (Telegram BiometricManager) ---------- */
const BM = tg && ver('7.2') ? tg.BiometricManager : null;
const bio = { ready: false, available: false, type: 'unknown', saved: false };
const bioName = () => bio.type === 'face' ? 'Face ID' : bio.type === 'finger' ? 'fingerprint' : 'biometrics';
function bioInit() {
  return new Promise(r => {
    if (!BM) return r();
    const done = () => { Object.assign(bio, { ready: true, available: BM.isBiometricAvailable, type: BM.biometricType, saved: BM.isBiometricTokenSaved }); r(); };
    try { BM.isInited ? done() : BM.init(done); } catch (e) { r(); }
    setTimeout(r, 1500);
  });
}
const bioAuth = () => new Promise(r => { try { BM.authenticate({ reason: 'Unlock your 2FA codes' }, (ok, token) => r(ok && token ? token : null)); } catch (e) { r(null); } });
function bioEnable() {
  return new Promise(r => {
    const go = () => BM.updateBiometricToken(toB64(S.dekRaw), ok => { bio.saved = !!ok; r(!!ok); });
    try { BM.isAccessGranted ? go() : BM.requestAccess({ reason: 'Unlock Authenticator without typing your passphrase' }, g => g ? go() : r(false)); } catch (e) { r(false); }
  });
}
function bioDisable() { return new Promise(r => { try { BM.updateBiometricToken('', () => { bio.saved = false; r(); }); } catch (e) { r(); } }); }

/* ======================================================================
   Theme
   ====================================================================== */
const THEMES = {
  light: { page: '#EFEFF4', card: '#FFFFFF', text: '#000000', hint: '#8E8E93', sep: 'rgba(60,60,67,.16)', fill: 'rgba(118,118,128,.12)', fill2: 'rgba(118,118,128,.22)', accent: '#007AFF', link: '#007AFF', soft: 'rgba(0,122,255,.1)', press: 'rgba(0,0,0,.045)', glass: 'rgba(255,255,255,.78)', glassB: 'rgba(0,0,0,.06)', shadow: '0 10px 30px rgba(0,40,100,.13)', scheme: 'light' },
  dark: { page: '#0E1621', card: '#17212B', text: '#F5F5F5', hint: '#7D8B99', sep: 'rgba(255,255,255,.08)', fill: 'rgba(255,255,255,.07)', fill2: 'rgba(255,255,255,.15)', accent: '#3390EC', link: '#5EADFF', soft: 'rgba(51,144,236,.16)', press: 'rgba(255,255,255,.04)', glass: 'rgba(23,33,43,.8)', glassB: 'rgba(255,255,255,.07)', shadow: '0 10px 30px rgba(0,0,0,.4)', scheme: 'dark' }
};
let T = THEMES.light;
function hexHsl(hex) {
  const [r, g, b] = hexToRgb(hex).map(v => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l * 100];
  const d = mx - mn, s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn);
  const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s * 100, l * 100];
}
let NIGHT = { bg0: '#00203F', dot: '205,100%,81%' };
function nightPalette(hex) {
  if (!hex || hex.toUpperCase() === '#007AFF') return null; // Telegram blue keeps the original look
  const [h0, s0] = hexHsl(hex), h = Math.round(h0), s = Math.round(Math.min(100, Math.max(s0, 18))), sh = (h - 6 + 360) % 360;
  const L = (hh, ss, ll) => `hsl(${hh},${ss}%,${ll}%)`;
  return {
    bg0: L(h, s, 12), bg1: L(h, s, 16), bg2: L(sh, s, 31), bg3: L(sh, s, 40), bg4: L(sh, s, 49),
    ray1: `hsla(${h},${s}%,64%,.13)`, ray2: `hsla(${h},${s}%,77%,.08)`, ray3: `hsla(${sh},${s}%,50%,.14)`, ray4: `hsla(${h},${s}%,81%,.07)`,
    glowc: `hsla(${sh},${s}%,58%,.55)`, dot: `${h},${s}%,81%`
  };
}
function applyNight() {
  const acc = ACCENTS[S.prefs.accent], pal = nightPalette(acc && acc[0]), r = document.documentElement.style;
  const keys = ['bg0', 'bg1', 'bg2', 'bg3', 'bg4', 'ray1', 'ray2', 'ray3', 'ray4', 'glowc'];
  if (pal) keys.forEach(k => r.setProperty('--' + k, pal[k])); else keys.forEach(k => r.removeProperty('--' + k));
  NIGHT = pal ? { bg0: hslHex(pal.bg0), dot: pal.dot } : { bg0: '#00203F', dot: '205,100%,81%' };
}
function hslHex(hsl) {
  const [h, s, l] = hsl.match(/[\d.]+/g).map(Number), a = s / 100 * Math.min(l / 100, 1 - l / 100);
  const f = n => { const k = (n + h / 30) % 12, c = l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return Math.round(c * 255).toString(16).padStart(2, '0'); };
  return '#' + f(0) + f(8) + f(4);
}
const ACCENTS = {
  blue: ['#007AFF', '#3390EC', '#5EADFF'], cyan: ['#00A5D8', '#1FA9D6', '#5CCBF0'], green: ['#25A244', '#3BAA55', '#6BD383'],
  purple: ['#7E5BEF', '#8C6CF0', '#B39CFF'], pink: ['#E0457B', '#E25A8A', '#FF8AB3'], orange: ['#F07A00', '#F08A1E', '#FFB060'],
  red: ['#E5383B', '#E5484D', '#FF7A7D'], graphite: ['#5E6E82', '#7A8BA0', '#A9B7C8']
};
function themeTokens() {
  const m = S.prefs.theme;
  if (m === 'dark') return THEMES.dark;
  if (m === 'tg' && tg && tg.themeParams && tg.themeParams.bg_color) {
    const p = tg.themeParams, d = tg.colorScheme === 'dark', b = THEMES[d ? 'dark' : 'light'];
    const acc = p.button_color || b.accent;
    return { ...b, page: p.secondary_bg_color || b.page, card: p.section_bg_color || p.bg_color || b.card, text: p.text_color || b.text, hint: p.hint_color || b.hint,
      accent: acc, link: p.link_color || p.accent_text_color || acc, soft: rgba(acc, d ? .16 : .1), glass: rgba(p.secondary_bg_color || b.page, .82) };
  }
  if (m === 'tg') return THEMES[tg && tg.colorScheme === 'dark' ? 'dark' : 'light'];
  return THEMES.light;
}
function applyTheme() {
  T = themeTokens();
  const acc = ACCENTS[S.prefs.accent];
  if (acc && !(S.prefs.theme === 'tg' && S.prefs.accent === 'blue')) {
    const d = T.scheme === 'dark';
    T = { ...T, accent: d ? acc[1] : acc[0], link: d ? acc[2] : acc[0], soft: rgba(d ? acc[1] : acc[0], d ? .16 : .1) };
  }
  document.documentElement.style.setProperty('--hero', T.accent);
  document.documentElement.style.setProperty('--hero2', mix(T.accent, .35));
  document.body.classList.remove('size-s', 'size-m', 'size-l'); document.body.classList.add('size-' + (S.prefs.size || 'm'));
  HAPTICS = S.prefs.haptics !== false;
  applyNight();
  const r = document.documentElement.style;
  for (const k of ['page', 'card', 'text', 'hint', 'sep', 'fill', 'fill2', 'accent', 'link', 'soft', 'press', 'glass', 'shadow']) r.setProperty('--' + k, T[k]);
  r.setProperty('--glassB', T.glassB); r.colorScheme = T.scheme;
  r.setProperty('--menu', T.scheme === 'dark' ? 'rgba(28,38,50,.94)' : 'rgba(255,255,255,.94)');
  try { if (ver('6.1')) tg.setBackgroundColor(T.page); if (ver('7.10')) tg.setBottomBarColor(T.page); } catch (e) {}
  headerColor();
}
function headerColor() {
  if (!tg || !ver('6.9')) return;
  const cover = !$('#cover').classList.contains('gone');
  const c = cover || S.page === 'add' || S.page === 'profile' ? NIGHT.bg0 : T.page;
  try { tg.setHeaderColor(c); } catch (e) {}
}


/* ======================================================================
   FX: confetti + ambient particles
   ====================================================================== */
const fx = (() => {
  let cv = null, ctx = null, parts = [], raf = 0, W = 0, Hh = 0, dpr = 1;
  const COLS = ['#007AFF', '#2AABEE', '#FFD43B', '#FF9A1F', '#34C759', '#FFFFFF', '#AF52DE', '#FF2D55'];
  function size() { dpr = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; Hh = innerHeight; cv.width = W * dpr; cv.height = Hh * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function ensure() { if (cv) return; cv = document.createElement('canvas'); cv.id = 'fx'; document.body.appendChild(cv); ctx = cv.getContext('2d'); size(); addEventListener('resize', size); }
  function burst(x = innerWidth / 2, y = innerHeight * .38, n = 110) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    ensure();
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, s = 5 + Math.random() * 10;
      parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 6, g: .32 + Math.random() * .12, w: 6 + Math.random() * 6, h: 4 + Math.random() * 4,
        rot: Math.random() * 6.28, vr: (Math.random() - .5) * .35, c: COLS[i % COLS.length], round: Math.random() < .35, t: 0, drag: .985 - Math.random() * .01 });
    }
    if (!raf) raf = requestAnimationFrame(loop);
  }
  function loop() {
    ctx.clearRect(0, 0, W, Hh);
    parts = parts.filter(p => p.y < Hh + 30 && p.t < 260);
    for (const p of parts) {
      p.t++; p.vx *= p.drag; p.vy = p.vy * p.drag + p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = Math.min(1, (260 - p.t) / 60); ctx.fillStyle = p.c;
      if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.h * .6, 0, 6.28); ctx.fill(); }
      else ctx.fillRect(-p.w / 2, -p.h / 2 * Math.abs(Math.cos(p.t * .12)), p.w, p.h * Math.abs(Math.cos(p.t * .12)) + .5);
      ctx.restore();
    }
    raf = parts.length ? requestAnimationFrame(loop) : 0;
    if (!raf) ctx.clearRect(0, 0, W, Hh);
  }
  return { burst };
})();

function makeAmbient(count = 34) {
  let cv = null, ctx, dots, raf = 0, on = false, W = 0, Hh = 0;
  const rs = () => { if (!cv) return; const d = Math.min(2, devicePixelRatio || 1); W = cv.offsetWidth; Hh = cv.offsetHeight; cv.width = W * d; cv.height = Hh * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  addEventListener('resize', rs);
  function loop(t) {
    if (!on || !cv || !cv.isConnected) { raf = 0; return; }
    ctx.clearRect(0, 0, W, Hh);
    for (const d of dots) {
      d.y -= d.v; if (d.y < -.05) { d.y = 1.05; d.x = Math.random(); }
      const a = .25 + .55 * (.5 + .5 * Math.sin(t / 900 + d.p));
      ctx.beginPath(); ctx.arc(d.x * W + Math.sin(t / 2400 + d.p) * 8, d.y * Hh, d.r, 0, 6.28);
      ctx.fillStyle = `hsla(${NIGHT.dot},${a})`; ctx.fill();
    }
    raf = requestAnimationFrame(loop);
  }
  return {
    start(c) {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches || !c) return;
      if (c !== cv) { cv = c; ctx = cv.getContext('2d'); }
      rs();
      if (!dots) dots = Array.from({ length: count }, () => ({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 1.8, v: .00025 + Math.random() * .0007, p: Math.random() * 6.28 }));
      on = true; if (!raf) raf = requestAnimationFrame(loop);
    },
    stop() { on = false; }
  };
}
const ambient = makeAmbient(34), heroAmb = makeAmbient(26);

/* ======================================================================
   UI primitives: toast, sheet, confirm
   ====================================================================== */
let toastT = 0;
function toast(msg, kind = 'ok', sticker) {
  const t = $('#toast');
  const icon = kind === 'err' ? 'close' : kind === 'info' ? 'info' : 'check';
  t.innerHTML = `${sticker ? `<img class="tst" src="stickers/${sticker}.webp" alt="">` : `<span class="ti ${kind}">${ic(icon)}</span>`}<span>${esc(msg)}</span>`;
  t.classList.toggle('low', $('#nav').classList.contains('off'));
  t.classList.remove('on'); void t.offsetWidth; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2300);
}

const sheet = $('#sheet'), scrim = $('#scrim'), sbody = $('#sbody');
let sheetClose = null;
function openSheet(html, onClose) {
  const wasOpen = sheet.classList.contains('on');
  sbody.innerHTML = html; sbody.scrollTop = 0; $('#toast').classList.remove('on');
  sheetClose = onClose || null;
  scrim.classList.add('on'); sheet.style.transform = '';
  if (!wasOpen) requestAnimationFrame(() => sheet.classList.add('on'));
  if (S.dek) document.body.classList.add('stacked');
  $('#nav').classList.add('off');
  try { if (ver('6.1')) tg.BackButton.show(); } catch (e) {}
  return sbody;
}
function closeSheet() {
  if (!sheet.classList.contains('on')) return;
  sheet.classList.remove('on'); scrim.classList.remove('on'); sheet.style.transform = '';
  document.body.classList.remove('stacked');
  if (S.dek) $('#nav').classList.remove('off');
  try { if (ver('6.1')) tg.BackButton.hide(); } catch (e) {}
  const f = sheetClose; sheetClose = null; if (f) f();
  setTimeout(() => { if (!sheet.classList.contains('on')) sbody.innerHTML = ''; }, 560);
}
scrim.addEventListener('click', closeSheet);
if (tg && ver('6.1')) tg.BackButton.onClick(closeSheet);
(() => {
  let y0 = 0, dy = 0, drag = false, t0 = 0;
  const g = $('.grab');
  g.addEventListener('pointerdown', e => { drag = true; y0 = e.clientY; dy = 0; t0 = performance.now(); sheet.classList.add('drag'); g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!drag) return; const d = e.clientY - y0; dy = d > 0 ? d : -Math.sqrt(-d) * 2; sheet.style.transform = `translateY(${dy}px)`; });
  const end = () => { if (!drag) return; drag = false; sheet.classList.remove('drag'); const v = dy / (performance.now() - t0); if (dy > 110 || v > .6) closeSheet(); else sheet.style.transform = ''; };
  g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
})();

function confirmDanger({ title: t, text, ok, sticker = 'broom' }) {
  return new Promise(res => {
    if (tg && ver('6.2')) {
      try { return tg.showPopup({ title: t, message: text, buttons: [{ id: 'ok', type: 'destructive', text: ok }, { type: 'cancel' }] }, id => res(id === 'ok')); } catch (e) {}
    }
    const b = openSheet(`<div class="sh-hero">${stk(sticker)}<h3>${esc(t)}</h3><p>${esc(text)}</p></div>
      <div><button class="btn danger" data-a="ok"><span>${esc(ok)}</span></button><button class="btn tinted" data-a="no"><span>Cancel</span></button></div>`, () => res(false));
    $('[data-a=ok]', b).onclick = () => { sheetClose = null; closeSheet(); res(true); };
    $('[data-a=no]', b).onclick = closeSheet;
  });
}
async function clip(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {
    const t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (_) {} t.remove(); return ok;
  }
}
function busy(btn, on) { btn.classList.toggle('busy', on); btn.disabled = on; }
function shake(el, msg, errEl) { if (errEl) errEl.textContent = msg; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); H.note('error'); }
function swapStk(img, name, after) {
  if (!img) return;
  img.classList.add('swap-out');
  setTimeout(() => { img.src = `stickers/${name}.webp`; img.classList.remove('swap-out', 'float'); void img.offsetWidth; img.classList.add('float'); if (after) after(); }, 230);
}
function countUp(el, a, b, d = 1100) {
  if (!el) return; const t0 = performance.now();
  const f = t => { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(a + (b - a) * e); if (k < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
}

/* ======================================================================
   Cover: onboarding / setup / unlock
   ====================================================================== */
const cover = $('#cover'), cin = $('#coverIn');
const SLIDES = [
  { s: 'hello', h: 'Welcome to Authenticator', p: 'Your two-factor codes, right inside Telegram. Works with Google, Discord, Roblox, Steam and every site that uses an authenticator app.' },
  { s: 'bouncer', h: 'Nobody gets past him', p: 'Codes are made on your device and your vault is locked with a passcode or passphrase. Not even Telegram can peek.' },
  { s: 'devices', h: 'On all your devices', p: 'Your vault syncs with your Telegram account. Phone, PC or web: your codes follow you.' }
];
function showCover() { cover.classList.remove('gone'); $('#nav').classList.add('off'); ambient.start($('#ambient')); headerColor(); }
function hideCover() { cover.classList.add('gone'); headerColor(); setTimeout(() => { if (cover.classList.contains('gone')) { cin.innerHTML = ''; ambient.stop(); } }, 850); }

function renderOnboarding() {
  let cur = 0;
  cin.innerHTML = `
    <div class="track" id="track">${SLIDES.map((s, i) => `
      <div class="slide" data-i="${i}">
        <div class="stage"><div class="par">${stk(s.s, i === 0 ? 'float' : '')}</div></div>
        <div class="txt"><h1>${s.h}</h1><p>${s.p}</p></div>
      </div>`).join('')}</div>
    <div class="dots" id="dots">${SLIDES.map((_, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</div>
    <div class="foot"><button class="btn white" id="cNext"><span>Continue</span></button></div>`;
  const track = $('#track'), slides = $$('.slide', track);
  const place = (dx = 0, animate = true) => {
    const w = track.offsetWidth;
    slides.forEach((s, k) => {
      const off = (k - cur) * w + dx;
      s.style.transition = animate ? 'transform .6s var(--sheet), opacity .45s var(--ease)' : 'none';
      s.style.transform = `translateX(${off}px)`;
      s.style.opacity = String(Math.max(0, 1 - Math.abs(off) / w * 1.4));
      const par = $('.par', s);
      par.style.transition = s.style.transition;
      par.style.transform = `translateX(${-off * .35}px) rotate(${off / w * -8}deg)`;
    });
    $$('#dots i').forEach((d, k) => d.classList.toggle('on', k === cur));
    $('#cNext span').textContent = cur === SLIDES.length - 1 ? 'Get Started' : 'Continue';
  };
  const goTo = i => {
    i = Math.max(0, Math.min(SLIDES.length - 1, i));
    if (i !== cur) { H.sel(); const img = $('.stk', slides[i]); img.classList.remove('float'); void img.offsetWidth; img.classList.add('float'); }
    cur = i; place();
  };
  requestAnimationFrame(() => place(0, false));
  addEventListener('resize', () => place(0, false));
  let x0 = null, t0 = 0, dx = 0;
  track.addEventListener('pointerdown', e => { x0 = e.clientX; t0 = performance.now(); dx = 0; track.dataset.moved = ''; track.setPointerCapture(e.pointerId); });
  track.addEventListener('pointermove', e => {
    if (x0 == null) return; dx = e.clientX - x0;
    if ((cur === 0 && dx > 0) || (cur === SLIDES.length - 1 && dx < 0)) dx *= .3;
    place(dx, false);
  });
  const end = () => {
    if (x0 == null) return; x0 = null;
    const v = dx / Math.max(1, performance.now() - t0), w = track.offsetWidth;
    if (Math.abs(dx) > 10) track.dataset.moved = '1';
    if (dx < -w * .2 || v < -.5) goTo(cur + 1); else if (dx > w * .2 || v > .5) goTo(cur - 1); else place();
  };
  track.addEventListener('pointerup', end); track.addEventListener('pointercancel', end);
  $('#cNext').onclick = () => { H.impact('light'); if (cur < SLIDES.length - 1) goTo(cur + 1); else { S.prefs.onboarded = true; savePrefs(); renderLockChoice(); } };
}

function strength(p) {
  if (!p) return 0;
  let s = 0;
  if (p.length >= 8) s++; if (p.length >= 12) s++; if (p.length >= 16) s++;
  const v = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter(r => r.test(p)).length;
  if (v >= 3) s++;
  if (/^(.)\1+$/.test(p) || /^(?:1234|password|azerty|qwerty|0000)/i.test(p)) s = Math.min(s, 1);
  return Math.min(4, s);
}
const STR = [['Too weak', '#FF3B30'], ['Weak', '#FF6B3D'], ['Fair', '#FFB020'], ['Good', '#7BD35A'], ['Strong', '#34C759']];
function meter(input, bars, label) {
  input.addEventListener('input', () => {
    const v = input.value, s = v.length < 6 ? 0 : strength(v);
    $$('i', bars).forEach((b, k) => { const on = !!v && k <= Math.max(0, s - 1); b.classList.toggle('on', on); b.style.background = on ? STR[s][1] : ''; });
    label.textContent = v ? (v.length < 6 ? 'Use at least 6 characters' : STR[s][0]) : '';
  });
}
const eyeBtn = id => `<button class="eye" type="button" data-eye="${id}" aria-label="Show passphrase">${ic('eye')}</button>`;
function bindEyes(root) {
  $$('[data-eye]', root).forEach(b => b.onclick = () => { const i = $('#' + b.dataset.eye); const show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.innerHTML = ic(show ? 'eyeoff' : 'eye'); });
}

const backBtn = (label = 'Back') => `<button class="c-back" id="cBack">${ic('back')}${label}</button>`;
const KL = ['', '', 'ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PQRS', 'TUV', 'WXYZ'];
const keypadHtml = (left = '') => `<div class="keypad up" style="--d:120ms">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button class="key" data-k="${n}"><b>${n}</b><small>${KL[n]}</small></button>`).join('')}${left || '<span></span>'}<button class="key" data-k="0"><b>0</b></button><button class="key fn" data-k="del" aria-label="Delete">${ic('delete')}</button></div>`;
let kpKey = null;
function keypad(root, len, onDone, fns = {}) {
  let v = '', held = false;
  const pad = $('.keypad', root), dots = $$('.pin-dots i', root);
  const upd = () => dots.forEach((d, i) => d.classList.toggle('on', i < v.length));
  const reset = err => { v = ''; upd(); held = false; if (err) { const pd = $('.pin-dots', root); pd.classList.remove('shake'); void pd.offsetWidth; pd.classList.add('shake'); } };
  const press = k => {
    if (fns[k]) return fns[k]();
    if (held) return;
    if (k === 'del') { if (v) { v = v.slice(0, -1); upd(); H.sel(); } return; }
    if (!/^\d$/.test(k) || v.length >= len) return;
    v += k; upd(); H.impact('light');
    if (v.length === len) { held = true; const val = v; setTimeout(() => onDone(val, reset), 160); }
  };
  $$('[data-k]', pad).forEach(b => {
    b.addEventListener('pointerdown', e => { e.preventDefault(); b.classList.add('down'); press(b.dataset.k); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, () => b.classList.remove('down')));
  });
  if (kpKey) document.removeEventListener('keydown', kpKey);
  kpKey = e => { if (!pad.isConnected) { document.removeEventListener('keydown', kpKey); return; } if (/^\d$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('del'); };
  document.addEventListener('keydown', kpKey);
  return { reset, hold: x => { held = x; pad.classList.toggle('off', x); } };
}

function renderLockChoice(opts = {}) {
  cin.innerHTML = `${opts.change ? backBtn('Cancel') : ''}
    <div class="stage">${stk('lockpick', 'float')}</div>
    <div class="foot">
      <h1 class="up">${opts.change ? 'Choose a new lock' : 'How should we lock it?'}</h1>
      <p class="up" style="--d:60ms">${opts.change ? 'Your codes stay exactly the same.' : 'You can change this anytime in Settings.'}</p>
      <div class="choices up" style="--d:120ms">
        <button class="choice" data-m="pin"><span class="ct">${ic('grid9')}</span><div><b>Passcode <em>Recommended</em></b><small>4, 6 or 8 digits. Quick, like your phone.</small></div>${ic('chev', 'chev')}</button>
        <button class="choice" data-m="pass"><span class="ct">${ic('keyboard')}</span><div><b>Passphrase</b><small>Letters, numbers, anything. The strongest.</small></div>${ic('chev', 'chev')}</button>
        <button class="choice" data-m="none"><span class="ct">${ic('unlock')}</span><div><b>No lock</b><small>Opens instantly. Anyone with your Telegram gets in.</small></div>${ic('chev', 'chev')}</button>
      </div>
    </div>`;
  $$('.choice', cin).forEach(b => b.onclick = () => { H.sel(); const m = b.dataset.m; if (m === 'pin') renderPinSetup(opts); else if (m === 'pass') renderPassSetup(opts); else renderNoLock(opts); });
  if (opts.change) $('#cBack').onclick = opts.cancel;
}
async function finishLock(secret, mode, len, opts = {}) {
  if (opts.change) {
    S.meta = await wrapMeta(secret, S.dekRaw, mode, len); await kv.set('vmeta', JSON.stringify(S.meta));
    S.prefs.strength = lockStrength(secret, mode, len); await savePrefs();
    H.note('success'); swapStk($('#coverIn .stage .stk'), 'party'); setTimeout(opts.done, 700);
    return;
  }
  const raw = crypto.getRandomValues(new Uint8Array(32));
  S.meta = await wrapMeta(secret, raw, mode, len); await kv.set('vmeta', JSON.stringify(S.meta));
  S.chunks = 0; await openVault(raw);
  S.prefs.strength = lockStrength(secret, mode, len); S.prefs.lastBackup = 0;
  await saveVault();
  H.note('success'); swapStk($('#coverIn .stage .stk'), 'party'); setTimeout(() => enterApp(true), 750);
}
function renderPinSetup(opts = {}, len = 6, first = null) {
  cin.innerHTML = `${backBtn()}
    <div class="stage sm">${stk('safe', 'float')}</div>
    <div class="pin-wrap">
      <h1 class="up">${first ? 'Confirm your passcode' : 'Create a passcode'}</h1>
      <p class="up" style="--d:40ms">${first ? 'Type it once more.' : `Pick ${len} digits you'll remember.`}</p>
      <div class="pin-dots up" style="--d:80ms">${'<i></i>'.repeat(len)}</div>
      <div class="pin-opts" id="pinOpts">${[4, 6, 8].map(n => `<button class="${n === len ? 'on' : ''}" data-l="${n}">${n} digits</button>`).join('')}</div>
      <div class="cerr" id="perr"></div>
      ${keypadHtml(first ? '' : `<button class="key fn txt" data-k="opt">Options</button>`)}
    </div>`;
  $('#cBack').onclick = () => first ? renderPinSetup(opts, len) : renderLockChoice(opts);
  $$('#pinOpts [data-l]').forEach(b => b.onclick = () => { H.sel(); renderPinSetup(opts, +b.dataset.l); });
  keypad(cin, len, async (v, reset) => {
    if (!first) return renderPinSetup(opts, len, v);
    if (v !== first) { reset(true); H.note('error'); $('#perr').textContent = "Those didn't match. Start again."; swapStk($('#coverIn .stage .stk'), 'nope'); setTimeout(() => renderPinSetup(opts, len), 1100); return; }
    $('#perr').textContent = '';
    try { await finishLock(v, 'pin', len, opts); } catch (e) { console.error(e); reset(true); $('#perr').textContent = "Couldn't save. Try again."; }
  }, { opt: () => { H.sel(); $('#pinOpts').classList.toggle('on'); } });
}
function renderPassSetup(opts = {}) {
  cin.innerHTML = `${backBtn()}
    <div class="stage">${stk('magic', 'float')}</div>
    <div class="foot">
      <h1 class="up">Create a passphrase</h1>
      <p class="up" style="--d:60ms">It encrypts your vault. Pick something you won't forget: it can't be recovered.</p>
      <div class="up" style="--d:120ms">
        <div class="gfield"><input id="p1" type="password" placeholder="Passphrase" autocomplete="new-password">${eyeBtn('p1')}</div>
        <div class="meter" id="pm"><i></i><i></i><i></i><i></i></div><div class="meter-l" id="pml"></div>
        <div class="gfield"><input id="p2" type="password" placeholder="Repeat passphrase" autocomplete="new-password"></div>
        <div class="cerr" id="perr"></div>
        <button class="btn white" id="pgo"><span>${opts.change ? 'Save passphrase' : 'Create vault'}</span></button>
      </div>
    </div>`;
  $('#cBack').onclick = () => renderLockChoice(opts);
  bindEyes(cin); meter($('#p1'), $('#pm'), $('#pml'));
  const go = async () => {
    const a = $('#p1').value, b = $('#p2').value, btn = $('#pgo');
    if (a.length < 6) return shake($('#p1'), 'Use at least 6 characters.', $('#perr'));
    if (a !== b) return shake($('#p2'), "Passphrases don't match.", $('#perr'));
    busy(btn, true);
    try { await finishLock(a, 'pass', 0, opts); } catch (e) { console.error(e); busy(btn, false); shake(btn, "Couldn't save. Try again.", $('#perr')); }
  };
  $('#pgo').onclick = go;
  $('#p1').onkeydown = e => { if (e.key === 'Enter') $('#p2').focus(); };
  $('#p2').onkeydown = e => { if (e.key === 'Enter') go(); };
}
function renderNoLock(opts = {}) {
  cin.innerHTML = `${backBtn()}
    <div class="stage">${stk('sweat', 'float')}</div>
    <div class="foot">
      <h1 class="up">Living dangerously?</h1>
      <p class="up" style="--d:60ms">Without a lock, anyone who opens your Telegram can see your codes, and your keys are saved without encryption.</p>
      <div class="up" style="--d:120ms"><button class="btn white" id="nlGo"><span>Continue without a lock</span></button><button class="btn glass" id="nlBack"><span>Choose a lock</span></button></div>
    </div>`;
  $('#cBack').onclick = $('#nlBack').onclick = () => renderLockChoice(opts);
  $('#nlGo').onclick = async () => {
    busy($('#nlGo'), true);
    if (BM && bio.saved) { await bioDisable(); S.prefs.bio = false; }
    try { await finishLock('', 'none', 0, opts); } catch (e) { console.error(e); busy($('#nlGo'), false); }
  };
}

/* One screen for unlocking and for "confirm it's you": passcode keypad or passphrase field,
   with escalating lockouts and an increasingly upset duck. */
function renderSecretPrompt(o) {
  const pin = lockMode() === 'pin', len = (S.meta && S.meta.len) || 6;
  const canBio = !!(o.bio && BM && bio.available && bio.saved && S.prefs.bio);
  const bioIc = ic(bio.type === 'face' ? 'face' : 'finger');
  cin.innerHTML = `${o.cancel ? backBtn('Cancel') : ''}
    <div class="stage${pin ? ' sm' : ''}">${stk(o.sticker, 'float')}</div>
    ${pin ? `<div class="pin-wrap">
        <h1 class="up">${o.title}</h1><p class="up" style="--d:40ms">${o.sub}</p>
        <div class="pin-dots up" style="--d:80ms">${'<i></i>'.repeat(len)}</div>
        <div class="cerr" id="uerr"></div>
        ${keypadHtml(canBio ? `<button class="key fn" data-k="bio" aria-label="${bioName()}">${bioIc}</button>` : '')}
        ${o.forgot ? '<button class="lnk" id="uforgot">Forgot passcode?</button>' : ''}
      </div>` : `<div class="foot">
        <h1 class="up">${o.title}</h1><p class="up" style="--d:60ms">${o.sub}</p>
        <div class="up" style="--d:120ms">
          <div class="gfield"><input id="up" type="password" placeholder="Passphrase" autocomplete="current-password">${eyeBtn('up')}</div>
          <div class="cerr" id="uerr"></div>
          <button class="btn white" id="ugo"><span>${o.cta || 'Unlock'}</span></button>
          ${canBio ? `<button class="btn glass" id="ubio"><span>${bioIc} Use ${bioName()}</span></button>` : ''}
          ${o.forgot ? '<button class="lnk" id="uforgot">Forgot passphrase?</button>' : ''}
        </div></div>`}`;
  if (!pin) bindEyes(cin);
  const img = () => $('#coverIn .stage .stk');
  const FACES = ['nope', 'shocked', 'angry', 'sob'];
  let backT = 0, tickT = 0, kp = null;
  const lockedFor = () => Math.max(0, Math.ceil((fails.get().until - Date.now()) / 1000));
  const setLocked = on => { if (kp) kp.hold(on); else if ($('#up')) { $('#up').disabled = on; $('#ugo').disabled = on; } };
  const countdown = () => {
    clearInterval(tickT);
    const run = () => {
      const s = lockedFor(), err = $('#uerr');
      if (!err || !err.isConnected) return clearInterval(tickT);
      if (s <= 0) { clearInterval(tickT); setLocked(false); err.textContent = ''; return; }
      setLocked(true); err.textContent = `Too many tries. Try again in ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    };
    run(); tickT = setInterval(run, 1000);
  };
  const fail = () => {
    const f = fails.get(); f.n++; const w = failWait(f.n); if (w) f.until = Date.now() + w * 1000; fails.set(f);
    swapStk(img(), FACES[Math.min(f.n - 1, FACES.length - 1)]);
    clearTimeout(backT); backT = setTimeout(() => { if (img()) swapStk(img(), o.sticker); }, 2800);
    H.note('error');
    if (w) countdown(); else $('#uerr').textContent = pin ? 'Wrong passcode' : 'Wrong passphrase. Try again.';
  };
  const good = () => { clearTimeout(backT); clearInterval(tickT); fails.set({ n: 0, until: 0 }); };
  const attempt = async secret => {
    if (lockedFor()) { countdown(); return false; }
    let r; try { r = await o.onSecret(secret); } catch (e) { r = false; }
    if (r === null) return false;
    if (r) good(); else fail();
    return !!r;
  };
  const viaBio = async () => {
    const token = await bioAuth(); if (!token) return;
    try { if (await o.onBio(fromB64(token))) good(); } catch (e) { $('#uerr').textContent = `${cap(bioName())} didn't work. Use your ${pin ? 'passcode' : 'passphrase'}.`; }
  };
  if (pin) kp = keypad(cin, len, async (v, reset) => { $('#uerr').textContent = ''; if (!(await attempt(v))) reset(true); }, { bio: () => viaBio() });
  else {
    const go = async () => {
      const pass = $('#up').value, btn = $('#ugo');
      if (!pass) return shake($('#up'), 'Enter your passphrase.', $('#uerr'));
      busy(btn, true); $('#uerr').textContent = '';
      if (!(await attempt(pass))) { busy(btn, false); shake($('#up')); $('#up').select(); }
    };
    $('#ugo').onclick = go; $('#up').onkeydown = e => { if (e.key === 'Enter') go(); };
    if (canBio) $('#ubio').onclick = () => viaBio();
  }
  if (o.cancel) $('#cBack').onclick = () => { clearInterval(tickT); o.cancel(); };
  if (o.forgot) $('#uforgot').onclick = () => resetVault();
  if (lockedFor()) countdown();
  if (canBio && o.autoBio && !lockedFor()) setTimeout(viaBio, 500);
}
function renderUnlock(autoBio) {
  const pin = lockMode() === 'pin';
  const win = () => { H.note('success'); swapStk($('#coverIn .stage .stk'), 'party'); setTimeout(() => enterApp(false), 650); };
  const open = async raw => { try { await openVault(raw); } catch (e) { toast("Couldn't open your vault. Check your connection.", 'err', 'oops'); return null; } win(); return true; };
  renderSecretPrompt({
    title: pin ? 'Enter passcode' : 'Welcome back', sub: pin ? 'Your codes are waiting.' : 'Enter your passphrase to unlock your codes.',
    sticker: 'cool', bio: true, autoBio, forgot: true,
    onSecret: async s => { let raw; try { raw = await unwrapMeta(S.meta, s); } catch (e) { return false; } return open(raw); },
    onBio: raw => open(raw)
  });
}
function backToApp(msg) { hideCover(); setTimeout(() => { $('#nav').classList.remove('off'); if (msg) toast(msg, 'ok', 'love'); }, 380); if (S.page === 'profile') renderProfile(); if (S.page === 'security') renderSecurity(); }
function changeLock() {
  const opts = { change: true, cancel: () => backToApp(), done: () => backToApp('Lock updated') };
  closeSheet(); showCover();
  if (lockMode() === 'none') return renderLockChoice(opts);
  const pin = lockMode() === 'pin';
  renderSecretPrompt({
    title: pin ? 'Enter your passcode' : 'Enter your passphrase', sub: "Confirm it's you before changing the lock.", sticker: 'spy', cta: 'Continue', cancel: opts.cancel,
    onSecret: async s => { try { await unwrapMeta(S.meta, s); } catch (e) { return false; } renderLockChoice(opts); return true; }
  });
}
const cap = s => s[0].toUpperCase() + s.slice(1);

/* ======================================================================
   App shell: pages, nav, compact headers
   ====================================================================== */
const ORDER = ['codes', 'add', 'security', 'profile'];
const NAVW = 76;
let navIdx = 0;
function enterApp(fresh) {
  hideCover();
  S.cat = 'all'; S.q = ''; $('#q').value = ''; $('#searchBox').classList.remove('has');
  S.page = null; go(fresh ? 'add' : 'codes', true);
  renderCodes(true); renderUser();
  setTimeout(() => $('#nav').classList.remove('off'), 350);
  checkClock().then(() => { if (S.page === 'security') renderSecurity(); });
  if (fresh) setTimeout(() => toast('Vault created. Add your first account.'), 900);
  const sp = !S.routed && tg && tg.initDataUnsafe && tg.initDataUnsafe.start_param; S.routed = true;
  if (sp && !fresh) setTimeout(() => {
    if (/^(add|scan|image|key)$/.test(sp)) { if (sp !== 'add') S.addMode = sp; go('add'); }
    else if (sp === 'security') go('security');
    else if (sp === 'settings') go('profile');
    else if (sp === 'backup') exportSheet();
  }, 450);
}
function lock() {
  if (!S.dek || lockMode() === 'none') return;
  closeSheet(); if (S.sel) endSelect(); S.imgs.clear();
  S.dek = null; if (S.dekRaw) S.dekRaw.fill(0); S.dekRaw = null; S.accounts = []; keyCache.clear(); codeCache.clear(); S.live.clear(); S.reveal.clear();
  $('#codesBody').innerHTML = '';
  showCover(); renderUnlock(false);
}
function moveNav(i) {
  const ind = $('#navInd');
  if (i < 0) { ind.style.opacity = 0; return; }
  const wasHidden = ind.style.opacity === '0';
  ind.style.opacity = 1;
  const from = navIdx * NAVW, to = i * NAVW;
  if (!wasHidden && from !== to && ind.animate) {
    const left = Math.min(from, to), span = Math.abs(to - from) + NAVW;
    ind.animate([{ transform: `translateX(${from}px)`, width: NAVW + 'px' }, { transform: `translateX(${left}px)`, width: span + 'px', offset: .42 }, { transform: `translateX(${to}px)`, width: NAVW + 'px' }],
      { duration: 560, easing: 'cubic-bezier(.3,.85,.3,1)' });
  }
  ind.style.transform = `translateX(${to}px)`; ind.style.width = NAVW + 'px';
  navIdx = i;
}
function go(p, silent) {
  const prev = S.page;
  if (prev === p) { const pg = $('#p-' + p); if (pg.scrollTop > 0) pg.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  if (S.sel && p !== 'codes') endSelect();
  closeOpenRow();
  S.page = p;
  const inEl = $('#p-' + p), outEl = prev ? $('#p-' + prev) : null;
  const dir = ORDER.indexOf(p) >= ORDER.indexOf(prev) ? 1 : -1;
  const sync = () => $$('.page').forEach(el => el.classList.toggle('on', el.id === 'p-' + S.page));
  if (silent || !inEl.animate) sync();
  else {
    inEl.classList.add('on');
    if (outEl) outEl.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-dir * 26}px) scale(.985)` }], { duration: 180, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' }).onfinish = function () { sync(); this.cancel(); };
    inEl.animate([{ opacity: 0, transform: `translateX(${dir * 34}px)` }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 70, easing: 'cubic-bezier(.22,.8,.24,1)', fill: 'backwards' });
  }
  moveNav(['codes', 'add', 'security'].indexOf(p));
  $$('.nav-it').forEach(b => b.classList.toggle('on', b.dataset.go === p));
  $('#navAva').classList.toggle('on', p === 'profile');
  if (!silent) H.sel();
  if (p === 'add') renderAdd();
  if (p === 'security') renderSecurity();
  if (p === 'profile') renderProfile();
  if (p === 'add') heroAmb.start($('#heroAmb')); else if (p === 'profile') heroAmb.start($('#profAmb')); else heroAmb.stop();
  headerColor();
}
$$('.nav-it').forEach(b => b.onclick = () => go(b.dataset.go));
$('#navAva').onclick = () => go('profile');
$$('.page').forEach(pg => pg.addEventListener('scroll', () => pg.classList.toggle('scrolled', pg.scrollTop > 34), { passive: true }));

function renderUser() {
  const u = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || null;
  const name = u ? [u.first_name, u.last_name].filter(Boolean).join(' ') : 'You';
  const g = TG_AVA[((u && u.id) || 5) % TG_AVA.length];
  const html = u && u.photo_url
    ? `<div class="uava" style="background-image:url('${esc(u.photo_url)}')"></div>`
    : `<div class="uava" style="background:linear-gradient(150deg,${g[0]},${g[1]})">${esc((name.match(/[\p{L}\p{N}]/u) || ['?'])[0].toUpperCase())}</div>`;
  $('#navAva').innerHTML = html;
  return { u, name, html };
}

/* ======================================================================
   Codes page
   ====================================================================== */
const SORTS = { custom: 'Custom order', az: 'A to Z', recent: 'Recently used', used: 'Most used' };
function sorted(list) {
  const l = [...list], s = S.prefs.sort;
  if (s === 'az') l.sort((a, b) => title(a).localeCompare(title(b)));
  if (s === 'recent') l.sort((a, b) => (b.last || 0) - (a.last || 0));
  if (s === 'used') l.sort((a, b) => (b.uses || 0) - (a.uses || 0));
  return l;
}
function matches(a) { const q = S.q.trim().toLowerCase(); return !q || (a.issuer + ' ' + a.name).toLowerCase().includes(q); }

function renderChips() {
  const box = $('#chips');
  const counts = {}; S.accounts.forEach(a => counts[a.cat] = (counts[a.cat] || 0) + 1);
  const favs = S.accounts.filter(a => a.fav).length;
  const items = [['all', 'All', '#007AFF', 'grid', S.accounts.length]];
  if (favs) items.push(['fav', 'Favorites', '#FFB800', 'star', favs]);
  for (const id in CATS) if (counts[id]) items.push([id, CATS[id].n, CATS[id].c, CATS[id].i, counts[id]]);
  if (!items.some(i => i[0] === S.cat)) S.cat = 'all';
  if (!S.accounts.length) { box.innerHTML = ''; box.classList.remove('ready'); S.chipPos = null; return; }
  const last = S.chipPos;
  box.innerHTML = `<div class="chip-ind" id="chipInd" style="${last ? `width:${last.w}px;transform:translateX(${last.x}px)` : ''}"></div>` + items.map(([id, n, c, i, k]) =>
    `<button class="chip ${S.cat === id ? 'on' : ''}" data-cat="${id}"><span class="ci" style="background:${c}">${ic(i)}</span>${n}<b>${k}</b></button>`).join('');
  const on = $('.chip.on', box), ind = $('#chipInd');
  if (!last) ind.style.transition = 'none';
  requestAnimationFrame(() => {
    ind.style.width = on.offsetWidth + 'px'; ind.style.transform = `translateX(${on.offsetLeft}px)`;
    S.chipPos = { x: on.offsetLeft, w: on.offsetWidth };
    box.classList.add('ready');
    if (!last) requestAnimationFrame(() => ind.style.transition = '');
  });
}
function renderBanner() {
  const b = $('#banner');
  const need = S.accounts.length >= 1 && (!S.prefs.lastBackup || S.prefs.lastChange > S.prefs.lastBackup) && !(S.prefs.tips.bannerHidden > S.prefs.lastChange) && !S.q;
  if (!need) { b.innerHTML = ''; return; }
  if ($('#bkBanner')) return;
  b.innerHTML = `<button class="banner up" id="bkBanner"><div><b>Back up your vault</b><small>Keep an encrypted copy in case you ever lose access.</small></div>${stk('backup')}<span class="x" id="bkX">${ic('close')}</span></button>`;
  $('#bkBanner').onclick = e => {
    if (e.target.closest('#bkX')) {
      e.stopPropagation(); S.prefs.tips.bannerHidden = Date.now(); savePrefs();
      const el = $('#bkBanner'); el.classList.add('bye');
      el.animate([{ height: el.offsetHeight + 'px', marginTop: '14px' }, { height: '0px', marginTop: '0px', minHeight: '0px', paddingTop: '0px', paddingBottom: '0px' }], { duration: 380, delay: 150, easing: 'cubic-bezier(.22,.8,.24,1)', fill: 'forwards' }).onfinish = () => b.innerHTML = '';
      return;
    }
    exportSheet();
  };
}
function renderCodes(animate) {
  renderChips(); renderBanner();
  const body = $('#codesBody');
  [...S.live.keys()].forEach(k => { if (k.startsWith('c:')) S.live.delete(k); });
  if (!S.accounts.length) {
    body.innerHTML = `<div class="empty">${stk('egg', 'tap')}<h3>Nothing hatched yet</h3><p>Scan a QR code, paste a screenshot or type a setup key, and watch your first code hatch.</p><button class="btn primary" id="emptyAdd"><span>${ic('plus')} Add account</span></button></div>`;
    $('#emptyAdd').onclick = () => go('add');
    return;
  }
  const groups = [];
  const all = S.accounts.filter(matches);
  $('#editBtn').classList.toggle('hidden', !S.accounts.length);
  if (S.sel) {
    const list = all.filter(a => S.cat === 'all' || (S.cat === 'fav' ? a.fav : a.cat === S.cat));
    body.innerHTML = list.length ? `<div class="sec-h"><h2>Select</h2><span class="hint-r">Drag ${ic('grip')} to reorder</span></div><div class="card">${list.map((a, k) => rowHtml(a, animate ? k : -1)).join('')}</div>` : '';
    $$('.row', body).forEach(el => { register('c:' + el.dataset.id, el); el.classList.toggle('picked', S.sel.has(el.dataset.id)); });
    return;
  }
  if (S.cat === 'all' && !S.q) {
    const favs = all.filter(a => a.fav), rest = all.filter(a => !a.fav);
    if (favs.length) groups.push(['Favorites', sorted(favs), false]);
    if (rest.length) groups.push([favs.length ? 'Accounts' : 'Your accounts', sorted(rest), true]);
  } else {
    const list = all.filter(a => S.cat === 'all' || (S.cat === 'fav' ? a.fav : a.cat === S.cat));
    if (list.length) groups.push([S.q ? 'Results' : S.cat === 'fav' ? 'Favorites' : CATS[S.cat].n, sorted(list), true]);
  }
  if (!groups.length) {
    body.innerHTML = `<div class="empty">${stk('detective', 'tap')}<h3>Nothing found</h3><p>No account matches “${esc(S.q)}”. Even the detective gave up.</p></div>`;
    return;
  }
  let n = 0;
  body.innerHTML = groups.map(([h, list, sortable]) => `
    <div class="sec-h"><h2>${esc(h)}</h2>${sortable ? `<button class="lnk" data-sort>${ic('sort')}${S.prefs.sort === 'custom' ? 'Sort' : SORTS[S.prefs.sort]}</button>` : ''}</div>
    <div class="card">${list.map(a => rowHtml(a, animate ? n++ : -1)).join('')}</div>`).join('');
  $$('.row', body).forEach(el => register('c:' + el.dataset.id, el));
  $$('[data-sort]', body).forEach(b => b.onclick = sortSheet);
}
function rowHtml(a, n, opts = {}) {
  return `<div class="row${n >= 0 ? ' enter' : ''}" data-id="${a.id}" style="--n:${n}">
    ${opts.static ? '' : `<div class="acts l"><button class="act fav" data-act="fav">${ic('star')}<span>${a.fav ? 'Unfavorite' : 'Favorite'}</span></button></div>
    <div class="acts r"><button class="act edit" data-act="edit">${ic('edit')}<span>Edit</span></button><button class="act del" data-act="del">${ic('trash')}<span>Delete</span></button></div>`}
    <div class="row-c">
      <span class="sel">${ic('check')}</span>
      ${ava(a)}
      <div class="rm">
        <div class="iss"><span>${esc(title(a))}</span>${a.fav ? ic('star', 'star') : ''}</div>
        <div class="code"></div>
        <div class="sub"><span class="acct">${esc(a.issuer ? a.name : '')}</span><span class="next"></span></div>
      </div>
      <div class="ring"><svg viewBox="0 0 32 32"><circle class="t" cx="16" cy="16" r="13"/><circle class="p" cx="16" cy="16" r="13" stroke-dasharray="81.68" stroke-dashoffset="0"/></svg><b></b></div>
      <span class="handle" aria-label="Drag to reorder">${ic('grip')}</span>
    </div>
  </div>`;
}

/* ---------- Live code ticker (odometer digits) ---------- */
const RC = 2 * Math.PI * 13;
const codeCache = new Map();
function register(key, el) {
  const id = el.dataset.id;
  const c = { id, el, code: $('.code', el), next: $('.next', el), ring: $('.ring', el), p: $('.ring .p', el), sec: $('.ring b', el), step: -1, val: '', nval: '', secs: -1, warn: null, shown: '' };
  const a = byId(id), cc = codeCache.get(id);
  if (a && cc && cc.step === stepOf(a)) { c.step = cc.step; c.val = cc.v; c.nval = cc.n; paint(c, a, false); }
  S.live.set(key, c);
}
function isHidden(id) { return S.prefs.hide && !((S.reveal.get(id) || 0) > Date.now()); }
function paint(c, a, animate) {
  const hidden = isHidden(a.id);
  const text = hidden ? (a.type === 'steam' ? '•••••' : fmt('•'.repeat(a.digits), a)) : fmt(c.val, a);
  if (text === c.shown) return;
  const old = [...(c.shown || '')]; c.shown = text;
  c.code.classList.toggle('dots', hidden);
  c.code.classList.remove('roll', 'wave');
  c.code.innerHTML = [...text].map((ch, i) => {
    if (ch === ' ') return '<i class="gap"></i>';
    const o = animate && old[i] && old[i] !== ' ' && old[i] !== ch ? old[i] : '';
    return `<span class="dg${o ? ' ch' : ''}" style="--d:${i * 38}ms"><span class="n">${ch}</span>${o ? `<span class="o">${o}</span>` : ''}</span>`;
  }).join('');
  if (animate) { void c.code.offsetWidth; c.code.classList.add('roll'); const el = c.code; setTimeout(() => $$('.o', el).forEach(o => o.remove()), 900); }
}
async function refresh(c, a, step) {
  c.step = step; c.busy = true;
  try { const [v, n] = await Promise.all([otpAt(a, step), otpAt(a, step + 1)]); const first = !c.val; c.val = v; c.nval = n; codeCache.set(a.id, { step, v, n }); paint(c, a, !first); }
  catch (e) { c.code.textContent = 'Invalid key'; }
  c.busy = false;
}
function tick() {
  if (S.dek && !document.hidden) {
    const t = now(), map = new Map(S.accounts.map(a => [a.id, a]));
    S.live.forEach((c, k) => {
      if (!c.el.isConnected) { S.live.delete(k); return; }
      const a = map.get(c.id); if (!a) return;
      const st = stepOf(a, t);
      if (st !== c.step && !c.busy) refresh(c, a, st);
      const left = a.period - ((t / 1000) % a.period);
      c.p.setAttribute('stroke-dashoffset', (RC * (1 - left / a.period)).toFixed(2));
      const secs = Math.ceil(left);
      if (secs !== c.secs) {
        c.secs = secs; c.sec.textContent = secs;
        const w = secs <= 5;
        if (w !== c.warn) { c.warn = w; c.ring.classList.toggle('warn', w); c.code.classList.toggle('warn', w && !isHidden(a.id)); }
        const showNext = S.prefs.next !== false && secs <= 10 && c.nval && !isHidden(a.id);
        if (showNext) c.next.innerHTML = `Next <em>${fmt(c.nval, a)}</em>`;
        c.next.classList.toggle('on', !!showNext);
        if (S.prefs.hide && c.val) paint(c, a, true);
      }
    });
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

/* ---------- Row interactions: tap = copy, long-press = menu ---------- */
const byId = id => S.accounts.find(a => a.id === id);
function ripple(row, x, y) {
  const r = row.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2.2;
  const el = document.createElement('span'); el.className = 'ripple';
  el.style.cssText = `width:${s}px;height:${s}px;left:${x - r.left - s / 2}px;top:${y - r.top - s / 2}px`;
  row.appendChild(el); setTimeout(() => el.remove(), 700);
}
let openRow = null;
function closeOpenRow() { if (openRow) { const c = $('.row-c', openRow); if (c) c.style.transform = ''; openRow.classList.remove('open', 'full'); openRow = null; } }
(() => {
  const body = $('#codesBody');
  let timer = 0, holdT = 0, fired = false, sx = 0, sy = 0, row = null, mode = null, dx = 0, base = 0, t0 = 0;
  const clear = () => { clearTimeout(timer); clearTimeout(holdT); if (row) row.classList.remove('hold'); };
  body.addEventListener('pointerdown', e => {
    if (e.target.closest('.act') || e.target.closest('.handle')) return;
    row = e.target.closest('.row'); if (!row) return;
    fired = false; mode = null; sx = e.clientX; sy = e.clientY; dx = 0; t0 = performance.now();
    base = row === openRow ? -150 : 0;
    if (S.sel) return;
    holdT = setTimeout(() => row && row.classList.add('hold'), 110);
    timer = setTimeout(() => { fired = true; const r = row; clear(); closeOpenRow(); const a = byId(r.dataset.id); if (a) accountMenu(a, r); }, 520);
  });
  body.addEventListener('pointermove', e => {
    if (!row) return;
    if (e.pointerType === 'mouse' && !e.buttons) { if (mode === 'swipe') end(); else { clear(); row = null; } return; }
    const mx = e.clientX - sx, my = e.clientY - sy;
    if (!mode && Math.hypot(mx, my) > 8) { clear(); mode = !S.sel && Math.abs(mx) > Math.abs(my) * 1.2 ? 'swipe' : 'scroll'; if (mode === 'swipe') { row.classList.add('drag'); if (openRow && openRow !== row) closeOpenRow(); } }
    if (mode !== 'swipe') return;
    e.preventDefault();
    const w = row.offsetWidth;
    dx = base + mx;
    const x = dx > 0 ? Math.min(dx, 110) * (dx > 90 ? .9 : 1) : Math.max(dx, -w);
    $('.row-c', row).style.transform = `translateX(${x}px)`;
    row.classList.toggle('full', dx < -w * .6);
    row.classList.toggle('pull', dx > 70);
    if (dx < -w * .6 !== !!row._full) { row._full = dx < -w * .6; H.impact('light'); }
    if (dx > 70 !== !!row._pull) { row._pull = dx > 70; H.impact('light'); }
  }, { passive: false });
  const end = () => {
    clear();
    if (!row) return;
    const r = row; row = null;
    if (mode !== 'swipe') return;
    fired = true; r.classList.remove('drag');
    const w = r.offsetWidth, c = $('.row-c', r), a = byId(r.dataset.id);
    const v = (dx - base) / Math.max(1, performance.now() - t0);
    r._full = r._pull = false;
    if (dx < -w * .6 && a) { c.style.transform = `translateX(${-w}px)`; deleteAccount(a, () => { c.style.transform = ''; r.classList.remove('full', 'open'); }); return; }
    if (dx > 70 && a) { c.style.transform = ''; r.classList.remove('pull'); toggleFav(a); return; }
    if (dx < -60 || v < -.5) { c.style.transform = 'translateX(-150px)'; r.classList.add('open'); openRow = r; }
    else { c.style.transform = ''; r.classList.remove('open', 'full'); if (openRow === r) openRow = null; }
  };
  document.addEventListener('pointerup', end, true); document.addEventListener('pointercancel', end, true);
  body.addEventListener('click', e => {
    const act = e.target.closest('.act');
    if (act) { const a = byId(act.closest('.row').dataset.id); closeOpenRow(); if (!a) return;
      if (act.dataset.act === 'del') deleteAccount(a); else if (act.dataset.act === 'edit') editSheet(a); else toggleFav(a); return; }
    const r = e.target.closest('.row'); if (!r) return;
    if (fired) { fired = false; return; }
    if (openRow) { closeOpenRow(); return; }
    if (S.sel) { toggleSelect(r); return; }
    const a = byId(r.dataset.id), c = S.live.get('c:' + r.dataset.id);
    if (a && c) { ripple($('.row-c', r), e.clientX, e.clientY); copyCode(a, c); }
  });
  body.addEventListener('contextmenu', e => { const r = e.target.closest('.row'); if (!r || S.sel) return; e.preventDefault(); clear(); if (row) { row = null; fired = true; } const a = byId(r.dataset.id); if (a) accountMenu(a, r); });
  document.addEventListener('pointerdown', e => { if (openRow && !openRow.contains(e.target)) closeOpenRow(); }, true);
  // drag to reorder (select mode)
  body.addEventListener('pointerdown', e => {
    const h = e.target.closest('.handle'); if (!h || !S.sel) return;
    e.preventDefault();
    const r = h.closest('.row'), card = r.parentElement, rows = $$('.row', card), idx = rows.indexOf(r), hh = r.offsetHeight, y0 = e.clientY;
    let to = idx;
    r.classList.add('lift'); h.setPointerCapture(e.pointerId); H.impact('medium');
    const mv = ev => {
      const d = ev.clientY - y0; r.style.transform = `translateY(${d}px) scale(1.02)`;
      const n = Math.max(0, Math.min(rows.length - 1, idx + Math.round(d / hh)));
      if (n !== to) { to = n; H.sel(); }
      rows.forEach((o, j) => { if (o === r) return; o.style.transform = (j > idx && j <= to) ? `translateY(${-hh}px)` : (j < idx && j >= to) ? `translateY(${hh}px)` : ''; });
    };
    const up = () => {
      h.removeEventListener('pointermove', mv); h.removeEventListener('pointerup', up); h.removeEventListener('pointercancel', up);
      rows.forEach(o => { o.classList.add('nojump'); o.style.transform = ''; });
      r.classList.remove('lift');
      if (to !== idx) {
        const ids = rows.map(o => o.dataset.id); ids.splice(to, 0, ids.splice(idx, 1)[0]);
        const set = new Set(ids), slots = []; S.accounts.forEach((a, i) => { if (set.has(a.id)) slots.push(i); });
        const moved = ids.map(id => byId(id)); slots.forEach((si, k) => S.accounts[si] = moved[k]);
        S.prefs.sort = 'custom'; saveVault();
        if (to > idx) rows[to].after(r); else rows[to].before(r);
      }
      requestAnimationFrame(() => rows.forEach(o => o.classList.remove('nojump')));
    };
    h.addEventListener('pointermove', mv); h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
  });
})();
function toggleFav(a) {
  a.fav = !a.fav; saveVault(); H.impact('light');
  toast(a.fav ? `${title(a)} added to Favorites` : `${title(a)} removed from Favorites`);
  setTimeout(() => renderCodes(true), 120);
}
async function copyCode(a, c) {
  if (!c.val) return;
  if (isHidden(a.id)) { S.reveal.set(a.id, Date.now() + 15000); paint(c, a, true); }
  await clip(c.val);
  H.note('success');
  $$('.o', c.code).forEach(o => o.remove()); c.code.classList.remove('roll', 'wave'); void c.code.offsetWidth; c.code.classList.add('wave');
  setTimeout(() => c.code.classList.remove('wave'), 900);
  toast(`${title(a)} code copied`, 'ok', react());
  a.uses = (a.uses || 0) + 1; a.last = Date.now(); saveSoon();
  if (S.prefs.closeCopy && inTG) { saveVault(false).then(() => setTimeout(() => { try { tg.close(); } catch (e) {} }, 450)); return; }
  if (!S.prefs.tips.long && S.accounts.length) { S.prefs.tips.long = 1; savePrefs(); setTimeout(() => { if (S.dek) toast('Tip: swipe or long-press an account for more options', 'info'); }, 2500); }
}

$('#chips').addEventListener('click', e => {
  const c = e.target.closest('.chip'); if (!c || c.dataset.cat === S.cat) return;
  S.cat = c.dataset.cat; H.sel(); renderCodes(true);
  const on = $('.chip.on'); if (on) on.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
});
$('#q').addEventListener('input', e => { S.q = e.target.value; $('#searchBox').classList.toggle('has', !!S.q); renderCodes(false); });
$('#qClr').onclick = () => { $('#q').value = ''; S.q = ''; $('#searchBox').classList.remove('has'); renderCodes(false); $('#q').focus(); };
$('#addTop').onclick = () => go('add');

function pickList(title_, opts, current, onPick, sticker) {
  const b = openSheet(`${sticker ? `<div class="sh-hero">${stk(sticker)}<h3>${esc(title_)}</h3></div>` : `<div class="sh-title">${esc(title_)}</div>`}
    <div class="card">${opts.map(([v, l]) => `<button class="li" data-v="${v}"><div class="lt">${l}</div>${current === v ? `<span class="okc blue">${ic('check')}</span>` : ''}</button>`).join('')}</div>`);
  $$('[data-v]', b).forEach(x => x.onclick = () => {
    $$('.okc', b).forEach(o => o.remove());
    x.insertAdjacentHTML('beforeend', `<span class="okc blue">${ic('check')}</span>`); H.sel();
    setTimeout(() => { closeSheet(); onPick(x.dataset.v); }, 180);
  });
}
function sortSheet() {
  pickList('Sort accounts', Object.entries(SORTS), S.prefs.sort, v => { S.prefs.sort = v; savePrefs(); renderCodes(true); });
}

/* ---------- Account menu / edit / QR / delete ---------- */
function accountMenu(a, row) {
  if ($('.ctx')) return;
  H.impact('medium');
  if (!row || !row.isConnected) row = $(`#codesBody .row[data-id="${a.id}"]`);
  if (!row) return;
  const r = row.getBoundingClientRect();
  const items = [['copy', 'copy', 'Copy code'], ['fav', 'star', a.fav ? 'Remove from Favorites' : 'Add to Favorites'], ['look', 'smile', 'Change icon'],
    ['edit', 'edit', 'Edit'], ['qr', 'qr', 'Transfer QR code'], ['select', 'checks', 'Select'], ['del', 'trash', 'Delete', 1]];
  const ov = document.createElement('div'); ov.className = 'ctx';
  ov.innerHTML = `<div class="ctx-bg"></div><div class="ctx-prev">${rowHtml(a, -1, { static: true })}</div>
    <div class="ctx-menu">${items.map(([k, i, l, d]) => `<button class="ctx-it${d ? ' danger' : ''}" data-a="${k}"><span>${l}</span>${ic(i)}</button>`).join('')}</div>`;
  document.body.appendChild(ov);
  const prev = $('.ctx-prev', ov), menu = $('.ctx-menu', ov);
  prev.style.cssText = `top:${r.top}px;left:${r.left}px;width:${r.width}px`;
  register('x:' + a.id, $('.row', prev));
  const mh = items.length * 44 + 8, mw = Math.min(260, r.width - 16);
  const below = r.bottom + 10 + mh < innerHeight - 16;
  let top = below ? r.bottom + 10 : Math.max(12, r.top - 10 - mh);
  menu.style.cssText = `top:${top}px;left:${r.left + 8}px;width:${mw}px;transform-origin:${below ? '24px 0' : '24px 100%'}`;
  row.style.visibility = 'hidden';
  requestAnimationFrame(() => requestAnimationFrame(() => ov.classList.add('on')));
  let gone = false;
  const close = then => {
    if (gone) return; gone = true;
    ov.classList.remove('on'); ov.classList.add('off'); S.live.delete('x:' + a.id);
    try { if (ver('6.1') && !sheet.classList.contains('on')) tg.BackButton.hide(); tg.BackButton.offClick(close); } catch (e) {}
    setTimeout(() => { row.style.visibility = ''; ov.remove(); if (then) then(); }, 260);
  };
  try { if (ver('6.1')) { tg.BackButton.show(); tg.BackButton.onClick(close); } } catch (e) {}
  $('.ctx-bg', ov).onclick = () => close();
  menu.onclick = e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    H.sel();
    const k = b.dataset.a;
    close(() => {
      if (k === 'copy') { const c = S.live.get('c:' + a.id); if (c) copyCode(a, c); }
      if (k === 'fav') toggleFav(a);
      if (k === 'look') customizeSheet(a);
      if (k === 'edit') editSheet(a);
      if (k === 'qr') qrSheet(a);
      if (k === 'select') startSelect(a.id);
      if (k === 'del') deleteAccount(a);
    });
  };
}

/* ---------- Custom icons: emoji, photo, colour ---------- */
const EMOJIS = '🎮 🕹️ 👾 🎯 🏆 🎲 🧩 ⚔️ 💬 📧 ✉️ 💼 💻 🖥️ 📱 ☁️ 🔐 🔑 🛡️ 🏦 💳 💰 💎 🪙 📈 🛒 🎵 🎧 🎬 📸 🎨 ✈️ 🏠 🚗 ⚡ 🔥 ⭐ ❤️ 🍀 🌐 🧠 🤖 👑 🚀 🐸 🦆 🐱 🦊'.split(' ');
const SWATCHES = ['#FF516A', '#FF9500', '#FFC300', '#34C759', '#28C9B7', '#2AABEE', '#007AFF', '#665FFF', '#AF52DE', '#FF2D55', '#8E8E93', '#3A3A3C'];
const firstGlyph = str => { str = String(str || '').trim(); if (!str) return ''; try { if (Intl.Segmenter) return [...new Intl.Segmenter().segment(str)][0].segment; } catch (e) {} return Array.from(str)[0]; };
function shrinkImage(file) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const n = 96, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d');
      const s = Math.min(img.width, img.height); x.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, n, n);
      let d = c.toDataURL('image/webp', .82); if (!d.startsWith('data:image/webp')) d = c.toDataURL('image/jpeg', .85);
      res(d);
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("Couldn't open that image.")); };
    img.src = url;
  });
}
function customizeSheet(a) {
  const d = { icon: a.icon ? { ...a.icon } : null, color: a.color || null, img: S.imgs.get(a.id) || null };
  let tab = d.icon && d.icon.t === 'img' ? 'photo' : d.icon ? 'emoji' : 'emoji';
  const preview = () => d.icon && d.icon.t === 'img' && d.img ? `<div class="ava img" style="background-image:url('${d.img}')"></div>` : ava({ ...a, icon: d.icon && d.icon.t === 'emoji' ? d.icon : null, color: d.color });
  const b = openSheet(`
    <div class="cz-prev" id="czPrev">${preview()}</div>${stk('painter', 'cz-deco')}
    <div class="sh-title" style="margin-bottom:12px">${esc(title(a))}</div>
    <div class="mseg wide" id="czTabs"><button data-t="emoji">${ic('smile')}Emoji</button><button data-t="photo">${ic('image')}Photo</button><button data-t="color">${ic('palette')}Color</button></div>
    <div id="czPane"></div>
    <div><button class="btn primary" id="czSave"><span>Save</span></button><button class="btn tinted" id="czReset"><span>Reset to default</span></button></div>`);
  const paint_ = () => { const pv = $('#czPrev'); pv.innerHTML = preview(); pv.firstChild.classList.add('pop'); };
  const pane = () => {
    $$('#czTabs button').forEach(x => x.classList.toggle('on', x.dataset.t === tab));
    const P_ = $('#czPane'); P_.classList.remove('fade-in'); void P_.offsetWidth; P_.classList.add('fade-in');
    if (tab === 'emoji') {
      P_.innerHTML = `<div class="emo-grid">${EMOJIS.map(e => `<button class="${d.icon && d.icon.t === 'emoji' && d.icon.v === e ? 'on' : ''}" data-e="${e}">${e}</button>`).join('')}</div>
        <div class="fgroup"><label><span class="fl">Or type any emoji</span><input id="czEmo" maxlength="16" placeholder="😎" autocomplete="off"></label></div>`;
      $$('[data-e]', P_).forEach(x => x.onclick = () => { d.icon = { t: 'emoji', v: x.dataset.e }; $$('[data-e]', P_).forEach(y => y.classList.toggle('on', y === x)); H.sel(); paint_(); });
      $('#czEmo').oninput = e => { const g = firstGlyph(e.target.value); if (g && /\p{Extended_Pictographic}|\p{Emoji_Presentation}/u.test(g)) { d.icon = { t: 'emoji', v: g }; $$('[data-e]', P_).forEach(y => y.classList.remove('on')); paint_(); } };
    } else if (tab === 'photo') {
      P_.innerHTML = `<button class="drop" id="czDrop"><span class="dic">${ic('image')}</span><b>Choose a photo</b><span>Square photos look best. It's shrunk and encrypted with your vault.</span></button><input type="file" id="czFile" accept="image/*" class="hidden">
        ${d.img ? `<button class="adv" id="czNoImg" style="margin-top:8px;color:var(--danger)">${ic('trash')} Remove photo</button>` : ''}`;
      $('#czDrop').onclick = () => { S.picking = Date.now(); $('#czFile').click(); };
      $('#czFile').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { d.img = await shrinkImage(f); d.icon = { t: 'img' }; paint_(); pane(); H.note('success'); } catch (err) { toast(err.message, 'err'); } };
      const rm = $('#czNoImg'); if (rm) rm.onclick = () => { d.img = null; if (d.icon && d.icon.t === 'img') d.icon = null; paint_(); pane(); };
    } else {
      P_.innerHTML = `<div class="swatches big">${SWATCHES.map(c => `<button class="swc ${d.color === c ? 'on' : ''}" data-c="${c}" style="--c:${c}"></button>`).join('')}</div>
        <button class="adv" id="czAuto">${ic('sparkles')} Automatic color</button>`;
      $$('[data-c]', P_).forEach(x => x.onclick = () => { d.color = x.dataset.c; $$('[data-c]', P_).forEach(y => y.classList.toggle('on', y === x)); H.sel(); paint_(); });
      $('#czAuto').onclick = () => { d.color = null; $$('[data-c]', P_).forEach(y => y.classList.remove('on')); paint_(); };
    }
  };
  $('#czTabs').onclick = e => { const x = e.target.closest('button'); if (!x || x.dataset.t === tab) return; tab = x.dataset.t; H.sel(); pane(); };
  pane();
  const done = () => { closeSheet(); setTimeout(() => renderCodes(false), 200); H.note('success'); toast('Icon updated'); };
  $('#czSave', b).onclick = () => {
    const hadImg = a.icon && a.icon.t === 'img';
    a.icon = d.icon && (d.icon.t !== 'img' || d.img) ? d.icon : null; a.color = d.color;
    if (a.icon && a.icon.t === 'img') { S.imgs.set(a.id, d.img); saveImage(a, d.img); }
    else if (hadImg) { S.imgs.delete(a.id); saveImage(a, null); }
    saveVault(); done();
  };
  $('#czReset', b).onclick = () => { if (a.icon && a.icon.t === 'img') { S.imgs.delete(a.id); saveImage(a, null); } a.icon = null; a.color = null; saveVault(); done(); };
}

/* ---------- Select mode: bulk favorite / move / delete, reorder ---------- */
function startSelect(firstId) {
  S.sel = new Set(firstId ? [firstId] : []); closeOpenRow();
  document.body.classList.add('selecting'); $('#editBtn').textContent = 'Done';
  renderCodes(true); updateBulk();
  $('#nav').classList.add('off'); $('#bulk').classList.add('on'); H.impact('light');
}
function endSelect() {
  if (!S.sel) return;
  S.sel = null; document.body.classList.remove('selecting'); $('#editBtn').textContent = 'Edit';
  $('#bulk').classList.remove('on'); $('#nav').classList.remove('off'); renderCodes(false);
}
function toggleSelect(r) {
  const id = r.dataset.id; S.sel.has(id) ? S.sel.delete(id) : S.sel.add(id);
  r.classList.toggle('picked', S.sel.has(id)); H.sel(); updateBulk();
}
function updateBulk() {
  const n = S.sel ? S.sel.size : 0;
  $('#bulkN').textContent = n ? `${n} selected` : 'Tap to select';
  $$('#bulk [data-b]').forEach(b => b.disabled = !n);
  const allFav = n && [...S.sel].every(id => (byId(id) || {}).fav);
  $('#bulk [data-b=fav] span').textContent = allFav ? 'Unfavorite' : 'Favorite';
}
$('#editBtn').onclick = () => S.sel ? endSelect() : startSelect();
$('#bulk').addEventListener('click', async e => {
  const b = e.target.closest('[data-b]'); if (!b || !S.sel || !S.sel.size) return;
  const ids = [...S.sel], list = ids.map(byId).filter(Boolean);
  if (b.dataset.b === 'fav') { const v = !list.every(a => a.fav); list.forEach(a => a.fav = v); saveVault(); H.note('success'); toast(v ? `${list.length} added to Favorites` : `${list.length} removed from Favorites`); renderCodes(false); updateBulk(); }
  if (b.dataset.b === 'move') pickList('Move to category', Object.entries(CATS).map(([k, c]) => [k, c.n]), null, v => { list.forEach(a => a.cat = v); saveVault(); toast(`Moved to ${CATS[v].n}`); renderCodes(false); updateBulk(); });
  if (b.dataset.b === 'del') {
    const ok = await confirmDanger({ title: `Delete ${list.length} account${list.length > 1 ? 's' : ''}?`, text: "Make sure you've turned off 2FA on those sites or moved them elsewhere, or you could be locked out.", ok: 'Delete', sticker: 'skull' });
    if (!ok) return;
    const set = new Set(ids);
    list.forEach(a => { if (a.icon && a.icon.t === 'img') { S.imgs.delete(a.id); saveImage(a, null); } });
    $$('#codesBody .row').filter(r => set.has(r.dataset.id)).forEach((r, k) => { r.style.height = r.offsetHeight + 'px'; setTimeout(() => { r.classList.add('gone'); r.style.height = '0px'; }, k * 40); });
    S.accounts = S.accounts.filter(a => !set.has(a.id)); S.sel = new Set();
    saveVault(); H.note('warning'); toast(`${list.length} deleted`);
    setTimeout(() => { if (!S.accounts.length) endSelect(); else { renderCodes(false); updateBulk(); } }, 520);
  }
});

function editSheet(a) {
  let cat = a.cat;
  const b = openSheet(`
    <div class="acc-head" id="eHead">${ava(a)}<div><b>Edit account</b><small>${esc(title(a))}</small></div></div>
    <div class="fgroup">
      <label><span class="fl">Service</span><input id="eIss" value="${esc(a.issuer)}" placeholder="e.g. Discord" autocomplete="off"></label>
      <label><span class="fl">Account</span><input id="eName" value="${esc(a.name)}" placeholder="Email or username" autocomplete="off"></label>
    </div>
    <button class="adv" id="eLook">${ic('smile')} Change icon</button>
    <div class="grp-h" style="padding:4px 6px 8px">Category</div>
    <div class="catpick">${Object.entries(CATS).map(([id, c]) => `<button class="chip ${id === cat ? 'on' : ''}" data-c="${id}"><span class="ci" style="background:${c.c}">${ic(c.i)}</span>${c.n}</button>`).join('')}</div>
    <button class="btn primary" id="eSave"><span>Save</span></button>`);
  $$('[data-c]', b).forEach(x => x.onclick = () => { cat = x.dataset.c; $$('[data-c]', b).forEach(y => y.classList.toggle('on', y === x)); H.sel(); });
  $('#eIss', b).oninput = () => { const t = { ...a, issuer: $('#eIss').value }; const v = $('#eHead .ava'); if (!a.icon && !a.color) { v.style.background = avaBg(t); v.textContent = initial(t); } };
  $('#eHead .ava', b).onclick = () => customizeSheet(a);
  $('#eLook', b).onclick = () => customizeSheet(a);
  $('#eSave', b).onclick = () => {
    a.issuer = $('#eIss').value.trim().slice(0, 64); a.name = $('#eName').value.trim().slice(0, 96); a.cat = cat;
    saveVault(); closeSheet(); setTimeout(() => renderCodes(false), 200); H.note('success'); toast('Saved');
  };
}
function qrSvg(text) {
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  const n = q.getModuleCount(); let d = '';
  const fin = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
  const hole = (r, c) => { const m = n / 2, h = n * 0.1; return Math.abs(r + .5 - m) < h && Math.abs(c + .5 - m) < h; };
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c) && !fin(r, c) && !hole(r, c)) d += `M${c + .3} ${r}h.4a.3 .3 0 0 1 .3 .3v.4a.3 .3 0 0 1-.3 .3h-.4a.3 .3 0 0 1-.3-.3v-.4a.3 .3 0 0 1 .3-.3z`;
  const finder = (x, y) => `<rect x="${x + .5}" y="${y + .5}" width="6" height="6" rx="1.7" fill="none" stroke="#000" stroke-width="1"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx=".9" fill="#000"/>`;
  const m = n / 2, s = n * 0.17;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}"><path d="${d}" fill="#000"/>${finder(0, 0)}${finder(n - 7, 0)}${finder(0, n - 7)}
    <circle cx="${m}" cy="${m}" r="${s / 2}" fill="#007AFF"/>
    <g transform="translate(${m - s * .3} ${m - s * .3}) scale(${s * .6 / 24})" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${window.ICONS.key}</g></svg>`;
}
function qrSheet(a) {
  const b = openSheet(`
    <div class="sh-hero sm">${stk('family')}<h3>Transfer ${esc(title(a))}</h3></div>
    <div class="qrbox veil" id="qrb">${qrSvg(toUri(a))}<div class="veil-b">${ic('eye')}<span>Tap to reveal</span></div></div>
    <p class="note" style="text-align:center;padding:0 12px 16px">Scan this with another authenticator app to copy the account there. Anyone who scans it can generate your codes, so don't share it.</p>
    <button class="btn tinted" id="qCopy"><span>${ic('copy')} Copy setup key</span></button>`);
  $('#qrb', b).onclick = () => { $('#qrb').classList.remove('veil'); H.impact('light'); };
  $('#qCopy', b).onclick = async () => { await clip(a.secret); H.note('success'); toast('Setup key copied'); };
}
async function deleteAccount(a, onCancel) {
  const ok = await confirmDanger({ title: `Delete ${title(a)}?`, text: "Make sure you've turned off 2FA on that site or moved it elsewhere, or you could be locked out.", ok: 'Delete', sticker: 'broom' });
  if (!ok) { if (onCancel) onCancel(); return; }
  closeSheet(); closeOpenRow();
  if (a.icon && a.icon.t === 'img') { S.imgs.delete(a.id); saveImage(a, null); }
  S.accounts = S.accounts.filter(x => x.id !== a.id);
  saveVault(); H.note('warning'); toast(`${title(a)} deleted`);
  setTimeout(() => {
    const row = $(`#codesBody .row[data-id="${a.id}"]`);
    if (!row) return renderCodes(false);
    row.style.height = row.offsetHeight + 'px'; void row.offsetWidth; row.classList.add('gone'); row.style.height = '0px';
    setTimeout(() => renderCodes(false), 480);
  }, 200);
}

/* ======================================================================
   Add page
   ====================================================================== */
const canScanTG = !!(inTG && MOBILE && ver('6.4'));
const MODES = ['scan', 'image', 'key'];
const ADD = {
  scan: { s: 'scan', h: 'Scan a QR code', p: 'Point your camera at the QR code shown when you turn on two-factor authentication.' },
  image: { s: 'selfie', h: 'Use a screenshot', p: 'Paste or drop a screenshot of the QR code. It never leaves your device.' },
  key: { s: 'hacker', h: 'Enter a setup key', p: "Can't scan? Most sites show a text key under the QR code." }
};
let addInit = false;
function renderAdd() {
  if (!addInit) { addInit = true; if (!MOBILE) S.addMode = 'image'; }
  setAddMode(S.addMode, true);
}
function setAddMode(m, first) {
  const prev = S.addMode; S.addMode = m;
  const idx = MODES.indexOf(m), pidx = MODES.indexOf(prev);
  $('#segInd').style.transform = `translateX(${idx * 100}%)`;
  $$('#seg button').forEach(b => b.classList.toggle('on', b.dataset.m === m));
  const hs = $('#heroStk'), old = $('.stk:not(.out)', hs);
  if (!old || prev !== m || first) {
    const back = idx < pidx;
    if (old) { old.classList.add('out'); if (!back) old.classList.add('l'); setTimeout(() => old.remove(), 450); }
    hs.insertAdjacentHTML('beforeend', stk(ADD[m].s, 'out' + (back ? ' l' : '')));
    const n = hs.lastElementChild; requestAnimationFrame(() => requestAnimationFrame(() => n.classList.remove('out', 'l')));
  }
  const head = $('#addHead');
  head.classList.remove('fade-in'); void head.offsetWidth; head.classList.add('fade-in');
  $('#addH').textContent = ADD[m].h; $('#addP').textContent = ADD[m].p;
  const pane = $('#addPane');
  pane.classList.remove('fade-in'); void pane.offsetWidth; pane.classList.add('fade-in');
  pane.innerHTML = m === 'scan' ? scanPane() : m === 'image' ? imagePane() : keyPane();
  bindAddPane(m);
}
$('#seg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.dataset.m === S.addMode) return; H.sel(); setAddMode(b.dataset.m); });

function scanPane() {
  const cam = canScanTG || !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  return `
    ${cam ? `<button class="btn primary" id="scanGo"><span>${ic('camera')} Open camera</span></button>` :
      `<div class="card" style="margin:0 0 12px"><div class="li static"><span class="tile" style="background:#007AFF">${ic('info')}</span><div class="lt">Camera isn't available here<small>Scanning works in Telegram on your phone. On a computer, use a screenshot instead.</small></div></div></div>
       <button class="btn primary" id="toImage"><span>${ic('image')} Use a screenshot</span></button>`}
    <div class="sec-h" style="padding-left:4px;padding-right:4px"><h2>Moving apps?</h2></div>
    <div class="card" style="margin:0">
      <div class="li static"><span class="tile" style="background:#34C759">${ic('swap')}</span><div class="lt">From Google Authenticator<small>Open it, tap ⋮ › Transfer accounts › Export, then scan that code here. Every account comes over at once.</small></div></div>
      <div class="li static"><span class="tile" style="background:#007AFF">${ic('key')}</span><div class="lt">From Microsoft Authenticator or others<small>Turn 2FA off and on again for each site, or use its setup key.</small></div></div>
    </div>`;
}
function imagePane() {
  return `
    <button class="drop" id="drop"><span class="dic">${ic('image')}</span><b>Paste or drop a screenshot</b><span>Press <kbd>Ctrl</kbd> + <kbd>V</kbd> anywhere, or tap to choose an image</span></button>
    <input type="file" id="file" accept="image/*" class="hidden">
    <p class="note" style="padding:12px 6px 0">Works with Google Authenticator export codes too. Crop close to the QR code if it isn't found.</p>`;
}
function keyPane() {
  return `
    <div class="fgroup">
      <label><span class="fl">Service</span><input id="kIss" placeholder="e.g. Discord, Roblox, GitHub" autocomplete="off"></label>
      <label><span class="fl">Account</span><input id="kName" placeholder="Email or username (optional)" autocomplete="off"></label>
      <label><span class="fl">Setup key</span><input id="kSec" class="mono" placeholder="JBSW Y3DP EHPK 3PXP" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>
    </div>
    <button class="adv" id="advT">${ic('chev')} Advanced options</button>
    <div class="collapse" id="advC"><div>
      <div class="fgroup">
        <div class="opt"><span>Type</span><div class="mseg" data-k="type"><button data-v="totp" class="on">Standard</button><button data-v="steam">Steam</button></div></div>
        <div class="opt"><span>Algorithm</span><div class="mseg" data-k="algo"><button data-v="SHA1" class="on">SHA1</button><button data-v="SHA256">SHA256</button><button data-v="SHA512">SHA512</button></div></div>
        <div class="opt"><span>Digits</span><div class="mseg" data-k="digits"><button data-v="6" class="on">6</button><button data-v="7">7</button><button data-v="8">8</button></div></div>
        <div class="opt"><span>Refresh every</span><div class="mseg" data-k="period"><button data-v="30" class="on">30s</button><button data-v="60">60s</button></div></div>
      </div>
    </div></div>
    <div class="ferr" id="kErr"></div>
    <button class="btn primary" id="kAdd"><span>${ic('plus')} Add account</span></button>`;
}
function bindAddPane(m) {
  if (m === 'scan') {
    const g = $('#scanGo'); if (g) g.onclick = startScan;
    const t = $('#toImage'); if (t) t.onclick = () => setAddMode('image');
  }
  if (m === 'image') {
    const d = $('#drop'), f = $('#file');
    d.onclick = () => { S.picking = Date.now(); f.click(); };
    f.onchange = e => { if (e.target.files[0]) handleImage(e.target.files[0]); e.target.value = ''; };
    ['dragenter', 'dragover'].forEach(ev => d.addEventListener(ev, e => { e.preventDefault(); d.classList.add('over'); }));
    ['dragleave', 'drop'].forEach(ev => d.addEventListener(ev, e => { e.preventDefault(); d.classList.remove('over'); }));
    d.addEventListener('drop', e => { const x = e.dataTransfer.files[0]; if (x) handleImage(x); });
  }
  if (m === 'key') {
    const opts = { type: 'totp', algo: 'SHA1', digits: '6', period: '30' };
    $('#advT').onclick = () => { $('#advT').classList.toggle('open'); $('#advC').classList.toggle('open'); H.sel(); };
    $$('.mseg').forEach(s => s.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      opts[s.dataset.k] = b.dataset.v; $$('button', s).forEach(x => x.classList.toggle('on', x === b)); H.sel();
      if (s.dataset.k === 'type' && b.dataset.v === 'steam' && !$('#kIss').value) $('#kIss').value = 'Steam';
    });
    $('#kSec').addEventListener('input', e => { const v = e.target.value.trim(); if (/^(otpauth|steam)/i.test(v)) { e.target.value = ''; addFromText(v); } });
    const submit = async () => {
      $('#kErr').textContent = '';
      if (!$('#kSec').value.trim()) return shake($('#kSec').closest('label'), 'Enter the setup key.', $('#kErr'));
      if (!$('#kIss').value.trim() && !$('#kName').value.trim()) return shake($('#kIss').closest('label'), 'Give it a name so you can find it.', $('#kErr'));
      try { await addAccounts([mk({ issuer: $('#kIss').value, name: $('#kName').value, secret: $('#kSec').value, ...opts })]); }
      catch (e) { shake($('#kSec').closest('label'), e.message, $('#kErr')); }
    };
    $('#kAdd').onclick = submit;
    $('#kSec').onkeydown = e => { if (e.key === 'Enter') submit(); };
  }
}

function startScan() {
  if (canScanTG) {
    try {
      S.picking = Date.now();
      tg.showScanQrPopup({ text: 'Scan the 2FA QR code' }, text => { setTimeout(() => addFromText(text), 0); return true; });
      return;
    } catch (e) {}
  }
  webcamScan();
}
async function webcamScan() {
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }); }
  catch (e) { toast('Camera unavailable. Use a screenshot instead.', 'err'); setAddMode('image'); return; }
  let alive = true;
  const b = openSheet(`<div class="sh-title">Scan QR code</div><div class="cam"><video playsinline muted></video></div><button class="btn tinted" id="camX"><span>Cancel</span></button>`,
    () => { alive = false; stream.getTracks().forEach(t => t.stop()); });
  const v = $('video', b); v.srcObject = stream; await v.play().catch(() => {});
  $('#camX', b).onclick = closeSheet;
  const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true });
  const loop = () => {
    if (!alive) return;
    if (v.videoWidth) {
      const s = Math.min(1, 720 / Math.max(v.videoWidth, v.videoHeight));
      c.width = v.videoWidth * s; c.height = v.videoHeight * s; x.drawImage(v, 0, 0, c.width, c.height);
      const r = window.jsQR && jsQR(x.getImageData(0, 0, c.width, c.height).data, c.width, c.height, { inversionAttempts: 'dontInvert' });
      if (r && /^(otpauth|steam)/i.test(r.data)) { closeSheet(); addFromText(r.data); return; }
    }
    setTimeout(loop, 220);
  };
  loop();
}
function decodeImage(file) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      for (const max of [1400, 800, 2200]) {
        const s = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
        const r = window.jsQR && jsQR(x.getImageData(0, 0, c.width, c.height).data, c.width, c.height, { inversionAttempts: 'attemptBoth' });
        if (r) return res(r.data);
      }
      rej(new Error('No QR code found. Try a sharper screenshot cropped around the code.'));
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("Couldn't open that image.")); };
    img.src = url;
  });
}
async function handleImage(file) {
  const d = $('#drop'); if (d) d.classList.add('over');
  try { addFromText(await decodeImage(file)); }
  catch (e) {
    toast(e.message, 'err'); H.note('error');
    const dic = d && $('.dic', d);
    if (dic) { const keep = dic.outerHTML; dic.outerHTML = stk('cringe', 'pop'); setTimeout(() => { const s = $('#drop .stk'); if (s) s.outerHTML = keep; }, 2600); }
  }
  finally { if (d) d.classList.remove('over'); }
}
async function addFromText(text) {
  try { await addAccounts(parseOtpauth(text)); }
  catch (e) { toast(e.message, 'err'); H.note('error'); }
}
document.addEventListener('paste', e => {
  if (!S.dek) return;
  const tag = (e.target.tagName || '').toLowerCase();
  const items = (e.clipboardData && e.clipboardData.items) || [];
  for (const it of items) if (it.type && it.type.startsWith('image/')) { e.preventDefault(); if (S.page !== 'add') go('add'); handleImage(it.getAsFile()); return; }
  const txt = e.clipboardData && e.clipboardData.getData('text');
  if (txt && /^(otpauth|steam)/i.test(txt.trim()) && tag !== 'input' && tag !== 'textarea') { e.preventDefault(); addFromText(txt); }
});

async function addAccounts(list) {
  const batch = list.batch, skipped = list.skipped || 0;
  const exists = a => S.accounts.some(x => x.secret === a.secret && x.issuer === a.issuer && x.name === a.name);
  const fresh = list.filter(a => !exists(a));
  if (!fresh.length) { toast(list.length > 1 ? 'Those accounts are already here' : 'That account is already here', 'info', 'stare'); H.note('warning'); return; }
  for (const a of fresh) await otpAt(a, stepOf(a));
  for (const a of fresh) { if (a._img) { S.imgs.set(a.id, a._img); saveImage(a, a._img); } delete a._img; }
  S.accounts.push(...fresh);
  await saveVault();
  renderCodes(false);
  addedSheet(fresh, list.length - fresh.length, skipped, batch);
}
function addedSheet(fresh, dup, skipped, batch) {
  H.note('success');
  const one = fresh.length === 1;
  const more = batch && batch.size > 1 && batch.index < batch.size - 1;
  const notes = [dup && `${dup} already in your vault`, skipped && `${skipped} not supported`].filter(Boolean).join(' · ');
  const b = openSheet(`
    <div class="sh-hero">${stk(one ? 'cake' : 'champ')}<h3>${one ? 'Account added' : `${fresh.length} accounts added`}</h3>
      <p>${more ? `That was code ${batch.index + 1} of ${batch.size}. Scan the next one to bring the rest.` : one ? 'Tap the code anytime to copy it.' : 'All set. Your codes are ready.'}${notes ? `<br>${notes}` : ''}</p></div>
    <div class="card">${(one ? fresh : fresh.slice(0, 4)).map(x => rowHtml(x, -1)).join('')}
      ${fresh.length > 4 ? `<div class="li static"><div class="lt" style="color:var(--hint);padding-left:59px">and ${fresh.length - 4} more</div></div>` : ''}</div>
    <div><button class="btn primary" id="adDone"><span>${more ? 'Scan next code' : 'Done'}</span></button>
    ${more ? '' : '<button class="btn tinted" id="adMore"><span>Add another</span></button>'}</div>`);
  $$('.row', b).forEach(el => register('s:' + el.dataset.id, el));
  $$('.row', b).forEach(el => el.onclick = e => { const x = byId(el.dataset.id), c = S.live.get('s:' + el.dataset.id); if (x && c) { ripple(el, e.clientX, e.clientY); copyCode(x, c); } });
  $('#adDone', b).onclick = () => { closeSheet(); if (more) startScan(); else go('codes'); };
  const m = $('#adMore', b); if (m) m.onclick = () => { closeSheet(); if (S.addMode === 'key') setAddMode('key'); };
  setTimeout(() => fx.burst(innerWidth / 2, innerHeight * .3, one ? 90 : 160), 260);
}

/* ======================================================================
   Security page
   ====================================================================== */
async function checkClock() {
  try {
    if (!/^https?:/.test(location.protocol)) throw 0;
    const t0 = Date.now(); const r = await fetch(location.href.split('#')[0], { method: 'HEAD', cache: 'no-store' }); const t1 = Date.now();
    const d = r.headers.get('date'); if (!d) throw 0;
    const off = new Date(d).getTime() + 500 - (t0 + t1) / 2;
    S.offset = Math.abs(off) > 3000 ? Math.round(off) : 0;
    S.clock = { state: Math.abs(off) > 3000 ? 'fixed' : 'ok', off: Math.round(off), at: Date.now() };
  } catch (e) { S.clock = { state: 'unknown' }; S.offset = 0; }
}
const AUTOLOCK = [[0, 'Immediately'], [60, 'After 1 minute'], [300, 'After 5 minutes'], [900, 'After 15 minutes'], [3600, 'After 1 hour'], [-1, 'Never']];
const alLabel = v => (AUTOLOCK.find(x => x[0] === v) || AUTOLOCK[2])[1];
function checks() {
  const p = S.prefs, list = [];
  const m = lockMode(), len = (S.meta && S.meta.len) || 0;
  list.push({ id: 'pass', ok: m === 'pass' ? p.strength >= 3 : m === 'pin' ? len >= 6 : false,
    t: m === 'none' ? 'No lock' : m === 'pin' ? `${len}-digit passcode` : p.strength >= 3 ? 'Strong passphrase' : 'Passphrase could be stronger',
    s: m === 'none' ? 'Anyone who opens your Telegram can see your codes' : m === 'pin' ? (len >= 6 ? 'Good for every day. A passphrase is even stronger.' : 'Use 6 or 8 digits, or a passphrase') : 'Protects your vault if your Telegram is compromised',
    tile: '#5856D6', i: 'key', fix: changeLock });
  if (m !== 'none' && BM && bio.available) list.push({ id: 'bio', ok: !!(p.bio && bio.saved), t: `${cap(bioName())} unlock`, s: 'Faster and safer than typing your passphrase', tile: '#FF2D55', i: bio.type === 'face' ? 'face' : 'finger', fix: toggleBio });
  list.push({ id: 'backup', ok: !!p.lastBackup && p.lastBackup >= p.lastChange, t: p.lastBackup ? (p.lastBackup >= p.lastChange ? 'Backup up to date' : 'Backup is out of date') : 'No backup yet', s: 'An encrypted copy you keep somewhere safe', tile: '#34C759', i: 'up', fix: exportSheet });
  if (m !== 'none') list.push({ id: 'lock', ok: p.autolock >= 0 && p.autolock <= 300, t: 'Auto-lock', s: alLabel(p.autolock), tile: '#FF9500', i: 'timer', fix: autolockSheet });
  list.push({ id: 'hide', ok: !!p.hide, t: 'Hide codes on screen', s: 'Recommended on shared or public computers', tile: '#8E8E93', i: 'eyeoff', fix: () => setHide(true) });
  if (S.clock.state !== 'unknown') list.push({ id: 'clock', ok: true, t: S.clock.state === 'fixed' ? 'Clock corrected' : 'Clock in sync', s: S.clock.state === 'fixed' ? `Your device is ${Math.abs(Math.round(S.clock.off / 1000))}s ${S.clock.off > 0 ? 'behind' : 'ahead'}. Codes are adjusted.` : 'Codes match the server time', tile: '#32ADE6', i: 'clock' });
  return list;
}
let lastScore = 0, partied = false;
function renderSecurity() {
  const list = checks(), passed = list.filter(c => c.ok).length, score = Math.round(passed / list.length * 100);
  const label = score >= 85 ? 'Excellent' : score >= 65 ? 'Good' : score >= 40 ? 'Fair' : 'At risk';
  const mood = score >= 85 ? 'boss' : score >= 65 ? 'nerd' : score >= 40 ? 'think' : 'battery';
  const cats = new Set(S.accounts.map(a => a.cat)).size;
  const RS = 2 * Math.PI * 34;
  $('#secBody').innerHTML = `
    <div class="score up">
      <div class="score-ring"><svg viewBox="0 0 80 80"><defs><linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2AABEE"/><stop offset="1" stop-color="#007AFF"/></linearGradient></defs>
        <circle class="t" cx="40" cy="40" r="34"/><circle class="p" id="scP" cx="40" cy="40" r="34" stroke-dasharray="${RS}" stroke-dashoffset="${RS * (1 - lastScore / 100)}"/></svg><div id="scN">${lastScore}</div></div>
      <div class="score-t"><b>${label}</b><small>${passed} of ${list.length} checks passed</small></div>
      ${stk(mood, 'pop')}
    </div>
    <div class="stats up" style="--d:60ms">
      <div class="stat"><b data-n="${S.accounts.length}">0</b><small>Accounts</small></div>
      <div class="stat"><b data-n="${S.accounts.filter(a => a.fav).length}">0</b><small>Favorites</small></div>
      <div class="stat"><b data-n="${cats}">0</b><small>Categories</small></div>
    </div>
    <div class="sec-h"><h2>Checklist</h2></div>
    <div class="card chk up" style="--d:120ms">${list.map((c, k) => `
      <div class="li static" style="--n:${k}"><span class="tile" style="background:${c.tile}">${ic(c.i)}</span>
        <div class="lt">${esc(c.t)}<small>${esc(c.s)}</small></div>
        ${c.ok ? `<span class="okc">${ic('check')}</span>` : `<button class="fix" data-fix="${c.id}">Fix</button>`}</div>`).join('')}</div>
    <div class="sec-h"><h2>Device clock</h2></div>
    <div class="card up" style="--d:180ms"><div class="clock">${stk('clock')}<div><b>${S.clock.state === 'unknown' ? "Couldn't check the time" : S.clock.state === 'fixed' ? 'Clock corrected automatically' : 'Your clock is accurate'}</b>
      <small>${S.clock.state === 'unknown' ? 'Codes rely on your device time. Make sure it is set automatically.' : S.clock.state === 'fixed' ? `Off by ${Math.abs(Math.round(S.clock.off / 1000))} seconds. Codes still work.` : 'Codes are generated with the right time.'}</small>
      <button class="lnk" id="reClock">Check again</button></div></div></div>`;
  $$('[data-fix]').forEach(b => b.onclick = () => { const c = list.find(x => x.id === b.dataset.fix); if (c && c.fix) c.fix(); });
  $('#reClock').onclick = async e => { e.target.textContent = 'Checking…'; await checkClock(); renderSecurity(); };
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const p = $('#scP'); if (p) p.setAttribute('stroke-dashoffset', RS * (1 - score / 100));
    countUp($('#scN'), lastScore, score); lastScore = score;
    $$('.stat b').forEach(b => countUp(b, 0, +b.dataset.n, 800));
    if (score === 100 && !partied) { partied = true; setTimeout(() => fx.burst(innerWidth / 2, 160, 120), 700); }
  }));
}

/* ======================================================================
   Profile / settings
   ====================================================================== */
const swRow = (id, color, icon, label, on, sub = '') => `<div class="li" id="${id}"><span class="tile" style="background:${color}">${ic(icon)}</span><div class="lt">${label}${sub ? `<small>${sub}</small>` : ''}</div><span class="sw ${on ? 'on' : ''}"></span></div>`;
const goRow = (id, color, icon, label, val = '', sub = '') => `<button class="li" id="${id}"><span class="tile" style="background:${color}">${ic(icon)}</span><div class="lt">${label}${sub ? `<small>${sub}</small>` : ''}</div>${val ? `<span class="val">${val}</span>` : ''}${ic('chev', 'chev')}</button>`;
let homeStatus = 'unsupported';
function renderProfile() {
  const { u, name, html } = renderUser(), p = S.prefs;
  const fsOK = inTG && ver('8.0') && MOBILE, homeOK = inTG && ver('8.0') && homeStatus !== 'unsupported';
  $('#profBody').innerHTML = `
    <div class="prof"><div class="rays a"></div><div class="rays b"></div><div class="glow"></div><canvas class="amb" id="profAmb"></canvas>
      <div class="prof-in">${html}<div class="prof-name">${esc(name)}</div>${u && u.username ? `<div class="prof-user">@${esc(u.username)}</div>` : ''}</div></div>
    <div class="card vault-card up"><span class="tile" style="background:var(--accent)">${ic('shield')}</span><div><small>Your vault</small><b>${S.accounts.length} account${S.accounts.length === 1 ? '' : 's'} · ${lockMode() === 'none' ? 'no lock' : 'AES-256 encrypted'}</b></div>${stk('vip')}</div>

    <div class="grp-h">Codes</div>
    <div class="card">
      ${swRow('pNext', '#34C759', 'eye', 'Show next code', p.next !== false, 'Preview the upcoming code in the last 10 seconds')}
      ${swRow('pGroup', '#5856D6', 'hash', 'Group digits', p.group !== false, 'Show 123 456 instead of 123456')}
      <div class="li static"><span class="tile" style="background:#FF9500">${ic('size')}</span><div class="lt">Code size</div>
        <div class="mseg" id="pSize"><button data-v="s">S</button><button data-v="m">M</button><button data-v="l">L</button></div></div>
      ${inTG ? swRow('pClose', '#32ADE6', 'out', 'Close after copying', !!p.closeCopy, 'Jump straight back to where you were') : ''}
      ${inTG ? swRow('pHap', '#FF2D55', 'vibrate', 'Haptic feedback', p.haptics !== false) : ''}
    </div>

    <div class="grp-h">Security</div>
    <div class="card">
      ${goRow('pLockType', '#5856D6', 'key', 'Lock', lockMode() === 'none' ? 'Off' : lockMode() === 'pin' ? `Passcode · ${S.meta.len}` : 'Passphrase')}
      ${lockMode() !== 'none' && BM && bio.available ? swRow('pBio', '#FF2D55', bio.type === 'face' ? 'face' : 'finger', `${cap(bioName())} unlock`, p.bio && bio.saved) : ''}
      ${lockMode() !== 'none' ? goRow('pLock', '#FF9500', 'timer', 'Auto-lock', alLabel(p.autolock).replace('After ', '')) : ''}
      ${swRow('pHide', '#8E8E93', 'eyeoff', 'Hide codes', !!p.hide, 'Show a code only when you tap it')}
    </div>

    <div class="grp-h">Appearance</div>
    <div class="card">
      <div class="li static"><span class="tile" style="background:#AF52DE">${ic('palette')}</span><div class="lt">Theme</div>
        <div class="mseg" id="pTheme"><button data-v="light">Light</button><button data-v="dark">Dark</button>${inTG ? '<button data-v="tg">Auto</button>' : ''}</div></div>
      <div class="li static col"><div class="li-top"><span class="tile" style="background:var(--accent)">${ic('sparkles')}</span><div class="lt">Accent color</div></div>
        <div class="swatches" id="pAccent">${Object.entries(ACCENTS).map(([k, c]) => `<button class="swc ${p.accent === k ? 'on' : ''}" data-v="${k}" style="--c:${c[0]}" aria-label="${k}"></button>`).join('')}</div></div>
    </div>

    ${inTG ? `<div class="grp-h">Telegram</div>
    <div class="card">
      ${fsOK ? swRow('pFs', '#007AFF', 'expand', 'Full screen', !!(tg.isFullscreen || p.fs)) : ''}
      ${homeOK ? goRow('pHome', '#34C759', 'home', homeStatus === 'added' ? 'On your home screen' : 'Add to Home Screen') : ''}
    </div>` : ''}
    ${BOT ? `<div class="duo">
      <button class="promo" id="pInvite">${stk('friends')}<b>Invite friends</b><small>Share the bot in a chat</small></button>
      <button class="promo gold" id="pStars">${stk('money')}<b>Tip with Stars</b><small>Keep the app free</small></button>
    </div>` : ''}

    <div class="grp-h">Backup</div>
    <div class="card">
      ${goRow('pExp', '#34C759', 'up', 'Export backup', '', p.lastBackup ? 'Last: ' + new Date(p.lastBackup).toLocaleDateString() : 'Never backed up')}
      ${goRow('pImp', '#32ADE6', 'import', 'Import backup')}
      ${goRow('pGA', '#007AFF', 'swap', 'Import from Google Authenticator')}
    </div>

    <div class="card" style="margin-top:24px">
      ${lockMode() !== 'none' ? `<button class="li accent" id="pLockNow"><span class="tile" style="background:var(--accent)">${ic('lock')}</span><div class="lt">Lock now</div></button>` : ''}
      <button class="li danger" id="pReset"><span class="tile" style="background:#FF3B30">${ic('reset')}</span><div class="lt">Reset vault</div></button>
    </div>
    <p class="note" style="text-align:center;padding-top:18px">Authenticator ${VERSION} · Codes are generated on this device${lockMode() === 'none' ? '' : ' and your keys are encrypted with your lock before syncing'}.</p>`;
  const flip = (id, key, after) => { const el = $('#' + id); if (!el) return; el.onclick = () => { p[key] = !(p[key] !== false && p[key] !== undefined ? p[key] : false); $('.sw', el).classList.toggle('on', !!p[key]); H.sel(); savePrefs(); if (after) after(p[key]); }; };
  const flipDef = (id, key, after) => { const el = $('#' + id); if (!el) return; el.onclick = () => { p[key] = p[key] === false; $('.sw', el).classList.toggle('on', p[key]); H.sel(); savePrefs(); if (after) after(p[key]); }; };
  flipDef('pNext', 'next', () => S.live.forEach(c => c.secs = -1));
  flipDef('pGroup', 'group', () => S.live.forEach(c => { c.shown = ''; c.secs = -1; const a = byId(c.id); if (a && c.val) paint(c, a, false); }));
  flip('pClose', 'closeCopy', v => v && toast('After copying, the app closes so you can paste right away.', 'info'));
  flipDef('pHap', 'haptics', v => { HAPTICS = v; if (v) H.impact('medium'); });
  $$('#pSize button').forEach(b => { b.classList.toggle('on', b.dataset.v === (p.size || 'm')); b.onclick = () => { p.size = b.dataset.v; savePrefs(); applyTheme(); $$('#pSize button').forEach(x => x.classList.toggle('on', x === b)); H.sel(); }; });
  $$('#pTheme button').forEach(b => { b.classList.toggle('on', b.dataset.v === p.theme); b.onclick = e => setTheme(b.dataset.v, e); });
  $$('#pAccent .swc').forEach(b => b.onclick = e => setAccent(b.dataset.v, e));
  if ($('#pBio')) $('#pBio').onclick = toggleBio;
  if ($('#pLock')) $('#pLock').onclick = autolockSheet;
  $('#pHide').onclick = () => setHide(!p.hide);
  $('#pLockType').onclick = changeLock;
  if ($('#pFs')) $('#pFs').onclick = () => setFullscreen(!tg.isFullscreen);
  if ($('#pHome')) $('#pHome').onclick = () => { try { tg.addToHomeScreen(); } catch (e) {} };
  if ($('#pInvite')) $('#pInvite').onclick = inviteFriends;
  if ($('#pStars')) $('#pStars').onclick = () => openBot('donate');
  $('#pExp').onclick = exportSheet;
  $('#pImp').onclick = importSheet;
  $('#pGA').onclick = () => { S.addMode = MOBILE ? 'scan' : 'image'; go('add'); };
  if ($('#pLockNow')) $('#pLockNow').onclick = lock;
  $('#pReset').onclick = () => resetVault();
}
function setAccent(k, ev) {
  if (k === S.prefs.accent) return;
  const run = () => { S.prefs.accent = k; applyTheme(); $$('#pAccent .swc').forEach(x => x.classList.toggle('on', x.dataset.v === k)); };
  H.sel();
  if (document.startViewTransition && ev && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const x = ev.clientX, y = ev.clientY, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(run).ready.then(() => document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 600, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
  } else run();
  S.prefs.accent = k; savePrefs();
}
function setFullscreen(on) {
  try { on ? tg.requestFullscreen() : tg.exitFullscreen(); } catch (e) {}
  S.prefs.fs = on; savePrefs(); H.sel();
}
function applyInsets() {
  if (!tg) return;
  const st = tg.safeAreaInset || {}, ct = tg.contentSafeAreaInset || {}, r = document.documentElement.style;
  const top = tg.isFullscreen ? (st.top || 0) + (ct.top || 0) : 0, bot = (st.bottom || 0) + (ct.bottom || 0);
  r.setProperty('--sat', top + 'px');
  if (bot) r.setProperty('--sab', bot + 'px'); else r.removeProperty('--sab');
  const el = $('#pFs .sw'); if (el) el.classList.toggle('on', !!tg.isFullscreen);
}
function openBot(start) {
  if (!BOT) return;
  const url = `https://t.me/${BOT}${start ? '?start=' + encodeURIComponent(start) : ''}`;
  try { inTG ? tg.openTelegramLink(url) : window.open(url, '_blank'); } catch (e) { window.open(url, '_blank'); }
}
function inviteFriends() {
  if (!BOT) return;
  const link = `https://t.me/${BOT}`, text = 'My 2FA codes now live right inside Telegram. Try Authenticator:';
  const url = `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`;
  try { inTG ? tg.openTelegramLink(url) : window.open(url, '_blank'); } catch (e) { window.open(url, '_blank'); }
}
function setTheme(v, ev) {
  if (v === S.prefs.theme) return;
  const run = () => { S.prefs.theme = v; applyTheme(); $$('#pTheme button').forEach(x => x.classList.toggle('on', x.dataset.v === v)); };
  if (document.startViewTransition && ev && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const x = ev.clientX, y = ev.clientY, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const t = document.startViewTransition(run);
    t.ready.then(() => document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
  } else run();
  S.prefs.theme = v; savePrefs();
}
function setHide(on) {
  S.prefs.hide = on; savePrefs(); S.reveal.clear(); S.live.forEach(c => c.shown = '');
  S.live.forEach(c => { const a = byId(c.id); if (a && c.val) paint(c, a, true); });
  const sw = $('#pHide .sw'); if (sw) sw.classList.toggle('on', on);
  H.sel(); if (on) toast('Codes hidden. Tap one to reveal it.', 'info', 'smug');
  if (S.page === 'security') renderSecurity();
}
async function toggleBio() {
  const p = S.prefs;
  if (p.bio && bio.saved) { await bioDisable(); p.bio = false; savePrefs(); toast(`${cap(bioName())} unlock turned off`, 'info'); }
  else {
    const ok = await bioEnable();
    if (ok) { p.bio = true; savePrefs(); H.note('success'); toast(`${cap(bioName())} unlock is on`); }
    else { toast(`Couldn't turn on ${bioName()}. Check Telegram's permissions.`, 'err'); try { if (ver('7.2')) BM.openSettings(); } catch (e) {} }
  }
  if (S.page === 'profile') renderProfile(); if (S.page === 'security') renderSecurity();
}
function autolockSheet() {
  pickList('Auto-lock', AUTOLOCK.map(([v, l]) => [String(v), l]), String(S.prefs.autolock), v => {
    S.prefs.autolock = +v; savePrefs(); if (S.page === 'profile') renderProfile(); if (S.page === 'security') renderSecurity();
  }, 'sleep');
}
function passField(id, ph) { return `<label><span class="fl">${ph}</span><input id="${id}" type="password" placeholder="${ph}" autocomplete="off"></label>`; }
async function makeBackup(pass) {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await kekFrom(pass, salt);
  const list = S.accounts.map(a => S.imgs.get(a.id) ? { ...a, img: S.imgs.get(a.id) } : a);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify({ v: 1, at: Date.now(), a: list }))));
  return 'A2F1.' + toB64(enc.encode(JSON.stringify({ s: toB64(salt), i: ITER, iv: toB64(iv), c: toB64(ct) })));
}
async function readBackup(text, pass) {
  const t = text.trim().replace(/\s/g, '');
  if (!t.startsWith('A2F1.')) throw new Error("That isn't an Authenticator backup.");
  const o = JSON.parse(dec.decode(fromB64(t.slice(5))));
  const key = await kekFrom(pass, fromB64(o.s), o.i);
  let pt; try { pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(o.iv) }, key, fromB64(o.c)); } catch (e) { throw new Error('Wrong passphrase for this backup.'); }
  return JSON.parse(dec.decode(pt)).a || [];
}
function exportSheet() {
  const b = openSheet(`
    <div class="sh-hero" id="exHero">${stk('note')}<h3>Export backup</h3><p>Creates an encrypted copy of all your accounts. Save it in Saved Messages or a notes app.</p></div>
    <div id="exStep">
      <div class="fgroup">${lockMode() === 'pass' ? passField('exP', 'Your passphrase') : passField('exP', 'Choose a backup password') + passField('exP2', 'Repeat backup password')}</div>
      ${lockMode() === 'pass' ? '' : '<p class="note" style="padding:0 6px 10px">You\'ll need this password to restore the backup. At least 6 characters.</p>'}
      <div class="ferr" id="exErr"></div>
      <button class="btn primary" id="exGo"><span>Create backup</span></button>
    </div>`);
  $('#exGo', b).onclick = async () => {
    const pass = $('#exP').value, btn = $('#exGo');
    if (lockMode() !== 'pass') {
      if (pass.length < 6) return shake($('#exP').closest('label'), 'Use at least 6 characters.', $('#exErr'));
      if (pass !== $('#exP2').value) return shake($('#exP2').closest('label'), "Passwords don't match.", $('#exErr'));
    }
    busy(btn, true);
    if (lockMode() === 'pass') { try { await unwrapMeta(S.meta, pass); } catch (e) { busy(btn, false); return shake($('#exP').closest('label'), 'Wrong passphrase.', $('#exErr')); } }
    const code = await makeBackup(pass);
    S.prefs.lastBackup = Date.now(); await savePrefs();
    $('#exHero').innerHTML = `${stk('love')}<h3>Backup ready</h3><p>It opens only with the ${lockMode() === 'pass' ? 'passphrase' : 'password'} you just used.</p>`;
    const step = $('#exStep'); step.classList.add('fade-in');
    step.innerHTML = `
      <div class="fgroup"><label><span class="fl">Backup · ${S.accounts.length} accounts</span><textarea class="bk-text" readonly>${code}</textarea></label></div>
      <button class="btn primary" id="exCopy"><span>${ic('copy')} Copy backup</span></button>
      <button class="btn tinted" id="exFile"><span>${ic('down')} Save as file</span></button>`;
    H.note('success');
    $('#exCopy').onclick = async () => { await clip(code); H.note('success'); toast('Backup copied. Paste it into Saved Messages.'); };
    $('#exFile').onclick = () => {
      const url = URL.createObjectURL(new Blob([code], { type: 'text/plain' }));
      const a = document.createElement('a'); a.href = url; a.download = `authenticator-backup-${new Date().toISOString().slice(0, 10)}.txt`;
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
    };
    renderBanner(); if (S.page === 'security') renderSecurity(); if (S.page === 'profile') renderProfile();
  };
}
function importSheet() {
  const b = openSheet(`
    <div class="sh-hero">${stk('lift')}<h3>Import backup</h3><p>Paste a backup you exported earlier. Accounts you already have are skipped.</p></div>
    <div class="fgroup">
      <label><span class="fl">Backup</span><textarea id="imT" class="bk-text" placeholder="A2F1.…"></textarea></label>
      ${passField('imP', 'Password or passphrase of this backup')}
    </div>
    <div class="ferr" id="imErr"></div>
    <button class="btn primary" id="imGo"><span>Import</span></button>`);
  $('#imGo', b).onclick = async () => {
    const btn = $('#imGo'); busy(btn, true);
    try {
      const list = (await readBackup($('#imT').value, $('#imP').value)).map(a => ({ ...mk(a), fav: !!a.fav, cat: CATS[a.cat] ? a.cat : detectCat(a), uses: a.uses || 0, last: a.last || 0,
        icon: a.icon && (a.icon.t !== 'img' || a.img) ? a.icon : null, color: a.color || null, _img: a.img || null }));
      await addAccounts(list);
    } catch (e) { busy(btn, false); shake(btn, e.message || "That backup couldn't be read.", $('#imErr')); }
  };
}
async function resetVault() {
  const ok = await confirmDanger({ title: 'Reset vault?', text: 'This deletes every account in your vault. Unless you have a backup, you will lose access to those codes. This can’t be undone.', ok: 'Delete everything', sticker: 'fire' });
  if (!ok) return;
  const keys = new Set(['vmeta', 'vault_n']); for (let i = 0; i < Math.max(S.chunks, 1) + 2; i++) keys.add('vault_' + i);
  (await kv.keys()).forEach(k => { if (k !== 'prefs') keys.add(k); });
  await kv.del([...keys]).catch(() => {}); blobN.clear(); S.imgs.clear();
  if (BM && bio.saved) await bioDisable();
  Object.assign(S.prefs, { bio: false, lastBackup: 0, lastChange: 0, strength: 0, tips: {} }); await savePrefs();
  S.meta = null; S.chunks = 0;
  if (S.dek) { S.dek = null; S.dekRaw && S.dekRaw.fill(0); S.dekRaw = null; S.accounts = []; keyCache.clear(); codeCache.clear(); S.live.clear(); }
  closeSheet(); showCover(); renderLockChoice(); H.note('warning');
}

/* ======================================================================
   Auto-lock & lifecycle
   ====================================================================== */
function away() { S.hiddenAt = Date.now(); }
function back() {
  if (!S.dek || !S.hiddenAt) return;
  if (S.picking && Date.now() - S.picking < 180000) { S.picking = 0; S.hiddenAt = 0; return; }
  const al = S.prefs.autolock, gone = Date.now() - S.hiddenAt; S.hiddenAt = 0;
  if (al >= 0 && gone >= al * 1000) lock();
}
document.addEventListener('visibilitychange', () => document.hidden ? away() : back());
if (tg && ver('8.0')) { try { tg.onEvent('deactivated', away); tg.onEvent('activated', back); } catch (e) {} }
if (tg) { try { tg.onEvent('themeChanged', () => { if (S.prefs.theme === 'tg') applyTheme(); }); } catch (e) {} }
if (tg && ver('8.0')) {
  try {
    ['safeAreaChanged', 'contentSafeAreaChanged', 'fullscreenChanged'].forEach(ev => tg.onEvent(ev, applyInsets));
    tg.onEvent('fullscreenFailed', () => toast("Full screen isn't available here.", 'info'));
    tg.onEvent('homeScreenAdded', () => { homeStatus = 'added'; toast('Added to your home screen'); if (S.page === 'profile') renderProfile(); });
    tg.checkHomeScreenStatus(st => { homeStatus = st || 'unknown'; });
  } catch (e) {}
}
if (tg && ver('7.0')) { try { tg.SettingsButton.show(); tg.SettingsButton.onClick(() => { if (S.dek) { closeSheet(); go('profile'); } }); } catch (e) {} }

/* ======================================================================
   Boot
   ====================================================================== */
$$('[data-ic]').forEach(el => { el.outerHTML = ic(el.dataset.ic, el.className); });
document.addEventListener('click', e => {
  const img = e.target.closest('img.stk'); if (!img || img.closest('button') || img.closest('.hero-stk')) return;
  const tr = img.closest('.track'); if (tr && tr.dataset.moved === '1') return;
  const shown = new Set($$('img.stk').map(i => i.getAttribute('src')));
  const pool = FUN.filter(n => !shown.has(`stickers/${n}.webp`));
  const n = pool[Math.floor(Math.random() * pool.length)]; if (!n) return;
  H.impact('soft'); swapStk(img, n);
});
(async function boot() {
  applyTheme();
  ambient.start($('#ambient'));
  try { await loadMeta(); } catch (e) { console.error(e); }
  applyTheme(); applyInsets();
  if (S.prefs.fs && inTG && MOBILE && ver('8.0') && !tg.isFullscreen) { try { tg.requestFullscreen(); } catch (e) {} }
  await bioInit();
  if (!S.prefs.onboarded && !S.meta) renderOnboarding();
  else if (!S.meta) renderLockChoice();
  else if (lockMode() === 'none') {
    try { await openVault(fromB64(S.meta.raw)); enterApp(false); }
    catch (e) { renderLockChoice(); toast("Couldn't open your vault. Check your connection.", 'err', 'oops'); }
  }
  else renderUnlock(true);
})();

if (/[?&]debug\b/.test(location.search)) window.__a2f = { S, parseOtpauth, otpAt, mk, qrSvg, fx, renderCodes, saveVault, go, applyTheme, renderSecurity, accountMenu, addAccounts, addedSheet };
})();
