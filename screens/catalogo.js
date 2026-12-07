// SCREENS · catálogo LED en vivo: el del servidor, con la misma caché cifrada que led.html. Desde la v10.63 ya no lee la hoja de Google.
// Nunca usa datos de muestra: si no hay conexión ni caché, devuelve una lista vacía y la interfaz lo avisa.
export const ADMIN_URL = 'https://script.google.com/macros/s/AKfycbwkc12y4LODbFe-kQidnR2MbbA6cbW1WbhU3UiqmDmshx-ncAdGYrFRy8PNjm9Wg6Mx3w/exec';
const CLAVE = 'sc_m1';

const aB64 = (u8) => btoa(String.fromCharCode(...u8));
const deB64 = (t) => Uint8Array.from(atob(t), c => c.charCodeAt(0));
const getKey = async () => {
  const enc = new TextEncoder();
  const base = await crypto.subtle.importKey('raw', enc.encode(String.fromCharCode(83, 67, 45, 99, 97, 116, 45, 107, 101, 121, 45, 52, 50)), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: enc.encode('screens'), iterations: 20000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
};
async function guardar(data) {
  try {
    const txt = JSON.stringify(data);
    if (window.crypto && crypto.subtle) {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await getKey(), new TextEncoder().encode(txt)));
      const all = new Uint8Array(iv.length + ct.length); all.set(iv); all.set(ct, iv.length);
      localStorage.setItem(CLAVE, 'a:' + aB64(all));
    } else {
      localStorage.setItem(CLAVE, 'b:' + btoa(unescape(encodeURIComponent(txt.split('').reverse().join('')))));
    }
  } catch (e) {}
}
async function leer() {
  try {
    const v = localStorage.getItem(CLAVE); if (!v) return null;
    if (v.startsWith('a:') && window.crypto && crypto.subtle) {
      const all = deB64(v.slice(2));
      const pl = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: all.slice(0, 12) }, await getKey(), all.slice(12));
      return JSON.parse(new TextDecoder().decode(pl));
    }
    if (v.startsWith('b:')) return JSON.parse(decodeURIComponent(escape(atob(v.slice(2)))).split('').reverse().join(''));
  } catch (e) {}
  return null;
}
export const normTipo = (v) => {
  const t = String(v || '').normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toUpperCase();
  if (/^(INDOOR|INTERIOR)$/.test(t)) return 'INDOOR';
  if (/^(OUTDOOR|EXTERIOR)$/.test(t)) return 'OUTDOOR';
  if (/^(ESCAPARATE|VITRINA|SHOP ?WINDOW)$/.test(t)) return 'ESCAPARATE';
  return t;
};
const num = (v, ent) => { const n = ent ? parseInt(String(v || 0).replace(',', '.')) : parseFloat(String(v || 0).replace(',', '.')); return isNaN(n) ? 0 : n; };
/* v10.44 · una foto del catálogo puesta como enlace para compartir (SharePoint / OneDrive de empresa, Google Drive o Dropbox)
   se pasa a su dirección directa de imagen; si aun así no carga, la interfaz enseña «sin foto» en vez de una imagen rota */
