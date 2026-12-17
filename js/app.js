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
const H = {
  impact(s = 'light') { try { tg.HapticFeedback.impactOccurred(s); } catch (e) {} },
  note(t) { try { tg.HapticFeedback.notificationOccurred(t); } catch (e) {} },
  sel() { try { tg.HapticFeedback.selectionChanged(); } catch (e) {} }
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

/* ---------- Icons (Material, Apache-2.0) ---------- */
const P = {
  key: 'M12.65 10A6 6 0 1 0 12.65 14H17v4h4v-4h2v-4H12.65zM7 14a2 2 0 1 1 0-4 2 2 0 0 1 0 4z',
  add: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z',
  plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  shield: 'M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z',
  search: 'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  star: 'M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
  copy: 'M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z',
  edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
  trash: 'M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
  qr: 'M3 11h8V3H3v8zm2-6h4v4H5V5zM3 21h8v-8H3v8zm2-6h4v4H5v-4zM13 3v8h8V3h-8zm6 6h-4V5h4v4zM19 19h2v2h-2zM13 13h2v2h-2zM15 15h2v2h-2zM13 17h2v2h-2zM15 19h2v2h-2zM17 17h2v2h-2zM17 13h2v2h-2zM19 15h2v2h-2z',
  lock: 'M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zm-6 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm3.1-9H8.9V6a3.1 3.1 0 0 1 6.2 0v2z',
  finger: 'M17.81 4.47c-.08 0-.16-.02-.23-.06C15.66 3.42 14 3 12.01 3c-1.98 0-3.86.47-5.57 1.41-.24.13-.54.04-.68-.2-.13-.24-.04-.55.2-.68C7.82 2.52 9.86 2 12.01 2c2.13 0 3.99.47 6.03 1.52.25.13.34.43.21.67-.09.18-.26.28-.44.28zM3.5 9.72c-.1 0-.2-.03-.29-.09-.23-.16-.28-.47-.12-.7.99-1.4 2.25-2.5 3.75-3.27C9.98 4.04 14 4.03 17.15 5.65c1.5.77 2.76 1.86 3.75 3.25.16.22.11.54-.12.7-.23.16-.54.11-.7-.12-.9-1.26-2.04-2.25-3.39-2.94-2.87-1.47-6.54-1.47-9.4.01-1.36.7-2.5 1.7-3.4 2.96-.08.14-.23.21-.39.21zm6.25 12.07c-.13 0-.26-.05-.35-.15-.87-.87-1.34-1.43-2.01-2.64-.69-1.23-1.05-2.73-1.05-4.34 0-2.97 2.54-5.39 5.66-5.39s5.66 2.42 5.66 5.39c0 .28-.22.5-.5.5s-.5-.22-.5-.5c0-2.42-2.09-4.39-4.66-4.39-2.57 0-4.66 1.97-4.66 4.39 0 1.44.32 2.77.93 3.85.64 1.15 1.08 1.64 1.85 2.42.19.2.19.51 0 .71-.11.1-.24.15-.37.15zm7.17-1.85c-1.19 0-2.24-.3-3.1-.89-1.49-1.01-2.38-2.65-2.38-4.39 0-.28.22-.5.5-.5s.5.22.5.5c0 1.41.72 2.74 1.94 3.56.71.48 1.54.71 2.54.71.24 0 .64-.03 1.04-.1.27-.05.53.13.58.41.05.27-.13.53-.41.58-.57.11-1.07.12-1.21.12zM14.91 22c-.04 0-.09-.01-.13-.02-1.59-.44-2.63-1.03-3.72-2.1-1.4-1.39-2.17-3.24-2.17-5.22 0-1.62 1.38-2.94 3.08-2.94 1.7 0 3.08 1.32 3.08 2.94 0 1.07.93 1.94 2.08 1.94s2.08-.87 2.08-1.94c0-3.77-3.25-6.83-7.25-6.83-2.84 0-5.44 1.58-6.61 4.03-.39.81-.59 1.76-.59 2.8 0 .78.07 2.01.67 3.61.1.26-.03.55-.29.64-.26.1-.55-.04-.64-.29-.49-1.31-.73-2.61-.73-3.96 0-1.2.23-2.29.68-3.24 1.33-2.79 4.28-4.6 7.51-4.6 4.55 0 8.25 3.51 8.25 7.83 0 1.62-1.38 2.94-3.08 2.94s-3.08-1.32-3.08-2.94c0-1.07-.93-1.94-2.08-1.94s-2.08.87-2.08 1.94c0 1.71.66 3.31 1.87 4.51.95.94 1.86 1.46 3.27 1.85.27.07.42.35.35.61-.05.23-.26.38-.47.38z',
  clock: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
  up: 'M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z',
  down: 'M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z',
  eyeoff: 'M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46A11.8 11.8 0 0 0 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78 3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z',
  eye: 'M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z',
  moon: 'M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z',
  chev: 'M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
  check: 'M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
  camera: 'M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z',
  image: 'M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z',
  grid: 'M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z',
  social: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
  game: 'M21.58 16.09l-1.09-7.66A3.996 3.996 0 0 0 16.53 5H7.47C5.48 5 3.79 6.46 3.51 8.43l-1.09 7.66a2.545 2.545 0 0 0 4.3 2.16L9 16h6l2.27 2.25c.48.48 1.13.75 1.8.75 1.56 0 2.75-1.38 2.51-2.91zM11 11H9v2H8v-2H6v-1h2V8h1v2h2v1zm4-1c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm2 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z',
  work: 'M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z',
  money: 'M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z',
  btc: 'M17.06 11.57c.59-.69.94-1.59.94-2.57 0-1.86-1.27-3.43-3-3.87V3h-2v2h-2V3H9v2H6v2h2v10H6v2h3v2h2v-2h2v2h2v-2c2.21 0 4-1.79 4-4 0-1.45-.78-2.73-1.94-3.43zM10 7h4c1.1 0 2 .9 2 2s-.9 2-2 2h-4V7zm5 10h-5v-4h5c1.1 0 2 .9 2 2s-.9 2-2 2z',
  at: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10h5v-2h-5c-4.34 0-8-3.66-8-8s3.66-8 8-8 8 3.66 8 8v1.43c0 .79-.71 1.57-1.5 1.57s-1.5-.78-1.5-1.57V12c0-2.76-2.24-5-5-5s-5 2.24-5 5 2.24 5 5 5c1.38 0 2.64-.56 3.54-1.47.65.89 1.77 1.47 2.96 1.47 1.97 0 3.5-1.6 3.5-3.57V12c0-5.52-4.48-10-10-10zm0 13c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z',
  more: 'M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
  sort: 'M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v2z',
  close: 'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  info: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z',
  swap: 'M6.99 11 3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z',
  sparkle: 'M12 0c.6 6.2 1.8 10.2 12 12-10.2 1.8-11.4 5.8-12 12-.6-6.2-1.8-10.2-12-12 10.2-1.8 11.4-5.8 12-12z',
  palette: 'M12 3a9 9 0 0 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z'
};
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${P[n]}"/></svg>`;

/* ---------- Utya stickers ---------- */
const STK = { hello: 51, safe: 26, cloud: 35, lock: 89, scan: 17, image: 60, key: 82, empty: 52, search: 81, party: 87, cool: 24, clock: 70, backup: 72, broom: 29 };
const stk = (n, c = '') => `<img class="stk ${c}" src="stickers/${STK[n]}.webp" alt="" draggable="false" decoding="async">`;
['hello', 'safe', 'cloud', 'lock'].forEach(n => { const i = new Image(); i.src = `stickers/${STK[n]}.webp`; });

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
const ava = (a, cls = '') => `<div class="ava ${cls}" style="background:${avaBg(a)}">${esc(initial(a))}</div>`;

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
  if (a.type === 'steam' || code.length < 6) return code;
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
    if (f === 4) batch.size = v; if (f === 5) batch.index = v;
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
  prefs: { onboarded: false, theme: 'light', hide: false, autolock: 300, lastBackup: 0, lastChange: 0, strength: 0, sort: 'custom', bio: false, tips: {} },
  meta: null, chunks: 0, dek: null, dekRaw: null, accounts: [],
  page: 'codes', cat: 'all', q: '', offset: 0, clock: { state: 'unknown' },
  live: new Map(), reveal: new Map(), hiddenAt: 0, addMode: 'scan'
};
const ITER = 310000;