export const imgDirecta = (u) => {
  u = String(u || '').trim(); if (!/^https?:\/\//i.test(u)) return u;
  try {
    const x = new URL(u);
    if (/\.sharepoint\.com$/i.test(x.hostname) && /^\/:[a-z]:\//i.test(x.pathname)) { x.searchParams.set('download', '1'); return x.href; }
    if (/^(drive|docs)\.google\.com$/i.test(x.hostname)) { const id = (x.pathname.match(/\/d\/([\w-]{10,})/) || [])[1] || x.searchParams.get('id'); if (id) return 'https://drive.google.com/thumbnail?id=' + id + '&sz=w1600'; }
    if (/(^|\.)dropbox\.com$/i.test(x.hostname)) { x.searchParams.delete('dl'); x.searchParams.set('raw', '1'); return x.href; }
  } catch (e) {}
  return u;
};
/* v11.45 · fotos de los cabinets: solo las oficiales (la web del fabricante o la web del distribuidor); cualquier otra (imágenes de «sin foto», de otras webs) se descarta
   y la ficha enseña su dibujo de reserva */
const fotoOficial = (u) => { const x = imgDirecta(u); return /^https?:\/\/([a-z0-9-]+\.)*(traulux\.net|charmex\.net)\//i.test(String(x || '')) ? x : ''; };
/* v11.66 · (bloque 0, error 4) receiving card legible: del texto del catálogo se quedan solo los modelos de tarjeta reconocibles
   (NovaStar A5s/A7s/A8s/A10s Plus/Pro/-N, MRV, Colorlight i5/5A, Linsn, Huidu…); si no hay ninguno, el texto tal cual */
const CARD_RX = /\b(?:A\d{1,2}s?(?:[ -]?(?:Plus|Pro|N|Max))*|MRV\d{3}(?:-\d)?|5A-?\d{2,3}\w*|i\d{1,2}[A-Z]?(?:[ -]?(?:Pro|Plus))?|RV\d{3,4}\w*|RV9\w*|HD-R\d{3}\w*|E\d{3}(?:[ -]?Pro)?|DH\d{4}\w*|ArmorCard\w*)\b/gi;
function cardLimpia(t) { const s = String(t || '').trim(); if (!s) return ''; const m = [...new Set((s.match(CARD_RX) || []).map((x) => x.trim().toUpperCase().replace(/\s+/g, '-')))]; return m.length ? m.join(' / ') : s; }
/* v12.6 · tiempo límite de las peticiones al panel (sin él, un servidor lento deja la primera visita esperando sin plazo);
   en navegadores sin AbortSignal.timeout, la petición de siempre */
export const limite = (ms) => (typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(ms) : undefined);
/* v12.6 · filas que el panel publica pero no entran en el cálculo por faltar medidas o píxeles del cabinet: ya no se pierden en silencio */
export let descartadas = [];
let avisadas = '';
function normalizar(data) {
  const fuera = [];
  const res = data.map(it => ({
    ...it,
    urlFoto: fotoOficial(it.urlFoto), urlFotoTrasera: fotoOficial(it.urlFotoTrasera), urlTrasera: fotoOficial(it.urlTrasera), urlFoto2: fotoOficial(it.urlFoto2),
    ...(Array.isArray(it.fotos) ? { fotos: it.fotos.map(fotoOficial).filter(Boolean) } : {}),
    tipo: normTipo(it.tipo), class: String(it.class || '').trim().toUpperCase(),
    cabAmp: num(it.cabAmp || it.Amp || it.amp), cabKg: num(it.cabKg || it.Kg || it.kg || it.peso),
    cabAncho: num(it.cabAncho), cabAlto: num(it.cabAlto), cabPixAncho: num(it.cabPixAncho, 1), cabPixAlto: num(it.cabPixAlto, 1),
    card: cardLimpia(it.card), pitch: num(it.pitch), nits: num(it.nits, 1), hz: num(it.hz, 1), wMax: num(it.wMax || it.wmax), thick: num(it.thick || it.profundidad)
  })).filter(it => String(it.obs || '').trim().toUpperCase() !== 'NOSHOW' && String(it.crm || '').trim() !== ''
    && ['INSTALL', 'RENTAL'].includes(it.class) && ['INDOOR', 'OUTDOOR', 'ESCAPARATE'].includes(it.tipo)
    && ((it.cabAncho > 0 && it.cabAlto > 0 && it.cabPixAncho > 0 && it.cabPixAlto > 0) || (fuera.push(String(it.crm).trim()), false)));
  descartadas = fuera; const f = fuera.join(', ');
  if (f && f !== avisadas) { avisadas = f; console.warn('[SCREENS] catálogo: ' + fuera.length + (fuera.length > 1 ? ' filas sin medidas o píxeles por cabinet quedan' : ' fila sin medidas o píxeles por cabinet queda') + ' fuera del cálculo: ' + f + '. Se corrige en el panel AVHUB ADMIN.'); }
  return res;
}
/* acceso interno (candado del pie) */
const LLAVE_K = 'sc_llave_stock';
function llave() {
  try { const m = /[#&]llave=([\w.-]+)/.exec(location.hash); if (m) { localStorage.setItem(LLAVE_K, m[1]); history.replaceState(null, '', location.href.split('#')[0]); } return localStorage.getItem(LLAVE_K) || ''; } catch (e) { return ''; }
}
export const esInterno = () => { try { return !!localStorage.getItem(LLAVE_K); } catch (e) { return false; } };
export const salirInterno = () => { try { localStorage.removeItem(LLAVE_K); localStorage.removeItem(CLAVE); } catch (e) {} location.reload(); };   /* v10.80 · cerrar el acceso interno */
export const urlAccesoInterno = () => ADMIN_URL + '?accion=llave&vuelta=' + encodeURIComponent(location.href.split('#')[0]);
async function leerMaestro() {
  try {
    const k = llave();
    const r = await fetch(ADMIN_URL + '?accion=catalogo' + (k ? '&llave=' + encodeURIComponent(k) : ''), { cache: 'no-store', signal: limite(15000) });   /* v12.6 · tiempo límite */
    if (!r.ok) { console.warn('[SCREENS] catálogo: el panel responde ' + r.status); return null; }
    const j = await r.json();
    if (k && j && j.interno === false) try { localStorage.removeItem(LLAVE_K); localStorage.removeItem(CLAVE); } catch (e) {}   // acceso caducado o no válido
    // v7.8 · fotos de los equipos que busca el motor cada noche (frontal, trasera y otras vistas)
    if (j && j.e && globalThis.SC_FICHA && globalThis.SC_FICHA.recibirFotos) globalThis.SC_FICHA.recibirFotos(j.e);
    if (!j || !j.d) return null;
    const b = atob(j.d), u = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    const filas = JSON.parse(new TextDecoder().decode(u).split('').reverse().join(''));
    return Array.isArray(filas) && filas.length ? filas : null;
  } catch (e) { console.warn('[SCREENS] catálogo: no se ha podido leer del panel (' + (e && e.name || e) + ')'); return null; }
}
// Devuelve primero la caché (si la hay) y luego avisa con los datos en vivo
export async function cargarCatalogo(alActualizar) {
  const cache = await leer();
  if (cache && cache.length) alActualizar(normalizar(cache), 'cache');
  const vivo = await leerMaestro();   // v10.63 · solo el catálogo del servidor: la hoja de Google queda desconectada
  if (vivo) { await guardar(vivo); alActualizar(normalizar(vivo), 'vivo'); }
  else if (!cache || !cache.length) alActualizar([], 'error');
}
/* disponibilidad: un proyecto usa un solo lote */
const numSt = (v) => (v === '' || v == null || isNaN(parseFloat(v)) ? null : parseFloat(v));
export const dispBatch = (m) => { const b = numSt(m.batchDisp); return b != null ? Math.max(0, b) : numSt(m.stockUds); };
export const nivelStock = (m) => { if (!esInterno()) return null; const u = dispBatch(m); return u == null ? null : u >= 100 ? 3 : u >= 30 ? 2 : 1; };
export const cabeEnBatch = (m, n) => { if (!esInterno()) return null; const u = dispBatch(m); return u == null || !n ? null : n + 1 <= u; };
/* EN CAMINO: con reposición prevista */
export const enCamino = (m) => !enStock(m) && String(m.camino || '').toUpperCase() === 'SI';
export const marcaStock = (m) => (enStock(m) ? ' ●' : enCamino(m) ? ' *' : '');
export const enStock = (m) => { const u = dispBatch(m); if (u != null) return u >= 26; return String(m.disp || m.stock || '').toUpperCase() === 'STOCK' || String(m.stock || '').toUpperCase() === 'SI'; };
// Prioridad a igual pitch (misma regla que led.html): 1º disponibilidad, 2º prioridad manual, 3º familia preferente (v10.1)
export function ordenar(lista) {
  const fam = (m) => String(m.family || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const rank = (m) => {
    let f = 1; const tech = String(m.tech || '').toUpperCase().trim(), crm = String(m.crm || '').toUpperCase();
    if (m.class === 'INSTALL' || !m.class) {
      if (m.tipo === 'INDOOR') f = tech === 'SMD' && fam(m) === 'ufixavant' ? 0 : 1;
      else if (m.tipo === 'ESCAPARATE') f = fam(m) === 'slimfix' ? 0 : 1;
      else if (m.tipo === 'OUTDOOR') f = fam(m) === 'jfix' ? (/^JFIX-K/.test(crm) ? 0 : /^JFIXII/.test(crm) ? 1 : 2) : 3;   // v10.62 · JFIX K (cobre, 6000 nits) delante de JFIX II
    }
    return (enStock(m) ? 0 : enCamino(m) ? 5 : 10) + f;
  };
  const pm = (m) => { const p = parseFloat(m.prioridad); return isNaN(p) ? 999 : p; };
  return [...lista].sort((a, b) => (a.pitch - b.pitch) || ((enStock(a) ? 0 : enCamino(a) ? 1 : 2) - (enStock(b) ? 0 : enCamino(b) ? 1 : 2)) || (pm(a) - pm(b)) || (rank(a) - rank(b)) || (a.nits - b.nits));
}

/* v10.45 · listas de equipos por fabricante (controladoras, reproductores, chasis H, mediaservers y switchers): las del servidor
   (?accion=equipos) sustituyen a las de fábrica (comun/equipos.js). Primero la copia guardada en este navegador y luego la del panel. */
const CLAVE_EQ = 'sc_eq1';
export async function cargarEquipos(alActualizar) {
  const E = globalThis.SC_ELEC; if (!E || !E.aplicaListas) return;
  try { const c = JSON.parse(localStorage.getItem(CLAVE_EQ) || 'null'); if (c && c.marcas && E.aplicaListas(c)) alActualizar('cache'); } catch (e) {}
  try {
    const r = await fetch(ADMIN_URL + '?accion=equipos', { cache: 'no-store', signal: limite(8000) }); if (!r.ok) return;   /* v12.6 · tiempo límite */
    const j = await r.json(); if (!j || !j.marcas) return;
    if (E.aplicaListas(j)) { try { localStorage.setItem(CLAVE_EQ, JSON.stringify(j)); } catch (e) {} alActualizar('vivo'); }
  } catch (e) { /* sin panel (o sin listas guardadas en él): se quedan las de fábrica */ }
}