async function savePrefs() { try { await kv.set('prefs', JSON.stringify(S.prefs)); } catch (e) {} }
async function kekFrom(pass, salt, iter = ITER) {
  const base = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
const importDek = raw => crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
async function wrapMeta(pass, dekRaw) {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const kek = await kekFrom(pass, salt);
  const w = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, kek, dekRaw));
  return { v: 2, s: toB64(salt), i: ITER, w: toB64(iv), k: toB64(w) };
}
async function unwrapMeta(meta, pass) {
  const kek = await kekFrom(pass, fromB64(meta.s), meta.i);
  return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(meta.w) }, kek, fromB64(meta.k)));
}
async function loadMeta() {
  const r = await kv.get(['prefs', 'vmeta', 'vault_n']);
  if (r.prefs) { try { Object.assign(S.prefs, JSON.parse(r.prefs)); } catch (e) {} }
  S.meta = r.vmeta ? JSON.parse(r.vmeta) : null;
  S.chunks = parseInt(r.vault_n || '0', 10) || 0;
}
async function openVault(dekRaw) {
  const dek = await importDek(dekRaw);
  let accounts = [];
  if (S.chunks) {
    const keys = [...Array(S.chunks).keys()].map(i => 'vault_' + i);
    const v = await kv.get(keys);
    const all = fromB64(keys.map(k => v[k] || '').join(''));
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: all.slice(0, 12) }, dek, all.slice(12));
    accounts = (JSON.parse(dec.decode(pt)).a || []);
  }
  S.dek = dek; S.dekRaw = dekRaw; S.accounts = accounts;
}
let saveTimer = 0, saving = Promise.resolve();
function saveVault(touch = true) {
  clearTimeout(saveTimer);
  if (touch) S.prefs.lastChange = Date.now();
  saving = saving.then(async () => {
    if (!S.dek) return;
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, S.dek, enc.encode(JSON.stringify({ a: S.accounts }))));
    const all = new Uint8Array(12 + ct.length); all.set(iv); all.set(ct, 12);
    const b = toB64(all), n = Math.ceil(b.length / CHUNK);
    for (let i = 0; i < n; i++) await kv.set('vault_' + i, b.slice(i * CHUNK, (i + 1) * CHUNK));
    await kv.set('vault_n', String(n));
    const stale = []; for (let i = n; i < S.chunks; i++) stale.push('vault_' + i);
    await kv.del(stale); S.chunks = n;
    if (touch) await savePrefs();
  }).catch(e => { console.error(e); toast("Couldn't save. Check your connection.", 'err'); });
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
  const r = document.documentElement.style;
  for (const k of ['page', 'card', 'text', 'hint', 'sep', 'fill', 'fill2', 'accent', 'link', 'soft', 'press', 'glass', 'shadow']) r.setProperty('--' + k, T[k]);
  r.setProperty('--glassB', T.glassB); r.colorScheme = T.scheme;
  try { if (ver('6.1')) tg.setBackgroundColor(T.page); if (ver('7.10')) tg.setBottomBarColor(T.page); } catch (e) {}
  headerColor();
}
function headerColor() {
  if (!tg || !ver('6.9')) return;
  const cover = !$('#cover').classList.contains('gone');
  const c = cover ? '#00203F' : S.page === 'add' ? '#007AFF' : T.page;
  try { tg.setHeaderColor(c); } catch (e) {}
}

/* ======================================================================
   UI primitives: toast, sheet
   ====================================================================== */
let toastT = 0;
function toast(msg, kind = 'ok') {
  const t = $('#toast');
  const icon = kind === 'err' ? 'close' : kind === 'info' ? 'info' : 'check';
  t.innerHTML = `<span class="ti ${kind}">${ic(icon)}</span><span>${esc(msg)}</span>`;
  t.classList.toggle('low', $('#nav').classList.contains('off'));
  t.classList.remove('on'); void t.offsetWidth; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200);
}

const sheet = $('#sheet'), scrim = $('#scrim'), sbody = $('#sbody');
let sheetClose = null;
function openSheet(html, onClose) {
  const wasOpen = sheet.classList.contains('on');
  sbody.innerHTML = html; sbody.scrollTop = 0;
  if (wasOpen) { sbody.classList.remove('swap'); void sbody.offsetWidth; sbody.classList.add('swap'); }
  sheetClose = onClose || null;
  scrim.classList.add('on'); sheet.classList.add('on'); sheet.style.transform = '';
  $('#nav').classList.add('off');
  try { if (ver('6.1')) { tg.BackButton.show(); } } catch (e) {}
  return sbody;
}
function closeSheet() {
  if (!sheet.classList.contains('on')) return;
  sheet.classList.remove('on'); scrim.classList.remove('on'); sheet.style.transform = '';
  if (S.dek) $('#nav').classList.remove('off');
  try { if (ver('6.1')) tg.BackButton.hide(); } catch (e) {}
  const f = sheetClose; sheetClose = null; if (f) f();
  setTimeout(() => { if (!sheet.classList.contains('on')) { sbody.innerHTML = ''; S.live.forEach((c, k) => { if (!c.el.isConnected) S.live.delete(k); }); } }, 520);
}
scrim.addEventListener('click', closeSheet);
if (tg && ver('6.1')) tg.BackButton.onClick(closeSheet);
(() => { // drag to dismiss
  let y0 = 0, dy = 0, drag = false;
  const start = e => { drag = true; y0 = e.clientY; dy = 0; sheet.classList.add('drag'); $('.grab').setPointerCapture(e.pointerId); };
  const move = e => { if (!drag) return; dy = Math.max(0, e.clientY - y0); sheet.style.transform = `translateY(${dy}px)`; };
  const end = () => { if (!drag) return; drag = false; sheet.classList.remove('drag'); if (dy > 90) closeSheet(); else sheet.style.transform = ''; };
  const g = $('.grab'); g.addEventListener('pointerdown', start); g.addEventListener('pointermove', move); g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
})();

function confirmDanger({ title: t, text, ok, sticker = 'broom' }) {
  return new Promise(res => {
    if (tg && ver('6.2')) {
      try { return tg.showPopup({ title: t, message: text, buttons: [{ id: 'ok', type: 'destructive', text: ok }, { type: 'cancel' }] }, id => res(id === 'ok')); } catch (e) {}
    }
    const b = openSheet(`<div class="sh-hero">${stk(sticker)}<h3>${esc(t)}</h3><p>${esc(text)}</p></div>
      <button class="btn solid-danger" data-a="ok"><span>${esc(ok)}</span></button><button class="btn tinted" data-a="no"><span>Cancel</span></button>`, () => res(false));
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

/* ======================================================================
   Cover: onboarding / setup / unlock
   ====================================================================== */
const cover = $('#cover'), cin = $('#coverIn');
const SLIDES = [
  { s: 'hello', h: 'Welcome to Authenticator', p: 'Your two-factor codes, right inside Telegram. Works with Google, Discord, Roblox, Steam and every site that uses an authenticator app.' },
  { s: 'safe', h: 'Locked with your passphrase', p: 'Codes are generated on your device. Your keys are encrypted before they are saved, so nobody else can read them. Not even Telegram.' },
  { s: 'cloud', h: 'On every device', p: 'Your vault syncs with your Telegram account. Open it on your phone, your PC or the web and your codes are there.' }
];
function showCover() { cover.classList.remove('gone'); $('#nav').classList.add('off'); headerColor(); }
function hideCover() { cover.classList.add('gone'); headerColor(); setTimeout(() => { if (cover.classList.contains('gone')) cin.innerHTML = ''; }, 650); }

function renderSlide(i) {
  const s = SLIDES[i];
  cin.innerHTML = `
    <div class="stage">${stk(s.s, 'pop')}</div>
    <div class="foot">
      <div class="dots up">${SLIDES.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
      <h1 class="up" style="--d:60ms">${s.h}</h1>
      <p class="up" style="--d:120ms">${s.p}</p>
      <button class="btn white up" style="--d:180ms" id="cNext"><span>${i < SLIDES.length - 1 ? 'Continue' : 'Get Started'}</span></button>
    </div>`;
  $('#cNext').onclick = () => { H.impact('light'); if (i < SLIDES.length - 1) renderSlide(i + 1); else { S.prefs.onboarded = true; savePrefs(); renderSetup(); } };
  swipe(cin, d => { if (d < 0 && i < SLIDES.length - 1) renderSlide(i + 1); if (d > 0 && i > 0) renderSlide(i - 1); });
}
function swipe(el, cb) {
  let x0 = null;
  el.onpointerdown = e => { x0 = e.clientX; };
  el.onpointerup = e => { if (x0 == null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 60) cb(d); };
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
function meter(input, bar, label) {
  input.addEventListener('input', () => {
    const v = input.value, s = v.length < 6 ? 0 : strength(v);
    bar.style.width = v ? (s + 1) * 20 + '%' : '0'; bar.style.background = STR[s][1];
    label.textContent = v ? (v.length < 6 ? 'Use at least 6 characters' : STR[s][0]) : '';
  });
}
const eyeBtn = id => `<button class="eye" type="button" data-eye="${id}" aria-label="Show passphrase">${ic('eye')}</button>`;
function bindEyes(root) {
  $$('[data-eye]', root).forEach(b => b.onclick = () => { const i = $('#' + b.dataset.eye); const show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.innerHTML = ic(show ? 'eyeoff' : 'eye'); });
}
function shake(el, msg, errEl) { if (errEl) errEl.textContent = msg; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); H.note('error'); }

function renderSetup() {
  cin.innerHTML = `
    <div class="stage">${stk('lock', 'pop')}</div>
    <div class="foot">
      <h1 class="up">Create a passphrase</h1>
      <p class="up" style="--d:60ms">It encrypts your vault. You'll need it to unlock, so pick something you won't forget. It can't be recovered.</p>
      <div class="up" style="--d:120ms">
        <div class="gfield"><input id="p1" type="password" placeholder="Passphrase" autocomplete="new-password">${eyeBtn('p1')}</div>
        <div class="meter"><i id="pm"></i></div><div class="meter-l" id="pml"></div>
        <div class="gfield"><input id="p2" type="password" placeholder="Repeat passphrase" autocomplete="new-password"></div>
        <div class="cerr" id="perr"></div>
        <button class="btn white" id="pgo"><span>Create vault</span></button>
      </div>
    </div>`;
  bindEyes(cin); meter($('#p1'), $('#pm'), $('#pml'));
  const go = async () => {
    const a = $('#p1').value, b = $('#p2').value, btn = $('#pgo');
    if (a.length < 6) return shake($('#p1'), 'Use at least 6 characters.', $('#perr'));
    if (a !== b) return shake($('#p2'), "Passphrases don't match.", $('#perr'));
    busy(btn, true);
    try {
      const raw = crypto.getRandomValues(new Uint8Array(32));
      S.meta = await wrapMeta(a, raw);
      await kv.set('vmeta', JSON.stringify(S.meta));
      S.chunks = 0; await openVault(raw);
      S.prefs.strength = strength(a); S.prefs.lastBackup = 0;
      await saveVault();
      H.note('success'); enterApp(true);
    } catch (e) { console.error(e); busy(btn, false); shake(btn, "Couldn't create the vault. Try again.", $('#perr')); }
  };
  $('#pgo').onclick = go;
  $('#p1').onkeydown = e => { if (e.key === 'Enter') $('#p2').focus(); };
  $('#p2').onkeydown = e => { if (e.key === 'Enter') go(); };
}

function renderUnlock(autoBio) {
  const canBio = !!(BM && bio.available && bio.saved && S.prefs.bio);
  cin.innerHTML = `
    <div class="stage">${stk('lock', 'pop')}</div>
    <div class="foot">
      <h1 class="up">Welcome back</h1>
      <p class="up" style="--d:60ms">Enter your passphrase to unlock your codes.</p>
      <div class="up" style="--d:120ms">
        <div class="gfield"><input id="up" type="password" placeholder="Passphrase" autocomplete="current-password">${eyeBtn('up')}</div>
        <div class="cerr" id="uerr"></div>
        <button class="btn white" id="ugo"><span>Unlock</span></button>
        ${canBio ? `<button class="btn glass bio-btn" id="ubio"><span>${ic(bio.type === 'face' ? 'eye' : 'finger')} Unlock with ${bioName()}</span></button>` : ''}
        <button class="lnk" id="uforgot">Forgot passphrase?</button>
      </div>
    </div>`;
  bindEyes(cin);
  const go = async () => {
    const pass = $('#up').value, btn = $('#ugo');
    if (!pass) return shake($('#up'), 'Enter your passphrase.', $('#uerr'));
    busy(btn, true);
    let raw;
    try { raw = await unwrapMeta(S.meta, pass); } catch (e) { busy(btn, false); $('#up').select(); return shake($('#up'), 'Wrong passphrase. Try again.', $('#uerr')); }
    try { await openVault(raw); } catch (e) { busy(btn, false); return shake(btn, "Couldn't open your vault. Check your connection.", $('#uerr')); }
    H.note('success'); enterApp(false);
  };
  const viaBio = async () => {
    const token = await bioAuth(); if (!token) return;
    try { await openVault(fromB64(token)); H.note('success'); enterApp(false); }
    catch (e) { $('#uerr').textContent = `${bioName()[0].toUpperCase() + bioName().slice(1)} unlock failed. Use your passphrase.`; }
  };
  $('#ugo').onclick = go;
  $('#up').onkeydown = e => { if (e.key === 'Enter') go(); };
  if (canBio) { $('#ubio').onclick = viaBio; if (autoBio) setTimeout(viaBio, 450); }
  $('#uforgot').onclick = () => resetVault(true);
}

/* ======================================================================
   App shell
   ====================================================================== */
const NAV = ['codes', 'add', 'security'];
function enterApp(fresh) {
  hideCover();
  S.cat = 'all'; S.q = ''; $('#q').value = ''; $('#searchBox').classList.remove('has');
  go(fresh ? 'add' : 'codes', true);
  renderCodes(true); renderUser();
  setTimeout(() => $('#nav').classList.remove('off'), 220);
  checkClock().then(() => { if (S.page === 'security') renderSecurity(); });
  if (fresh) setTimeout(() => toast('Vault created. Add your first account.', 'ok'), 700);
}
function lock() {
  if (!S.dek) return;
  closeSheet();
  S.dek = null; if (S.dekRaw) S.dekRaw.fill(0); S.dekRaw = null; S.accounts = []; keyCache.clear(); codeCache.clear(); S.live.clear(); S.reveal.clear();
  $('#codesBody').innerHTML = '';
  showCover(); renderUnlock(false);
}
function go(p, silent) {
  if (S.page === p && !silent) { const pg = $('#p-' + p); if (pg.scrollTop > 0) pg.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  S.page = p;
  $$('.page').forEach(el => el.classList.toggle('on', el.id === 'p-' + p));
  const i = NAV.indexOf(p);
  $('#navInd').style.transform = `translateX(${Math.max(0, i) * 76}px)`;
  $('#navInd').style.opacity = i < 0 ? 0 : 1;
  $$('.nav-it').forEach(b => b.classList.toggle('on', b.dataset.go === p));
  $('#navAva').classList.toggle('on', p === 'profile');
  if (!silent) H.sel();
  if (p === 'add') renderAdd();
  if (p === 'security') renderSecurity();
  if (p === 'profile') renderProfile();
  headerColor();
}
$$('.nav-it').forEach(b => b.onclick = () => go(b.dataset.go));
$('#navAva').onclick = () => go('profile');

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
  const counts = {}; S.accounts.forEach(a => counts[a.cat] = (counts[a.cat] || 0) + 1);
  const favs = S.accounts.filter(a => a.fav).length;
  const items = [['all', 'All', '#007AFF', 'grid', S.accounts.length]];
  if (favs) items.push(['fav', 'Favorites', '#FFB800', 'star', favs]);
  for (const id in CATS) if (counts[id]) items.push([id, CATS[id].n, CATS[id].c, CATS[id].i, counts[id]]);
  if (!items.some(i => i[0] === S.cat)) S.cat = 'all';
  $('#chips').innerHTML = S.accounts.length ? items.map(([id, n, c, i, k]) =>
    `<button class="chip ${S.cat === id ? 'on' : ''}" data-cat="${id}"><span class="ci" style="background:${c}">${ic(i)}</span>${n}<b>${k}</b></button>`).join('') : '';
}
function renderBanner() {
  const b = $('#banner');
  const need = S.accounts.length >= 1 && (!S.prefs.lastBackup || S.prefs.lastChange > S.prefs.lastBackup) && !(S.prefs.tips.bannerHidden > S.prefs.lastChange);
  b.innerHTML = need && !S.q ? `<button class="banner" id="bkBanner"><b>Back up your vault</b><small>Keep an encrypted copy in case you lose access. <span>Export ›</span></small>${stk('backup')}<span class="x" id="bkX">${ic('close')}</span></button>` : '';
  if (need && !S.q) {
    $('#bkBanner').onclick = e => { if (e.target.closest('#bkX')) { e.stopPropagation(); S.prefs.tips.bannerHidden = Date.now(); savePrefs(); b.firstChild.style.transition = 'opacity .3s, transform .3s'; b.firstChild.style.opacity = 0; b.firstChild.style.transform = 'scale(.96)'; setTimeout(() => b.innerHTML = '', 300); return; } exportSheet(); };
  }
}
function renderCodes(animate) {
  renderChips(); renderBanner();
  const body = $('#codesBody');
  [...S.live.keys()].forEach(k => { if (k.startsWith('c:')) S.live.delete(k); });
  if (!S.accounts.length) {
    body.innerHTML = `<div class="empty">${stk('empty', 'pop')}<h3>No accounts yet</h3><p>Scan a QR code, paste a screenshot, or type a setup key to get your first code.</p><button class="btn primary" id="emptyAdd"><span>Add account</span></button></div>`;
    $('#emptyAdd').onclick = () => go('add');
    return;
  }
  let groups = [];
  const all = S.accounts.filter(matches);
  if (S.cat === 'all' && !S.q) {
    const favs = all.filter(a => a.fav), rest = all.filter(a => !a.fav);
    if (favs.length) groups.push(['Favorites', sorted(favs), false]);
    if (rest.length) groups.push([favs.length ? 'Accounts' : 'Your accounts', sorted(rest), true]);
  } else {
    const list = all.filter(a => S.cat === 'all' || (S.cat === 'fav' ? a.fav : a.cat === S.cat));
    if (list.length) groups.push([S.q ? 'Results' : S.cat === 'fav' ? 'Favorites' : CATS[S.cat].n, sorted(list), true]);
  }
  if (!groups.length) {
    body.innerHTML = `<div class="empty">${stk('search', 'pop')}<h3>Nothing found</h3><p>No account matches “${esc(S.q)}”.</p></div>`;
    return;
  }
  let n = 0;
  body.innerHTML = groups.map(([h, list, sortable]) => `
    <div class="sec-h"><h2>${esc(h)}</h2>${sortable ? `<button class="lnk" data-sort>${ic('sort')}${SORTS[S.prefs.sort].split(' ')[0] === 'Custom' ? 'Sort' : SORTS[S.prefs.sort]}</button>` : ''}</div>
    <div class="card">${list.map(a => rowHtml(a, animate ? n++ : -1)).join('')}</div>`).join('');
  $$('.row', body).forEach(el => register('c:' + el.dataset.id, el));
  $$('[data-sort]', body).forEach(b => b.onclick = sortSheet);
}
function rowHtml(a, n) {
  return `<div class="row${n >= 0 ? ' enter' : ''}" data-id="${a.id}" style="--n:${n}">
    ${ava(a)}
    <div class="rm">
      <div class="iss"><span>${esc(title(a))}</span>${a.fav ? ic('star', 'star') : ''}</div>
      <div class="code"></div>
      <div class="sub"><span class="acct">${esc(a.issuer ? a.name : '')}</span><span class="next"></span></div>
    </div>
    <div class="ring"><svg viewBox="0 0 34 34"><circle class="t" cx="17" cy="17" r="14"/><circle class="p" cx="17" cy="17" r="14" stroke-dasharray="87.96" stroke-dashoffset="0"/></svg><b></b></div>
  </div>`;
}

/* ---------- Live code ticker ---------- */
const RC = 2 * Math.PI * 14;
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
  c.shown = text;
  c.code.classList.toggle('dots', hidden);
  c.code.classList.remove('in');
  c.code.innerHTML = [...text].map((ch, i) => ch === ' ' ? '<i class="gap"></i>' : `<span style="--d:${i * 30}ms">${ch}</span>`).join('');
  if (animate) { void c.code.offsetWidth; c.code.classList.add('in'); }
}
async function refresh(c, a, step) {
  c.step = step; c.busy = true;
  try { const [v, n] = await Promise.all([otpAt(a, step), otpAt(a, step + 1)]); const first = !c.val; c.val = v; c.nval = n; c.shown = ''; codeCache.set(a.id, { step, v, n }); paint(c, a, !first); }
  catch (e) { c.code.textContent = 'Invalid key'; }
  c.busy = false;
}
function tick() {
  if (S.dek && !document.hidden) {
    const t = now(), byId = new Map(S.accounts.map(a => [a.id, a]));
    S.live.forEach((c, k) => {
      if (!c.el.isConnected) { S.live.delete(k); return; }
      const a = byId.get(c.id); if (!a) return;
      const st = stepOf(a, t);
      if (st !== c.step && !c.busy) refresh(c, a, st);
      const left = a.period - ((t / 1000) % a.period);
      c.p.setAttribute('stroke-dashoffset', (RC * (1 - left / a.period)).toFixed(2));
      const secs = Math.ceil(left);
      if (secs !== c.secs) {
        c.secs = secs; c.sec.textContent = secs;
        const w = secs <= 5;
        if (w !== c.warn) { c.warn = w; c.ring.classList.toggle('warn', w); c.code.classList.toggle('warn', w && !isHidden(a.id)); }
        const showNext = secs <= 10 && c.nval && !isHidden(a.id);
        if (showNext) c.next.innerHTML = `Next <em>${fmt(c.nval, a)}</em>`;
        c.next.classList.toggle('on', !!showNext);
        if (S.prefs.hide && c.val) paint(c, a, false);
      }
    });
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

/* ---------- Row interactions: tap = copy, long-press = menu ---------- */
(() => {
  const body = $('#codesBody');
  let timer = 0, fired = false, sx = 0, sy = 0, row = null;
  body.addEventListener('pointerdown', e => {
    row = e.target.closest('.row'); if (!row) return;
    fired = false; sx = e.clientX; sy = e.clientY;
    timer = setTimeout(() => { fired = true; const a = byId(row.dataset.id); if (a) accountMenu(a); }, 480);
  });
  body.addEventListener('pointermove', e => { if (row && Math.hypot(e.clientX - sx, e.clientY - sy) > 8) clearTimeout(timer); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => body.addEventListener(ev, () => clearTimeout(timer)));
  body.addEventListener('click', e => {
    const r = e.target.closest('.row'); if (!r) return;
    if (fired) { fired = false; return; }
    const a = byId(r.dataset.id), c = S.live.get('c:' + r.dataset.id); if (a && c) copyCode(a, c);
  });
  body.addEventListener('contextmenu', e => { const r = e.target.closest('.row'); if (!r) return; e.preventDefault(); clearTimeout(timer); const a = byId(r.dataset.id); if (a) accountMenu(a); });
})();
const byId = id => S.accounts.find(a => a.id === id);
async function copyCode(a, c) {
  if (!c.val) return;
  if (isHidden(a.id)) { S.reveal.set(a.id, Date.now() + 15000); c.shown = ''; paint(c, a, true); }
  await clip(c.val);
  H.note('success');
  c.el.classList.remove('flash'); void c.el.offsetWidth; c.el.classList.add('flash');
  toast(`${title(a)} code copied`);
  a.uses = (a.uses || 0) + 1; a.last = Date.now(); saveSoon();
  if (!S.prefs.tips.long && S.accounts.length) { S.prefs.tips.long = 1; savePrefs(); setTimeout(() => toast('Tip: long-press an account for more options', 'info'), 2400); }
}

$('#chips').addEventListener('click', e => {
  const c = e.target.closest('.chip'); if (!c || c.dataset.cat === S.cat) return;
  S.cat = c.dataset.cat; H.sel(); renderCodes(true);
  c.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
});
$('#q').addEventListener('input', e => { S.q = e.target.value; $('#searchBox').classList.toggle('has', !!S.q); renderCodes(false); });
$('#qClr').onclick = () => { $('#q').value = ''; S.q = ''; $('#searchBox').classList.remove('has'); renderCodes(false); $('#q').focus(); };
$('#addTop').onclick = () => go('add');

function sortSheet() {
  const b = openSheet(`<div class="sh-title">Sort accounts</div><div class="card">${Object.entries(SORTS).map(([k, v]) =>
    `<button class="li" data-s="${k}"><div class="lt">${v}</div>${S.prefs.sort === k ? `<span class="okc" style="background:var(--accent)">${ic('check')}</span>` : ''}</button>`).join('')}</div>`);
  $$('[data-s]', b).forEach(x => x.onclick = () => { S.prefs.sort = x.dataset.s; savePrefs(); H.sel(); closeSheet(); renderCodes(true); });
}

/* ---------- Account menu / edit / QR / delete ---------- */
function accountMenu(a) {
  H.impact('medium');
  const b = openSheet(`
    <div class="acc-head">${ava(a)}<div><b>${esc(title(a))}</b><small>${esc(a.issuer ? a.name : CATS[a.cat].n)}</small></div></div>
    <div class="card">
      <button class="li" data-a="copy"><span class="tile" style="background:#007AFF">${ic('copy')}</span><div class="lt">Copy code</div></button>
      <button class="li" data-a="fav"><span class="tile" style="background:#FFB800">${ic('star')}</span><div class="lt">${a.fav ? 'Remove from Favorites' : 'Add to Favorites'}</div></button>
      <button class="li" data-a="edit"><span class="tile" style="background:#8E8E93">${ic('edit')}</span><div class="lt">Edit</div></button>
      <button class="li" data-a="qr"><span class="tile" style="background:#34C759">${ic('qr')}</span><div class="lt">Transfer QR code<small>Move this account to another app</small></div></button>
    </div>
    <div class="card"><button class="li danger" data-a="del"><span class="tile" style="background:#FF3B30">${ic('trash')}</span><div class="lt">Delete account</div></button></div>`);
  $('[data-a=copy]', b).onclick = () => { closeSheet(); const c = S.live.get('c:' + a.id); if (c) copyCode(a, c); };
  $('[data-a=fav]', b).onclick = () => { a.fav = !a.fav; saveVault(); H.impact('light'); closeSheet(); renderCodes(false); toast(a.fav ? 'Added to Favorites' : 'Removed from Favorites'); };
  $('[data-a=edit]', b).onclick = () => editSheet(a);
  $('[data-a=qr]', b).onclick = () => qrSheet(a);
  $('[data-a=del]', b).onclick = () => deleteAccount(a);
}
function editSheet(a) {
  let cat = a.cat;
  const b = openSheet(`
    <div class="acc-head" id="eHead">${ava(a)}<div><b>Edit account</b><small>${esc(title(a))}</small></div></div>
    <div class="fgroup">
      <label><span class="fl">Service</span><input id="eIss" value="${esc(a.issuer)}" placeholder="e.g. Discord" autocomplete="off"></label>
      <label><span class="fl">Account</span><input id="eName" value="${esc(a.name)}" placeholder="Email or username" autocomplete="off"></label>
    </div>
    <div class="grp-h" style="padding:6px 6px 8px">Category</div>
    <div class="catpick">${Object.entries(CATS).map(([id, c]) => `<button class="chip ${id === cat ? 'on' : ''}" data-c="${id}"><span class="ci" style="background:${c.c}">${ic(c.i)}</span>${c.n}</button>`).join('')}</div>
    <button class="btn primary" id="eSave"><span>Save</span></button>`);
  $$('[data-c]', b).forEach(x => x.onclick = () => { cat = x.dataset.c; $$('[data-c]', b).forEach(y => y.classList.toggle('on', y === x)); H.sel(); });
  $('#eIss', b).oninput = () => { const t = { ...a, issuer: $('#eIss').value }; $('#eHead .ava').style.background = avaBg(t); $('#eHead .ava').textContent = initial(t); };
  $('#eSave', b).onclick = () => {
    a.issuer = $('#eIss').value.trim().slice(0, 64); a.name = $('#eName').value.trim().slice(0, 96); a.cat = cat;
    saveVault(); closeSheet(); renderCodes(false); H.note('success'); toast('Saved');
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
  return `<svg viewBox="0 0 ${n} ${n}"><path d="${d}" fill="#000"/>${finder(0, 0)}${finder(n - 7, 0)}${finder(0, n - 7)}
    <rect x="${m - s / 2}" y="${m - s / 2}" width="${s}" height="${s}" rx="${s * .3}" fill="#007AFF"/>
    <g transform="translate(${m - s * .32} ${m - s * .32}) scale(${s * .64 / 24})"><path fill="#fff" d="${P.key}"/></g></svg>`;
}
function qrSheet(a) {
  const b = openSheet(`
    <div class="sh-title">Transfer ${esc(title(a))}</div>
    <div class="qrbox veil" id="qrb">${qrSvg(toUri(a))}<div class="veil-b">${ic('eye')}<span>Tap to reveal</span></div></div>
    <p class="foot-note" style="text-align:center;padding:0 12px 16px">Scan this with another authenticator app to copy the account there. Anyone who scans it can generate your codes, so don't share it.</p>
    <button class="btn tinted" id="qCopy"><span>Copy setup key</span></button>`);
  $('#qrb', b).onclick = () => { $('#qrb').classList.remove('veil'); H.impact('light'); };
  $('#qCopy', b).onclick = async () => { await clip(a.secret); H.note('success'); toast('Setup key copied'); };
}
async function deleteAccount(a) {
  const ok = await confirmDanger({ title: `Delete ${title(a)}?`, text: "Make sure you've turned off 2FA on that site or moved it elsewhere, or you could be locked out.", ok: 'Delete' });
  if (!ok) return;
  closeSheet();
  const row = $(`.row[data-id="${a.id}"]`);
  S.accounts = S.accounts.filter(x => x.id !== a.id);
  saveVault(); H.note('warning'); toast('Account deleted');
  if (row) { row.style.height = row.offsetHeight + 'px'; void row.offsetWidth; row.classList.add('gone'); row.style.height = '0px'; setTimeout(() => renderCodes(false), 330); }
  else renderCodes(false);
}

/* ======================================================================
   Add page
   ====================================================================== */
const canScanTG = !!(inTG && MOBILE && ver('6.4'));
const ADD = {
  scan: { s: 'scan', h: 'Scan a QR code', p: 'Point your camera at the QR code shown when you turn on two-factor authentication.' },
  image: { s: 'image', h: 'Use a screenshot', p: 'Paste or drop a screenshot of the QR code. It never leaves your device.' },
  key: { s: 'key', h: 'Enter a setup key', p: "Can't scan? Most sites show a text key under the QR code." }
};
let addInit = false;
function renderAdd() {
  if (!addInit) { addInit = true; if (!canScanTG && !navigator.mediaDevices) S.addMode = 'image'; else if (!MOBILE) S.addMode = 'image'; }
  setAddMode(S.addMode, true);
}
function setAddMode(m, first) {
  const prev = S.addMode; S.addMode = m;
  const idx = ['scan', 'image', 'key'].indexOf(m);
  $('#segInd').style.transform = `translateX(${idx * 100}%)`;
  $$('#seg button').forEach(b => b.classList.toggle('on', b.dataset.m === m));
  const hs = $('#heroStk');
  const old = $('.stk:not(.out)', hs);
  if (!old || prev !== m || first) {
    if (old) { old.classList.add('out'); setTimeout(() => old.remove(), 400); }
    hs.insertAdjacentHTML('beforeend', stk(ADD[m].s, 'out'));
    const n = hs.lastElementChild; requestAnimationFrame(() => requestAnimationFrame(() => n.classList.remove('out')));
  }
  $('#addH').textContent = ADD[m].h; $('#addP').textContent = ADD[m].p;
  const pane = $('#addPane');
  pane.classList.remove('pane'); void pane.offsetWidth; pane.classList.add('pane');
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
    <button class="drop" id="drop"><span class="dic">${ic('image')}</span><b>Paste or drop a screenshot</b><span>Press <kbd>Ctrl</kbd>+<kbd>V</kbd> (or <kbd>⌘</kbd>+<kbd>V</kbd>) anywhere, or tap to choose an image</span></button>
    <input type="file" id="file" accept="image/*" class="hidden">
    <p class="foot-note" style="padding:12px 6px 0">Works with Google Authenticator export codes too. Crop close to the QR code if it isn't found.</p>`;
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
    <button class="btn primary" id="kAdd"><span>Add account</span></button>`;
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
      rej(new Error("No QR code found. Try a sharper screenshot cropped around the code."));
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("Couldn't open that image.")); };
    img.src = url;
  });
}
async function handleImage(file) {
  const d = $('#drop'); if (d) d.classList.add('over');
  try { addFromText(await decodeImage(file)); }
  catch (e) { toast(e.message, 'err'); H.note('error'); }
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
  if (txt && /^(otpauth|steam):/i.test(txt.trim()) && tag !== 'input' && tag !== 'textarea') { e.preventDefault(); addFromText(txt); }
});

async function addAccounts(list) {
  const batch = list.batch, skipped = list.skipped || 0;
  const exists = a => S.accounts.some(x => x.secret === a.secret && x.issuer === a.issuer && x.name === a.name);
  const fresh = list.filter(a => !exists(a));
  if (!fresh.length) { toast(list.length > 1 ? 'Those accounts are already here' : 'That account is already here', 'info'); H.note('warning'); return; }
  for (const a of fresh) await otpAt(a, stepOf(a));
  S.accounts.push(...fresh);
  await saveVault();
  renderCodes(false);
  addedSheet(fresh, list.length - fresh.length, skipped, batch);
}
function addedSheet(fresh, dup, skipped, batch) {
  H.note('success');
  const one = fresh.length === 1, a = fresh[0];
  const more = batch && batch.size > 1 && batch.index < batch.size - 1;
  const notes = [dup && `${dup} already in your vault`, skipped && `${skipped} not supported`].filter(Boolean).join(' · ');
  const b = openSheet(`
    <div class="sh-hero">${stk('party', 'pop')}<h3>${one ? 'Account added' : `${fresh.length} accounts added`}</h3>
      <p>${more ? `That was code ${batch.index + 1} of ${batch.size}. Scan the next one to bring the rest.` : one ? 'Tap the code anytime to copy it.' : 'All set. Your codes are ready.'}${notes ? `<br>${notes}` : ''}</p></div>
    <div class="card">${(one ? fresh : fresh.slice(0, 4)).map(x => rowHtml(x, -1)).join('')}
      ${fresh.length > 4 ? `<div class="li static"><div class="lt" style="color:var(--hint);padding-left:62px">and ${fresh.length - 4} more</div></div>` : ''}</div>
    <button class="btn primary" id="adDone"><span>${more ? 'Scan next code' : 'Done'}</span></button>
    ${more ? '' : '<button class="btn tinted" id="adMore"><span>Add another</span></button>'}`);
  $$('.row', b).forEach(el => register('s:' + el.dataset.id, el));
  $$('.row', b).forEach(el => el.onclick = () => { const x = byId(el.dataset.id), c = S.live.get('s:' + el.dataset.id); if (x && c) copyCode(x, c); });
  $('#adDone', b).onclick = () => { closeSheet(); if (more) startScan(); else go('codes'); };
  const m = $('#adMore', b); if (m) m.onclick = () => { closeSheet(); if (S.addMode === 'key') setAddMode('key'); };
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
  list.push({ id: 'pass', ok: p.strength >= 3, t: p.strength >= 3 ? 'Strong passphrase' : 'Passphrase could be stronger', s: 'Protects your vault if your Telegram is compromised', tile: '#5856D6', i: 'key', fix: changePassSheet });
  if (BM && bio.available) list.push({ id: 'bio', ok: !!(p.bio && bio.saved), t: `${bioName()[0].toUpperCase() + bioName().slice(1)} unlock`, s: 'Faster and safer than typing your passphrase', tile: '#FF2D55', i: 'finger', fix: toggleBio });
  list.push({ id: 'backup', ok: !!p.lastBackup && p.lastBackup >= p.lastChange, t: p.lastBackup ? (p.lastBackup >= p.lastChange ? 'Backup up to date' : 'Backup is out of date') : 'No backup yet', s: 'An encrypted copy you keep somewhere safe', tile: '#34C759', i: 'up', fix: exportSheet });
  list.push({ id: 'lock', ok: p.autolock >= 0 && p.autolock <= 300, t: 'Auto-lock', s: alLabel(p.autolock), tile: '#FF9500', i: 'lock', fix: autolockSheet });
  list.push({ id: 'hide', ok: !!p.hide, t: 'Hide codes on screen', s: 'Recommended on shared or public computers', tile: '#8E8E93', i: 'eyeoff', fix: () => { p.hide = true; savePrefs(); S.live.forEach(c => c.shown = ''); renderSecurity(); toast('Codes are now hidden until tapped'); } });
  if (S.clock.state !== 'unknown') list.push({ id: 'clock', ok: true, t: S.clock.state === 'fixed' ? 'Clock corrected' : 'Clock in sync', s: S.clock.state === 'fixed' ? `Your device is ${Math.abs(Math.round(S.clock.off / 1000))}s ${S.clock.off > 0 ? 'behind' : 'ahead'}. Codes are adjusted.` : 'Codes match the server time', tile: '#32ADE6', i: 'clock' });
  return list;
}
let lastScore = 0;
function renderSecurity() {
  const list = checks(), passed = list.filter(c => c.ok).length, score = Math.round(passed / list.length * 100);
  const label = score >= 85 ? 'Excellent' : score >= 65 ? 'Good' : score >= 40 ? 'Fair' : 'At risk';
  const cats = new Set(S.accounts.map(a => a.cat)).size;
  const RS = 2 * Math.PI * 36;
  $('#secBody').innerHTML = `
    <div class="score up">
      <div class="score-ring"><svg viewBox="0 0 84 84"><circle class="t" cx="42" cy="42" r="36"/><circle class="p" id="scP" cx="42" cy="42" r="36" stroke-dasharray="${RS}" stroke-dashoffset="${RS * (1 - lastScore / 100)}"/></svg><div id="scN">${lastScore}</div></div>
      <div class="score-t"><b>${label}</b><small>${passed} of ${list.length} checks passed</small></div>
      ${stk(score >= 65 ? 'cool' : 'safe')}
    </div>
    <div class="stats up" style="--d:60ms">
      <div class="stat"><b>${S.accounts.length}</b><small>Accounts</small></div>
      <div class="stat"><b>${S.accounts.filter(a => a.fav).length}</b><small>Favorites</small></div>
      <div class="stat"><b>${cats}</b><small>Categories</small></div>
    </div>
    <div class="sec-h"><h2>Checklist</h2></div>
    <div class="card up" style="--d:120ms">${list.map(c => `
      <div class="li static" data-chk="${c.id}"><span class="tile" style="background:${c.tile}">${ic(c.i)}</span>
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
  }));
}
function countUp(el, a, b) {
  if (!el) return; const t0 = performance.now(), d = 1100;
  const f = t => { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(a + (b - a) * e); if (k < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
}

/* ======================================================================
   Profile / settings
   ====================================================================== */
function renderProfile() {
  const { u, name, html } = renderUser(), p = S.prefs;
  const bioRow = BM && bio.available ? `<div class="li" id="pBio"><span class="tile" style="background:#FF2D55">${ic('finger')}</span><div class="lt">${bioName()[0].toUpperCase() + bioName().slice(1)} unlock</div><span class="sw ${p.bio && bio.saved ? 'on' : ''}"></span></div>` : '';
  $('#profBody').innerHTML = `
    <div class="prof">${html}<div class="prof-name">${esc(name)}</div>${u && u.username ? `<div class="prof-user">@${esc(u.username)}</div>` : ''}</div>
    <div class="card vault-card up"><span class="tile" style="background:linear-gradient(150deg,#4DB5FF,#007AFF)">${ic('shield')}</span><div><small>Your vault</small><b>${S.accounts.length} account${S.accounts.length === 1 ? '' : 's'} · AES-256 encrypted</b></div></div>
    <div class="grp-h">Security</div>
    <div class="card">
      ${bioRow}
      <button class="li" id="pLock"><span class="tile" style="background:#FF9500">${ic('lock')}</span><div class="lt">Auto-lock</div><span class="val">${alLabel(p.autolock).replace('After ', '')}</span>${ic('chev', 'chev')}</button>
      <div class="li" id="pHide"><span class="tile" style="background:#8E8E93">${ic('eyeoff')}</span><div class="lt">Hide codes<small>Show a code only when you tap it</small></div><span class="sw ${p.hide ? 'on' : ''}"></span></div>
      <button class="li" id="pPass"><span class="tile" style="background:#5856D6">${ic('key')}</span><div class="lt">Change passphrase</div>${ic('chev', 'chev')}</button>
    </div>
    <div class="grp-h">Backup</div>
    <div class="card">
      <button class="li" id="pExp"><span class="tile" style="background:#34C759">${ic('up')}</span><div class="lt">Export backup<small>${p.lastBackup ? 'Last: ' + new Date(p.lastBackup).toLocaleDateString() : 'Never backed up'}</small></div>${ic('chev', 'chev')}</button>
      <button class="li" id="pImp"><span class="tile" style="background:#32ADE6">${ic('down')}</span><div class="lt">Import backup</div>${ic('chev', 'chev')}</button>
      <button class="li" id="pGA"><span class="tile" style="background:#007AFF">${ic('swap')}</span><div class="lt">Import from Google Authenticator</div>${ic('chev', 'chev')}</button>
    </div>
    <div class="grp-h">Appearance</div>
    <div class="card"><div class="li static"><span class="tile" style="background:#007AFF">${ic('palette')}</span><div class="lt">Theme</div>
      <div class="mseg" id="pTheme"><button data-v="light">Light</button><button data-v="dark">Dark</button>${inTG ? '<button data-v="tg">Telegram</button>' : ''}</div></div></div>
    <div class="card" style="margin-top:22px">
      <button class="li accent" id="pLockNow"><span class="tile" style="background:#007AFF">${ic('lock')}</span><div class="lt">Lock now</div></button>
      <button class="li danger" id="pReset"><span class="tile" style="background:#FF3B30">${ic('trash')}</span><div class="lt">Reset vault</div></button>
    </div>
    <p class="foot-note" style="text-align:center;padding-top:18px">Codes are generated on this device. Your keys are encrypted with your passphrase before syncing.</p>`;
  $$('#pTheme button').forEach(b => { b.classList.toggle('on', b.dataset.v === p.theme); b.onclick = () => { p.theme = b.dataset.v; savePrefs(); applyTheme(); $$('#pTheme button').forEach(x => x.classList.toggle('on', x === b)); H.sel(); }; });
  if (bioRow) $('#pBio').onclick = toggleBio;
  $('#pLock').onclick = autolockSheet;
  $('#pHide').onclick = () => { p.hide = !p.hide; savePrefs(); $('#pHide .sw').classList.toggle('on', p.hide); S.reveal.clear(); S.live.forEach(c => c.shown = ''); H.sel(); };
  $('#pPass').onclick = changePassSheet;
  $('#pExp').onclick = exportSheet;
  $('#pImp').onclick = importSheet;
  $('#pGA').onclick = () => { S.addMode = MOBILE ? 'scan' : 'image'; go('add'); };
  $('#pLockNow').onclick = lock;
  $('#pReset').onclick = () => resetVault(false);
}
async function toggleBio() {
  const p = S.prefs;
  if (p.bio && bio.saved) { await bioDisable(); p.bio = false; savePrefs(); toast(`${bioName()} unlock turned off`, 'info'); }
  else {
    const ok = await bioEnable();
    if (ok) { p.bio = true; savePrefs(); H.note('success'); toast(`${bioName()} unlock is on`); }
    else { toast(`Couldn't turn on ${bioName()}. Check Telegram's permissions.`, 'err'); try { if (ver('7.2')) BM.openSettings(); } catch (e) {} }
  }
  if (S.page === 'profile') renderProfile(); if (S.page === 'security') renderSecurity();
}
function autolockSheet() {
  const b = openSheet(`<div class="sh-title">Auto-lock</div><div class="card">${AUTOLOCK.map(([v, l]) =>
    `<button class="li" data-v="${v}"><div class="lt">${l}</div>${S.prefs.autolock === v ? `<span class="okc" style="background:var(--accent)">${ic('check')}</span>` : ''}</button>`).join('')}</div>
    <p class="foot-note">Locks the vault when you leave the app for this long.</p>`);
  $$('[data-v]', b).forEach(x => x.onclick = () => { S.prefs.autolock = +x.dataset.v; savePrefs(); H.sel(); closeSheet(); if (S.page === 'profile') renderProfile(); if (S.page === 'security') renderSecurity(); });
}
function passField(id, ph, extra = '') { return `<label><span class="fl">${ph}</span><input id="${id}" type="password" placeholder="${ph}" autocomplete="off" ${extra}></label>`; }
function changePassSheet() {
  const b = openSheet(`
    <div class="sh-hero">${stk('lock')}<h3>Change passphrase</h3><p>Your codes stay the same. Old backups still open with the old passphrase.</p></div>
    <div class="fgroup">${passField('cp0', 'Current passphrase')}${passField('cp1', 'New passphrase')}${passField('cp2', 'Repeat new passphrase')}</div>
    <div class="ferr" id="cpErr"></div>
    <button class="btn primary" id="cpGo"><span>Change passphrase</span></button>`);
  $('#cpGo', b).onclick = async () => {
    const o = $('#cp0').value, n = $('#cp1').value, r = $('#cp2').value, btn = $('#cpGo');
    if (n.length < 6) return shake($('#cp1').closest('label'), 'Use at least 6 characters.', $('#cpErr'));
    if (n !== r) return shake($('#cp2').closest('label'), "New passphrases don't match.", $('#cpErr'));
    busy(btn, true);
    try { await unwrapMeta(S.meta, o); } catch (e) { busy(btn, false); return shake($('#cp0').closest('label'), 'Current passphrase is wrong.', $('#cpErr')); }
    S.meta = await wrapMeta(n, S.dekRaw); await kv.set('vmeta', JSON.stringify(S.meta));
    S.prefs.strength = strength(n); await savePrefs();
    closeSheet(); H.note('success'); toast('Passphrase changed');
    if (S.page === 'security') renderSecurity();
  };
}
async function makeBackup(pass) {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await kekFrom(pass, salt);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify({ v: 1, at: Date.now(), a: S.accounts }))));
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
    <div class="sh-hero">${stk('backup')}<h3>Export backup</h3><p>Creates an encrypted copy of all your accounts. Save it in Saved Messages or a notes app.</p></div>
    <div id="exStep">
      <div class="fgroup">${passField('exP', 'Your passphrase')}</div>
      <div class="ferr" id="exErr"></div>
      <button class="btn primary" id="exGo"><span>Create backup</span></button>
    </div>`);
  $('#exGo', b).onclick = async () => {
    const pass = $('#exP').value, btn = $('#exGo');
    busy(btn, true);
    try { await unwrapMeta(S.meta, pass); } catch (e) { busy(btn, false); return shake($('#exP').closest('label'), 'Wrong passphrase.', $('#exErr')); }
    const code = await makeBackup(pass);
    S.prefs.lastBackup = Date.now(); await savePrefs();
    const step = $('#exStep'); step.classList.add('pane');
    step.innerHTML = `
      <div class="fgroup"><label><span class="fl">Backup · ${S.accounts.length} accounts</span><textarea class="bk-text" readonly>${code}</textarea></label></div>
      <button class="btn primary" id="exCopy"><span>${ic('copy')} Copy backup</span></button>
      <button class="btn tinted" id="exFile"><span>${ic('down')} Save as file</span></button>
      <p class="foot-note" style="text-align:center;padding-top:14px">It opens only with the passphrase you just used.</p>`;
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
    <div class="sh-hero">${stk('backup')}<h3>Import backup</h3><p>Paste a backup you exported earlier. Accounts you already have are skipped.</p></div>
    <div class="fgroup">
      <label><span class="fl">Backup</span><textarea id="imT" class="bk-text" placeholder="A2F1.…"></textarea></label>
      ${passField('imP', 'Passphrase used for this backup')}
    </div>
    <div class="ferr" id="imErr"></div>
    <button class="btn primary" id="imGo"><span>Import</span></button>`);
  $('#imGo', b).onclick = async () => {
    const btn = $('#imGo'); busy(btn, true);
    try {
      const list = (await readBackup($('#imT').value, $('#imP').value)).map(a => ({ ...mk(a), fav: !!a.fav, cat: CATS[a.cat] ? a.cat : detectCat(a), uses: a.uses || 0, last: a.last || 0 }));
      await addAccounts(list);
    } catch (e) { busy(btn, false); shake(btn, e.message || "That backup couldn't be read.", $('#imErr')); }
  };
}
async function resetVault(fromLock) {
  const ok = await confirmDanger({ title: 'Reset vault?', text: 'This deletes every account in your vault. Unless you have a backup, you will lose access to those codes. This can’t be undone.', ok: 'Delete everything', sticker: 'broom' });
  if (!ok) return;
  const keys = ['vmeta', 'vault_n']; for (let i = 0; i < Math.max(S.chunks, 1) + 2; i++) keys.push('vault_' + i);
  await kv.del(keys).catch(() => {});
  if (BM && bio.saved) await bioDisable();
  Object.assign(S.prefs, { bio: false, lastBackup: 0, lastChange: 0, strength: 0, tips: {} }); await savePrefs();
  S.meta = null; S.chunks = 0;
  if (S.dek) { S.dek = null; S.dekRaw && S.dekRaw.fill(0); S.dekRaw = null; S.accounts = []; keyCache.clear(); S.live.clear(); }
  closeSheet(); showCover(); renderSetup(); H.note('warning');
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
if (tg && ver('7.0')) { try { tg.SettingsButton.show(); tg.SettingsButton.onClick(() => { if (S.dek) { closeSheet(); go('profile'); } }); } catch (e) {} }

/* ======================================================================
   Boot
   ====================================================================== */
(async function boot() {
  applyTheme();
  try { await loadMeta(); } catch (e) { console.error(e); }
  applyTheme();
  await bioInit();
  if (!S.prefs.onboarded && !S.meta) renderSlide(0);
  else if (!S.meta) renderSetup();
  else renderUnlock(true);
  document.documentElement.classList.add('ready');
})();

/* test hook */
if (/[?&]debug\b/.test(location.search)) window.__a2f = { S, parseOtpauth, otpAt, mk, qrSvg };
})();
