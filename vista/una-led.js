/* SCREENS · una pantalla LED en BLOCKS (beta) · mediaservi.com · GPL-3.0
   Misma lógica de cálculo que la consola (screens/led.js, comun/electronica.js) y el mismo catálogo en vivo (screens/catalogo.js);
   aquí solo cambia cómo se presenta: cada dato tiene su bloque fijo y no hay desplazamiento de página. */
import { cargarCatalogo, cargarEquipos, ordenar, enStock, enCamino, marcaStock, nivelStock, cabeEnBatch, esInterno, urlAccesoInterno, salirInterno, descartadas } from '../screens/catalogo.js';
document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('[data-salir-interno]'); if (a) { e.preventDefault(); e.stopPropagation(); salirInterno(); } }, true);   /* v10.88 · candado verde: cerrar el acceso interno */
/* v10.73 · en la misma fila que la familia, sin añadir líneas (no obliga a desplazarse) · v10.72 · solo con el acceso interno (candado del pie): la disponibilidad real en el bloque CABINET — mayor lote disponible, total en SPM, próxima llegada y si la pantalla + 1 de reserva cabe en un mismo lote */
const stkNum = (v) => { const n = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isFinite(n) ? n : null; }, stkDisp = (x) => { const b = stkNum(x.batchDisp); return b != null ? Math.max(0, b) : stkNum(x.stockUds); };
/* v10.75 · solo con el acceso interno: el icono de disponibilidad / bajo pedido del bloque CABINET abre la ficha de disponibilidad (lo que hay, lo que pide el proyecto, la llegada)
   y alternativas del mismo entorno con disponibilidad suficiente en un solo lote para esta pantalla, que se eligen con un toque */
/* v11.92 · con el acceso interno, la llegada de la reposición se ve en la misma fila de la disponibilidad (no solo en la ficha emergente): «* llega 04/12/26 · 258 uds» */
const caminoTxt = (m) => { const r = /(\d{1,2}\/\d{1,2}\/\d{2,4})\s*\((\d+)\)/.exec(String(m.caminoFecha || m.llegada || '')); return r ? 'llega ' + r[1] + ' · ' + r[2] + ' uds' : 'en camino'; };
function stockInterno(m, nCab) { if (!esInterno()) return ''; const b = stkNum(m.batchDisp), tot = stkNum(m.stockUds), u = stkDisp(m);
  const cabe = cabeEnBatch(m, nCab), nv = nivelStock(m), col = nv === 3 ? 'v' : nv === 2 ? 'a' : 'r', fila = (k, v) => `<div class="f"><span>${k}</span><b>${v}</b></div>`;
  const necesita = nCab ? nCab + 1 : 0;
  const alts = (R.lista || []).filter((x) => x.crm !== m.crm && stkDisp(x) != null).map((x) => { let q; try { q = calcularLed({ ancho: E.w, alto: E.h }, x, E.ajuste); } catch (e) { return null; } const r0 = R.r || {}, ew = Math.abs(q.ancho - (r0.ancho || E.w)) / (r0.ancho || E.w), eh = Math.abs(q.alto - (r0.alto || E.h)) / (r0.alto || E.h); return { x, q, d: stkDisp(x), e: ew + eh, ok: ew <= .06 + 1e-9 && eh <= .06 + 1e-9 }; })   /* la misma pantalla que la propuesta (±6 % por lado) */
    .filter((k) => k && k.ok && k.d >= k.q.cab + 1).sort((a, c2) => Math.abs(a.x.pitch - m.pitch) - Math.abs(c2.x.pitch - m.pitch) || a.e - c2.e || c2.d - a.d).slice(0, 4);
  const det = (u == null ? fila('Stock', 'sin dato') : fila(b != null ? 'Mayor batch disponible' : 'Stock disponible', u + ' uds') + (b != null && tot != null ? fila('Total almacén SPM', tot + ' uds') + (tot > u ? fila('Repartido en otros batches', (tot - u) + ' uds') : '') : ''))
    + (necesita ? fila('Esta pantalla + 1 de reserva', necesita + ' uds' + (cabe == null ? '' : ` · <em class="${cabe ? 'v' : 'r'}">${cabe ? 'cabe en un batch' : 'faltan ' + (necesita - (u || 0)) + ' en un mismo batch'}</em>`)) : '')
    + (enCamino(m) ? fila('* En camino · reposición', esc(String(m.caminoFecha || m.llegada || 'fecha sin confirmar'))) : '')
    + fila('Próxima llegada', m.llegada ? esc(String(m.llegada)) : '—') + (m.stockFuente ? fila('Dato del', esc(String(m.stockFuente).replace(/^CRM\s*/, 'CRM '))) : '');
  const alt = alts.length ? `<h5>${cabe === false || u == null ? 'Alternativas con stock suficiente' : 'Otras opciones con stock'}</h5>` + alts.map((k) => `<button type="button" class="alt" data-alt-crm="${esc(k.x.crm)}"><span><b>${esc(k.x.crm)}</b><small>P${String(k.x.pitch).replace('.', ',')} · ${k.q.cols}×${k.q.rows} = ${k.q.cab} cab · ${(k.q.ancho * 100).toFixed(0)}×${(k.q.alto * 100).toFixed(0)} cm</small></span><em class="v">${k.d} uds</em></button>`).join('') : (cabe === false ? '<h5>Alternativas</h5><p>Ningún otro modelo de este entorno tiene stock suficiente en un batch para esta medida.</p>' : '');
  return `${u == null ? '<span class="stk-int sin">Sin dato</span>' : `<span class="stk-int"><b class="${col}">${u}${enCamino(m) ? '*' : ''}</b>${cabe == null ? '' : ` <b class="${cabe ? 'v' : 'r'}">${cabe ? '✓' : '✗'}</b>`}${enCamino(m) ? ` <b class="a" title="En camino · reposición prevista">* ${esc(caminoTxt(m))}</b>` : ''}</span>`}<div id="stk-pop" class="stk-pop" popover><button type="button" class="stk-x" popovertarget="stk-pop" popovertargetaction="hide" aria-label="Cerrar" title="Cerrar">✕</button><h4>Stock interno · ${esc(m.crm)}</h4>${det}${alt}<p>Un proyecto no mezcla batches. Solo tú ves estos datos.</p></div>`; }
const AV_BATCH = () => ({ en: 'This screen and its spare cabinet need more pieces than are left in a single production batch: check availability before quoting it.', ca: 'Aquesta pantalla i el seu cabinet de reserva necessiten més peces de les que queden en un mateix lot de fabricació: consulta la disponibilitat abans d’oferir-la.' })[document.documentElement.lang] || 'Esta pantalla y su cabinet de reserva necesitan más piezas de las que quedan en un mismo lote de fabricación: consulta la disponibilidad antes de ofertarla.';   /* v10.70 · un proyecto nunca mezcla lotes */
import { calcularLed, lineasCosido, PX_PUERTO, fijaParamsLed, salidasFuente, fijaCarga } from '../screens/led.js?v=12.21';
import { BR, BRIAN_TXT, cargarBrian } from '../screens/brian.js?v=12.21';
import { leeSitio, pantallaDeSala } from '../screens/sitio.js';   /* v11.54 · el sitio de la petición (sala, sol, público) */   /* v11.49 · todas las reglas del cálculo LED desde los parámetros (servidor) */
import { HUMAN_PATH } from '../screens/figura.js';
import { svgPlanoSenal, svgPlanoElec } from './plano-led.js?v=11.13';   /* v10.94 · planos técnicos de señal y de alimentación */
import '../comun/equipos.js';   /* v10.45 · listas de equipos de fábrica: antes que el motor */
import '../comun/motor-i18n.js';   /* v10.45 · traducción de los textos del motor (resúmenes de los equipos), la misma de la consola */
import '../comun/conectores.js';   /* v11.99 · conectores de entrada, comunes con SYSTEMS (antes que el motor) */
import '../comun/electronica.js';
import '../comun/software.js';   /* v11.63 · ViPlex con los reproductores NovaStar */
import '../comun/web.js';   /* v11.67 · página y PDF de cada equipo en la web del distribuidor (los mismos datos que SYSTEMS) */
globalThis.SC_INTERNO = esInterno;   /* v11.19 · los iconos de disponibilidad de ficha.js solo se pintan con el acceso interno */
import '../comun/ficha.js?v=11.35';   /* v10.50 · con versión: el icono de disponibilidad es nuevo y una copia vieja en caché no lo tendría */
import '../comun/voz.js';
import { idiomaInicial, idioma, fijaIdioma, vigila, tr, IDIOMAS, NOMBRE } from './idiomas.js?v=12.21';
/* v12.6 · distancias mínima y óptima con las reglas de los parámetros (metros por mm de pitch y factor de la óptima), como «Nítida desde» */
const dMinM = (m) => m.pitch * (BR['led.distancia.metrosPorMmPitch'] || 1), dOptM = (m) => dMinM(m) * (BR['led.distancia.optimaFactor'] || 3);
const kwMed = (kw) => kw * (BR['led.consumo.medio'] || 33) / 100;   /* v12.7 · consumo medio = % del máximo (parámetros led.consumo.medio, 33 por defecto); los circuitos siguen con el máximo */
/* v12.6 · (coherencia 06-12) el idioma acompaña al salto a otra app de la familia: ?lang=<actual> en los enlaces de la barra AVHUB */
['click', 'auxclick'].forEach((ev) => document.addEventListener(ev, (e) => { const a = e.target && e.target.closest && e.target.closest('nav.fam a[href^="http"]'); if (!a) return; try { const u = new URL(a.href); u.searchParams.set('lang', idioma()); a.href = u.href; } catch (er) {} }, true));
idiomaInicial();   /* el idioma guardado de la familia SCREENS o, la primera vez, el del navegador */
const ELEC = globalThis.SC_ELEC, FICHA = globalThis.SC_FICHA, VERSION = 'SCREENS v12.21';
/* v11.79 · «sin solución» explicado, como SYSTEMS: los procesadores más cercanos y qué les falta */
function porQueSinProc(r) {
  return (ELEC.ELEC_DEVICES || []).filter((d) => !d.reproductor).map((d) => { const f = [];
    if (d.capPx && r.pix > d.capPx) f.push(`capacidad ${fmt(d.capPx / 1e6, 1)} Mpx`); if (d.maxW && r.resW > d.maxW) f.push(`ancho máximo ${fmt(d.maxW)} px`); if (d.maxH && r.resH > d.maxH) f.push(`alto máximo ${fmt(d.maxH)} px`);
    if (E.conexion === 'directo' && d.rj && r.lineas * (E.backup ? 2 : 1) > d.rj) f.push(`${d.rj} puertos RJ45`); if (E.conexion === 'fibra' && !d.opt) f.push('sin salida de fibra');
    if (E.escalador === 'con' && d.escalador === 'no') f.push('sin escalador'); if (E.escalador === 'sin' && d.escalador === 'si') f.push('lleva escalador');
    if (ELEC.cubreEnt && !d.chasis) { const c = ELEC.cubreEnt(d, ELEC.pideEnt({ ent: entLista() }, r.pix)); if (c.k === 0) f.push(trM(c.falta.join(' · '))); }   /* v11.99 · y la entrada que le falta */
    return { d, f, k: d.capPx ? r.pix / d.capPx : 1 }; }).filter((x) => x.f.length).sort((a, b) => Math.abs(1 - a.k) - Math.abs(1 - b.k)).slice(0, 4);
}
const pruebaSinProc = () => E.conexion === 'directo' ? 'Prueba con fibra, sin backup o con escalador «Igual».' : 'Prueba sin backup o con escalador «Igual».';
const trM = (txt) => globalThis.SC_TR_MOTOR(txt, idioma());
const $ = (s, r = document) => r.querySelector(s), esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const numCat = (v) => { const n = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isFinite(n) ? n : 0; };   /* v10.94 · dato numérico opcional del catálogo */
const fmt = (v, d = 0) => Number(v).toLocaleString(idioma() === 'en' ? 'en-GB' : 'es-ES', { minimumFractionDigits: d, maximumFractionDigits: d });   /* v12.6 · (B-2) en inglés, punto decimal, como la consola */
const SV = (d) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
const IC = {
  completa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  normal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',
  imprime: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8V3h10v5"/><rect x="3" y="8" width="18" height="9" rx="2"/><path d="M7 14h10v7H7z"/></svg>',
  guarda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v3h16v-3"/></svg>',
  pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/><path d="M12 11v6M9 14.5l3 3 3-3"/></svg>',
  proyecto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M8 13h8M8 16.5h5"/></svg>',   /* v10.48 · carpeta con ficha: ya no se confunde con «Pegar» */
  ojo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
  rueda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>',
  tema: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
  casa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>',
  ant: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  sig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6"/></svg>',
  audio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4.5" height="6.5" rx="1.5"/><rect x="16.5" y="14" width="4.5" height="6.5" rx="1.5"/></svg>',
  copia: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
  contenido: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.5"/><path d="M21 15l-5-5-8 9"/></svg>',
  nuevo: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12,14q-0.82,0-1.41-0.59T10,12t0.59-1.41T12,10t1.41,0.59Q14,11.18 14,12t-0.59,1.41T12,14Zm0,7q-3.47,0-6.03-2.29Q3.43,16.43 3.05,13H5.1q0.35,2.6 2.31,4.3T12,19q2.93,0 4.96-2.04Q19,14.93 19,12q0-2.93-2.04-4.96T12,5Q10.28,5 8.78,5.8T6.25,8H9v2H3V4H5V6.35q1.28-1.6 3.11-2.47T12,3q1.88,0 3.51,0.71t2.85,1.93t1.93,2.85T21,12t-0.71,3.51t-1.93,2.85t-2.85,1.93T12,21Z"/></svg>',
  gira: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="10" height="10" rx="1.5"/><path d="M8 6a9 9 0 0 1 10 10"/><path d="M21 13l-3 3-3-3"/></svg>',
  pega: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11v6M9 14l3 3 3-3"/></svg>',
  media: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01"/><path d="M14 6.5l3 1-3 1z" fill="currentColor"/></svg>',
  eInt: SV('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>'),
  eExt: SV('<path d="M2 20h20"/><path d="M5 20l5-9 3 5 2-3 4 7"/><circle cx="17.5" cy="6" r="2"/>'),
  eEsc: SV('<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12.5V20h14v-7.5"/>'),
  eFija: SV('<path d="M12 21v-7"/><path d="M8 3h8l-1 6 3 4H6l3-4z"/>'),
  eAlq: SV('<rect x="2" y="7" width="11" height="9" rx="1"/><path d="M13 10h4l4 3v3h-8z"/><circle cx="6.5" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>'),
  eSol: SV('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  eNube: SV('<path d="M12 3v1.5M5.6 5.6l1 1M3 12h1.5M18.4 5.6l-1 1"/><path d="M8.5 11a4 4 0 0 1 7-2.6"/><path d="M8 20h9a3.5 3.5 0 0 0 .5-7 5 5 0 0 0-9.6 1.3A3 3 0 0 0 8 20z"/>'),
  eMar: SV('<path d="M2 16c2 0 2-1.5 4-1.5S8 16 10 16s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/><path d="M2 20.5c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/><path d="M12 3c2 2.5 3 4 3 5.5a3 3 0 0 1-6 0C9 7 10 5.5 12 3z"/>'),
  eTra: SV('<rect x="3" y="4" width="18" height="13" rx="1.5" stroke-dasharray="3 2.2"/><path d="M8 21h8M12 17v4"/><path d="M7 13l4-5M11 14l5-6"/>'),
  ePub: SV('<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'),
  carta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',
  una: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/></svg>',
  varias: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6l6 2v9l-6 2zM22 6l-6 2v9l6 2zM8 8h8v9H8z"/></svg>',
  led: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3 12h18M9 5v14M15 5v14"/></svg>',
  proy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="9" width="9" height="7" rx="1.5"/><path d="M11 11l10-5v13l-10-5"/><circle cx="6.5" cy="12.5" r="1.5"/></svg>',
  regla: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17 17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/></svg>',
  entorno: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 4l9 7"/><path d="M6 10v9h12v-9M10 19v-5h4v5"/></svg>',
  pitch: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="6" cy="6" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18" cy="12" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="12" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
  cabinet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 9h16M4 15h16M12 3v18"/></svg>',
  sim: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="4" width="13" height="10" rx="1"/><circle cx="4.5" cy="11" r="1.7"/><path d="M4.5 13v7M2.5 20h4"/></svg>',
  cable: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h5v4a3 3 0 0 0 3 3 3 3 0 0 1 3 3v2h5"/><circle cx="4" cy="6" r="1.5"/><circle cx="20" cy="18" r="1.5"/></svg>',
  dims: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V4M4 20h16M8 8h10v8H8z"/></svg>',
  res: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="13" rx="1.5"/><path d="M8 21h8M8 9h3v3H8zM13 12h3v3h-3z"/></svg>',
  cabs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/></svg>',
  rayo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 5 13h6l-1 9 8-12h-6z"/></svg>',
  red: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="6" width="16" height="11" rx="1.5"/><path d="M8 17v3h8v-3M8 10v3M11 10v3M14 10v3M17 10v3"/></svg>',
  chip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="1.5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
  clasico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h6"/></svg>' };
/* v10.55 · icono de la simulación: el elegido (la sala inmersiva con una persona dentro, «simulation» de Material Symbols); el mismo en la portada, la consola y SIMPLE */
IC.sim = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8,17V16.43q0-1.1 1.1-1.76T12,14t2.9,0.66T16,16.43V17H8Zm2.59-4.59Q10,11.87 10,11q0-0.83 0.59-1.41T12,9t1.41,0.59T14,11t-0.59,1.41T12,13t-1.41-0.59ZM3,9.2v7.65q0.35,0.32 0.85,0.56T5,17.77V9.85Q4.45,9.73 3.94,9.56T3,9.2ZM21,9.17q-0.42,0.2-0.92,0.36T19,9.82v7.95q0.65-0.13 1.15-0.36T21,16.85V9.17ZM7,20.15Q4.13,19.8 2.56,18.98T1,17V7Q1,5.57 3.84,4.8T12,4.02T20.16,4.8T23,7V17q0,1.15-1.56,1.98T17,20.15v-12q1.28-0.2 2.26-0.49q0.99-0.29 1.41-0.56Q19.6,6.68 17,6.34T12,6T7,6.34Q4.4,6.68 3.33,7.1Q3.75,7.4 4.74,7.68T7,8.15v12ZM3,9.2v8.57q0-0.13 0-0.36t0-0.56V9.2ZM21,9.17v7.68q0,0.32 0,0.56t0,0.36V9.17Z"/></svg>';
/* iconos originales de SCREENS: sustituyen a los dibujados para BLOCKS allí donde existen */
Object.entries({"regla": "tamano", "entorno": "tipo", "pitch": "pitch", "cabinet": "cabinet", "cable": "cosido", "dims": "dimensiones", "res": "resolucion", "cabs": "cabinets", "red": "senal", "info": "info", "mic": "mic", "audio": "audio", "contenido": "contenido", "clasico": "pdf"}).forEach(([k, n]) => { IC[k] = `<span class="ic ic-${n}"></span>`; });
IC.dist = '<span class="ic ic-distancia"></span>'; IC.inst = '<span class="ic ic-instalacion"></span>'; IC.nits = '<span class="ic ic-nits"></span>';
const bt = (ic, tit, attrs = '', cls = '') => `<button type="button" class="ic-bt ${cls}" title="${esc(tit)}" aria-label="${esc(tit)}" ${attrs}>${IC[ic]}</button>`;
const tog = (on, attrs, txt, ic) => `<button type="button" class="tog" aria-pressed="${!!on}" ${attrs}>${ic ? IC[ic] : ''}${txt}</button>`;

/* ---------- estado ---------- */
const GUARDA = 'screens-blocks-1';
const DEF = { uds: 1, marco: false, w: 3, h: 2, mezcla: true, fam: '', alt: '', noCat: '', tipo: 'INDOOR', clase: 'INSTALL', pitch: 0, pitchOtros: [], dist: 0, crm: '', elev: 100, fondo: 'hormigon', cosido: 'auto', backup: true, hz: 60, bits: 8, v3d: false, hdr: false, escalador: 'con', conexion: 'directo', marca: 'ninguno', ajuste: 'dentro', giro: false, gold: false, protegido: false, nitsMin: 0, uni: 'm', resMin: '', procSel: '', dante: false, mediaSel: '', sol: '', transp: false, vista: 0, tema: 'oscuro', texto: '', proy: '', cliente: '', entradas: 1, obs: '', tipoEntrada: 'HDMI', resEntrada: '', cableM: '0', plano: 'reparto', ent: '' };
const E = Object.assign({}, DEF,
  (() => { try { return JSON.parse(localStorage.getItem(GUARDA) || '{}'); } catch (e) { return {}; } })(), { fam: '', alt: '', noCat: '' });   /* v12.16 · lo que sale de leer una petición no se arrastra al recargar */
/* v11.17 · PUENTE ENTRE MODALIDADES: al pasar de una pantalla LED a varias o a proyección (y al volver) el proyecto sigue siendo el mismo:
   medidas, elevación, distancia, entorno y uso, modelo y electrónica viajan a la otra página. Solo se aplica en el salto, nunca al recargar. */
const PUENTE = 'screens_puente', PUENTE_K = 'screens_puente_k';
/* Las medidas viajan siempre. Lo demás, solo si se ha cambiado de su valor de fábrica o ya viajó antes (las dos páginas no parten de los mismos valores:
   así un salto no cambia por su cuenta nada que no se haya tocado). */
const puenteLig = () => { try { const a = JSON.parse(localStorage.getItem(PUENTE_K) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
const PUENTE_M = { clase: 'clase', tipo: 'tipo', crm: 'crm', ajuste: 'ajuste', transp: 'transp', gold: 'gold', protegido: 'protegido', sol: 'sol', nitsMin: 'nitsMin', backup: 'backup', escalador: 'escalador', conexion: 'conexion', dante: 'dante', marca: 'marca', sel: 'procSel', selMedia: 'mediaSel', elev: 'elev', dist: 'dist' };   /* clave del puente → clave del estado de esta página */
const puenteSale = () => { try { const lig = puenteLig(), k = Object.keys(PUENTE_M).filter((x) => lig.includes(x) || E[PUENTE_M[x]] !== DEF[PUENTE_M[x]]);
  localStorage.setItem(PUENTE_K, JSON.stringify([...new Set(lig.concat(k))]));
  sessionStorage.setItem(PUENTE, JSON.stringify({ t: Date.now(), de: 'una-led', k, tam: { w: E.w, h: E.h, elev: E.elev / 100, dist: E.dist },
    led: { clase: E.clase, tipo: E.tipo, crm: E.crm, ajuste: E.ajuste === 'cerca' ? 'cercano' : E.ajuste === 'margen' ? 'margen' : 'dentro', transp: !!E.transp, gold: !!E.gold, protegido: !!E.protegido, sol: E.sol, nitsMin: E.nitsMin },
    elec: { backup: !!E.backup, escalador: E.escalador, conexion: E.conexion, dante: !!E.dante, marca: E.marca, sel: E.procSel, selMedia: E.mediaSel } })); } catch (e) {} };
(() => { try { const p = JSON.parse(sessionStorage.getItem(PUENTE) || 'null'); sessionStorage.removeItem(PUENTE); if (!p || p.de !== 'consola' || !(Date.now() - p.t < 120000)) return;
  const num = (v) => typeof v === 'number' && isFinite(v), en = (v, l) => l.includes(v), K = Array.isArray(p.k) ? p.k : [], va = (x) => K.includes(x);
  if (p.tam) { if (num(p.tam.w) && p.tam.w > 0) E.w = p.tam.w; if (num(p.tam.h) && p.tam.h > 0) E.h = p.tam.h; if (va('elev') && num(p.tam.elev) && p.tam.elev >= 0) E.elev = Math.round(p.tam.elev * 100); if (va('dist') && num(p.tam.dist) && p.tam.dist >= 0) E.dist = p.tam.dist; }
  const l = p.led || {}; if (va('clase') && en(l.clase, ['INSTALL', 'RENTAL'])) E.clase = l.clase; if (va('tipo') && en(l.tipo, ['INDOOR', 'OUTDOOR', 'ESCAPARATE'])) E.tipo = l.tipo; if (va('crm') && typeof l.crm === 'string') E.crm = l.crm; if (va('ajuste') && en(l.ajuste, ['dentro', 'cercano', 'margen'])) E.ajuste = l.ajuste === 'cercano' ? 'cerca' : l.ajuste;
  ['transp', 'gold', 'protegido'].forEach((x) => { if (va(x) && typeof l[x] === 'boolean') E[x] = l[x]; }); if (va('sol') && typeof l.sol === 'string') E.sol = l.sol; if (va('nitsMin') && num(l.nitsMin) && l.nitsMin >= 0) E.nitsMin = l.nitsMin;
  const c = p.elec || {}; if (va('backup') && typeof c.backup === 'boolean') E.backup = c.backup; if (va('escalador') && en(c.escalador, ['con', 'sin', 'indiferente'])) E.escalador = c.escalador; if (va('conexion') && en(c.conexion, ['directo', 'fibra'])) E.conexion = c.conexion; if (va('dante') && typeof c.dante === 'boolean') E.dante = c.dante;
  if (va('marca') && en(c.marca, ['ninguno', 'todos', 'novastar', 'pixelhue'])) E.marca = c.marca; if (va('sel') && typeof c.sel === 'string') E.procSel = c.sel; if (va('selMedia') && typeof c.selMedia === 'string') E.mediaSel = c.selMedia;
  localStorage.setItem(GUARDA, JSON.stringify(E)); } catch (e) {} })();
let USADO = false;   /* el resultado solo ocupa la casilla cuando ya se ha pedido o tocado algo: al abrir se ve la casilla vacía con su ejemplo */
let EDITA = false;   /* true mientras se escribe una petición: la casilla enseña el texto y no el resultado */
let CAT = [], ESTADO = 'cargando', R = null;   /* R: resultado del cálculo en curso */
const guarda = () => { try { localStorage.setItem(GUARDA, JSON.stringify(E)); } catch (e) {} };
/* v11.54 · fuente de prueba única: el vídeo de mediaservi, recortado (desde el primer cambio de imagen hasta antes del «Suscribirse») y en bucle. Para otro contenido: enlace propio o subir */
const FUENTE_ID = 'vKN4AcGz7zs', FUENTE_INI = 4, FUENTE_FIN = 33.6;
let URLP = '';
const YT = '&autoplay=1&mute=1&playsinline=1&rel=0&controls=0&disablekb=1&fs=0&modestbranding=1&iv_load_policy=3&cc_load_policy=0&showinfo=0&loop=1';
/* de un enlace cualquiera a lo que hay que pintar: imagen, vídeo o reproductor incrustado (YouTube, Vimeo u otra página) */
function deEnlace(u) {
  u = String(u || '').trim(); if (!u) return null; if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
  if (/\.(jpe?g|png|gif|webp|avif|svg)(\?|#|$)/i.test(u)) return { url: u, tipo: 'img' };
  if (/\.(mp4|webm|ogv|mov|m4v)(\?|#|$)/i.test(u)) return { url: u, tipo: 'video' };
  const li = u.match(/youtube\.com\/(?:playlist|watch)\?[^\s]*list=([A-Za-z0-9_-]+)/), vl = u.match(/[?&]v=([A-Za-z0-9_-]{11})/);
  if (li && vl) return { url: `https://www.youtube.com/embed/${vl[1]}?list=${li[1]}${YT}`, tipo: 'marco' };
  if (li) return { url: `https://www.youtube.com/embed/videoseries?list=${li[1]}${YT}`, tipo: 'marco' };
  const y = u.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?|live|shorts)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
  if (y) return { url: `https://www.youtube.com/embed/${y[1]}?playlist=${y[1]}${YT}`, tipo: 'marco' };
  const vm = u.match(/vimeo\.com\/(?:.*\/)?(\d+)/); if (vm) return { url: `https://player.vimeo.com/video/${vm[1]}?autoplay=1&muted=1&loop=1&controls=0&background=1`, tipo: 'marco' };
  return { url: u, tipo: 'marco' };
}
const fuenteMs = () => ({ url: `https://www.youtube.com/embed/${FUENTE_ID}?start=${FUENTE_INI}&enablejsapi=1&cc_lang_pref=es&hl=es&origin=${encodeURIComponent(location.origin)}${YT.replace('&loop=1', '')}`, tipo: 'marco', tramo: [FUENTE_INI, FUENTE_FIN] });
/* el bucle del tramo: el reproductor de YouTube avisa del tiempo (API por mensajes); al llegar al final del tramo, o si se para, vuelve al inicio */
const SIN_SUBS = new WeakMap();
window.addEventListener('message', (ev) => {
  if (!CONT || !CONT.tramo || !/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(ev.origin)) return;
  let d = ev.data; try { if (typeof d === 'string') d = JSON.parse(d); } catch (e) { return; }
  if (!d || !ev.source) return;
  const ord = (func, args) => { try { ev.source.postMessage(JSON.stringify({ event: 'command', func, args: args || [] }), ev.origin); } catch (e) {} };
  /* sin subtítulos: la traducción automática queda mal; se quitan en cuanto el reproductor responde y se insiste unas veces */
  const n = SIN_SUBS.get(ev.source) || 0; if (n < 6) { SIN_SUBS.set(ev.source, n + 1); ord('unloadModule', ['captions']); ord('unloadModule', ['cc']); ord('setOption', ['captions', 'track', {}]); }
  const inf = d.info || {}, tAct = typeof inf.currentTime === 'number' ? inf.currentTime : null;
  if ((tAct != null && tAct >= CONT.tramo[1]) || inf.playerState === 0) { ord('seekTo', [CONT.tramo[0], true]); ord('playVideo'); }
});
setInterval(() => { if (!CONT || !CONT.tramo) return; document.querySelectorAll('iframe[src*="' + FUENTE_ID + '"]').forEach((f) => { try { f.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), 'https://www.youtube.com'); } catch (e) {} }); }, 1000);
const sueltaCont = () => { if (CONT && /^blob:/.test(CONT.url)) URL.revokeObjectURL(CONT.url); };
let CONT = null;   /* contenido propio que se simula en la pantalla: { url, tipo: 'img' | 'video' } */
const SUELO = { hormigon: '#bfe6d8', madera: '#bcd9f2', marmol: '#f2c9d4', 'ladrillo-rojo': '#c7e8c0', 'ladrillo-oscuro': '#f3e3a8', 'ladrillo-claro': '#c9c6f0', ninguno: '#cfd3da', propio: '#cfd3da' };
/* v10.38 · además de las seis paredes: «ninguno» (sin fondo) y «propio» (una imagen subida o un enlace pegado) */
const FONDOS = ['hormigon', 'madera', 'marmol', 'ladrillo-rojo', 'ladrillo-oscuro', 'ladrillo-claro', 'ninguno', 'propio'];
const TEXV = '?v=10.71';
/* v10.38 · candado discreto del pie: abre el servidor, como el de la consola */
const ADMIN_URL = 'https://script.google.com/macros/s/AKfycbwkc12y4LODbFe-kQidnR2MbbA6cbW1WbhU3UiqmDmshx-ncAdGYrFRy8PNjm9Wg6Mx3w/exec';   /* rompe la caché del navegador cuando cambia una textura */
/* fondo propio: la imagen ya reducida (data:) o el enlace, guardado en este navegador */
const FPROP_K = 'screens-fondo-propio';
let FPROP = (() => { try { return localStorage.getItem(FPROP_K) || ''; } catch (e) { return ''; } })();
if (E.fondo === 'propio' && !FPROP) E.fondo = DEF.fondo;

/* ---------- petición escrita ---------- */
/* v10.95 · lo que la petición da en cabinets o en píxeles y no en metros: se aplica al acabar el cálculo, con el cabinet ya elegido */
let PEND = null, REINT = false;   /* v12.16 · REINT: petición escrita antes de que llegue el catálogo; se vuelve a leer cuando llega */
/* v12.16 · familia del modelo («JFIX-K», «SLIM-FIX», «JFIXII»): el código hasta la primera cifra */
const esGoldPedido = (m) => !!m && /gold/i.test(String(m.tech || '')) && /^order$/i.test(String(m.disp || '').trim());
const ampT = (r, a) => (R && R.mezcla && R.mezcla.amp ? R.mezcla.amp : r.cab * a);
const nCab = (r) => (R && R.mezcla ? R.mezcla.nG + R.mezcla.nP : r.cab);
const famKey = (m) => (String(m.crm || '').toUpperCase().match(/^[A-Z][A-Z\- ]*?(?=-?\d|$)/) || [''])[0].replace(/[- ]+$/, '');
const crmN = (m) => String(m.crm || '').toLowerCase().replace(/[^a-z0-9.]/g, '');
/* v12.21 · palabras que se editan en BRIAN (led.pal.*): lista separada por comas, sin acentos ni mayúsculas, escapada para la expresión regular; si no sirve, la de fábrica */
const palN = (x) => String(x == null ? '' : x).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
const palEsc = (x) => x.replace(/[.*+?^${}()|[\]\\\/-]/g, '\\$&').replace(/\s+/g, '\\s+');
function pal(k) {
  const def = BRIAN_TXT[k], ok = (v) => String(v == null ? '' : v).split(/[,;]/).map(palN).filter((x) => x.length >= 2 && x.length <= 30 && /^[a-z0-9 .\-]+$/.test(x) && /[a-z]/.test(x)).slice(0, 40);
  let l = ok(BR[k]); if (!l.length) l = ok(def); return l.length ? l.map(palEsc).join('|') : '(?!)';
}
function interpreta(raw, nueva) {
  let t = ' ' + String(raw || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/(\d),(\d)/g, '$1.$2') + ' '; const v = [];
  const SIT = leeSitio(t); if (SIT.sala) t = SIT.tRest;   /* v11.54 · «videowall para una sala de juntas de 7 x 4,5»: esa medida es la sala */
  /* v10.95 · el modelo por su nombre («UFIX-COB-1.2», «slim fix 2.6 50»): manda sobre todo lo demás; el más largo que coincida */
  let mod = null; PEND = null; E.fam = ''; E.alt = ''; E.noCat = '';
  CAT.slice().sort((x, y) => String(y.crm || '').length - String(x.crm || '').length).some((m) => { const tk = String(m.crm || '').toLowerCase().split(/[^a-z0-9.]+/).filter(Boolean); if (tk.join('').length < 4) return false;
    const re = new RegExp('(^|[^a-z0-9])' + tk.map((x) => x.replace(/\./g, '\\.')).join('[\\s\\-_·]*') + '(?![a-z0-9])(?!\\.\\d)'), k = t.match(re); if (!k) return false; mod = m; t = t.replace(k[0], ' '); v.push(String(m.crm)); return true; });
  /* v12.16 · la familia nombrada sin pitch («JFIX-K de alto brillo», «TRAULUX JFIX-K»): solo se proponen modelos de esa familia; y si se nombra un modelo que no existe, se dice */
  if (!mod && CAT.length) { const fams = [...new Set(CAT.map(famKey).filter((k) => k.replace(/-/g, '').length >= 4))], kn = (k) => k.replace(/-/g, '');
    fams.filter((k) => !fams.some((o) => o !== k && kn(o).startsWith(kn(k)))).sort((a, b) => b.length - a.length).some((k) => { const k2 = t.match(new RegExp('(^|[^a-z0-9])' + k.toLowerCase().split('-').join('[\\s\\-_·]*') + '(?![a-z0-9])')); if (!k2) return false; E.fam = k; const ip = t.indexOf(k2[0]) + k2[0].length, pm = t.slice(ip).match(/^[\s\-_·]*(\d{1,2}(?:[.,]\d+)?)(?![\d.,]|\s*(?:x|×|\*|por\b|by\b|per\b|m\b|mm|cm))/), pv = pm ? parseFloat(pm[1].replace(',', '.')) : 0;
    /* «JFIX K 2.9»: el número que sigue a la familia es su pitch, si la familia lo tiene */
    if (pv && CAT.some((m) => famKey(m) === k && Math.abs(m.pitch - pv) < 1e-6)) t = t.slice(0, t.indexOf(k2[0])) + ' ' + (k2[1] || '') + ' p' + pm[1].replace(',', '.') + ' ' + t.slice(ip + pm[0].length); else t = t.replace(k2[0], ' ' + (k2[1] || ''));
    v.push('familia ' + k); return true; });
    if (!E.fam) { const rs = [...new Set(fams.map((k) => k.split('-')[0].toLowerCase()).filter((x) => x.length >= 4))];
      if (rs.length) { const u = t.match(new RegExp('(?:^|[^a-z0-9])((?:' + rs.join('|') + ')[a-z]{0,2}(?:[\\s\\-_·]*(?:fix|[a-z]{1,2}))?[\\s\\-_·]*\\d+(?:\\.\\d+)?(?:[\\s\\-_·]+\\d{2,3})?)(?![a-z0-9])(?!\\s*(?:x|×|\\*|por|by|per|mm|cm|m(?![a-z])))')), un = u && u[1].replace(/[^a-z0-9.]/g, '');
        if (un && !CAT.some((m) => crmN(m).startsWith(un))) E.noCat = 'El modelo «' + u[1].trim().toUpperCase() + '» no está en el catálogo: se muestra la alternativa más parecida.'; } } }
  /* v10.95 · «8 × 8 cabinets» son columnas y filas, y «3840 × 2160 píxeles» es la resolución: ninguna de las dos son metros */
  let cabs = null, px = null;
  { const X = '\\s*(?:x|×|\\*|por|by|per)\\s*', k = t.match(new RegExp('(\\d{1,3})' + X + '(\\d{1,3})\\s*(?:cabinets?|cabs?|modulos?|moduls?|modules?|paneles|panels|plafons|tiles|losetas)(?![a-z])')) || t.match(/(\d{1,3})\s*(?:columnas?|columnes|columns?|cols?)\s*(?:x|×|\*|por|by|per|y|i|and|,)?\s*(\d{1,3})\s*(?:filas?|files|rows?)(?![a-z])/);
    if (k) { cabs = [+k[1], +k[2]]; t = t.replace(k[0], ' '); v.push(cabs[0] + ' × ' + cabs[1] + ' cabinets'); } }
  /* v10.95 · pliegos: «dimensiones del cabinet: 600 × 337,5 mm» y «resolución por cabinet: 480 × 270 píxeles» describen el cabinet, no la pantalla */
  let cabMm = null, cabPx = null, nitsPide = 0;
  { const CB = '(?:cabinets?|modulos?|moduls?|modules?|panel(?:es)?|gabinetes?)\\s*(?::|=|de|of)?\\s*', XX = '\\s*(?:x|×|\\*|por|by|per)\\s*';
    const a = t.match(new RegExp(CB + '(\\d{2,4})' + XX + '(\\d{2,4})\\s*(?:px|pix|pixeles|pixels?|puntos|punts)(?![a-z])')); if (a) { cabPx = [+a[1], +a[2]]; t = t.replace(a[0], ' '); }
    const b = t.match(new RegExp(CB + '(\\d{2,4}(?:\\.\\d+)?)\\s*(?:mm)?' + XX + '(\\d{2,4}(?:\\.\\d+)?)\\s*mm(?![a-z])')); if (b) { cabMm = [parseFloat(b[1]), parseFloat(b[2])]; t = t.replace(b[0], ' '); }
    const n = t.match(/(\d{1,2}\.\d{3}|\d{3,5})\s*(?:nits?|cd\/m2|cd\/m²)/); if (n) nitsPide = +n[1].replace('.', ''); }
  { const X = '\\s*(?:x|×|\\*|por|by|per)\\s*';
    const q = t.match(new RegExp('(\\d{3,5})' + X + '(\\d{3,5})\\s*(?:px|pix|pixeles|pixels?|puntos|punts)(?![a-z])')); if (q) { px = [+q[1], +q[2]]; t = t.replace(q[0], ' '); v.push(px[0] + ' × ' + px[1] + ' px'); } }
  const U = '(mm|cm|m|mts?|metros?|metres?|meters?)?', aM = (n, u) => { n = parseFloat(n); return u === 'mm' ? n / 1000 : u === 'cm' ? n / 100 : n; };
  /* v10.63 · también «4 metros de ancho por 2,5 de alto» */
  /* v10.95 · manda la medida que dice cuál es el ancho y cuál el alto; si no la hay, el primer «a × b» */
  const d = t.match(new RegExp('(\\d+(?:\\.\\d+)?)\\s*' + U + '\\s*(?:de\\s*|d\'\\s*)?(?:ancho|ample|amplada|wide|width)\\s*(?:x|×|\\*|por|by|per|y|i|and|,)\\s*(\\d+(?:\\.\\d+)?)\\s*' + U + '\\s*(?:de\\s*|d\'\\s*)?(?:alto|alt|altura|alcada|high|height)'))
    || t.match(new RegExp('(\\d+(?:\\.\\d+)?)\\s*' + U + '\\s*(?:x|×|\\*|por|by|per)\\s*(\\d+(?:\\.\\d+)?)\\s*' + U + '(?![a-z])'));
  let resto = t;
  if (!d && SIT.sala) { const ps = pantallaDeSala(SIT.sala, 0, BR, SIT.pub); E.w = ps.w; E.h = ps.h; E.uni = 'm'; v.push('sala ' + SIT.sala.map((x) => fmt(x, 1)).join(' × ') + ' m → pantalla de ' + fmt(ps.w, 2) + ' × ' + fmt(ps.h, 2) + ' m para que se lea desde ' + fmt(ps.lejos, 1) + ' m (supuesto)'); E.transp = false; E.sol = ''; E.resMin = ''; E.nitsMin = 0; }
  if (d) { let u = d[4] || d[2], u1 = d[2] || d[4];
    /* v10.63 · sin unidad: «3000 x 2000» son milímetros y «300 x 200», centímetros (nadie pide una pantalla de 300 m) */
    if (!u && !u1) { const mx = Math.max(parseFloat(d[1]), parseFloat(d[3])); u = u1 = mx >= 1000 ? 'mm' : mx >= 50 ? 'cm' : ''; }
    E.w = aM(d[1], u1); E.h = aM(d[3], u); resto = t.replace(d[0], ' ');
    /* v12.16 · «3,50 × 2,50 m o 4,00 × 2,50 m»: la primera medida es la que se calcula y la otra se ofrece como alternativa, con su botón */
    { let al = resto.match(new RegExp('(?:\\bo\\b|\\bu\\b|\\bor\\b|\\bo bien\\b|\\bou\\b)\\s*(\\d+(?:\\.\\d+)?)\\s*' + U + '\\s*(?:x|×|\\*|por|by|per)\\s*(\\d+(?:\\.\\d+)?)\\s*' + U + '(?![a-z])'));
      if (al && (/(?:cabinets?|cabs?|modulos?|moduls?|modules?|panel(?:es)?|gabinetes?|resolucion|resolution|resolucio|px|pixeles|pixels?)[^.;]{0,40}$/.test(resto.slice(0, al.index)) || (!(al[2] || al[4]) && (d[2] || d[4])) || ((cabs || px || cabMm || cabPx) && !/^m(?:ts?|etros?|etres?|eters?)?$/.test(al[4] || al[2] || '')))) al = null;   /* v12.16 · «500 × 500 mm o 500 × 1000 mm» del cabinet o «8 × 4 cabinets o 6 × 4» no son otra pantalla; sin unidad solo si la primera tampoco la llevaba */
      if (al) { const mx2 = Math.max(parseFloat(al[1]), parseFloat(al[3])), v2 = al[4] || al[2], v1 = al[2] || al[4], f = (x) => (x === 'mm' ? .001 : x === 'cm' ? .01 : 1), sin = !v1 && !v2, fa = sin ? (u === 'mm' || u1 === 'mm' ? .001 : u === 'cm' || u1 === 'cm' ? .01 : mx2 >= 1000 ? .001 : mx2 >= 50 ? .01 : 1) : null;
        const w2 = Math.round(parseFloat(al[1]) * (sin ? fa : f(v1)) * 10000) / 10000, h2 = Math.round(parseFloat(al[3]) * (sin ? fa : f(v2)) * 10000) / 10000;
        if (w2 > 0 && h2 > 0 && (w2 !== E.w || h2 !== E.h)) { E.alt = [w2, h2]; resto = resto.replace(al[0], ' '); v.push('alternativa ' + fmt(w2, 2) + ' × ' + fmt(h2, 2) + ' m'); } } }
    /* v10.63 · las medidas se enseñan en la unidad en la que las ha dado el cliente (3000 × 500 mm, no 3 × 0,5 m) */
    E.uni = u === 'mm' || u1 === 'mm' ? 'mm' : u === 'cm' || u1 === 'cm' ? 'cm' : 'm'; v.push(fmt(E.w * UNI[E.uni], E.uni === 'm' ? 2 : 0) + ' × ' + fmt(E.h * UNI[E.uni], E.uni === 'm' ? 2 : 0) + ' ' + E.uni); }
  /* v11.54 · solo el ancho («pantalla de 3 metros de ancho»): alto en 16:9, dicho como supuesto (antes se quedaba el alto de la petición anterior) */
  if (!d && !(SIT && SIT.sala)) { const w1 = t.match(/(\d+(?:\.\d+)?)\s*(?:m|mts|metros|metres|meters)\s*(?:de |d')?(?:ancho|amplada|ample|base|wide)/); if (w1) { E.w = parseFloat(w1[1]); E.h = Math.round(E.w * 9 / 16 * 1000) / 1000; E.uni = 'm'; v.push(fmt(E.w, 2) + ' × ' + fmt(E.h, 2) + ' m (alto en 16:9, supuesto)'); } }
  /* v10.63 · una petición nueva empieza de cero en lo que se puede pedir por escrito (no hereda «transparente», el sol ni la resolución de la anterior) */
  if (d || cabs || px || mod) { E.transp = false; E.sol = ''; E.resMin = ''; E.nitsMin = 0;
    /* v11.34 · y tampoco hereda exterior ni alquiler: si el texto ha cambiado y ya no los nombra, vuelve a interior y fija (con el mismo texto, lo elegido con los botones se respeta) */
    if (nueva) { E.tipo = DEF.tipo; E.clase = DEF.clase; E.backup = DEF.backup; E.escalador = DEF.escalador; E.conexion = DEF.conexion; E.marca = DEF.marca; } }   /* v12.21 · tampoco hereda la electrónica mínima, el backup ni el mediaserver de la petición anterior */
  /* v11.34 · «no hace falta que sea de exterior», «no exterior», «not outdoor»: un exterior negado es interior; «dentro de…» también */
  const tu = t.replace(/(?:\bno\b|\bnot\b|n't|\bsin\b|\bsense\b|\bwithout\b|\btampoco\b|\bni\b)[^.,;:!?\n]{0,45}?(?:exterior|outdoor|outside|intemperie|aire libre|aire lliure|fachada|facana|facade|\bcalle\b|carrer|street|terraza|terrassa)/g, ' interior ');
  if (/escaparate|vitrina|shop ?window|storefront|aparador/.test(t)) { E.tipo = 'ESCAPARATE'; v.push('escaparate'); }
  else if (/exterior|outdoor|outside|intemperie|aire libre|aire lliure|fachada|facana|facade|\bcalle\b|carrer|street|terraza|terrassa/.test(tu)) { E.tipo = 'OUTDOOR'; v.push('exterior'); }
  else if (/interior|indoor|inside|\bdentro\b|\bdins\b|\bsala\b|salon|oficina|office|\bstand\b|showroom/.test(tu)) { E.tipo = 'INDOOR'; v.push('interior'); }
  /* v12.16 · la familia nombrada manda sobre el entorno que no se ha dicho (JFIX-K solo existe en exterior) */
  if (E.fam && !v.some((x) => x === 'exterior' || x === 'interior' || x === 'escaparate')) { const ts = [...new Set(CAT.filter((m) => famKey(m) === E.fam).map((m) => m.tipo))];
    if (ts.length === 1 && ts[0] !== E.tipo) { E.tipo = ts[0]; v.push((ts[0] === 'OUTDOOR' ? 'exterior' : ts[0] === 'ESCAPARATE' ? 'escaparate' : 'interior') + ' (deducido por ' + E.fam + ')'); } }
  if (/alquiler|lloguer|rental|\brent\b|evento|event|esdeveniment|\bgira\b|\btour\b|concierto|concert|feria|fira|escenario|escenari|\bstage\b|temporal/.test(t)) { E.clase = 'RENTAL'; v.push('alquiler'); }
  else if (/instalacion|instal.lacio|instalar|\bfij[oa]\b|\bfix[ae]?\b|fixed|permanent|install/.test(t)) { E.clase = 'INSTALL'; v.push('fija'); }
  const PW = pal('led.pal.pitch'), NUMP = '(\\d{1,2}(?:\\.\\d+)?)', NOUN = '(?!\\s*(?:pantall|monitor|screen|display|cabinet|equip))';
  const p = resto.match(new RegExp('\\b(?:' + PW + ')\\s*(?:de\\s*|d\'\\s*|:\\s*)?' + NUMP + NOUN + '|\\bp\\s?' + NUMP + '\\b|' + NUMP + '\\s*(?:mm\\s*)?(?:de\\s*)?(?:pitch|paso)(?![a-z])')) || (() => { const m = resto.match(/(?:^|[^\d.])(\d{1,2}(?:\.\d+)?)\s?p(?![a-z0-9])/); return m && (/\./.test(m[1]) || parseFloat(m[1]) <= 20) ? [0, m[1]] : null; })();
  if (p) { E.pitch = parseFloat(p[1] || p[2] || p[3]); E.crm = '';
    /* v10.63 · varios pitch («P2.0 y P1.8»): valen todos y se elige entre ellos con las mismas reglas (encaje, disponibilidad…) */
    E.pitchOtros = [...resto.matchAll(new RegExp('\\bp\\s?' + NUMP + '\\b|\\b(?:' + PW + ')\\s*(?:de\\s*|d\'\\s*|:\\s*)?' + NUMP + NOUN, 'g'))].map((x) => parseFloat(x[1] || x[2])).filter((x) => x > 0 && x <= 20 && x !== E.pitch);
    v.push('pitch ' + [E.pitch].concat(E.pitchOtros).join(' / ')); } else if (d || v.length) { E.pitch = 0; E.pitchOtros = []; E.crm = ''; }
  /* v12.14 · el pitch pedido manda sobre el entorno que no se ha dicho: si no existe en el entorno por defecto (P8 solo hay en exterior), se deduce el entorno
     que sí lo tiene y se avisa, en lugar de cambiar de pitch en silencio («pedido P8» → «cercano 3,9») */
  if (E.pitch && CAT.length && !mod && !v.some((x) => x === 'exterior' || x === 'interior' || x === 'escaparate')) {
    const tol = (BR['led.pitch.tolerancia'] || 0.2) + 1e-9, ped = [E.pitch].concat(E.pitchOtros || []), claseDicha = v.includes('alquiler') || v.includes('fija');
    const con = (f) => CAT.some((m) => ped.some((q) => Math.abs(m.pitch - q) <= tol) && f(m));
    if (!con((m) => m.tipo === E.tipo && (claseDicha ? m.class === E.clase : true)) && !con((m) => m.tipo === E.tipo && m.class === E.clase)) {
      const alt = ['OUTDOOR', 'ESCAPARATE', 'INDOOR'].filter((x) => x !== E.tipo).find((x) => con((m) => m.tipo === x));
      if (alt) { E.tipo = alt; v.push((alt === 'OUTDOOR' ? 'exterior' : alt === 'ESCAPARATE' ? 'escaparate' : 'interior') + ' (deducido por el pitch pedido)');
        if (!claseDicha && !con((m) => m.tipo === alt && m.class === E.clase)) { const c2 = ['INSTALL', 'RENTAL'].find((c) => con((m) => m.tipo === alt && m.class === c)); if (c2) E.clase = c2; } } } }
  const ds = resto.match(/(?:\ba|\bat|desde|des de|from|hasta|fins a|distancia(?: de)?|distance(?: of)?|visto a|vist a|seen at)\s*(?:unos\s*|uns\s*|about\s*)?(\d+(?:\.\d+)?)\s*(m|mts?|metros?|metres?|meters?)(?![a-z])(?!\s*(?:de\s*|d'\s*)?(?:altura|alto|alcada|alt\b|height|high|del suelo|del terra|from the floor))/);
  if (ds) { E.dist = parseFloat(ds[1]); v.push('a ' + fmt(E.dist, 1) + ' m'); } else if (SIT.pub) { E.dist = SIT.pub; v.push('a ' + fmt(E.dist, 1) + ' m'); } else if (d || SIT.sala) E.dist = 0;
  { const rm = /\b(4k|uhd|2160p)\b/.test(t) ? '4K' : /\b(fhd|full ?hd|1080p)\b/.test(t) ? 'FHD' : /\b(hd|720p)\b/.test(t) ? 'HD' : '';
    if (rm) { E.resMin = rm; v.push(rm); } }
  if (/transparen|\bholo|t.?glass/.test(t)) { E.transp = true; v.push('transparente'); }
  if (/soldadura (?:de )?oro|contactos (?:de )?oro|\bgold\b|tropicali[sz]ad|cerca del mar/.test(t)) { E.gold = true; v.push('soldadura de oro'); } else if (d) E.gold = false;   /* una petición nueva con medidas no hereda «soldadura de oro» de la anterior; */ /* v12.16 · «soldadura de oro» = cabinets GOLD del catálogo */
  if (/sol directo|sol directe|pleno sol|ple sol|direct sun/.test(t)) E.sol = 'directo'; else if (/sol indirecto|sol indirecte|sombra|ombra|indirect sun|shade/.test(t)) E.sol = 'indirecto';
  else if (SIT.sol) E.sol = SIT.sol;   /* v11.54 · «le da el sol por la tarde» */
  if (/(sin|sense|without|no) (backup|redundanc)/.test(t)) E.backup = false; else if (/backup|redundan/.test(t)) E.backup = true;
  if (/fibra|fiber|fibre/.test(t)) E.conexion = 'fibra';
  /* v12.21 · cantidad, marco y electrónica mínima en texto libre (ES/CA/EN): «tres monitors», «3 pantallas», «amb marc», «la mínima electrònica per entrar un HDMI» */
  { const NU = { un: 1, una: 1, uno: 1, one: 1, dos: 2, dues: 2, two: 2, tres: 3, three: 3, cuatro: 4, quatre: 4, four: 4, cinco: 5, cinc: 5, five: 5, seis: 6, sis: 6, six: 6 };
    const NQ = '\\d{1,2}|un|una|uno|dos|dues|tres|cuatro|quatre|cinco|cinc|seis|sis|one|two|three|four|five|six', qm = t.match(new RegExp('(?:^|\\s)(' + NQ + ')\\s+(?:x\\s*)?(?:' + pal('led.pal.cantidad') + ')(?![a-z])'));
    E.uds = qm ? Math.min(99, Math.max(1, NU[qm[1]] || parseInt(qm[1], 10) || 1)) : 1; if (E.uds > 1) v.push(E.uds + ' pantallas');
    E.marco = new RegExp('(?<!\\b(?:sin|sense|without|no)\\s)\\b(?:' + pal('led.pal.marco') + ')\\b|\\bamb\\s+(?:un\\s+|el\\s+)?marc\\b').test(t); if (E.marco) v.push('con marco');
    if (new RegExp('(?<![a-z])(?:' + pal('led.pal.minima') + ')(?![a-z])').test(t)) { E.escalador = 'sin'; if (!/\bbackup|redundan/.test(t)) E.backup = false; E.conexion = 'directo'; v.push('electrónica mínima'); }
    if (new RegExp('(?<![a-z])(?:' + pal('led.pal.fuente') + ')(?![a-z])').test(t) && !/mediaserver|media server|servidor de|content server/.test(t)) { E.marca = 'ninguno'; v.push('fuente BrightSign'); } }
  /* v11.83 · la petición entiende las entradas de vídeo, como SYSTEMS: «2 HDMI 2.0», «NDI», «12G-SDI», «DP 1.4»… y las pone en ENTRADAS */
  { const PAT = [['hdmi21', /hdmi\s*2\.1/], ['hdmi20', /hdmi\s*2(?:\.0)?\b(?!\.1)/], ['hdmi14', /hdmi\s*1\.4/], ['hdmi13', /hdmi\s*1\.3/], ['dp14', /(?:dp|displayport)\s*1\.4/], ['dp12', /(?:dp|displayport)\s*1\.2/], ['dp11', /(?:dp|displayport)\s*1\.1/],
      ['sdi12g', /12\s*g[ -]?sdi/], ['sdi6g', /6\s*g[ -]?sdi/], ['sdi3g', /3\s*g[ -]?sdi|\bhd[ -]?sdi/], ['ndi', /\bndi\b/], ['st2110', /st\s*2110/], ['dvi', /\bdvi\b/], ['vga', /\bvga\b/], ['hdbt4k', /hdbaset\s*4k/], ['hdbt2k', /hdbaset/], ['usb', /\busb\b/]];
    const NUM = { una: 1, un: 1, uno: 1, one: 1, dos: 2, two: 2, tres: 3, three: 3, cuatro: 4, quatre: 4, four: 4 }; let resto = t; const L = [];
    PAT.forEach(([id, rx]) => { const g = new RegExp('(?:(\\d{1,2}|una|un|uno|one|dos|two|tres|three|cuatro|quatre|four)\\s*(?:x\\s*|entradas?\\s*(?:de\\s*)?|inputs?\\s*|fuentes?\\s*(?:de\\s*)?)?)?' + rx.source); const m = resto.match(g);
      if (m) { const k = m[1] ? (NUM[m[1]] || parseInt(m[1], 10)) : 1; L.push([id, Math.min(16, Math.max(1, k))]); resto = resto.replace(m[0], ' '); } });
    if (!L.length && /\bhdmi\b/.test(t)) { const m = t.match(/(\d{1,2})\s*(?:x\s*)?(?:entradas?\s*)?hdmi/); L.push(['hdmi20', m ? Math.min(16, +m[1]) : 1]); }
    if (L.length && L.reduce((a, x) => a + x[1], 0) <= 16) { E.ent = L.map((x) => x.join(':')).join(','); syncEnt(); v.push(entTxt()); }
    else if (nueva && E.ent) { E.ent = ''; E.entradas = 1; E.tipoEntrada = DEF.tipoEntrada; E.resEntrada = DEF.resEntrada; } }   /* petición nueva sin entradas: vuelven las de por defecto */
  if (/(sin|sense|without|no) (mediaserver|media server|servidor)/.test(t)) E.marca = 'ninguno'; else if (/mediaserver|media server|servidor de|content server/.test(t)) E.marca = 'todos';
  /* v10.95 · con el modelo nombrado, el entorno y el uso son los suyos y no se elige otro por pitch, brillo ni disponibilidad */
  if (!mod && (cabMm || cabPx)) { const cerca = (x, y) => Math.abs(+x - +y) <= 1; let L = CAT.filter((m) => (!cabMm || (cerca(m.cabAncho, cabMm[0]) && cerca(m.cabAlto, cabMm[1]))) && (!cabPx || (+m.cabPixAncho === cabPx[0] && +m.cabPixAlto === cabPx[1])));
    const afina = (f) => { const x = L.filter(f); if (x.length) L = x; }; if (E.pitch) afina((m) => Math.abs(m.pitch - E.pitch) < .06); if (/\bcob\b/.test(t)) afina((m) => /cob/i.test(String(m.tech || '') + ' ' + String(m.crm || ''))); afina((m) => m.tipo === E.tipo); afina((m) => m.class === E.clase);
    if (L.length) { mod = L[0]; v.push(String(mod.crm)); } }
  /* v12.16 · un modelo nombrado que no es del entorno pedido («exterior» + SLIM-FIX, que es de interior) no se sustituye en silencio: se dice y se queda el entorno pedido */
  { const td = v.includes('exterior') ? 'OUTDOOR' : v.includes('interior') ? 'INDOOR' : v.includes('escaparate') ? 'ESCAPARATE' : '', TN = { OUTDOOR: 'exterior', INDOOR: 'interior', ESCAPARATE: 'escaparate' };
    if (mod && td && td !== mod.tipo) { E.noCat = 'El modelo ' + mod.crm + ' es de ' + TN[mod.tipo] + ' y has pedido ' + TN[td] + ': no se ofrece. Se muestran los de ' + TN[td] + '.'; const ix = v.indexOf(String(mod.crm)); if (ix >= 0) v.splice(ix, 1); mod = null; } }
  if (mod) { E.crm = mod.crm; E.crmPet = ''; E.tipo = mod.tipo; E.clase = mod.class; E.transp = esTransp(mod); E.pitch = 0; E.pitchOtros = []; E.sol = ''; E.nitsMin = 0; E.resMin = ''; if (E.gold && !/gold/i.test(String(mod.tech || ''))) E.gold = false; }
  if (cabs || px || mod || nitsPide || cabMm || cabPx) PEND = { cabs, px, med: !!d || !(cabs || px), crm: mod ? mod.crm : '', nits: nitsPide, pitch: p ? parseFloat(p[1] || p[2] || p[3]) : 0, cabMm, cabPx };
  return v;
}
/* v10.95 · tras el cálculo: sin medidas en metros, la pantalla sale de los cabinets pedidos (o de los píxeles); con medidas, se comprueba que cuadran */
function aplicaPend() { const P = PEND; PEND = null; if (!P || !R || !R.m || !R.r) return; const m = R.m;
  if (!P.med) { if (P.cabs) { E.w = P.cabs[0] * m.cabAncho / 1000 + .0004; E.h = P.cabs[1] * m.cabAlto / 1000 + .0004; } else { E.w = Math.ceil(P.px[0] / m.cabPixAncho) * m.cabAncho / 1000 + .0004; E.h = Math.ceil(P.px[1] / m.cabPixAlto) * m.cabAlto / 1000 + .0004; } E.crm = m.crm; E.crmPet = m.crm; if (E.uni === 'm' && (m.cabAncho % 100 || m.cabAlto % 100)) E.uni = 'mm'; todo(); }
  if (!R || !R.r) return; const r = R.r, av = [];
  if (P.cabs && (r.cols !== P.cabs[0] || r.rows !== P.cabs[1])) av.push('salen ' + r.cols + ' × ' + r.rows + ' cabinets (pedías ' + P.cabs[0] + ' × ' + P.cabs[1] + ')');
  if (P.px && (r.resW !== P.px[0] || r.resH !== P.px[1])) av.push('la resolución es ' + r.resW + ' × ' + r.resH + ' px (pedías ' + P.px[0] + ' × ' + P.px[1] + ')');
  if (P.nits && +R.m.nits < P.nits) av.push('este cabinet da ' + R.m.nits + ' nits (pedías ' + P.nits + ')');
  if (P.pitch && Math.abs(R.m.pitch - P.pitch) >= BR['led.pitch.aviso']) av.push('el pitch es ' + fmt(R.m.pitch, 2) + ' mm (pedías ' + fmt(P.pitch, 2) + ')');
  if (!P.crm && (P.cabMm || P.cabPx)) av.push('no hay en el catálogo un cabinet de ' + (P.cabMm ? P.cabMm.join(' × ') + ' mm' : P.cabPx.join(' × ') + ' px'));
  if (P.crm && R.m.crm !== P.crm) av.push('el modelo ' + P.crm + ' no está disponible para lo pedido');
  if (av.length) tostada('Ojo: ' + av.join('; ') + '.', 8000); }

/* ---------- cálculo ---------- */
/* brillo que hace falta según el sol: a pleno sol, 5000 nits o más; con sol indirecto o sombra, de 2500 a 5000 */
let SOL_DIRECTO = 5000, SOL_INDIRECTO = 2500;
const distDef = () => (E.tipo === 'OUTDOOR' ? BR['led.distancia.exterior'] : BR['led.distancia.interior']);   /* v10.48 · distancia de visionado por defecto */
const famN = (m) => String(m.family || '').toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, ''), esHolo = (m) => famN(m).includes('holo'), esTransp = (m) => esHolo(m) || famN(m) === 'tglass' || /GLASS/i.test(String(m.crm || ''));
let HOLO_DRIVER = 75;   /* mm de caja de drivers de cada cabinet HOLO: no lleva píxeles */
const RESMIN = { HD: [1280, 720], FHD: [1920, 1080], '4K': [3840, 2160] };
const MIN_NITS = { OUTDOOR: 5000, ESCAPARATE: 2500, INDOOR: 0 };
/* v11.49 · parámetros: brillo por entorno y sol, caja de drivers HOLO, encaje, tolerancias de pitch y formato 16:9, líneas de alimentación y píxeles por puerto */
function aplicaBrian() { fijaParamsLed(BR); SOL_DIRECTO = BR['led.nits.solDirecto']; SOL_INDIRECTO = BR['led.nits.solIndirecto']; MIN_NITS.OUTDOOR = BR['led.nits.exterior']; MIN_NITS.ESCAPARATE = BR['led.nits.escaparate'];
  HOLO_DRIVER = BR['led.holo.cajaDriversMm']; ENCAJE = BR['led.encaje']; if (ELEC && ELEC.fijaParams) ELEC.fijaParams(BR); }
/* v10.63 · ELECCIÓN DEL CABINET, en este orden:
   1) que encaje con la medida pedida: cada lado a menos de un 15 % de lo pedido (si ninguno encaja, el que menos se aparta);
   2) que esté disponible (lo que llega en uno o dos meses ya va marcado como disponibilidad en el catálogo);
   3) el pitch: el pedido o el más cercano (con varios pedidos, cualquiera de ellos), el que llega a la resolución mínima, el más grande que se ve
      bien desde la distancia dicha o, si no se ha dicho ni pitch ni distancia, el más grande que haya disponible;
   4) a igualdad: formato 16:9 si lo pedido está cerca de 16:9 («por poca diferencia»), el que menos se aparta de la medida y el orden del catálogo
      (prioridad del panel y familia de la casa). */
let ENCAJE = .15;
aplicaBrian();
function eligeCabinet(lista, pitches) {
  const W = E.w, H = E.h, cerca = (p) => pitches.reduce((b, x) => (Math.abs(x - p) < Math.abs(b - p) ? x : b), pitches[0]);
  const ped = [E.pitch].concat(E.pitchOtros || []).map(Number).filter((x) => x > 0);
  let vale = pitches, origen = 'stock', grande = true;
  if (ped.length) { vale = pitches.filter((x) => ped.some((p) => Math.abs(x - p) <= BR['led.pitch.tolerancia'] + 1e-9)); if (!vale.length) vale = [...new Set(ped.map(cerca))];   /* v10.63 · a ±0,2 mm cuentan como el pedido: decide el encaje y la disponibilidad */ origen = vale.some((x) => ped.some((p) => Math.abs(x - p) <= BR['led.pitch.tolerancia'] + 1e-9)) ? 'pedido' : 'cercano'; grande = false; }   /* «P4» es el 3,9; «P2», el 1,9 */
  else if (E.resMin && RESMIN[E.resMin]) { const [tw, th] = RESMIN[E.resMin], ok = pitches.filter((x) => lista.some((m) => m.pitch === x && (() => { const q = calcularLed({ ancho: W, alto: H }, m, E.ajuste); return q.resW >= tw && q.resH >= th; })()));
    vale = ok.length ? ok : [pitches[0]]; origen = ok.length ? 'resolucion' : 'sinres'; }
  else if (E.dist) { const c = pitches.filter((x) => x * BR['led.distancia.metrosPorMmPitch'] <= E.dist + 1e-9); vale = c.length ? c : [pitches[0]]; origen = 'distancia'; }
  const c169 = Math.abs(W / H - 16 / 9) / (16 / 9) < BR['led.formato169.cerca'];
  const cand = lista.map((m, i) => ({ m, i })).filter((x) => vale.includes(x.m.pitch)).map((x) => { const q = calcularLed({ ancho: W, alto: H }, x.m, E.ajuste), ew = Math.abs(q.ancho - W) / W, eh = Math.abs(q.alto - H) / H;
    return { ...x, e: ew + eh, cabe: !q.noCabe, ok: ew <= ENCAJE + 1e-9 && eh <= ENCAJE + 1e-9, f169: Math.abs(q.ancho / q.alto - 16 / 9) < BR['led.formato169.exacto'], st: enStock(x.m) }; });
  cand.sort((a, b) => (b.cabe - a.cabe) || (b.ok - a.ok) ||   /* v11.66 · primero los modelos de los que cabe al menos un cabinet */
    (b.st - a.st) || (grande && Math.abs(b.m.pitch - a.m.pitch) > BR['led.pitch.tolerancia'] + 1e-9 ? b.m.pitch - a.m.pitch : 0) || (c169 ? b.f169 - a.f169 : 0) || (a.e - b.e) || (a.i - b.i));
  return { m: (cand[0] || { m: lista[0] }).m, origen };
}
const bitsEf = () => (E.hdr || +E.bits === 10 ? 10 : 8);   /* v11.99 · HDR va siempre a 10 bit */
function calcula() {
  /* v11.99 · la carga por puerto también con 3D (× elec.factor3D de los parámetros: dos imágenes por cuadro) y HDR (va siempre a 10 bit) */
  fijaCarga(+E.hz || 60, bitsEf(), BR['elec.factor10bit'], E.v3d ? BR['elec.factor3D'] : 1);   /* v11.84 · carga por puerto con los Hz y el color elegidos */
  syncEnt(); R = null; if (!CAT.length) return;
  /* v11.53 · entradas validadas: medida finita, mayor que 0 y por debajo del máximo de los parámetros (led.medida.maxM); nunca se calcula a ciegas */
  { const w = Number(E.w), h = Number(E.h), mx = BR['led.medida.maxM'] || 200;
    if (!isFinite(w) || !isFinite(h) || w <= 0 || h <= 0) { R = { vacio: true, error: 'Medida no válida: escribe un ancho y un alto mayores que 0.' }; return; }
    if (w > mx || h > mx) { R = { vacio: true, error: 'Medida fuera de rango: como mucho ' + mx + ' m por lado. Para más, divide el proyecto en varias pantallas.' }; return; } }
  let lista = CAT.filter((m) => m.tipo === E.tipo && m.class === E.clase), relajado = '';
  if (!lista.length) { lista = CAT.filter((m) => m.tipo === E.tipo); relajado = 'No hay modelos de ' + (E.clase === 'RENTAL' ? 'alquiler' : 'instalación fija') + ' para este entorno: se muestran todos.'; }
  /* v12.16 · familia nombrada: solo sus modelos; si no hay de esa familia para este entorno y uso, se dice y no se oculta */
  if (E.fam) { const f = lista.filter((m) => famKey(m) === E.fam), g = CAT.filter((m) => m.tipo === E.tipo && famKey(m) === E.fam);
    if (f.length) lista = f; else if (g.length) { lista = g; relajado += (relajado ? ' ' : '') + E.fam + ' no existe de ' + (E.clase === 'RENTAL' ? 'alquiler' : 'instalación fija') + ': se propone el de ' + (E.clase === 'RENTAL' ? 'instalación fija' : 'alquiler') + '.'; } else relajado += (relajado ? ' ' : '') + 'No hay modelos ' + E.fam + ' para este entorno: se muestran los demás.'; }
  if (E.noCat) relajado += (relajado ? ' ' : '') + E.noCat;
  /* v10.67 · install que se puede resolver con rental: si se pide instalación fija y ningún cabinet fijo de este
     entorno da lo pedido (transparente, GOLD) pero uno de alquiler sí, se propone el de alquiler, avisándolo: muchas gamas se dejan instaladas */
  if (E.clase === 'INSTALL' && (E.transp || E.gold)) { const pide = (m) => (!E.transp || esTransp(m)) && (!E.gold || /gold/i.test(String(m.tech || '')));
    if (!lista.some(pide)) { const rent = CAT.filter((m) => m.tipo === E.tipo && m.class === 'RENTAL' && pide(m)); if (rent.length) { lista = rent; relajado = 'Se propone un cabinet de alquiler: cumple lo pedido y muchas gamas de alquiler se pueden dejar instaladas.'; } } }
  /* LED transparente: las familias HOLO y T·Glass solo se proponen con el botón TRANSPARENTE; sin él quedan fuera para que una petición normal no acabe en una malla */
  { const tr = lista.filter(esTransp); if (E.transp) { if (tr.length) lista = tr; else relajado += (relajado ? ' ' : '') + 'No hay LED transparente (HOLO o T·Glass) para este entorno: se muestran los normales.'; } else if (tr.length < lista.length) lista = lista.filter((m) => !esTransp(m)); }
  /* entorno marino o tropical: solo cabinets con contactos de oro (tecnología GOLD), como en la clásica */
  if (E.gold) { const g = lista.filter((m) => /gold/i.test(String(m.tech || ''))); if (g.length) lista = g; else relajado += (relajado ? ' ' : '') + (E.fam ? 'No hay cabinets tropicalizados (GOLD) de la familia ' + E.fam + ': se muestran los normales.' : 'No hay cabinets tropicalizados (GOLD) para este entorno: se muestran los normales.'); }
  const nitsLista = [...new Set(CAT.filter((m) => m.tipo === E.tipo && m.nits > 0).map((m) => +m.nits))].sort((a, b) => a - b);
  const conSol = E.tipo !== 'INDOOR' ? E.sol : '', base = conSol === 'directo' ? SOL_DIRECTO : conSol === 'indirecto' ? SOL_INDIRECTO : (MIN_NITS[E.tipo] || 0), nits = Math.max(base, +E.nitsMin || 0), tope = conSol === 'indirecto' && nits < SOL_DIRECTO ? SOL_DIRECTO : Infinity;
  { const enRango = lista.filter((m) => m.nits >= nits && m.nits < tope), conNits = lista.filter((m) => m.nits >= nits);
    if (enRango.length) lista = enRango; else if (conNits.length) { lista = conNits; if (conSol === 'indirecto') relajado += (relajado ? ' ' : '') + 'No hay cabinets entre ' + SOL_INDIRECTO + ' y ' + SOL_DIRECTO + ' nits: se muestran los de más brillo.'; }
    else if (nits > 0) relajado += (relajado ? ' ' : '') + 'Ningún cabinet de este entorno llega a ' + nits + ' nits: se muestran los que hay.'; }
  lista = ordenar(lista); if (!lista.length) { R = { vacio: true }; return; }
  /* al alcance del público: en interior fijo pasan delante los LED protegidos (UfixAvant HOB y UfixCOB), sin saltarse la disponibilidad */
  if (E.protegido && E.tipo === 'INDOOR') { const fam = (m) => String(m.family || '').toLowerCase().replace(/[^a-z0-9]/g, ''), tec = (m) => String(m.tech || '').toUpperCase().trim(), prot = (m) => (tec(m) === 'HOB' && fam(m) === 'ufixavant') || (tec(m) === 'COB' && fam(m) === 'ufixcob');
    lista = lista.map((m, i) => [m, i]).sort((a, b) => ((enStock(a[0]) ? 0 : 2) + (prot(a[0]) ? 0 : 1)) - ((enStock(b[0]) ? 0 : 2) + (prot(b[0]) ? 0 : 1)) || a[1] - b[1]).map((x) => x[0]); }
  const pitches = [...new Set(lista.map((m) => m.pitch))].sort((a, b) => a - b);
  let pitch, origen, mEl = null;
  if (E.crm && lista.some((m) => m.crm === E.crm)) { mEl = lista.find((m) => m.crm === E.crm); pitch = mEl.pitch; origen = E.pitch ? 'pedido' : E.crmPet && E.crmPet === E.crm ? 'peticion' : 'elegido'; }   /* v12.6 · (B-1) el modelo que fija una petición en píxeles o cabinets no es «a mano» */
  else { const x = eligeCabinet(lista, pitches); mEl = x.m; pitch = mEl.pitch; origen = x.origen; }
  const delPitch = lista.filter((m) => m.pitch === pitch), m0 = mEl || delPitch[0], giraPosible = +m0.cabAncho !== +m0.cabAlto,
    /* cabinet girado 90°: se intercambian su ancho y su alto, en milímetros y en píxeles */
    m = E.giro && giraPosible && !esHolo(m0) ? { ...m0, cabAncho: m0.cabAlto, cabAlto: m0.cabAncho, cabPixAncho: m0.cabPixAlto, cabPixAlto: m0.cabPixAncho, girado: true } : m0;
  /* v10.69 · rental como alternativa: con un cabinet fijo que cumple, el fijo sigue siendo el principal; el de alquiler
     solo se ofrece, con aviso, si está disponible y el fijo no. Tiene que dar lo mismo: entorno, transparente, GOLD, brillo, pitch y medida */
  let alt = '', altCorto = '';
  if (E.clase === 'INSTALL' && m0.class === 'INSTALL' && !enStock(m0) && !(E.protegido && E.tipo === 'INDOOR')) {
    const c = CAT.filter((x) => x.tipo === E.tipo && x.class === 'RENTAL' && enStock(x) && esTransp(x) === esTransp(m0) && (!E.gold || /gold/i.test(String(x.tech || ''))) && x.nits >= nits && x.nits < tope && Math.abs(x.pitch - pitch) <= BR['led.pitch.tolerancia'] + 1e-9)
      .map((x) => { const q = calcularLed({ ancho: E.w, alto: E.h }, x, E.ajuste), ew = Math.abs(q.ancho - E.w) / E.w, eh = Math.abs(q.alto - E.h) / E.h; return { x, e: ew + eh, ok: ew <= ENCAJE + 1e-9 && eh <= ENCAJE + 1e-9 }; }).filter((k) => k.ok).sort((a, b) => a.e - b.e)[0];
    if (c && esInterno()) { alt = 'En stock, de alquiler: ' + c.x.crm + ' (el fijo propuesto va bajo pedido; se puede dejar instalado).'; altCorto = 'Alquiler en stock: ' + c.x.crm; }
  }
  let r = calcularLed({ ancho: E.w, alto: E.h }, m, E.ajuste), holo = null; const pixCab = m.cabPixAncho * m.cabPixAlto;
  /* HOLO (malla semitransparente colgada), igual que en la clásica: una fila o dos contrapuestas (la de arriba con su caja de drivers arriba y la de abajo con la suya abajo),
     alturas a elegir entre los cabinets HOLO del mismo ancho, anchos que pueden combinar el cabinet ancho y el estrecho, y píxeles solo en la malla (el alto menos la caja de drivers) */
  if (esHolo(m)) {
    const W = E.w * 1000, Hm = E.h * 1000, fam = CAT.filter(esHolo), alturas = [...new Set(fam.filter((x) => +x.cabAncho === +m.cabAncho).map((x) => +x.cabAlto))].sort((a, b) => a - b), hL = alturas.length ? alturas : [+m.cabAlto];
    const combos = hL.map((h) => ({ top: h, bot: 0, total: h })); hL.forEach((a, i) => hL.slice(i).forEach((b) => combos.push({ top: a, bot: b, total: a + b })));
    const alt = combos.reduce((b, c) => (Math.abs(c.total - Hm) < Math.abs(b.total - Hm) ? c : b), combos[0]);
    /* combinación de anchos: hermanos del mismo pitch y alto con otro ancho (por ejemplo 750 + 250 mm), dentro de un ±15 % de la medida */
    let comb = null; { const her = fam.filter((x) => +x.cabAlto === +m.cabAlto && +x.pitch === +m.pitch), an = [...new Set(her.map((x) => +x.cabAncho))].sort((a, b) => b - a);
      if (an.length >= 2) { const mA = her.find((x) => +x.cabAncho === an[0]), mE = her.find((x) => +x.cabAncho === an[1]), tope = Math.ceil(W / an[1]) + 1; let mejor = null, dif = Infinity;
        for (let g = 0; g <= tope; g++) for (let e = 0; e <= tope; e++) { if (!g && !e) continue; const tot = g * an[0] + e * an[1], d = Math.abs(tot - W); if (tot >= W * (1 - BR['led.holo.margenAncho']) && tot <= W * (1 + BR['led.holo.margenAncho']) && (d < dif || (d === dif && mejor && g + e < mejor.cA + mejor.cE))) { dif = d; mejor = { mA, mE, cA: g, cE: e, total: tot }; } }
        if (mejor && mejor.cA > 0 && mejor.cE > 0) comb = mejor; } }
    const porFila = comb ? comb.cA + comb.cE : Math.max(1, Math.round(W / m.cabAncho)), anchoMm = comb ? comb.total : porFila * m.cabAncho, filas = alt.bot ? 2 : 1, altoMm = alt.top + alt.bot;
    const suma = (k) => (comb ? comb.cA * (+comb.mA[k] || 0) + comb.cE * (+comb.mE[k] || 0) : porFila * (+m[k] || 0)) * filas;
    const ppm = m.cabAlto - HOLO_DRIVER > 0 ? m.cabPixAlto / (m.cabAlto - HOLO_DRIVER) : 0, resW = comb ? comb.cA * comb.mA.cabPixAncho + comb.cE * comb.mE.cabPixAncho : porFila * m.cabPixAncho, resH = Math.round((alt.top - HOLO_DRIVER) * ppm) + (alt.bot ? Math.round((alt.bot - HOLO_DRIVER) * ppm) : 0);
    r = { cols: porFila, rows: filas, cab: porFila * filas, ancho: anchoMm / 1000, alto: altoMm / 1000, resW, resH, pix: resW * resH, lineas: 1, peso: suma('cabKg'), kw: suma('wMax') / 1000, amp: suma('cabAmp'), salidas4k: salidasFuente(resW, resH), sobra: { w: E.w - anchoMm / 1000, h: E.h - altoMm / 1000 } };
    holo = { top: alt.top, bot: alt.bot, comb, anchos: comb ? Array(comb.cA).fill(+comb.mA.cabAncho).concat(Array(comb.cE).fill(+comb.mE.cabAncho)) : Array(porFila).fill(+m.cabAncho), alturas: hL };
  }
  /* cosido de la señal, igual que el configurador clásico (planCosido): columnas o filas ENTERAS por puerto; automático elige lo que menos líneas pide (a igualdad, vertical) */
  const cabPuerto = Math.max(1, Math.floor(PX_PUERTO / pixCab)), colsPP = Math.floor(cabPuerto / r.rows), filasPP = Math.floor(cabPuerto / r.cols);
  const opV = colsPP >= 1 ? Math.ceil(r.cols / colsPP) : 0, opH = filasPP >= 1 ? Math.ceil(r.rows / filasPP) : 0;
  let cosido = E.cosido === 'vertical' && opV ? 'vertical' : E.cosido === 'horizontal' && opH ? 'horizontal' : opV && opH ? (opH < opV ? 'horizontal' : 'vertical') : opV ? 'vertical' : opH ? 'horizontal' : 'serpentina';
  const cosidoNo = E.cosido !== 'auto' && E.cosido !== cosido;
  r.lineas = cosido === 'vertical' ? opV : cosido === 'horizontal' ? opH : Math.ceil(r.cab / cabPuerto);
  /* orden en que el cable recorre los cabinets de cada puerto (f = 0 es la fila de abajo) */
  const rutas = Array.from({ length: r.lineas }, () => []);
  if (cosido === 'vertical') for (let c = 0; c < r.cols; c++) { const j = c % colsPP; for (let q = 0; q < r.rows; q++) rutas[Math.floor(c / colsPP)].push([c, j % 2 ? r.rows - 1 - q : q]); }
  else if (cosido === 'horizontal') for (let f = 0; f < r.rows; f++) { const j = f % filasPP; for (let q = 0; q < r.cols; q++) rutas[Math.floor(f / filasPP)].push([j % 2 ? r.cols - 1 - q : q, f]); }
  else for (let f = 0, n = 0; f < r.rows; f++) for (let q = 0; q < r.cols; q++, n++) rutas[Math.floor(n / cabPuerto)].push([f % 2 ? r.cols - 1 - q : q, f]);
  const dePuerto = {}; rutas.forEach((ru, i) => ru.forEach(([c, f]) => { dePuerto[c + '_' + f] = i; }));
  /* v11.99 · (bloque 2) filtro por entrada (las tarjetas de ENTRADAS, cada fuente con la imagen entera), escalera por píxeles, Taurus pequeño y accesorios: motor común */
  const pixCarga = Math.round(r.pix * (+E.hz || 60) / 60 / (bitsEf() === 10 ? (BR['elec.factor10bit'] || 0.75) : 1) / (E.v3d ? (BR['elec.factor3D'] || 0.5) : 1));   /* píxeles equivalentes a 60 Hz y 8 bit, como SYSTEMS */
  const procs0 = ELEC.calcularElectronicas({ lines: r.lineas, totalPix: pixCarga, porSup: null, resW: r.resW, resH: r.resH }, { backup: E.backup, escalador: E.escalador, conexion: E.conexion, entradas: Math.max(1, +E.entradas || 1), tipoEntrada: E.tipoEntrada === 'MIXTO' ? '' : E.tipoEntrada, resEntrada: E.resEntrada, ent: entLista(), pxEntrada: Math.round(r.pix * (+E.hz || 60) / 60 * (E.v3d ? 2 : 1)), tbPequeno: !holo }, []);
  /* v11.84 · a 10 bit, fuera los equipos que solo trabajan a 8 bit (parámetros elec.bitMax.<MODELO>, como SYSTEMS) */
  const nzB = (x) => String(x.id || x.modelo || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), procs = bitsEf() === 10 ? procs0.filter((x) => !(BR['elec.bitMax.' + nzB(x)] > 0 && BR['elec.bitMax.' + nzB(x)] < 10)) : procs0;
  const medias = E.marca === 'ninguno' ? [] : ELEC.calcularMediaservers({ totalPix: Math.max(1, r.salidas4k) * ELEC.ELEC_PX_4K, resW: r.resW, resH: r.resH }, { marca: E.marca, dante: !!E.dante, entradas: Math.max(1, +E.entradas || 1) });
  const vert = cosido === 'vertical', puerto = (c, f) => dePuerto[c + '_' + f] || 0;
  const FP = BR['led.linea.factorPotencia'] > 0 && BR['led.linea.factorPotencia'] <= 1 ? BR['led.linea.factorPotencia'] : 1, USO = BR['led.linea.usoMaximo'] > 0 && BR['led.linea.usoMaximo'] <= 1 ? BR['led.linea.usoMaximo'] : 1;
  /* v11.53 · corriente: el dato de amperios del fabricante si lo trae; si no, W / (V · FP) con el factor de potencia de los parámetros. Cada línea se carga hasta el USO de su protección */
  const ampOrigen = holo && r.amp ? 'catalogo' : Number(m.cabAmp) > 0 ? 'catalogo' : +m.wMax > 0 ? 'calculo' : '';
  const ampCab = holo && r.amp ? r.amp / r.cab : Number(m.cabAmp) || (m.wMax ? m.wMax / (BR['led.linea.tension'] * FP) : 0), cascCat = Math.floor(numCat(m.cascada || m0.cascada)), cabLinea0 = ampCab > 0 ? Math.max(1, Math.floor(BR['led.linea.amperios'] * USO / ampCab)) : r.cab, cabLinea = cascCat > 0 ? Math.min(cabLinea0, cascCat) : cabLinea0;
  /* v10.94 · máximo de cabinets en cascada por circuito: el dato del catálogo si lo trae (cascada) y, si no, los que caben en una línea de 16 A */
  /* reparto eléctrico en líneas de 16 A con el mismo criterio de cosido que la señal: columnas o filas enteras por línea */
  const colsPL = Math.floor(cabLinea / r.rows), filasPL = Math.floor(cabLinea / r.cols), eV = colsPL >= 1 ? Math.ceil(r.cols / colsPL) : 0, eH = filasPL >= 1 ? Math.ceil(r.rows / filasPL) : 0;
  const cosE = E.cosido === 'vertical' && eV ? 'vertical' : E.cosido === 'horizontal' && eH ? 'horizontal' : eV && eH ? (eH < eV ? 'horizontal' : 'vertical') : eV ? 'vertical' : eH ? 'horizontal' : 'serpentina';
  const sinConsumo = !(ampCab > 0), nLinC = cosE === 'vertical' ? eV : cosE === 'horizontal' ? eH : Math.ceil(r.cab / cabLinea), nLin = sinConsumo ? 0 : nLinC, rutasE = Array.from({ length: nLinC }, () => []);
  if (cosE === 'vertical') for (let c = 0; c < r.cols; c++) { const j = c % colsPL; for (let q = 0; q < r.rows; q++) rutasE[Math.floor(c / colsPL)].push([c, j % 2 ? r.rows - 1 - q : q]); }
  else if (cosE === 'horizontal') for (let f = 0; f < r.rows; f++) { const j = f % filasPL; for (let q = 0; q < r.cols; q++) rutasE[Math.floor(f / filasPL)].push([j % 2 ? r.cols - 1 - q : q, f]); }
  else for (let f = 0, n = 0; f < r.rows; f++) for (let q = 0; q < r.cols; q++, n++) rutasE[Math.floor(n / cabLinea)].push([f % 2 ? r.cols - 1 - q : q, f]);
  const deLinea = {}; rutasE.forEach((ru, i) => ru.forEach(([c, f]) => { deLinea[c + '_' + f] = i; }));
  const linea = (c, f) => deLinea[c + '_' + f] || 0;
  /* v12.16 · cabinets de distinto tamaño: con un cabinet de 50 × 50 y su hermano de 50 × 100 (mismo pitch, familia, tecnología y uso), las filas de dos módulos se cubren con piezas de 100 y solo lo que sobra con las de 50:
     menos piezas y menos montaje para la misma pantalla. Solo cambia la lista de material y el recuento; el cosido, el dibujo y la electrónica siguen contando módulos de 50 × 50 */
  let mezcla = null, mezclaPosible = false;
  if (!holo && !m.girado && m.tipo !== 'INDOOR' && r.rows >= 2 && +m.cabAncho > 0 && +m.cabAlto > 0) { const gr = CAT.find((x) => x.crm !== m.crm && x.tipo === m.tipo && x.class === m.class && String(x.tech || '') === String(m.tech || '') && famKey(x) === famKey(m) && Math.abs(x.pitch - m.pitch) < 1e-6 && +x.cabAncho === +m.cabAncho && +x.cabAlto === 2 * +m.cabAlto && +x.cabPixAncho === +m.cabPixAncho && +x.cabPixAlto === 2 * +m.cabPixAlto);
    if (gr) { mezclaPosible = true; const nG = Math.floor(r.rows / 2) * r.cols, nP = (r.rows % 2) * r.cols; if (E.mezcla !== false && nG > 0) mezcla = { gr, nG, nP, pe: m, antes: r.cab };
      /* peso, consumo y corriente reales de cada cabinet (el de 100 no pesa ni gasta exactamente el doble) */
      if (mezcla) { const g = (k) => nG * (+String(gr[k]).replace(',', '.') || 0) + nP * (+String(m[k]).replace(',', '.') || 0), t = (k) => +String(gr[k]).replace(',', '.') > 0 && +String(m[k]).replace(',', '.') > 0; if (t('cabKg')) r.peso = g('cabKg'); if (t('wMax')) r.kw = g('wMax') / 1000; mezcla.amp = t('cabAmp') ? g('cabAmp') : 0; } } }
  R = { mezcla, mezclaPosible, pixCarga, m, r, lista, pitches, pitch, origen, delPitch, relajado, alt, altCorto, procs, porque: procs.length ? [] : porQueSinProc(r), proc: procs.find((x) => x.modelo === E.procSel) || procs[0] || null, nitsLista, formato: formatoLed(r).std || formatoLed(r).dec, formatoDec: formatoLed(r).dec, nivel: nivelRes(r.resW, r.resH), medias, media: medias.find((x) => x.modelo === E.mediaSel) || medias[0] || null, puerto, linea, nLin, ampCab, vert, nits, giraPosible: giraPosible && !holo, holo, cosido, cosidoNo, rutas, cabPuerto, rutasE, cosE, cabLinea, cascCat,
    diag: Math.hypot(r.ancho, r.alto), lineasTxt: lineasCosido(r.cols, r.rows, pixCab), sinConsumo, ampOrigen, FP, USO, btu: r.kw * 1000 * (BR['led.calor.btuPorW'] || 3.412) };
  R.avisos = avisosLed(R);
}
/* v11.53 · AVISOS DEL CÁLCULO, en el modelo (no en el dibujo): lo que no se ha podido hacer o lo que falta, siempre dicho. Nunca «Sin avisos» con datos ausentes */
function fases() {
  if (!R || !(R.ampCab > 0) || !(R.nLin >= (BR['led.trifasica.desdeLineas'] || 3)) || !R.rutasE) return '';
  const a = [0, 0, 0]; R.rutasE.forEach((ru, i) => { a[i % 3] += (ru ? ru.length : 0) * R.ampCab; });
  return a.map((x) => fmt(x, 1)).join('/') + '\u00a0A';
}
/* v11.62 · alternativas: un pitch mayor que sigue nítido a la distancia del público y la misma pantalla en 16:9 */
function altP() {
  const kq = BR['led.distancia.metrosPorMmPitch'] || 1, d = +E.dist || 0; if (!(d > 0) || !R || !R.pitches) return '';
  const p2 = R.pitches.filter((p) => p > R.pitch && p * kq <= d + 1e-9).pop(); if (!p2) return '';
  return `<li><span>Alternativa:</span> <span data-crudo>P${String(p2).replace('.', ',')}</span> <span>también es nítida a esa distancia, con menos píxeles (suele salir más económica).</span></li>`;
}
function alt169() {
  const { r } = R; if (!r || !(r.rows > 0) || !(r.cols > 0) || R.formato === '16:9' || r.ancho / r.alto < 1.2 || r.ancho / r.alto > 2.6) return '';   /* solo si la pantalla ya se parece a un 16:9 */
  const cH = r.alto / r.rows, f = Math.max(1, Math.round(r.ancho * 9 / 16 / cH)), h = f * cH; if (f === r.rows || Math.abs(r.ancho / h - 16 / 9) > 0.06) return '';
  return `<li><span>En 16:9:</span> <span data-crudo>${r.cols} × ${f} = ${fmt(r.ancho, 2)} × ${fmt(h, 2)} m</span></li>`;
}
/* v11.64 · personalizar la simulación sin ventana: bajo ELEVACIÓN, al mismo ancho, CONTENIDO (carta · vídeo de prueba · propio) y PARED
   (cemento · madera · mármol · ladrillos · propia); con ladrillos, círculos con sus variantes de color. Nada de esto sale en la captura (solo se copia el SVG) */
/* iconos (Material Symbols, 24 px): círculo con flecha (altura) y cuadrado con flecha (cabinets); apuntan a la derecha y se giran */
const IC_CIRC = 'M12.68,12L9.6,15.08L11,16.5L15.5,12L11,7.5L9.6,8.92L12.68,12ZM12,22q-2.07,0-3.9-0.79q-1.82-0.79-3.17-2.14Q3.58,17.73 2.79,15.9T2,12Q2,9.92 2.79,8.1Q3.58,6.27 4.93,4.93Q6.28,3.57 8.1,2.79Q9.93,2 12,2t3.9,0.79t3.17,2.14q1.35,1.35 2.14,3.17Q22,9.92 22,12t-0.79,3.9t-2.14,3.17q-1.35,1.35-3.17,2.14T12,22Zm0-2q3.35,0 5.68-2.32T20,12T17.68,6.32T12,4T6.33,6.32T4,12t2.33,5.68T12,20Zm0-8Z';
const IC_CUAD = 'M9.5,16.5l7-4.5l-7-4.5v9ZM5,21q-0.83,0-1.41-0.59T3,19V5Q3,4.17 3.59,3.59T5,3H19q0.83,0 1.41,0.59T21,5V19q0,0.82-0.59,1.41T19,21H5Zm0-2H19V5H5V19ZM5,5V19V5Z';
const LADR = ['ladrillo-rojo', 'ladrillo-oscuro', 'ladrillo-claro'];
/* v11.65 · iconos técnicos: subir archivo (bandeja con flecha) y flechas de subir y bajar la pantalla (flecha con su cota) */
const ICSUBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3.5"/><path d="m7.5 8 4.5-4.5L16.5 8"/><path d="M4 13.5v4.5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4.5"/></svg>';
const ICSUBE_P = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14"/><path d="M12 20V8"/><path d="m7 13 5-5 5 5"/></svg>';
const ICBAJA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 20h14"/><path d="M12 4v12"/><path d="m7 11 5 5 5-5"/></svg>';
function simCustom() {
  const ck = !CONT ? 'carta' : !URLP && CONT.url && CONT.url.includes(FUENTE_ID) ? 'video' : 'propio', lad = LADR.includes(E.fondo), lv = lad ? E.fondo : LADR[0];
  const b = (attr, on, tit, estilo, cuerpo, cls = '') => `<button type="button" class="${cls}" ${attr} aria-pressed="${on}" aria-label="${tit}" title="${tit}"${estilo ? ` style="${estilo}"` : ''}>${cuerpo || ''}</button>`;
  const cont = b('data-cnt="carta"', ck === 'carta', 'Carta de ajuste', 'background-image:url(../assets/sim/carta-mini.jpg)')
    + b('data-cnt="video"', ck === 'video', 'Vídeo de prueba de mediaservi.com, en bucle', `background-image:linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url(https://i.ytimg.com/vi/${FUENTE_ID}/mqdefault.jpg)`, '<span class="sc-t">VÍDEO</span>')
    + b('data-cnt="propio"', ck === 'propio', 'Tu contenido: sube un vídeo o una foto, o pega un enlace', '', ICSUBE, 'fo-ico');
  const pared = ['hormigon', 'madera', 'marmol'].map((f) => b(`data-fondo="${f}"`, E.fondo === f, { hormigon: 'Cemento', madera: 'Madera', marmol: 'Mármol' }[f], `background-image:url(../assets/sim/${f}-mini.jpg${TEXV})`)).join('')
    + (lad ? `<span class="lad3" role="group" aria-label="Color de los ladrillos">${LADR.map((f) => b(`data-fondo="${f}"`, E.fondo === f, { 'ladrillo-rojo': 'Ladrillo rojo', 'ladrillo-oscuro': 'Ladrillo oscuro', 'ladrillo-claro': 'Ladrillo claro' }[f], `background-image:url(../assets/sim/${f}-mini.jpg${TEXV})`)).join('')}</span>`
      : b(`data-fondo="${lv}"`, lad, 'Ladrillos', `background-image:url(../assets/sim/${lv}-mini.jpg${TEXV})`))
    + b('data-fondo="propio"', E.fondo === 'propio', 'Pared propia: sube una foto o pega un enlace', FPROP ? `background-image:url(&quot;${esc(FPROP)}&quot;)` : '', FPROP ? '' : ICSUBE, 'fo-ico');
  return `<div class="simcu"><div class="g" role="group" aria-label="Contenido de la pantalla">${cont}</div><div class="g" role="group" aria-label="Pared">${pared}</div></div>`;
}
/* v11.66 · (bloque 0, error 3) lo que sobra o falta, con su signo en cada eje: «sobran 50 cm de ancho · se pasa 31 cm de alto» (sobran = queda hueco libre; se pasa = la pantalla es más grande que el hueco) */
const sobraTxt = (r) => { const p = [['w', 'ancho'], ['h', 'alto']].filter(([k]) => Math.abs(r.sobra[k]) > .01).map(([k, n]) => (r.sobra[k] >= 0 ? 'sobran ' : 'se pasa ') + fmt(Math.abs(r.sobra[k]) * 100) + ' cm de ' + n); return p.length ? p.join(' · ') : 'medida exacta'; };
/* v11.66 · la etiqueta de formato solo cuando el lienzo ES ese estándar, por ancho y por alto (±3 %, parámetros led.formato.tolerancia):
   3840×2112 ya no es «FHD» ni 2048×1024 «HD READY»; si no coincide con ninguno, se enseña la proporción */
const NIVELES = [[7680, 4320, '8K', 'ULTRA HD'], [3840, 2160, '4K', 'ULTRA HD'], [2560, 1440, 'QHD', 'QUAD HD'], [1920, 1080, 'FHD', 'FULL HD'], [1280, 720, 'HD', 'HD READY']];
/* v11.71 · ENTRADAS como tarjetas de conector: 20 tipos con su forma, color por generación (1080p · 4K30 · 4K60 · 8K · IP), contador y su resolución máxima.
   E.ent = «id:n,id:n». El motor de electrónica entiende HDMI, DP y SDI: el resto entra con su conversor o su tarjeta y se avisa. */
/* v11.99 · los datos de los conectores viven en un solo archivo común con SYSTEMS: comun/conectores.js (globalThis.SC_CONN) */
const { GEN, CONN, CONN_ID, CONN_SVG } = globalThis.SC_CONN;
const entDef = (tipo, res) => (tipo === 'DP' ? (res === '4K' ? 'dp12' : 'dp11') : tipo === 'SDI' ? (res === '4K' ? 'sdi12g' : 'sdi3g') : res === '4K' ? 'hdmi20' : res === 'FHD' || res === 'HD' ? 'hdmi13' : 'hdmi20');
function entLista() {
  const L = String(E.ent || '').split(',').map((x) => x.split(':')).filter((x) => CONN_ID[x[0]] && +x[1] > 0).map((x) => [x[0], Math.min(16, Math.round(+x[1]))]);
  return L.length ? L : [[entDef(E.tipoEntrada, E.resEntrada), Math.max(1, +E.entradas || 1)]];
}
/* lo que entiende el motor: número de entradas, familia (HDMI, DP, SDI o varias) y resolución (4K si alguna llega a 4K) */
function syncEnt() {
  if (!E.ent) return; const L = entLista(), fam = [...new Set(L.map(([id]) => ({ DP: 'DP', SDI: 'SDI' })[CONN_ID[id][2]] || 'HDMI'))];
  E.entradas = Math.min(16, L.reduce((a, x) => a + x[1], 0)); E.tipoEntrada = fam.length > 1 ? 'MIXTO' : fam[0]; E.resEntrada = L.some(([id]) => CONN_ID[id][3] !== 'k1') ? '4K' : 'FHD';
}
const entTxt = () => entLista().map(([id, n]) => n + '× ' + CONN_ID[id][1]).join(' · ');
function entAvisos(p) {
  const F = new Set(entLista().map(([id]) => CONN_ID[id][2])), G = new Set(entLista().map(([id]) => CONN_ID[id][3])), A = [];
  if (F.has('ANA')) A.push('VGA y CVBS son señales analógicas: hace falta un conversor a HDMI por cada fuente.');
  if (F.has('IP')) A.push('NDI, RJ45 IP y ST 2110 llegan por red: hace falta un decodificador o un procesador con tarjeta de entrada IP.');
  if (F.has('FIB')) A.push('Fibra: un conversor de fibra en cada extremo (300 m en multimodo, 10 km en monomodo).');
  if (F.has('USB')) A.push('USB: el contenido se reproduce desde un reproductor con controladora o un procesador con puerto USB.');
  if (G.has('k8') && p && !/MX6000|MX2000|\bH\d|H SERIES|H-SERIES/i.test(p.modelo || '')) A.push('HDMI 2.1 y DP 1.4 (8K) necesitan un procesador con su tarjeta de entrada: serie H o MX.');
  /* v11.99 · (bloque 2) filtro por entrada: el equipo elegido sin la entrada justa (adaptador, menos entradas o sin datos) se avisa; el Taurus pequeño y los accesorios van en su ficha y en el material */
  const L3 = (es, en, ca) => ({ en, ca }[idioma()] || es);
  if (p && p.ent != null && p.ent < 2 && (p.entFalta || []).length) { const f = trM(p.entFalta.join(' · ')); A.push(L3(`Entradas de ${p.modelo}: ${f}. Compruébalo en la ficha.`, `Inputs of ${p.modelo}: ${f}. Check the datasheet.`, `Entrades de ${p.modelo}: ${f}. Comprova-ho a la fitxa.`)); }
  return A;
}
function entCtl() {
  const L = entLista(), usados = new Set(L.map((x) => x[0]));
  const card = ([id, n]) => { const c = CONN_ID[id], g = GEN[c[3]]; return `<div class="cn" style="--g:${g[1]}" title="${c[1]} · máx. ${c[5]}"><svg viewBox="0 0 40 25" aria-hidden="true">${CONN_SVG[c[4]]}</svg><b>${c[1]}</b><span class="cn-g">${g[0]}</span><div class="cn-n"><button type="button" data-cn="${id}" data-d="-1" aria-label="Una entrada ${c[1]} menos">−</button><i>${n}</i><button type="button" data-cn="${id}" data-d="1" aria-label="Una entrada ${c[1]} más">+</button></div></div>`; };
  const grupos = [['HDMI', ['hdmi13', 'hdmi14', 'hdmi20', 'hdmi21', 'dvi', 'hdbt2k', 'hdbt4k']], ['DisplayPort', ['dp11', 'dp12', 'dp14']], ['SDI', ['sdi3g', 'sdi6g', 'sdi12g']], ['IP', ['ndi', 'rj45', 'st2110', 'fibra']], ['Otras', ['vga', 'cvbs', 'usb']]];
  const add = `<label class="cn cn-mas" title="Añadir una entrada"><span aria-hidden="true">+</span><select data-cnadd aria-label="Añadir una entrada"><option value="">+ Añadir entrada…</option>${grupos.map(([gn, ids]) => `<optgroup label="${gn}">${ids.filter((i) => !usados.has(i)).map((i) => `<option value="${i}">${CONN_ID[i][1]} · ${GEN[CONN_ID[i][3]][0]}</option>`).join('')}</optgroup>`).join('')}</select></label>`;
  return `<div class="rot cn-rot">Entradas</div><div class="cns" role="group" aria-label="Entradas">${L.map(card).join('')}${add}</div>`;
}
function cambiaEnt(id, d) {
  const L = entLista(), i = L.findIndex((x) => x[0] === id);
  if (i < 0) { if (d > 0) L.push([id, 1]); } else { L[i][1] += d; if (L[i][1] <= 0) { if (L.length > 1) L.splice(i, 1); else L[i][1] = 1; } }
  const tot = L.reduce((a, x) => a + x[1], 0); if (tot > 16) return; E.ent = L.map((x) => x.join(':')).join(','); syncEnt();
}
/* v11.70 · formato de la pantalla: primero el estándar (16:9, 4:3…) si lo es por píxeles o por medida (±0,5 %), siempre acompañado del decimal (1,78:1) */
const FORMATOS_STD = [[16, 9], [4, 3], [21, 9], [32, 9], [16, 10], [1, 1], [9, 16], [3, 4], [10, 16]];
function formatoLed(r) {
  const mcd = (a, b) => (b ? mcd(b, a % b) : a), red = (a, b) => { a = Math.round(a); b = Math.round(b); const q = mcd(a, b) || 1; return a / q <= 32 && b / q <= 32 ? a / q + ':' + b / q : ''; };
  const k = r.resW > 0 && r.resH > 0 ? r.resW / r.resH : r.ancho / r.alto, dec = fmt(k, 2) + ':1';
  let std = (r.resW > 0 && r.resH > 0 && red(r.resW, r.resH)) || red(r.ancho * 1000, r.alto * 1000);
  const f = FORMATOS_STD.find(([a, b]) => Math.abs(k - a / b) / (a / b) < 0.005); if (f) std = f[0] + ':' + f[1];
  if (std === '1:1' && Math.abs(k - 1) > 1e-9) std = '';
  return { std, dec, txt: std ? std + ' (' + dec + ')' : dec };
}
function nivelRes(w, h) { const t = BR['led.formato.tolerancia'] ?? 0.03, n = NIVELES.find(([a, b]) => Math.abs(w - a) <= a * t && Math.abs(h - b) <= b * t); return n ? [n[2], n[3]] : ['', '']; }
function avisosLed(R) {
  const { m, r } = R, A = [], av = (t) => A.push(['av', t]), pc = (x) => fmt(Math.abs(x) * 100) + ' %', mm = (x) => fmt(x, 2) + ' m';
  if (R.mezcla) A.push(['av', 'Cabinets combinados: ' + R.mezcla.nG + ' × ' + R.mezcla.gr.crm + (R.mezcla.nP ? ' + ' + R.mezcla.nP + ' × ' + m.crm : '') + ' = ' + (R.mezcla.nG + R.mezcla.nP) + ' piezas en lugar de ' + R.mezcla.antes + ' de ' + m.cabAncho / 10 + ' × ' + m.cabAlto / 10 + ' cm (la lista de material usa estas; el cosido y el dibujo cuentan módulos de ' + m.cabAncho / 10 + ' × ' + m.cabAlto / 10 + ').']);
  if (esGoldPedido(m)) A.push(['av', 'Bajo pedido de fábrica, consultar plazo.', 'gold']);
  if (E.alt && E.alt.length === 2 && !r.noCabe) { const q = calcularLed({ ancho: E.alt[0], alto: E.alt[1] }, m, E.ajuste); A.push(['av', 'Otra medida pedida: ' + mm(E.alt[0]) + ' × ' + mm(E.alt[1]) + ' → con este cabinet salen ' + q.cols + ' × ' + q.rows + ' cabinets = ' + mm(q.ancho) + ' × ' + mm(q.alto) + ' · ' + q.resW + '×' + q.resH + ' px.', 'alt', ['medAlt', E.alt.join(',')]]); }   /* v12.16 */
  /* medida: cada lado a más de led.encaje.aviso (10 %) de lo pedido; con «Que quepa», lo que se pasa por el redondeo (hasta led.encaje.pasarseMax, 5 %) también se dice */
  const W = +E.w, H = +E.h, dw = (r.ancho - W) / W, dh = (r.alto - H) / H, lim = BR['led.encaje.aviso'] || 0.1;
  if (Math.abs(dw) > lim || Math.abs(dh) > lim) {
    av('La pantalla no se ajusta a la medida pedida: ' + mm(W) + ' × ' + mm(H) + ' → ' + mm(r.ancho) + ' × ' + mm(r.alto) + ' (' + (dw < 0 ? '−' : '+') + pc(dw) + ' / ' + (dh < 0 ? '−' : '+') + pc(dh) + ').');
    if (R.holo && H > r.alto + 0.01) av('El HOLO admite como mucho ' + (BR['led.holo.filasMax'] || 2) + ' filas (' + mm(Math.max(...R.holo.alturas) * (BR['led.holo.filasMax'] || 2) / 1000) + ' de alto).');
    else if (E.ajuste !== 'cerca' && !r.noCabe) { const q = calcularLed({ ancho: W, alto: H }, m, 'cerca'); if (Math.abs(q.ancho - W) / W < Math.max(Math.abs(dw), 1e-9) || Math.abs(q.alto - H) / H < Math.max(Math.abs(dh), 1e-9)) A.push(['av', 'Con «Lo más cercano»: ' + q.cols + ' × ' + q.rows + ' cabinets = ' + mm(q.ancho) + ' × ' + mm(q.alto) + '.', '', ['ajuste', 'cerca']]); }   /* v12.15 · el cuarto valor es la acción de un toque: «Aplicar» */ }
  else if (E.ajuste === 'margen' && (dw > 1e-6 || dh > 1e-6)) av('Margen de «Hasta +' + pc(BR['led.encaje.pasarseMax'] ?? 0.05) + '»: la pantalla se pasa ' + pc(Math.max(dw, dh)) + ' de la medida pedida (' + mm(r.ancho) + ' × ' + mm(r.alto) + '). Comprueba que hay sitio.');
  /* v11.66 · (bloque 0, error 1) si en la medida no cabe ni un cabinet de este modelo, se avisa y se proponen los que sí caben */
  if (r.noCabe && !R.holo) { const caben = (R.lista || []).filter((x) => x.cabAncho / 1000 <= W + 0.005 && x.cabAlto / 1000 <= H + 0.005).slice(0, 3).map((x) => x.crm);
    A.push(['mal', 'En ' + mm(W) + ' × ' + mm(H) + ' no cabe ni un cabinet de ' + m.crm + ' (' + mm(m.cabAncho / 1000) + ' × ' + mm(m.cabAlto / 1000) + '): sale uno entero, más grande que el hueco.']);
    av(caben.length ? 'Modelos que sí caben en ese hueco: ' + caben.join(', ') + '.' : 'Ningún cabinet de este entorno cabe en ese hueco: revisa la medida.'); }
  /* pitch frente a la distancia de visionado (regla de los parámetros: led.distancia.metrosPorMmPitch) */
  { const d = +E.dist || 0, k = BR['led.distancia.metrosPorMmPitch'] || 1; if (d > 0 && R.pitch * k > d + 1e-9) { const fino = R.lista.some((x) => x.pitch * k <= d + 1e-9);
    av('P' + String(R.pitch).replace('.', ',') + ' se ve bien desde ' + fmt(R.pitch * k, 1) + ' m y el público está a ' + fmt(d, 1) + ' m: se distinguirá el píxel.');
    av(fino ? 'Hay pitch más fino en este entorno: bájalo en Resolución.' : 'No hay pitch más fino en el catálogo para este entorno.'); } }
  /* datos que faltan en el catálogo: se dice qué no se ha podido calcular */
  const falta = (t) => A.push(['av', t, 'dato']);
  if (R.sinConsumo) falta('Falta el consumo de ' + m.crm + ' en el catálogo: no se calculan la corriente ni los circuitos de 16 A.');
  if (!(+m.cabKg > 0)) falta('Falta el peso de ' + m.crm + ' en el catálogo: no se da el peso total ni la carga para la estructura.');
  if (!String(m.card || '').trim()) falta('Falta la receiving card de ' + m.crm + ' en el catálogo: compruébala en la ficha antes de ofertar la electrónica.');
  return A;
}

/* ---------- dibujos de las mini pantallas ---------- */
const FIG = (() => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('style', 'position:absolute;width:0;height:0;visibility:hidden'); s.innerHTML = `<path d="${HUMAN_PATH}"/>`; document.body.appendChild(s); let b = { x: 0, y: 0, width: 6400, height: 12800 }; try { const q = s.firstChild.getBBox(); if (q.height > 0) b = q; } catch (e) {} s.remove(); return b; })();
/* persona de 1,75 m: «cx» es el centro, «suelo» la línea de los pies y «k» los píxeles por metro */
const figura = (cx, suelo, k, relleno) => { const e = 1.75 * k / FIG.height; return `<g transform="translate(${cx - (FIG.x + FIG.width / 2) * e},${suelo + FIG.y * e}) scale(${e},${-e})" ${relleno}><path d="${HUMAN_PATH}"/></g>`; };
const COLS = ['#19b5b0', '#c264c8', '#62b85a', '#4b4bc8', '#c2c040', '#e0803a', '#3a9be0', '#d0507a', '#8a8f9a', '#40c090'];
/* medida real de lo que abarca cada textura de pared (ancho × alto en metros): así los ladrillos, las lamas y las losas salen a la misma escala que la pantalla y la persona, se vea la simulación al tamaño que se vea */
/* v10.38 · la madera es un friso de tablas de 15 cm (2,40 × 3,00 m por pieza): las lamas finas de antes se veían como palillos a esta escala */
const PARED = { hormigon: [3.6, 2.39, 1], madera: [2.4, 3.0], marmol: [2.4, 2.4], 'ladrillo-rojo': [1, .64], 'ladrillo-oscuro': [1, .912], 'ladrillo-claro': [1, .64] };
/* «prop» es ancho / alto del hueco donde se va a ver: el dibujo se hace con esa proporción para llenarlo */
function svgSim(prop, anchoPx, o) {
  const PRINCIPAL = !prop && !(o && o.pdf);   /* v11.68 · la simulación de la pantalla (no la vista en grande ni el PDF) */
  const LIMPIA = !!(o && o.limpia);   /* v10.50 · SIMPLE: sin los cuadros de datos ni el rótulo de abajo (los datos van en su RESULTADO) */
  const CAJAS = !LIMPIA || !!(o && o.cajas);   /* v10.63 · el cuadro de resumen (resolución, cabinets, distancia de visionado) sale también en SIMPLE */
  /* v10.43 · las líneas de los cabinets se ven siempre (también sobre un contenido propio): normales en pantalla, más suaves en el PDF */
  const cabOp = o && o.pdf ? .3 : .55, cabLin = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#000" stroke-opacity="${(cabOp * .6).toFixed(2)}" stroke-width="2.4" pointer-events="none"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#d4ff00" stroke-opacity="${cabOp}" stroke-width="1.1" pointer-events="none"/>`;
  if (!prop) { const c = document.querySelector('[data-blk="S1A"] .blk-cu'); prop = c && c.clientHeight > 40 ? c.clientWidth / c.clientHeight : 1.6; anchoPx = c ? c.clientWidth : 0; }
  /* hueco que hay que dejar arriba para los dos controles que van encima (elevación y pared), que no cambian de tamaño con el dibujo */
  const uPx = parseFloat(getComputedStyle(document.documentElement).fontSize) / 17 || 1, ARRIBA = LIMPIA ? 70 : anchoPx > 0 ? Math.max(120, Math.min(260, 92 * uPx / (anchoPx / 860) + 28)) : 150;
  const { r, m } = R, W = 860, H = Math.round(W / Math.max(.75, Math.min(LIMPIA ? 3 : 1.5, prop))), sueloY = H - 56, CAJA_K = LIMPIA ? Math.min(anchoPx > 0 && anchoPx < 600 ? Math.min(1.6, 600 / anchoPx) : 1, (sueloY - 24) / 420) : 1   /* v10.63 · en el móvil el cuadro se agranda para que se lea */, elev = E.elev / 100, altoTotal = Math.max(2.2, r.alto + elev + .35), anchoTotal = Math.max(r.ancho + 1.9, 3), PANEL = CAJAS ? 250 * CAJA_K : 0, LIMA = '#c6e04a';
  const k = Math.min((sueloY - ARRIBA) / altoTotal, (W - PANEL - 70) / anchoTotal), pw = r.ancho * k, ph = r.alto * k, cx0 = PANEL + (W - PANEL) / 2, px = cx0 - pw / 2 + .4 * k, py = sueloY - elev * k - ph, hx = px - .62 * k;
  let g = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Simulación de la pantalla a escala con una persona de 1,75 m">`;
  g += `<defs><clipPath id="cp"><rect x="${px}" y="${py}" width="${pw}" height="${ph}"/></clipPath></defs>`;
  if (E.fondo === 'propio' && FPROP) { const vw = Math.max(W, H * prop), vh = Math.max(H, W / prop), vx = (W - vw) / 2, vy = H - vh;
    /* la foto propia cubre toda la pared que se ve (no tiene escala conocida) */
    g += `<rect x="-4000" y="-4000" width="9000" height="${4000 + sueloY}" fill="#3a3b40"/><image href="${esc(FPROP)}" x="${vx}" y="${vy}" width="${vw}" height="${sueloY - vy}" preserveAspectRatio="xMidYMid slice"/>`; }
  else if (E.fondo !== 'ninguno' && E.fondo !== 'propio') { const t = PARED[E.fondo] || PARED.hormigon, tw = t[0] * k, th = t[1] * k, u = `../assets/sim/${PARED[E.fondo] ? E.fondo : 'hormigon'}.jpg${TEXV}`, im = (tr) => `<image href="${u}" width="${tw + .6}" height="${th + .6}" preserveAspectRatio="none"${tr ? ` transform="${tr}"` : ''}/>`;
    /* el hormigón no es una textura continua: se repite en espejo para que no se vean las juntas */
    g += `<defs><pattern id="pared" patternUnits="userSpaceOnUse" x="${W / 2}" y="${sueloY - th * (t[2] ? 2 : 1)}" width="${tw * (t[2] ? 2 : 1)}" height="${th * (t[2] ? 2 : 1)}">${t[2] ? im() + im(`translate(${2 * tw},0) scale(-1,1)`) + im(`translate(0,${2 * th}) scale(1,-1)`) + im(`translate(${2 * tw},${2 * th}) scale(-1,-1)`) : im()}</pattern></defs><rect x="-4000" y="-4000" width="9000" height="${4000 + sueloY}" fill="url(#pared)"/>`; }
  /* el suelo es una banda de color pastel que contrasta con la pared, no una continuación de su textura */
  g += `<rect data-suelo x="-4000" y="${sueloY}" width="9000" height="900" fill="${SUELO[E.fondo] || '#bfe6d8'}"/><rect x="-4000" y="${sueloY}" width="9000" height="5" fill="#000" fill-opacity=".28"/>`;
  g += `<rect x="${px - 5}" y="${py - 5}" width="${pw + 10}" height="${ph + 10}" fill="#050506" rx="3"/>` + (CONT && CONT.tipo === 'marco' ? (() => { const e = Math.max(pw / 16, ph / 9), iw = 16 * e, ih = 9 * e; return `<foreignObject x="${px}" y="${py}" width="${pw}" height="${ph}"><div xmlns="http://www.w3.org/1999/xhtml" style="width:100%;height:100%;overflow:hidden;position:relative;background:#000"><iframe src="${esc(CONT.url)}" title="Contenido simulado" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" style="position:absolute;left:${(pw - iw) / 2}px;top:${(ph - ih) / 2}px;width:${iw}px;height:${ih}px;border:0;pointer-events:none"></iframe></div></foreignObject>`; })() : CONT && CONT.tipo === 'video' ? `<foreignObject x="${px}" y="${py}" width="${pw}" height="${ph}"><video src="${CONT.url}" autoplay loop muted playsinline style="width:100%;height:100%;object-fit:cover;display:block;background:#000"></video></foreignObject>` : `<image href="${CONT ? CONT.url : '../assets/SCCHART.jpg'}" x="${px}" y="${py}" width="${pw}" height="${ph}" preserveAspectRatio="${CONT ? 'xMidYMid slice' : 'none'}" clip-path="url(#cp)"/>`);
  /* con un contenido propio cada línea lleva un filete oscuro debajo para que se vea sobre cualquier imagen; sobre la carta, como siempre */
  const linCab = CONT ? cabLin : (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#d4ff00" stroke-opacity="${cabOp}" stroke-width="1" pointer-events="none"/>`;
  if (!R.holo) for (let c = 1; c < r.cols; c++) g += linCab(px + c * pw / r.cols, py, px + c * pw / r.cols, py + ph);
  if (!R.holo) for (let f = 1; f < r.rows; f++) if (!R.mezcla || f % 2 === 0) g += linCab(px, py + f * ph / r.rows, px + pw, py + f * ph / r.rows);
  g += figura(hx, sueloY, k, /marmol|claro/.test(E.fondo) || (E.fondo === 'ninguno' && E.tema === 'claro') ? 'fill="#3f4149" fill-opacity=".9"' : 'fill="#d5d5db" fill-opacity=".92" stroke="#1c1d22" stroke-opacity=".6" stroke-width="1.5" vector-effect="non-scaling-stroke"') + `<text x="${hx - .3 * k}" y="${sueloY - 9}" text-anchor="end" font-size="17" fill="#fff" stroke="#000" stroke-opacity=".6" stroke-width="3.2" paint-order="stroke" font-family="Share Tech Mono, monospace">175 cm</text>`;
  if (!LIMPIA) { const t1 = `PANTALLA LED ${esc(m.crm)} · ${fmt(r.ancho * 100)} × ${fmt(r.alto * 100)} cm · ${fmt(R.diag / .0254)}″ · ${r.cols}×${r.rows} = ${nCab(r)} cabinet${nCab(r) === 1 ? '' : 's'} · ${r.resW}×${r.resH} px`, f1 = Math.min(19, 1.72 * (W - 24) / t1.length);
    g += `<text x="${W / 2}" y="${sueloY + 35}" text-anchor="middle" font-size="${f1.toFixed(1)}" font-weight="800" fill="#1c1d22" font-family="Inter, sans-serif">${t1}</text>`; }
  /* HOLO, como en la clásica: malla semitransparente (se ve la pared a través), cajas de drivers arriba (y abajo si hay dos filas contrapuestas), anillas de colgar y columnas con su ancho real */
  if (R.holo) { const ho = R.holo, db = HOLO_DRIVER / (ho.top + ho.bot) * ph, an = ho.anchos, sumA = an.reduce((a, b) => a + b, 0), rs = Math.max(3.5, Math.min(9, pw / 70));
    const caja = (y) => `<rect x="${px}" y="${y}" width="${pw}" height="${db}" fill="#5a5a5e" stroke="#8a8a90" stroke-width="1"/>` + (db > 9 ? `<text x="${px + pw / 2}" y="${y + db * .74}" text-anchor="middle" font-size="${Math.min(13, db * .72).toFixed(1)}" font-weight="800" fill="#fff" fill-opacity=".72" letter-spacing="2" font-family="Inter, sans-serif">DRIVER</text>` : '');
    g += `<defs><pattern id="malla" patternUnits="userSpaceOnUse" width="6" height="6"><circle cx="3" cy="3" r="1.15" fill="#000" fill-opacity=".5"/></pattern></defs><rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="url(#pared)" fill-opacity=".42"/><rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="url(#malla)"/>` + caja(py) + (ho.bot ? caja(py + ph - db) + `<line x1="${px}" y1="${py + ho.top / (ho.top + ho.bot) * ph}" x2="${px + pw}" y2="${py + ho.top / (ho.top + ho.bot) * ph}" stroke="#d4ff00" stroke-opacity=".6" stroke-width="1"/>` : '');
    let x = px; an.forEach((a, i) => { const w = a / sumA * pw; [.28, .72].forEach((q) => { g += `<circle cx="${x + w * q}" cy="${py - rs}" r="${rs}" fill="#c8c8c8" fill-opacity=".3" stroke="#444" stroke-width="${(rs * .45).toFixed(1)}"/>`; }); x += w; if (i < an.length - 1) g += `<line x1="${x}" y1="${py}" x2="${x}" y2="${py + ph}" stroke="#d4ff00" stroke-opacity=".55" stroke-width="1"/>`; }); }
  /* sobre la carta de ajuste, como en la clásica: número de cada columna y fila de cabinets y el rótulo de resolución, nivel y formato */
  if (!CONT) { const cw = pw / r.cols, chh = ph / r.rows, tf = Math.max(8, Math.min(20, Math.min(cw, chh) * .2)), dos = (n) => String(n).padStart(2, '0'), ha = 'fill="#fff" stroke="#000" stroke-opacity=".7" stroke-width="' + (tf * .22).toFixed(1) + '" paint-order="stroke" font-weight="800" font-family="Inter, sans-serif" text-anchor="middle"';
    if (cw > 26 && chh > 20 && !R.holo) { for (let c = 0; c < r.cols; c++) g += `<text x="${px + c * cw + cw / 2}" y="${py + chh / 2 + tf * .36}" font-size="${tf}" ${ha}>${dos(c + 1)}</text>`; for (let f = 1; f < r.rows; f++) g += `<text x="${px + cw / 2}" y="${py + f * chh + chh / 2 + tf * .36}" font-size="${tf}" ${ha}>${dos(f + 1)}</text>`; }
    const rt = `${r.resW} × ${r.resH}${R.nivel[0] ? ' · ' + R.nivel[0] : ''} · ${formatoLed(r).txt}`, rf = Math.max(9, Math.min(22, pw / (rt.length * .72))), rw = rt.length * rf * .62 + rf * 1.6;
    if (rw < pw - 6 && ph > rf * 3) g += `<rect x="${px + pw / 2 - rw / 2}" y="${py + ph - rf * 2.5}" width="${rw}" height="${rf * 1.7}" rx="${rf * .3}" fill="#000" fill-opacity=".72"/><text x="${px + pw / 2}" y="${py + ph - rf * 1.3}" text-anchor="middle" font-size="${rf}" fill="#fff" font-family="Share Tech Mono, monospace">${rt}</text>`; }
  /* cuadros de datos a la izquierda, dentro de la imagen para que salgan en la captura: resolución, resumen y distancia de visionado */
  if (CAJAS) { g += `<g transform="scale(${CAJA_K})">`; const X = 16, AN = 218, caja = (y, al) => `<rect x="${X}" y="${y}" width="${AN}" height="${al}" rx="9" fill="#17181c" fill-opacity=".93" stroke="#000" stroke-width="1.5"/>`, mono = 'font-family="Share Tech Mono, monospace"', cmS = (v) => fmt(v * 100) + 'cm';
    let y = LIMPIA ? 14 : Math.max(70, Math.min(110, sueloY - 400));
    g += caja(y, 156) + `<rect x="${X + 34}" y="${y + 12}" width="${AN - 68}" height="80" rx="7" fill="#050506" stroke="${LIMA}" stroke-opacity=".7" stroke-width="1.5"/>` + (R.nivel[0] ? `<text x="${X + AN / 2}" y="${y + 50}" text-anchor="middle" font-size="34" fill="${LIMA}" ${mono}>${R.nivel[0]}</text><text x="${X + AN / 2}" y="${y + 80}" text-anchor="middle" font-size="20" fill="#fff" ${mono}>${R.nivel[1]}</text>` : (formatoLed(r).std ? `<text x="${X + AN / 2}" y="${y + 50}" text-anchor="middle" font-size="34" fill="${LIMA}" ${mono}>${formatoLed(r).std}</text><text x="${X + AN / 2}" y="${y + 80}" text-anchor="middle" font-size="20" fill="#fff" ${mono}>${formatoLed(r).dec}</text>` : `<text x="${X + AN / 2}" y="${y + 60}" text-anchor="middle" font-size="22" fill="${LIMA}" ${mono}>${formatoLed(r).dec}</text>`)) + `<text x="${X + AN / 2}" y="${y + 118}" text-anchor="middle" font-size="22" fill="#fff" ${mono}>${r.resW}x${r.resH}</text><text x="${X + AN / 2}" y="${y + 143}" text-anchor="middle" font-size="19" fill="#fff" ${mono}>px</text>`;
    y += 168; const fila = (n, ic, t) => `<g transform="translate(${X + 18},${y + 16 + n * 30})" fill="none" stroke="${LIMA}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ic}</g><text x="${X + 50}" y="${y + 33 + n * 30}" font-size="21" fill="#fff" ${mono}>${t}</text>`;
    g += caja(y, 140) + fila(0, '<rect x="1" y="1" width="7" height="7" rx="1"/><rect x="12" y="1" width="7" height="7" rx="1"/><rect x="1" y="12" width="7" height="7" rx="1"/><rect x="12" y="12" width="7" height="7" rx="1"/>', r.cols + 'x' + r.rows) + fila(1, `<circle cx="10" cy="10" r="6" fill="${LIMA}"/>`, m.pitch + 'p') + fila(2, '<path d="M1 10h18M5 6l-4 4 4 4M15 6l4 4-4 4"/>', cmS(r.ancho)) + fila(3, '<path d="M10 1v18M6 5l4-4 4 4M6 15l4 4 4-4"/>', cmS(r.alto)) + `<text x="${X + AN - 46}" y="${y + 74}" text-anchor="middle" font-size="${r.cab > 999 ? 30 : 44}" fill="${LIMA}" ${mono}>${r.cab}</text><text x="${X + AN - 46}" y="${y + 98}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#b9bbc4" font-family="Inter, sans-serif" letter-spacing=".5">CABINETS</text>`;
    y += 152;
    g += caja(y, 62) + `<g transform="translate(${X + 14},${y + 9}) scale(.8)" fill="none" stroke="${LIMA}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></g><text x="${X + 40}" y="${y + 24}" font-size="15.5" fill="#fff" ${mono}>Distancia visionado</text><text x="${X + 14}" y="${y + 49}" font-size="${Math.min(15.5, (AN - 26) / (('Mínima ' + cmS(dMinM(m)) + ' Óptima ' + cmS(dOptM(m))).length * .56)).toFixed(1)}" fill="#fff" ${mono}>Mínima ${cmS(dMinM(m))} Óptima ${cmS(dOptM(m))}</text></g>`; }

  const cota = (x1, y1, x2, y2, txt, vert) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, tw = txt.length * 13.4 + 22; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#37c8ff" stroke-width="1.6" stroke-dasharray="5 4"/><g transform="translate(${mx},${my})${vert ? ' rotate(90)' : ''}"><rect x="${-tw / 2}" y="-18" width="${tw}" height="36" rx="7" fill="#fff" stroke="#0090d0" stroke-width="2"/><text y="8" text-anchor="middle" font-size="24" fill="#005a8a" font-family="Share Tech Mono, monospace">${txt}</text></g>`; };
  g += cota(px, py - 30, px + pw, py - 30, 'ANCHO ' + fmt(r.ancho * 100) + ' cm') + cota(px + pw + 34, py, px + pw + 34, py + ph, 'ALTO ' + fmt(r.alto * 100) + ' cm', true);
  /* v11.68 · botones en los carteles de medidas: cuadrado = una columna o una fila de cabinets más o menos; círculo = subir o bajar la
     pantalla 10 cm. Solo en la simulación de la pantalla (ni en el PDF ni en la captura: clase «no-cap») */
  const interact = PRINCIPAL && !LIMPIA;
  const btn = (x, y, rot, forma, attr, tit) => `<g class="no-cap sim-bt" transform="translate(${x},${y})" ${attr} role="button" tabindex="0" aria-label="${tit}"><title>${tit}</title>${forma === 'c' ? '<circle r="17" fill="transparent"/>' : '<rect x="-17" y="-17" width="34" height="34" rx="7" fill="#fff" stroke="#0090d0" stroke-width="2"/>'}<g transform="rotate(${rot}) scale(${forma === 'c' ? 1.25 : 1}) translate(-12,-12)"><path fill="${forma === 'c' ? '#fff' : '#005a8a'}"${forma === 'c' ? ' stroke="#000" stroke-opacity=".85" stroke-width="2.2" paint-order="stroke"' : ''} d="${forma === 'c' ? IC_CIRC : IC_CUAD}"/></g></g>`;   /* v11.68 · la altura, sin bocadillo: icono blanco con halo oscuro, como su texto */
  if (interact && !R.holo) { const twA = ('ANCHO ' + fmt(r.ancho * 100) + ' cm').length * 13.4 + 22, twH = ('ALTO ' + fmt(r.alto * 100) + ' cm').length * 13.4 + 22, cx = px + pw / 2, cy = py + ph / 2, xa = px + pw + 34;
    g += btn(cx - twA / 2 - 24, py - 30, 180, 'q', 'data-cf="c" data-d="-1"', 'Una columna de cabinets menos') + btn(cx + twA / 2 + 24, py - 30, 0, 'q', 'data-cf="c" data-d="1"', 'Una columna de cabinets más')
      + btn(xa, cy - twH / 2 - 24, -90, 'q', 'data-cf="f" data-d="1"', 'Una fila de cabinets más') + btn(xa, cy + twH / 2 + 24, 90, 'q', 'data-cf="f" data-d="-1"', 'Una fila de cabinets menos'); }
  /* v11.68 · el cartel de la elevación dice «Elevación 90 cm» y lleva las flechas de subir y bajar (sustituye a la barra de ELEVACIÓN de arriba);
     sale siempre: si no cabe entre la pantalla y el suelo, va encima de la cota de ANCHO */
  { const ex = px + pw / 2, hueco = sueloY - py - ph, ey = hueco > 44 ? (py + ph + sueloY) / 2 : Math.max(20, py - 74),   /* sin sitio debajo: encima de la cota de ANCHO (nunca sobre el rótulo del resumen de abajo) */ et = 'Elevación ' + fmt(E.elev) + ' cm', ew = et.length * 14.8; if (elev > 0.05) g += `<line x1="${ex}" y1="${py + ph + 5}" x2="${ex}" y2="${sueloY}" stroke="#fff" stroke-width="4.2"/><line x1="${ex}" y1="${py + ph + 5}" x2="${ex}" y2="${sueloY}" stroke="#7a14d6" stroke-width="2" stroke-dasharray="6 4"/>`; g += (hueco > 44 || PRINCIPAL ? `<text class="elev-t" x="${ex}" y="${ey + 8}" text-anchor="middle" font-size="23" fill="#fff" stroke="#000" stroke-opacity=".85" stroke-width="5" paint-order="stroke" stroke-linejoin="round" letter-spacing="1" font-family="Share Tech Mono, monospace">${et}</text>` + (interact ? btn(ex - ew / 2 - 24, ey, 90, 'c', 'data-pm="elev" data-d="-1"', 'Bajar la pantalla 10 cm') + btn(ex + ew / 2 + 24, ey, -90, 'c', 'data-pm="elev" data-d="1"', 'Subir la pantalla 10 cm') : '') : ''); }
  return g + '</svg>';
}
/* cableado de señal o eléctrico sobre la pantalla vista por detrás: qué cabinets van en cada puerto o línea y por dónde va el cable.
   v10.26 · para el instalador: cada cable sale de su cabinet de entrada hasta el borde de la pantalla y de ahí, por la MANGUERA (el tubo o caño
   que reúne todos los cables), hasta el procesador o el cuadro. Con backup, cada puerto lleva un segundo cable (en discontinua) que entra por
   el ÚLTIMO cabinet de su cadena, así que la manguera tiene que llegar también a ese lado. */
let ZB = false;   /* v11.16 · true mientras se pinta el plano del bloque (no en «ver en grande» ni en el PDF): cosido, manguera y tipo de plano van en una tira encima del dibujo, que ya no les reserva hueco */
const svgSinDatos = (txt) => `<svg viewBox="0 0 1000 620" xmlns="http://www.w3.org/2000/svg" style="color:var(--txt)" role="img" aria-label="${esc(txt)}"><text x="500" y="300" text-anchor="middle" font-size="30" fill="currentColor">Reparto eléctrico no calculado</text><text x="500" y="345" text-anchor="middle" font-size="20" fill="currentColor" opacity=".75">${esc(txt)}</text></svg>`;
function svgRejilla(tipo, pdf) {
  if (tipo !== 'senal' && R.sinConsumo) return svgSinDatos('Falta el consumo de ' + R.m.crm + ' en el catálogo');
  const { r } = R, sen = tipo === 'senal', bk = sen && !!E.backup, W = 1000, H = 620, n = sen ? r.lineas : R.nLin, de = sen ? R.puerto : R.linea, rutas = sen ? R.rutas : R.rutasE;
  /* salida de la manguera: una de las 4 esquinas o de los 4 centros de lateral (E.mang; por defecto, abajo en el centro). La caja va por fuera, junto a la salida */
  const MG = MANG.includes(E.mang) ? E.mang : 'bc', mV = MG[0], mH = MG[1], lado = mV === 'm' ? (mH === 'l' ? 'l' : 'r') : '';
  const filasLey = Math.ceil(Math.min(n, 12) / 4), pyTop = (ZB && !pdf ? 22 : 124) + (mV === 't' ? 74 : 0), bajo = 38 + (pdf || ZB ? 0 : 36) /* v10.94 · hueco para el selector de plano */ + (mV === 'b' ? 74 : 0) + filasLey * 44 + (n > 12 ? 18 : 0), anchoU = lado ? 690 : 840;
  const k = Math.min(anchoU / r.ancho, (H - pyTop - bajo) / r.alto), pw = r.ancho * k, ph = r.alto * k, px = lado === 'l' ? 240 + (W - 240 - pw) / 2 : lado === 'r' ? (W - 240 - pw) / 2 : (W - pw) / 2, py = pyTop, cw = pw / r.cols, chh = ph / r.rows;
  const tf = Math.max(9, Math.min(22, Math.min(cw, chh) * .42)), cx = (c) => px + c * cw + cw / 2, cy = (f) => py + (r.rows - 1 - f) * chh + chh / 2, CAB = sen ? COL_SENAL.eth : COL_SENAL.power, tc = 'currentColor';
  let g = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" style="color:var(--txt)" role="img" aria-label="${sen ? 'Reparto de cabinets por puerto de datos' : 'Reparto de cabinets por línea eléctrica'}">`;
  g += `<defs><marker id="fl" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#0b0b10"/></marker></defs>`;
  for (let f = 0; f < r.rows; f++) for (let c = 0; c < r.cols; c++) { const i = de(c, f), col = COLS[i % COLS.length]; g += `<rect x="${px + c * cw + .6}" y="${py + (r.rows - 1 - f) * chh + .6}" width="${Math.max(.1, cw - 1.2)}" height="${Math.max(.1, chh - 1.2)}" fill="${col}" fill-opacity=".8" stroke="rgba(0,0,0,.35)"/>`;
    if (cw > 20 && chh > 16) g += `<text x="${px + c * cw + cw * .2}" y="${py + (r.rows - 1 - f) * chh + tf * .62 + chh * .08}" text-anchor="middle" font-size="${tf * .62}" font-weight="800" fill="#0b0b10" fill-opacity=".72" font-family="Inter, sans-serif">${i + 1}</text>`; }
  const gr = Math.max(1.6, Math.min(5, Math.min(cw, chh) * .09));
  rutas.forEach((ru) => { if (!ru.length) return; g += `<polyline points="${ru.map(([c, f]) => cx(c).toFixed(1) + ',' + cy(f).toFixed(1)).join(' ')}" fill="none" stroke="#0b0b10" stroke-opacity=".82" stroke-width="${gr}" stroke-linejoin="round" stroke-linecap="round"${ru.length > 1 ? ' marker-end="url(#fl)"' : ''}/>`; });
  /* entradas de cable: la del cable principal (círculo) en el primer cabinet y, con backup, la del cable de reserva (cuadrado) en el último */
  const E2 = []; rutas.forEach((ru, i) => { if (!ru.length) return; E2.push({ i, c: ru[0][0], f: ru[0][1], bk: false }); if (bk) { const u = ru[ru.length - 1]; E2.push({ i, c: u[0], f: u[1], bk: true }); } });
  /* cada entrada sale por el borde que sigue el cosido: con cosido vertical, por abajo o por arriba; con horizontal, por la izquierda o por la derecha */
  const cos = sen ? R.cosido : R.cosE, borde = (e) => cos === 'vertical' ? (e.f <= (r.rows - 1) / 2 ? 'b' : 't') : cos === 'horizontal' ? (e.c <= (r.cols - 1) / 2 ? 'l' : 'r') : [['b', e.f], ['l', e.c], ['r', r.cols - 1 - e.c], ['t', r.rows - 1 - e.f]].reduce((a, b) => (b[1] < a[1] ? b : a))[0];
  const yB = py + ph + 22, yT = py - 20, xL = px - 24, xR = px + pw + 24, usa = { b: [], t: [], l: [], r: [] }; E2.forEach((e) => { e.b = borde(e); usa[e.b].push(e); });
  /* la manguera: un solo tubo gris que rodea la pantalla por el tramo más corto que recoge todas las entradas y llega a la salida elegida */
  const wR = xR - xL, hR = yB - yT, Lp = 2 * (wR + hR), xC = px + pw / 2, yM = (yT + yB) / 2;
  const tDe = (b, x, y) => b === 't' ? x - xL : b === 'r' ? wR + (y - yT) : b === 'b' ? wR + hR + (xR - x) : 2 * wR + hR + (yB - y);
  const enT = (t) => { t = ((t % Lp) + Lp) % Lp; if (t <= wR) return [xL + t, yT]; t -= wR; if (t <= hR) return [xR, yT + t]; t -= hR; if (t <= wR) return [xR - t, yB]; t -= wR; return [xL, yB - t]; };
  const P = { tl: [xL, yT], tc: [xC, yT], tr: [xR, yT], ml: [xL, yM], mr: [xR, yM], bl: [xL, yB], bc: [xC, yB], br: [xR, yB] }[MG], tP = tDe(mV === 'm' ? mH : mV, P[0], P[1]);
  const ts = [tP].concat(E2.map((e) => { const x = cx(e.c), y = cy(e.f); return tDe(e.b, e.b === 'l' ? xL : e.b === 'r' ? xR : x, e.b === 't' ? yT : e.b === 'b' ? yB : y); })).map((t) => ((t % Lp) + Lp) % Lp).sort((p, q) => p - q);
  let hueco = -1, gi = 0; ts.forEach((t, i) => { const h = (i === ts.length - 1 ? ts[0] + Lp : ts[i + 1]) - t; if (h > hueco) { hueco = h; gi = i; } });
  const t0 = ts[(gi + 1) % ts.length], largo = Lp - hueco, pts = [enT(t0)];
  [0, wR, wR + hR, 2 * wR + hR].map((c) => ((c - t0) % Lp + Lp) % Lp).filter((o) => o > .01 && o < largo - .01).sort((p, q) => p - q).forEach((o) => pts.push(enT(t0 + o))); pts.push(enT(t0 + largo));
  let tubos = largo > .5 ? `<path d="M${pts.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L')}"/>` : '';
  /* caja de destino: arriba o abajo (esquinas y centros de arriba y abajo) o a un lado (centros de los laterales) */
  const nC = sen ? r.lineas * (bk ? 2 : 1) : R.nLin, dest = sen ? (E.conexion === 'fibra' ? 'Al conversor de fibra' : 'Al procesador') : 'Al cuadro eléctrico';
  const cuenta = sen ? (bk ? `${r.lineas} + ${r.lineas} backup = ${nC} cables Cat6` : `${nC} ${nC > 1 ? 'cables' : 'cable'} Cat6`) : `${nC} ${nC > 1 ? 'líneas' : 'línea'} de ${BR['led.linea.amperios']} A`;
  let caja = '', yP = yB + 30;
  if (lado) { const bw = 200, bh = 96, xb = lado === 'r' ? xR + 30 : xL - 30 - bw, yb = Math.max(8, Math.min(H - bajo - bh, yM - bh / 2)), xt = xb + bw / 2;
    tubos += `<path d="M${P[0]} ${yM}H${lado === 'r' ? xb + 4 : xb + bw - 4}"/>`;
    const tx = (y, s, f, w) => `<text x="${xt}" y="${y}" text-anchor="middle" font-size="${f}" font-weight="${w}" fill="${tc}" font-family="${w > 400 ? 'Inter' : 'Share Tech Mono'}, sans-serif">${s}</text>`;
    caja = `<rect x="${xb}" y="${yb}" width="${bw}" height="${bh}" rx="10" fill="${CAB}" fill-opacity=".14" stroke="${CAB}" stroke-width="2"/>` + tx(yb + 22, 'MANGUERA', 16, 800) + tx(yb + 42, dest, 14, 700) + (sen && bk ? tx(yb + 64, `${nC} cables Cat6`, 15, 400) + tx(yb + 84, `${r.lineas} + ${r.lineas} backup`, 14, 400) : tx(yb + 70, cuenta, 15, 400));
  } else { const bw = 430, xb = Math.max(6, Math.min(W - bw - 6, P[0] - bw / 2)), yb = mV === 't' ? yT - 30 - 44 : yB + 30; yP = yb;
    tubos += `<path d="M${P[0]} ${P[1]}V${mV === 't' ? yb + 40 : yb + 4}"/>`;
    caja = `<rect x="${xb}" y="${yb}" width="${bw}" height="44" rx="10" fill="${CAB}" fill-opacity=".14" stroke="${CAB}" stroke-width="2"/><text x="${xb + bw / 2}" y="${yb + 19}" text-anchor="middle" font-size="16" font-weight="800" fill="${tc}" font-family="Inter, sans-serif">MANGUERA · ${dest}</text><text x="${xb + bw / 2}" y="${yb + 37}" text-anchor="middle" font-size="15" fill="${tc}" font-family="Share Tech Mono, monospace">${cuenta}</text>`; }
  g += `<g fill="none" stroke="${tc}" stroke-opacity=".2" stroke-width="16" stroke-linecap="round" stroke-linejoin="round">${tubos}</g>`;
  /* cada cable, de su cabinet al tubo: continuo el principal y discontinuo el de backup */
  E2.forEach((e) => { const x = cx(e.c), y = cy(e.f), col = COLS[e.i % COLS.length], est = ` stroke="${CAB}" stroke-width="2.6" fill="none"${e.bk ? ' stroke-dasharray="6 4"' : ''}`;
    const d = e.b === 'b' ? `M${x} ${y}V${yB}` : e.b === 't' ? `M${x} ${y}V${yT}` : e.b === 'l' ? `M${x} ${y}H${xL}` : `M${x} ${y}H${xR}`; g += `<path d="${d}"${est}/>`;
    g += e.bk ? `<rect x="${x - gr * 2.3}" y="${y - gr * 2.3}" width="${gr * 4.6}" height="${gr * 4.6}" fill="#fff" stroke="${CAB}" stroke-width="${gr * .8}" stroke-dasharray="3 2"/>` : `<circle cx="${x}" cy="${y}" r="${gr * 2.1}" fill="#fff" stroke="#0b0b10" stroke-width="${gr * .7}"/>`;
    if (e.bk && cw > 26 && chh > 22) g += `<text x="${x}" y="${y + gr * .9}" text-anchor="middle" font-size="${gr * 2.6}" font-weight="900" fill="${col}" font-family="Inter, sans-serif">B</text>`; });
  g += caja;
  /* leyenda de puertos o líneas */
  const cols = Math.min(n, 4), lw = Math.min(236, 960 / cols), y0 = mV === 'b' ? yP + 58 : yB + 36;
  for (let i = 0; i < n && i < 12; i++) { const X = W / 2 - cols * lw / 2 + (i % cols) * lw, Y = y0 + Math.floor(i / cols) * 44, cabs = [...Array(r.cab).keys()].filter((q) => de(q % r.cols, Math.floor(q / r.cols)) === i).length;
    /* v11.99 · (bloque 1, punto 5) cada puerto o línea con su carga: % de los píxeles del puerto o amperios sobre la protección, y una barra */
    const carga = sen ? cabs * (r.pix / Math.max(1, r.cab)) / PX_PUERTO : cabs * R.ampCab / (BR['led.linea.amperios'] || 16);
    g += `<rect x="${X + 4}" y="${Y}" width="${lw - 8}" height="36" rx="7" fill="${COLS[i % COLS.length]}"/><rect x="${X + 10}" y="${Y + 29}" width="${lw - 20}" height="4" rx="2" fill="#0b0b10" fill-opacity=".18"/><rect x="${X + 10}" y="${Y + 29}" width="${Math.max(2, (lw - 20) * Math.min(1, carga))}" height="4" rx="2" fill="#0b0b10" fill-opacity=".7"/>${(() => { const tx = `${sen ? 'P' : 'L'}${i + 1} · ${cabs} cab${sen ? ' · ' + fmt(carga * 100) + ' %' + (bk ? ' · +B' : '') : ' · ' + fmt(cabs * R.ampCab, 1) + ' A'}`, ajusta = tx.length * 21 * .6 > lw - 18 ? ` textLength="${lw - 18}" lengthAdjust="spacingAndGlyphs"` : '';
      return `<text x="${X + lw / 2}" y="${Y + 23}" text-anchor="middle" font-size="21" font-weight="700" fill="#0b0b10" font-family="Share Tech Mono, monospace"${ajusta}>${tx}</text>`; })()}`; }
  if (n > 12) g += `<text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="19" fill="currentColor" font-family="Inter, sans-serif">… y ${n - 12} más</text>`;
  return g + '</svg>';
}
function svgDistancia() {
  const { m, r } = R, W = 1000, H = 620, min = dMinM(m), opt = dOptM(m), max = Math.max(opt * 1.6, 6), k = 820 / max, x0 = 110, sy = 470, ph = Math.min(300, r.alto * 60), tc = 'currentColor';
  const zona = (a, b, col, t) => `<rect x="${x0 + a * k}" y="${sy}" width="${(b - a) * k}" height="34" fill="${col}" fill-opacity=".4"/><text x="${x0 + (a + b) / 2 * k}" y="${sy + 23}" text-anchor="middle" font-size="16" font-weight="800" fill="${tc}" font-family="Inter, sans-serif">${t}</text>`;
  let g = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" style="color:var(--txt)" role="img" aria-label="Distancias de visionado">`;
  g += `<rect x="${x0 - 22}" y="${sy - ph - 30}" width="16" height="${ph}" fill="${tc}" fill-opacity=".85" rx="2"/><text x="${x0 - 14}" y="${sy - ph - 40}" text-anchor="middle" font-size="15" fill="${tc}" font-family="Share Tech Mono, monospace">LED P${m.pitch}</text>`;
  g += zona(0, min, '#ff4d5e', 'CERCA') + zona(min, opt, '#ffb000', 'ACEPTABLE') + zona(opt, max, '#00c408', 'ÓPTIMA');
  [[min, 'mínima ' + fmt(min * 100) + ' cm'], [opt, 'óptima desde ' + fmt(opt * 100) + ' cm']].forEach(([d, t], i) => { g += `<line x1="${x0 + d * k}" y1="${sy - 150 - i * 60}" x2="${x0 + d * k}" y2="${sy + 34}" stroke="${tc}" stroke-width="1.6" stroke-dasharray="5 4"/><text x="${x0 + d * k + 8}" y="${sy - 136 - i * 60}" font-size="19" fill="${tc}" font-family="Share Tech Mono, monospace">${t}</text>`; });
  g += figura(x0 + opt * k, sy, 62, `fill="${tc}" fill-opacity=".8"`);
  if (E.dist) g += `<line x1="${x0 + Math.min(E.dist, max) * k}" y1="${sy - 60}" x2="${x0 + Math.min(E.dist, max) * k}" y2="${sy + 50}" stroke="#a033ff" stroke-width="3"/><text x="${x0 + Math.min(E.dist, max) * k}" y="${sy + 72}" text-anchor="middle" font-size="17" font-weight="800" fill="#a033ff" font-family="Inter, sans-serif">tu público · ${fmt(E.dist, 1)} m</text>`;
  g += `<text x="${W / 2}" y="${H - 26}" text-anchor="middle" font-size="16" fill="${tc}" fill-opacity=".7" font-family="Inter, sans-serif">Regla práctica: 1 m por cada mm de pitch como mínimo; lo óptimo, desde el triple.</text>`;
  return g + '</svg>';
}
/* v10.94 · planos técnicos, en el formato que usa el técnico para pasárselos al cliente: la geometría real de los cabinets y los recorridos que ya calcula SCREENS */
function geoPlano() {
  const { m, r } = R, ho = R.holo, cb = ho && ho.comb;
  const colsMm = ho ? ho.anchos.slice() : Array(r.cols).fill(+m.cabAncho), rowsMm = ho ? (ho.bot ? [ho.top, ho.bot] : [ho.top]) : Array(r.rows).fill(+m.cabAlto);
  const colsPx = ho ? ho.anchos.map((a) => (cb ? (a === +cb.mA.cabAncho ? +cb.mA.cabPixAncho : +cb.mE.cabPixAncho) : +m.cabPixAncho)) : Array(r.cols).fill(+m.cabPixAncho);
  const rowsPx = ho ? (ho.bot ? [Math.round(r.resH * (ho.top / (ho.top + ho.bot))), r.resH - Math.round(r.resH * (ho.top / (ho.top + ho.bot)))] : [r.resH]) : Array(r.rows).fill(+m.cabPixAlto);
  const acum = (a) => a.reduce((o, v, i) => (o.push(i ? o[i - 1] + a[i - 1] : 0), o), []);
  return { colsMm, rowsMm, colsPx, rowsPx, colsX: acum(colsPx), rowsY: acum(rowsPx) };
}
const fechaPlano = () => { const d = new Date(), l = idioma() === 'en' ? 'en-GB' : 'es-ES'; return d.toLocaleDateString(l, { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' + d.toLocaleTimeString(l, { hour: '2-digit', minute: '2-digit' }); };
/* tarjetas de salida del procesador: las de 20 RJ45 de la serie modular reparten los puertos; en el resto, una sola */
const porTarjeta = () => { const p = R.proc; return p && (p.equipos || []).some((q) => /OUTC-20XRJ45/.test(q.ref)) ? 20 : 0; };
/* proporción del hueco donde se ve el plano: la que se pide (vista en grande) o la del lienzo del bloque CABLEADO */
const propPlano = (prop) => { if (prop) return prop; const c = document.querySelector('[data-blk="S1B"] .lienzo'); return c && c.clientHeight > 40 ? c.clientWidth / c.clientHeight : 1.6; };
function planoSenal(pdf, prop) {
  const { m, r } = R, p = R.proc, bk = !!E.backup, n = r.lineas;
  const info = [['Tamaño de la pantalla', r.resW + ' × ' + r.resH + ' px'], ['Nombre', E.proy || tr('Pantalla 1')], ['Modelo', m.crm], ['Cabinets', r.cols + ' × ' + r.rows + ' = ' + nCab(r)]]
    .concat(R.holo ? [] : [['Píxeles por cabinet', m.cabPixAncho + ' × ' + m.cabPixAlto]])
    .concat([['Procesador', p ? p.modelo : '—'], ['Puertos de datos', bk ? n + ' + ' + n + ' R' : String(n)], ['Máx. por puerto', R.cabPuerto + ' cab · ' + fmt(PX_PUERTO / 1000) + 'k px'], ['Cosido', tr(R.cosido)], ['Fecha', fechaPlano()]]);
  const notas = ['Cada cabinet: tarjeta-puerto-orden, posición X, Y y tamaño W, H en píxeles.', 'E: entrada del puerto · S: salida, fin de la cadena.'].concat(bk ? ['R: redundancia (backup), otro puerto que entra por el último cabinet de cada cadena.'] : []);
  return svgPlanoSenal({ ...geoPlano(), H: pdf ? 540 : 620, top: pdf ? 8 : 56, bottom: pdf ? 8 : 40, prop: pdf ? 0 : propPlano(prop), rutas: R.rutas, cosido: R.cosido, backup: bk, porTarjeta: porTarjeta(), colores: COLS, info, notas, tr });
}
function planoElec(pdf, prop) {
  if (R.sinConsumo) return svgSinDatos('Falta el consumo de ' + R.m.crm + ' en el catálogo');
  const { m, r } = R, a = R.ampCab, wMed = numCat(m.wMed), vert = R.cosE === 'vertical';
  const info = [['Circuitos', R.nLin + ' × ' + BR['led.linea.amperios'] + ' A · ' + BR['led.linea.tension'] + ' V'], ['Máx. en cascada', R.cabLinea + ' cabinets'], ['Por cabinet', [+m.wMax > 0 ? fmt(m.wMax) + ' W' : '', a > 0 ? fmt(a, 2) + ' A' : ''].filter(Boolean).join(' · ') || '—'], ['Consumo de pico', r.kw > 0 ? fmt(r.kw, 2) + ' kW' : '—']]
    .concat(wMed > 0 ? [['Consumo medio', fmt(wMed * (R.mezcla && +m.wMax > 0 ? r.kw * 1000 / m.wMax : r.cab) / 1000, 2) + ' kW']] : []).concat([['Corriente total', a > 0 ? fmt(ampT(r, a), 1) + ' A' : '—'], ['Cosido', tr(R.cosE)]]);
  const notas = ['Flecha roja: entrada de corriente de cada circuito; sus cabinets van en cascada.', vert ? 'El paso del cable entre verticales (discontinua) puede requerir prolongarlo para que llegue.' : 'El paso del cable entre filas (discontinua) puede requerir prolongarlo para que llegue.', 'Protección recomendada: diferenciales superinmunizados de curva C, uno por circuito.'].concat(a > 0 ? [] : ['Sin datos de consumo en el catálogo.']);
  return svgPlanoElec({ ...geoPlano(), H: pdf ? 540 : 620, top: pdf ? 8 : 56, bottom: pdf ? 8 : 40, prop: pdf ? 0 : propPlano(prop), rutas: R.rutasE, cosido: R.cosE, colores: COLS, porCab: +m.wMax > 0 ? fmt(m.wMax) + ' W' : '', info, notas, tr });
}
const TEC = () => E.plano === 'tecnico';
const VISTAS = [['senal', 'Señal', (prop) => (TEC() ? planoSenal(false, prop) : svgRejilla('senal')), () => (TEC() ? 'Plano de señal' : 'Cableado de señal')],
  ['elec', 'Eléctrico', (prop) => (TEC() ? planoElec(false, prop) : svgRejilla('elec')), () => (TEC() ? 'Plano de alimentación' : 'Cableado eléctrico')],
  ['dist', 'Distancia', svgDistancia, () => 'Distancia de visionado'],
  ['esq', 'Esquema', () => svgEsquema(), () => 'Esquema de conexión']];

/* ---------- bloques ---------- */
const ICB = { M1A: 'entorno', M1B: 'cabinet', M2A: 'dims', M2B: 'cabs', M3A: 'res', M3B: 'chip', M3C: 'media', M3D: 'inst', M3E: 'red', M3F: 'rayo', S1A: 'sim', S1B: 'cable', RES: 'res', RME: 'dims', RSE: 'red' };
const COSN = { auto: 'Auto', vertical: 'Vertical', horizontal: 'Horizontal' };
/* salida de la manguera: esquinas (tl, tr, bl, br) y centros de lateral (tc, ml, mr, bc). Cada flecha lleva a la siguiente posición en esa dirección */
const MANG = ['tl', 'tc', 'tr', 'ml', 'mr', 'bl', 'bc', 'br'], MANGN = { tl: 'Arriba, izquierda', tc: 'Arriba, centro', tr: 'Arriba, derecha', ml: 'Izquierda, centro', mr: 'Derecha, centro', bl: 'Abajo, izquierda', bc: 'Abajo, centro', br: 'Abajo, derecha' };
const mueveMang = (p, d) => { const Y = 'tmb', X = 'lcr'; let y = Y.indexOf(p[0]), x = X.indexOf(p[1]); const dy = d === 'u' ? -1 : d === 'd' ? 1 : 0, dx = d === 'l' ? -1 : d === 'r' ? 1 : 0;
  for (let i = 0; i < 2; i++) { y += dy; x += dx; if (y < 0 || y > 2 || x < 0 || x > 2) return ''; if (!(y === 1 && x === 1)) return Y[y] + X[x]; } return ''; };
const FLE = { u: 'M12 19V5M5 12l7-7 7 7', d: 'M12 5v14M5 12l7 7 7-7', l: 'M19 12H5M12 5l-7 7 7 7', r: 'M5 12h14M12 5l7 7-7 7' }, FLEN = { u: 'arriba', d: 'abajo', l: 'a la izquierda', r: 'a la derecha' };
const mangCtl = () => { const p = MANG.includes(E.mang) ? E.mang : 'bc'; return `<div class="mangas" role="group" aria-label="Salida de la manguera"><span>Manguera</span>${['l', 'u', 'd', 'r'].map((d) => { const a = mueveMang(p, d); return `<button type="button" class="fle" data-set="mang" data-v="${a}" title="Mover la salida de la manguera ${FLEN[d]}" aria-label="Mover la salida de la manguera ${FLEN[d]}"${a ? '' : ' disabled'}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="${FLE[d]}"/></svg></button>`; }).join('')}<em>${MANGN[p]}</em>${p !== 'bc' ? '<button type="button" data-set="mang" data-v="bc" title="Volver a la salida por defecto (abajo, centro)">Por defecto</button>' : ''}</div>`; };
const cosidoCtl = (v = 'senal') => `<div class="cosidos" role="group" aria-label="Cosido del cableado"><span>Cosido</span>${['auto', 'vertical', 'horizontal'].map((v) => `<button type="button" data-set="cosido" data-v="${v}" aria-pressed="${E.cosido === v}">${COSN[v]}</button>`).join('')}<em>${(() => { const c = v === 'elec' ? R.cosE : R.cosido, no = E.cosido !== 'auto' && E.cosido !== c; return (no ? 'No cabe así: ' : E.cosido === 'auto' ? '→ ' : '') + (no || E.cosido === 'auto' ? c : ''); })()}</em></div>` + (TEC() ? '' : mangCtl()) + planoCtl();
/* v10.94 · cómo se dibuja el cableado: reparto para el instalador o plano técnico (el formato que el técnico pasa al cliente) */
const planoCtl = () => `<div class="cosidos planos" role="group" aria-label="Tipo de plano"><span>Plano</span>${[['reparto', 'Reparto', 'Reparto por puertos y líneas con la manguera'], ['tecnico', 'Técnico', 'Plano técnico: tarjeta-puerto-orden, píxeles, entradas y salidas, circuitos en cascada']].map(([v, t, ti]) => `<button type="button" data-set="plano" data-v="${v}" title="${ti}" aria-pressed="${(E.plano === 'tecnico' ? 'tecnico' : 'reparto') === v}">${t}</button>`).join('')}</div>`;
// v10.89 · cada bloque con datos lleva su RESTABLECER (regla del proyecto)
const RBLK = { M1A: ['tipo', 'clase', 'transp', 'gold', 'protegido', 'sol', 'nitsMin', 'crm'], M2A: ['w', 'h', 'dist', 'uni', 'giro'], M1B: ['crm'], M2B: ['ajuste', 'giro'], M3A: ['pitch', 'pitchOtros', 'resMin'], M3B: ['procSel', 'escalador', 'backup', 'conexion', 'ent'], M3C: ['marca', 'mediaSel', 'dante'], M3E: ['backup', 'conexion', 'hz', 'bits', 'v3d', 'hdr'] };
const AJ_RESET = ['backup', 'hz', 'bits', 'v3d', 'hdr', 'escalador', 'conexion', 'marca', 'ajuste', 'elev', 'procSel', 'mediaSel', 'dante'];
const blk = (area, id, tit, ac, cuerpo, extra = '', cls = '', ic = ICB[id]) => `<section class="blk ${cls}" style="grid-area:${area};--ac:${ac}" data-blk="${id}"><header class="blk-cab">${ic ? `<i class="blk-ic" aria-hidden="true">${IC[ic]}</i>` : ''}<b>${tit}</b><span class="sep"></span>${extra}${RBLK[id] ? bt('nuevo', 'Restablecer este bloque', `data-rblk="${id}"`, 'rblk') : ''}<span class="id">${id}</span></header><div class="blk-cu">${cuerpo}</div></section>`;
const UNI = { m: 1, cm: 100, mm: 1000 };
/* campo primario con botones, como en la clásica: rótulo, − , valor en casilla de display y + */
const paso = (lab, val, menos, mas, cls = '') => `<div class="paso ${cls}"><span class="paso-r">${lab}</span><div class="paso-f"><button type="button" class="pb" ${menos}>−</button><b class="disp">${val}</b><button type="button" class="pb" ${mas}>+</button></div></div>`;
const num = (k, lab, val, uni, paso) => `<div class="num"><label for="n-${k}">${lab}</label><input id="n-${k}" type="number" inputmode="decimal" data-num="${k}" value="${val}" step="${paso}" min="0"><span>${uni}</span><div class="pm"><button type="button" data-pm="${k}" data-d="1" tabindex="-1" aria-label="Subir ${lab}">▲</button><button type="button" data-pm="${k}" data-d="-1" tabindex="-1" aria-label="Bajar ${lab}">▼</button></div></div>`;
/* v10.48 · la distancia de visionado va en Dimensiones (es la segunda pregunta natural): vacía = la de por defecto, que se enseña en gris */
const distCtl = () => num('dist', 'Distancia de visionado', E.dist || '', 'm', .5).replace('id="n-dist"', `id="n-dist" placeholder="${distDef()}"`);
const dato = (k, v) => `<div class="dato"><span>${k}</span><b>${v}</b></div>`;
/* v11.16 · ESTRUCTURA ÚNICA de SCREENS (la misma en una/varias × LED/proyección): a la izquierda los datos en 4 pasos numerados, en el centro
   la simulación y debajo los planos, y a la derecha los resultados (cifras, veredicto y detalle). Los bloques de siempre se conservan enteros
   (mismos data-blk, mismas funciones): aquí solo se agrupan, y las lecturas que estaban mezcladas con los campos pasan a RESULTADOS. */
const PZ = [[1, 'Entorno y uso', ['M1A']], [2, 'Tamaño y resolución', ['M2A', 'M3A']], [3, 'Equipo', ['M1B', 'M2B']], [4, 'Electrónica de control', ['M3B', 'M3C']]];
const PZK = 'screens-blocks-pasos';
let PZA = (() => { try { const a = JSON.parse(localStorage.getItem(PZK)); if (Array.isArray(a) && a.length && a.every((n) => n >= 1 && n <= 4)) return a; } catch (e) {} return [1, 2]; })();   /* pasos abiertos, del más antiguo al último tocado */
let PZV = PZA.slice(), DET = 'res';
/* v11.56 · RESULTADOS con el veredicto primero: el estado y 3 cifras con su criterio; DETALLE enseña las 6 cifras de siempre (se recuerda en la sesión) */
let DETT = (() => { try { return sessionStorage.getItem('screens_detalle') === '1'; } catch (e) { return false; } })();
let MASL = (() => { try { return +localStorage.getItem('screens_mas_led') || 0; } catch (e) { return 0; } })();   /* v11.40 · el cajón MÁS AJUSTES abierto (paso 2 o 3; 0 = ninguno) */
/* los tres colores de la interfaz, con un solo significado en toda la app */
const LEY = '<span class="ley" role="note"><span title="Verde: lo que tú decides y entra en el cálculo"><i class="l-e"></i><span>Entrada</span></span><span title="Blanco: lo que sale del cálculo"><i class="l-r"></i><span>Resultado</span></span><span title="Azul: solo cambia lo que se ve, no el cálculo"><i class="l-v"></i><span>Vista</span></span></span>';
const TIPN = { INDOOR: 'Interior', OUTDOOR: 'Exterior', ESCAPARATE: 'Escaparate' };
const pzRes = (n) => { if (!R || !R.r) return ''; const { m, r } = R, sp = (a) => a.filter(Boolean).map((x) => `<span>${x}</span>`).join('<i>·</i>');
  return n === 1 ? sp([TIPN[E.tipo], E.clase === 'RENTAL' ? 'Alquiler' : 'Fija', E.transp ? 'Transparente' : ''])
    : n === 2 ? sp([`<span data-crudo>${fmt(r.ancho, 2)} × ${fmt(r.alto, 2)} m</span>`, `<span data-crudo>P${String(R.pitch).replace('.', ',')}</span>`])
    : n === 3 ? sp([`<span data-crudo>${esc(m.crm)}</span>`, `<span data-crudo>${r.cols}×${r.rows}</span>`])
    : sp([`<span data-crudo>${R.proc ? esc(R.proc.modelo) : '—'}</span>`, E.conexion === 'fibra' ? 'Fibra' : 'RJ45', E.backup ? 'Con backup' : 'Sin backup', E.marca === 'ninguno' ? '' : R.media ? `<span data-crudo>${esc(R.media.modelo)}</span>` : 'Mediaserver']); };
/* v11.64 · cada apartado plegado enseña en su cabecera lo que tiene elegido */
const rsBlk = (id) => { if (!R || !R.r) return ''; const { m, r } = R, j = (a) => a.filter(Boolean).join(' · '), p = R.proc;
  const T = (x) => (x ? tr(x) : x);
  return ({ M2A: j([`${fmt(r.ancho, 2)} × ${fmt(r.alto, 2)} m`, E.ajuste === 'margen' ? T('Hasta') + ' +' + fmt((BR['led.encaje.pasarseMax'] ?? 0.05) * 100) + ' %' : T(E.ajuste === 'cerca' ? 'Lo más cercano' : 'Que quepa'), E.dist ? fmt(+E.dist, 1) + ' m' : '']),
    M3A: j([`P${String(R.pitch).replace('.', ',')}`, `${r.resW}×${r.resH} px`]), M1B: m.crm, M2B: `${r.cols}×${r.rows} = ${nCab(r)}`,
    M3B: j([p ? p.modelo : T('Sin procesador'), entTxt(), T(E.backup ? 'con backup' : 'sin backup'), E.conexion === 'fibra' ? T('fibra') : 'RJ45', p && !p.reproductor ? T(p.escalador ? 'con escalador' : 'sin escalador') : '']),
    M3C: E.marca === 'ninguno' ? T('No') : R.media ? R.media.modelo : T('Sin modelo que valga') })[id] || ''; };
function zonas(el, AV) {
  const g = (id) => el.querySelector(`:scope > [data-blk="${id}"]`), ok = !!(R && R.r), mk = (tag, cls, html) => { const d = document.createElement(tag); d.className = cls; if (html) d.innerHTML = html; return d; };
  const A = mk('div', 'z z-a'), B = mk('div', 'z z-b'), C = mk('div', 'z z-c');
  /* RESULTADOS: se montan antes de mover los bloques, porque recogen las lecturas de Dimensiones y de Señal */
  const sub = (id, tit, ac, nodos, extra) => { const t = mk('template', ''); t.innerHTML = blk('', id, tit, ac, '', extra || ''); const b = t.content.firstChild, cu = b.querySelector('.blk-cu'); nodos.forEach((x) => x && cu.appendChild(x)); return b; };
  let res;
  if (ok) {
    const { m, r } = R, cif = (k, v, u, s, s2) => `<div class="cif"><span>${k}</span><b>${v}${u ? `<small>${u}</small>` : ''}</b><em>${s || ''}</em>${s2 ? `<em class="med">${s2}</em>` : ''}</div>`;
    const med = r.kw > 0 ? `<span>Consumo medio</span> <span data-crudo>${fmt(kwMed(r.kw), 2)}\u00a0kW</span>` : '';   /* v12.7 */
    const nMal = AV.filter((a) => a[0] === 'mal').length, niv = nMal ? 'mal' : AV.length ? 'av' : 'ok';
    const t = mk('template', ''); t.innerHTML = blk('', 'RES', 'Resultados', 'var(--verde)',
      (() => {
        const seis = `<div class="cifs">${cif('Cabinets', fmt(R.mezcla ? R.mezcla.nG + R.mezcla.nP : r.cab), '', R.mezcla ? `<span data-crudo>${R.mezcla.nG} × ${esc(R.mezcla.gr.cabAncho / 10)}×${esc(R.mezcla.gr.cabAlto / 10)} + ${R.mezcla.nP} × ${esc(m.cabAncho / 10)}×${esc(m.cabAlto / 10)}</span>` : `<span data-crudo>${esc(m.crm)} · ${String(R.pitch).replace('.', ',')} mm</span>`)}${cif('Lienzo de contenido', `${r.resW}×${r.resH}`, 'px', `<span data-crudo>${fmt(r.pix / 1e6, 2)} Mpx</span>`)}${cif('Peso', r.peso > 0 ? fmt(r.peso, 1) : '—', r.peso > 0 ? 'kg' : '', +m.cabKg > 0 ? `<span data-crudo>${fmt(m.cabKg, 1)} kg</span> <span>por cabinet</span>` : '')}${cif('Consumo máx.', r.kw > 0 ? fmt(r.kw, 2) : '—', r.kw > 0 ? 'kW' : '', R.ampCab > 0 ? `<span data-crudo>${fmt(ampT(r, R.ampCab), 1)} A · ${BR['led.linea.tension']} V</span>` : '', med)}${cif('Líneas Ethernet', r.lineas, '', E.backup ? `<span data-crudo>+ ${r.lineas} backup</span>` : 'Sin backup')}${cif('Salidas 4K', r.salidas4k, '', R.media ? 'mediaserver' : 'electrónica')}</div>`;
        const vered = `<button type="button" class="vered ${niv}" data-det="av" title="Ver los avisos"><i></i><span>${AV.length ? esc(AV[0][1]) : 'Sin avisos: todo dentro de lo recomendado'}</span>${AV.length > 1 ? `<b data-crudo>+${AV.length - 1}</b>` : ''}</button>`;
        /* v11.61 · «Por qué este equipo» también en la portada: qué cubre, desde dónde se ve nítida y por qué se ha elegido */
        const kq = BR['led.distancia.metrosPorMmPitch'] || 1, dq = +E.dist || 0;
        const porq = `<div class="porque"><div class="etq">Por qué este equipo</div><ul><li><span data-crudo>${R.mezcla ? R.mezcla.nG + ' × ' + esc(R.mezcla.gr.crm) + (R.mezcla.nP ? ' + ' + R.mezcla.nP + ' × ' + esc(m.crm) : '') : fmt(r.cab) + ' × ' + esc(m.crm)}</span> <span>cubren</span> <span data-crudo>${fmt(r.ancho, 2)} × ${fmt(r.alto, 2)} m</span></li><li><span data-crudo>P${String(R.pitch).replace('.', ',')}</span> <span>nítida desde</span> <span data-crudo>${fmt(R.pitch * kq, 1)} m</span>${dq > 0 ? ` <span>· público a</span> <span data-crudo>${fmt(dq, 1)} m</span>` : ''}</li>${altP()}${alt169()}<li>${E.crm ? (E.crmPet && E.crmPet === E.crm ? 'Ajustado a lo que pide la petición.' : 'Elegido a mano.') : 'El cabinet que cumple el brillo del entorno y el pitch de esa distancia, con prioridad al material habitual.'}</li></ul></div>`;
        const soft = globalThis.SC_SOFT ? globalThis.SC_SOFT.html(R.proc, idioma()) : '';
        if (DETT) return seis + vered + soft;
        /* estado en 4 niveles: rojo si algo no es recomendable; ámbar discontinuo si faltan datos del catálogo; ámbar si hay avisos; verde si no hay nada */
        const nDato = AV.filter((a) => a[2] === 'dato').length, est = nMal ? 'No recomendable' : E.noCat ? 'Modelo pedido no disponible' : nDato ? 'Faltan datos del catálogo' : AV.length ? (AV.length === 1 ? 'Revisa 1 aviso' : `Revisa ${AV.length} avisos`) : 'Listo para ofertar';
        const k = BR['led.distancia.metrosPorMmPitch'] || 1, dMin = R.pitch * k, d = +E.dist || 0, okD = !(d > 0) || dMin <= d + 1e-9;
        const crit = (ok, txt) => `<i class="crit ${ok ? 'si' : 'no'}" aria-label="${ok ? 'Cumple' : 'No cumple'}">${ok ? '✓' : '✗'}</i> <span>${txt}</span>`;
        const tres = `<div class="cifs cifs3">${cif('Resolución', `${r.resW}×${r.resH}`, 'px', crit(okD && !r.noCabe, okD ? `Nítida desde ${fmt(dMin, 1)}\u00a0m` : `Se ve el píxel a ${fmt(d, 1)}\u00a0m`))}${cif('Consumo máx.', r.kw > 0 ? fmt(r.kw, 2) : '—', r.kw > 0 ? 'kW' : '', R.sinConsumo ? crit(false, 'Sin dato de consumo') : crit(true, `${R.nLin}\u00a0×\u00a0${BR['led.linea.amperios']}\u00a0A al\u00a0${fmt((R.USO || 1) * 100, 0)}\u00a0%`), med)}${cif('Señal', r.lineas, r.lineas === 1 ? 'línea' : 'líneas', crit(!!R.proc, R.proc ? `${E.backup ? 'Con backup' : 'Sin backup'} · ${r.salidas4k}\u00a0×\u00a04K` : 'Sin procesador'))}</div>`;
        return `<button type="button" class="vered vered4 ${niv}${nDato && !nMal ? ' dato' : ''}" data-det="av" title="Ver los avisos"><i></i><span><strong>${est}</strong>${AV.length ? `<span>${esc(AV[0][1])}</span>` : '<span>Todo dentro de lo recomendado</span>'}</span>${AV.length > 1 ? `<b data-crudo>+${AV.length - 1}</b>` : ''}</button>` + ((a) => (a ? `<div class="altmed"><span>${esc(a[1])}</span><button type="button" class="tog mini av-aplica" data-set="${esc(a[3][0])}" data-v="${esc(a[3][1])}" title="Aplicar esta medida">Aplicar</button></div>` : ''))((R.avisos || []).find((x) => x[2] === 'alt')) + tres + porq + soft;   /* v12.16 · la otra medida pedida, a la vista bajo el título y no solo en la pestaña de avisos */
      })() +
      `<div class="dets" role="tablist">${[['res', 'Resumen'], ['mat', 'Material'], ['av', 'Avisos']].map(([k, n]) => `<button type="button" role="tab" data-det="${k}" aria-selected="${DET === k}">${n}${k === 'av' && AV.length ? `<i class="n ${niv}" data-crudo>${AV.length}</i>` : ''}</button>`).join('')}<button type="button" class="dett" data-dett aria-pressed="${DETT}" title="${DETT ? 'Volver al veredicto y las 3 cifras clave' : 'Ver las 6 cifras del detalle técnico'}">${DETT ? 'Veredicto' : 'Detalle'}</button></div><div class="det det-${DET}"></div>`, LEY, 'res');
    res = t.content.firstChild; const det = res.querySelector('.det'), de = (id, s) => { const b = g(id); return b ? [...b.querySelectorAll(s)] : []; };
    const lect = [sub('RME', 'Medida real', 'var(--marca)', de('M2A', '.blk-cu > .gran, .blk-cu > .celdas')), sub('RSE', 'Señal', 'var(--ambar)', de('M3E', '.blk-cu > .dato'), bt('ojo', 'Ver el cableado de señal', 'data-ver="senal"'))];
    { const e3 = g('M3E'); if (e3) e3.querySelectorAll('.blk-cab [data-ver="senal"], .blk-cu > .gran').forEach((o) => o.remove()); }
    /* v11.64 · ELECTRÓNICA y SEÑAL van juntas: el backup y la conexión pasan al bloque de la electrónica, que se llama «Electrónica y señal» */
    { const e3 = g('M3E'), eb = g('M3B'); if (e3 && eb) { const cu = eb.querySelector('.blk-cu'); e3.querySelectorAll('.blk-cu > *').forEach((o) => cu.appendChild(o)); e3.remove(); const tb = eb.querySelector('.blk-cab > b'); if (tb) tb.textContent = 'Electrónica y señal'; } }
    if (DET === 'res') [lect[0], g('M3D'), lect[1], g('M3F')].forEach((x) => { if (x) { x.style.gridArea = 'auto'; det.appendChild(x); } });
    else { ['M3D', 'M3F'].forEach((id) => { const b = g(id); if (b) b.remove(); });
      det.innerHTML = DET === 'mat' ? tablaMaterial() : AV.length ? `<ul class="avs">${AV.map((a) => `<li class="${a[0]}"><i></i><span>${esc(a[1])}</span>${a[3] ? `<button type="button" class="tog mini av-aplica" data-set="${esc(a[3][0])}" data-v="${esc(a[3][1])}" title="Aplicar esta alternativa">Aplicar</button>` : ''}</li>`).join('')}</ul>` : '<div class="avs-ok"><i></i>Sin avisos: todo dentro de lo recomendado</div>'; }
  } else { const t = mk('template', ''); t.innerHTML = blk('', 'RES', 'Resultados', 'var(--linea)', '', LEY, 'res'); res = t.content.firstChild; ['M3D', 'M3F'].forEach((id) => { const b = g(id); if (b) b.remove(); }); }
  PZ.forEach(([n, tit, ids]) => { const ab = PZV.includes(n), s = mk('section', 'pz' + (ab ? ' ab' : ''), `<header class="pz-cab"><button type="button" class="pz-bt" data-pz="${n}" aria-expanded="${ab}" title="${ab ? 'Plegar este paso' : 'Abrir este paso'}"><i class="pz-n" data-crudo>${n}</i><b>${tit}</b><span class="pz-res">${ab ? '' : pzRes(n)}</span></button>${bt('nuevo', 'Restablecer este paso', `data-rpz="${n}"`, 'rblk')}</header><div class="pz-cu"></div>`); s.dataset.pzs = n; const cu = s.lastChild; ids.forEach((id, i) => { const b = g(id); if (!b) return; b.style.gridArea = 'auto';
    /* v11.40 · VISTA ÚNICA: en los pasos 2 y 3 lo básico se ve y lo profesional (resolución; reparto de cabinets) va en su cajón MÁS AJUSTES */
    if (i > 0 && (n === 2 || n === 3)) { const k = (RBLK[id] || []).filter((x) => JSON.stringify(E[x]) !== JSON.stringify(DEF[x])).length, abre = MASL === n;
      const d = mk('div', 'mas' + (abre ? ' abierto' : '') + (k ? ' con' : ''), `<button type="button" class="mas-bt" data-masl="${n}" aria-expanded="${abre}"><span>Más ajustes</span>${k ? `<b class="mas-n" title="Ajustes cambiados" data-crudo>${k}</b>` : ''}<i class="mas-fl" aria-hidden="true"></i></button><div class="mas-cuerpo"${abre ? '' : ' hidden'}></div>`);
      d.lastChild.appendChild(b); cu.appendChild(d); return; }
    cu.appendChild(b); }); A.appendChild(s); });
  ['S1A', 'S1B'].forEach((id) => { const b = g(id); if (b) { b.style.gridArea = 'auto'; B.appendChild(b); } });
  /* controles de VISTA, rotulados como tales: no cambian el cálculo */
  { const cab = B.querySelector('[data-blk="S1B"] .blk-cab'), pe = cab && cab.querySelector('.pestanas'), pl = B.querySelector('[data-blk="S1B"] .lienzo > .cosidos.planos'); if (pe) pe.insertAdjacentHTML('beforebegin', '<span class="vis-r">Vista</span>'); if (pl) { pl.classList.add('vis'); const sp = pl.querySelector('span'); if (sp) sp.className = 'vis-r'; }
    const lz = B.querySelector('[data-blk="S1B"] .lienzo'), ctl = lz ? [...lz.querySelectorAll(':scope > .cosidos, :scope > .mangas')] : []; if (ctl.length) { const ti = mk('div', 'tira'); ctl.sort((a, b) => a.classList.contains('planos') - b.classList.contains('planos')).forEach((c) => ti.appendChild(c)); lz.insertAdjacentElement('afterbegin', ti); lz.classList.add('con-tira'); lz.closest('.blk').classList.add('tira-b'); }
    }
  C.appendChild(res); el.replaceChildren(A, B, C);
}
/* ningún paso se corta: si los abiertos no caben en la columna, se pliega el más antiguo (nunca el último que se ha tocado) */
const pzDesborda = () => { const a = document.querySelector('#rejilla .z-a'); if (!a || getComputedStyle(a).display === 'contents') return false; return [...a.querySelectorAll('.pz.ab .pz-cu')].some((c) => c.scrollHeight > c.clientHeight + 2) || a.scrollHeight > a.clientHeight + 2; };
/* si un paso abierto él solo tampoco cabe (portátil pequeño), sus apartados se ven de uno en uno: se pliegan los demás y cada cabecera abre el suyo */
const SUB = {};
function paginaPaso() { const pz = document.querySelector('#rejilla .z-a .pz.ab'); if (!pz) return; const n = +pz.dataset.pzs, bl = [...pz.querySelectorAll(':scope > .pz-cu > .blk')]; if (bl.length < 2) return;
  const ab = bl.find((b) => b.dataset.blk === SUB[n]) || bl[0]; pz.classList.add('pag'); bl.forEach((b) => { b.classList.toggle('sub-ab', b === ab); const c = b.querySelector('.blk-cab'); { let rs = c.querySelector('.blk-rs'); const tx = rsBlk(b.dataset.blk); if (!rs && tx) { rs = document.createElement('span'); rs.className = 'blk-rs'; rs.setAttribute('data-crudo', ''); const bb = c.querySelector(':scope > b'); (bb || c.firstChild).after(rs); } if (rs) rs.textContent = tx; } c.setAttribute('data-sub', b.dataset.blk); c.setAttribute('role', 'button'); c.tabIndex = 0; c.setAttribute('aria-expanded', b === ab); }); }
let PZFIT = null;   /* el último reparto de pasos que cupo, para acertar a la primera en los siguientes repintados */
function pintaRejilla() {
  const clave = PZA.join() + '|' + innerWidth + 'x' + innerHeight;
  PZV = PZFIT && PZFIT[0] === clave ? PZFIT[1].slice() : PZA.slice();
  pintaRejilla0(); if (!pzDesborda()) return; if (PZV.length < 2) { paginaPaso(); return; }
  /* no caben: se queda el último tocado y se van sumando los demás, del más reciente al más antiguo, mientras quepan */
  const orden = PZA.slice().reverse(); let ok = [orden[0]];
  for (const n of orden.slice(1)) { PZV = ok.concat(n); pintaRejilla0(); if (!pzDesborda()) ok = PZV.slice(); }
  PZV = ok.slice().sort((a, b) => a - b); PZFIT = [clave, PZV.slice()]; pintaRejilla0(); if (PZV.length === 1 && pzDesborda()) paginaPaso();
}
function pintaRejilla0() {
  const el = $('#rejilla'); if (!el) return;
  const TIPOS = [['INDOOR', 'Interior'], ['OUTDOOR', 'Exterior'], ['ESCAPARATE', 'Escaparate']];
  /* DIMENSIONES (M2A): lo que se pide (ancho, alto, formato, ajuste) y cómo queda con cabinets enteros, en un solo bloque */
  const dec = E.uni === 'm' ? 2 : 0, cel = (k, v) => `<div class="cel"><span>${k}</span><b>${v}</b></div>`;
  const dimEntra = `<div class="fila">${num('w', 'Ancho', +(E.w * UNI[E.uni]).toFixed(dec), E.uni, .1 * UNI[E.uni])}${num('h', 'Alto', +(E.h * UNI[E.uni]).toFixed(dec), E.uni, .1 * UNI[E.uni])}</div><div class="fila tres" role="group" aria-label="Ajustar el alto a un formato">${[['16:9', 9 / 16], ['4:3', 3 / 4], ['1:1', 1], ['9:16', 16 / 9]].map((f) => `<button type="button" class="tog" data-formato="${f[1]}" title="Pone el alto que corresponde a ${f[0]} con este ancho">${f[0]}</button>`).join('')}</div><div class="fila tres" role="group" aria-label="Cómo se ajusta a cabinets enteros">${tog(E.ajuste === 'dentro', 'data-set="ajuste" data-v="dentro" title="Cabinets enteros sin pasarse nunca de la medida"', 'Que quepa')}${tog(E.ajuste === 'margen', 'data-set="ajuste" data-v="margen" title="Que quepa, pero admite pasarse un poco de la medida (hasta el margen configurado) para no perder una fila o una columna; se avisa"', 'Hasta +' + fmt((BR['led.encaje.pasarseMax'] ?? 0.05) * 100) + ' %')}${tog(E.ajuste === 'cerca', 'data-set="ajuste" data-v="cerca" title="Cabinets enteros lo más cerca posible de la medida, aunque se pase"', 'Lo más cercano')}</div>`;
  const dimUni = `<div class="pestanas" role="group" aria-label="Unidad de las medidas">${['m', 'cm', 'mm'].map((u) => `<button type="button" data-set="uni" data-v="${u}" aria-pressed="${E.uni === u}" style="text-transform:none">${u}</button>`).join('')}</div>`;
  const TIC = { INDOOR: 'eInt', OUTDOOR: 'eExt', ESCAPARATE: 'eEsc' }, tipoBt = (t) => tog(E.tipo === t[0], `data-set="tipo" data-v="${t[0]}"`, t[1], TIC[t[0]]);
  let h = blk('m1a', 'M1A', 'Entorno y uso', 'var(--azul)', `<div class="fila ico">${tipoBt(TIPOS[0])}${tipoBt(TIPOS[1])}</div><div class="fila ico">${tipoBt(TIPOS[2])}${tog(E.transp, 'data-set="transp" data-v="' + (E.transp ? '' : '1') + '" title="LED transparente: solo las familias HOLO y T·Glass"', 'Transparente', 'eTra')}</div><div class="fila ico">${tog(E.clase === 'INSTALL', 'data-set="clase" data-v="INSTALL"', 'Fija', 'eFija')}${tog(E.clase === 'RENTAL', 'data-set="clase" data-v="RENTAL"', 'Alquiler', 'eAlq')}</div>` +
    (E.tipo !== 'INDOOR' ? `<div class="fila ico">${tog(E.sol === 'directo', 'data-set="sol" data-v="directo" title="A pleno sol: solo cabinets de ' + SOL_DIRECTO + ' nits o más"', 'Sol directo', 'eSol')}${tog(E.sol === 'indirecto', 'data-set="sol" data-v="indirecto" title="A la sombra o con sol indirecto: cabinets de ' + SOL_INDIRECTO + ' a ' + SOL_DIRECTO + ' nits"', 'Sol indirecto', 'eNube')}</div>` : '') +
    `<div class="fila ico">${tog(E.gold, 'data-set="gold" data-v="' + (E.gold ? '' : '1') + '" title="Cerca del mar o con mucha humedad: cabinets tropicalizados con contactos de oro"', 'Marino / tropical', 'eMar')}${tog(E.protegido, 'data-set="protegido" data-v="' + (E.protegido ? '' : '1') + '" title="Al alcance del público: LED protegido contra golpes y contacto"', 'Alcance público', 'ePub')}</div>` +
    (R && R.r ? paso(IC.nits + ' Nits mín.', fmt(R.nits), 'data-nits="-1" aria-label="Menos brillo mínimo"', 'data-nits="1" aria-label="Más brillo mínimo"', 'lin') : '') + (R && R.relajado ? `<div class="nota" style="color:var(--ambar)">${esc(R.relajado)}</div>` : ''));
  if (!R || R.vacio) {
    const msg = R && R.error ? R.error : ESTADO === 'cargando' ? 'Cargando el catálogo…' : ESTADO === 'error' ? 'No se ha podido leer el catálogo. Comprueba la conexión y pulsa REINTENTAR.' : 'No hay modelos en el catálogo para este entorno.';
    const TIT = { m1b: 'Cabinet', m2b: 'Cabinets', s1a: 'Simulación a escala', s1b: 'Cableado', m3a: 'Resolución', m3b: 'Electrónica', m3c: 'Mediaserver', m3d: 'Instalación', m3e: 'Señal', m3f: 'Alimentación' }, reint = ESTADO === 'error' ? '<button type="button" class="calcular" data-reintenta style="display:block;margin:calc(var(--u)*10) auto 0">REINTENTAR</button>' : '';   /* v10.48 · cada bloque con su nombre y el aviso (con REINTENTAR) en el primero */
    h += blk('m2a', 'M2A', 'Dimensiones', 'var(--marca)', dimEntra + distCtl(), dimUni) + ['m1b', 'm2b', 's1a', 's1b', 'm3a', 'm3b', 'm3c', 'm3d', 'm3e', 'm3f'].map((a) => blk(a, a.toUpperCase(), TIT[a], 'var(--linea)', a === 's1a' || a === 'm1b' ? `<div class="nota" style="margin:auto;font-size:calc(var(--u)*${a === 'm1b' ? 15 : 20});text-align:center">${msg}${reint}</div>` : '', '', a[0] === 's' ? 'pant' : '', '')).join('');
    el.innerHTML = h; zonas(el, []); return;
  }
  const { m, r } = R, ip = R.pitches.indexOf(R.pitch), ORIG = { pedido: ['ok', 'Pitch pedido por ti', 'Pedido'], cercano: ['av', 'El más cercano al ' + E.pitch + ' que pediste', 'Cercano a ' + E.pitch], distancia: ['ok', 'Elegido por la distancia del público: ' + fmt(E.dist, 1) + ' m', 'Por distancia'], auto: ['av', 'Automático: el más fino', 'Automático'], distDef: ['ok', 'Elegido para verse bien a ' + distDef() + ' m: cámbialo con la distancia de visionado', 'A ' + distDef() + ' m'], stock: ['ok', 'Sin pitch ni distancia: el pitch más grande en stock que encaja con la medida', 'Por stock'], resolucion: ['ok', 'Elegido para llegar a ' + E.resMin, 'Por ' + E.resMin], sinres: ['av', 'Ningún pitch llega a ' + E.resMin + ' con esta medida: el más fino', 'No llega a ' + E.resMin], elegido: ['ok', 'Elegido a mano', 'A mano'], peticion: ['ok', 'Ajustado a lo que pide la petición', 'Por petición'] }[R.origen];

  const foto = m.urlFoto ? `<img src="${esc(m.urlFoto)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.outerHTML='&lt;div class=&quot;sinfoto&quot;&gt;sin foto&lt;/div&gt;'">` : '<div class="sinfoto">sin foto</div>';
  h += blk('m1b', 'M1B', 'Cabinet', 'var(--violeta)', `<select class="sel" data-crm aria-label="Modelo de cabinet" title="Elegir el cabinet a mano: todos los modelos de este entorno, agrupados por pitch">${R.pitches.map((pt) => `<optgroup label="P${String(pt).replace('.', ',')}">${R.lista.filter((x) => x.pitch === pt).map((x) => `<option value="${esc(x.crm)}"${x.crm === m.crm ? ' selected' : ''}${enStock(x) ? ' class="stk"' : ''}>${esc(x.crm)}${marcaStock(x)}</option>`).join('')}</optgroup>`).join('')}</select><div class="cabmini">${foto}<div style="min-width:0;flex:1">${dato('Cabinet', `${m.cabAncho}×${m.cabAlto} mm${m.girado ? ' ⟳' : ''}`)}${dato('Píxeles', `${m.cabPixAncho}×${m.cabPixAlto}`)}${dato('Brillo', m.nits ? fmt(m.nits) + ' nits' : '—')}${dato('Refresco', m.hz ? fmt(m.hz) + ' Hz' : '—')}</div></div><div class="fila envuelve">${FICHA.stockIc ? (esInterno() ? `<button type="button" class="stk-btn" popovertarget="stk-pop" aria-label="Ver el stock y alternativas" title="Ver el stock y alternativas">${FICHA.stockIc(enStock(m), nivelStock(m))}</button>` : FICHA.stockIc(enStock(m))) : ''}<span class="chip">${esc(m.family || '')}</span>${stockInterno(m, r.cab)}</div>` + (R.holo ? `<div class="nota">HOLO · ${R.holo.bot ? 'dos filas contrapuestas de ' + R.holo.top + ' + ' + R.holo.bot + ' mm' : 'una fila de ' + R.holo.top + ' mm'} · caja de drivers de ${HOLO_DRIVER} mm${R.holo.comb ? ' · ' + R.holo.comb.cA * r.rows + ' × ' + esc(R.holo.comb.mA.crm) + ' + ' + R.holo.comb.cE * r.rows + ' × ' + esc(R.holo.comb.mE.crm) : ''}</div>` : '') + (R.alt ? `<div class="nota alt" style="color:var(--ambar);white-space:nowrap;overflow:hidden;flex:none" title="${esc(R.alt)}">${esc(R.altCorto)}</div>` : ''), `<button type="button" class="tog mini" data-set="giro" data-v="${E.giro ? '' : '1'}" aria-pressed="${!!(E.giro && R.giraPosible)}"${R.giraPosible ? '' : ' disabled'} title="${R.giraPosible ? 'Girar el cabinet 90°: se monta tumbado o de pie' : 'Este cabinet es cuadrado: girarlo no cambia nada'}">${IC.gira}90°</button>` + (R.mezclaPosible ? `<button type="button" class="tog mini" data-set="mezcla" data-v="${E.mezcla !== false ? '' : '1'}" aria-pressed="${E.mezcla !== false}" title="Combinar cabinets de 100 y de 50 de la misma serie para llegar a la medida con menos piezas">100+50</button>` : '') + bt('ojo', 'Ver la ficha completa del cabinet', 'data-ver="equipo"'));
  h += blk('s1a', 'S1A', 'Simulación a escala', 'var(--marca)', `<div class="lienzo">${svgSim()}<div class="simctl">${simCustom()}</div></div>`, bt('copia', 'Copiar una captura de esta pantalla', 'data-copia="S1A"') + bt('ojo', 'Ver en grande', 'data-ver="sim"'), 'pant');
  const V = VISTAS[E.vista] || VISTAS[0]; ZB = true;
  h += blk('s1b', 'S1B', ['Cableado', 'Cableado', 'Visionado', 'Conexión'][VISTAS.indexOf(V)] || V[3](), 'var(--azul)', `<div class="lienzo papel">${V[2]()}${V[0] === 'senal' || V[0] === 'elec' ? cosidoCtl(V[0]) : ''}</div>`, `<div class="pestanas" role="group" aria-label="Qué se ve en esta pantalla">${VISTAS.map((v, i) => `<button type="button" data-vista="${i}" aria-pressed="${i === E.vista}">${v[1]}</button>`).join('')}</div>` + bt('copia', 'Copiar una captura de esta pantalla', 'data-copia="S1B"') + bt('ojo', 'Ver en grande', 'data-ver="vista"'), 'pant');
  ZB = false;
  const formato = formatoLed(r).txt;
  const sob = sobraTxt(r);
  h += blk('m2a', 'M2A', 'Dimensiones', 'var(--marca)', dimEntra + distCtl() + `<div class="gran med" title="Medida real con cabinets enteros">${fmt(r.ancho * 100)}<small>×</small> ${fmt(r.alto * 100)}<small>cm · ${sob}</small></div><div class="celdas">${cel('Diagonal', fmt(R.diag * 100) + ' cm·' + fmt(R.diag / .0254) + '″')}${cel('Formato', formato)}${cel('Superficie', fmt(r.ancho * r.alto, 2) + ' m²')}${cel('Fondo', m.thick ? fmt(m.thick) + ' mm' : '—')}</div>`, dimUni);

  /* RESOLUCIÓN (M3A): el pitch (con el origen de la elección), la distancia del público, la resolución que sale y la mínima que se pide */
  h += blk('m3a', 'M3A', 'Resolución', 'var(--azul)', `${paso(`Pitch (mm)${R.origen === 'stock' && !esInterno() ? '' : `<span class="chip ${ORIG[0]}" title="${esc(ORIG[1])}">${ORIG[2]}</span>`}`, String(R.pitch).replace('.', ','), 'data-pitch="-1" aria-label="Pitch más fino" title="Pitch más fino"' + (ip <= 0 ? ' disabled' : ''), 'data-pitch="1" aria-label="Pitch más grueso" title="Pitch más grueso"' + (ip >= R.pitches.length - 1 ? ' disabled' : ''), 'eti')}<div class="res-man" title="Escribe la resolución que necesitas: se ajustan las columnas y las filas"><input type="number" inputmode="numeric" data-res="w" value="${r.resW}" min="1" aria-label="Resolución horizontal en píxeles"><span>×</span><input type="number" inputmode="numeric" data-res="h" value="${r.resH}" min="1" aria-label="Resolución vertical en píxeles"><span>px</span><small>${fmt(r.pix / 1e6, 2)} Mpx${R.nivel[0] ? ' · ' + R.nivel[0] : ''}</small></div><div class="fila tres op"><span>Mínima</span>${[['', 'Auto', 0, 0], ['HD', 'HD', 1280, 720], ['FHD', 'FHD', 1920, 1080], ['4K', '4K', 3840, 2160]].map((x) => tog(E.resMin === x[0], `data-set="resMin" data-v="${x[0]}" title="${x[0] ? (r.resW >= x[2] && r.resH >= x[3] ? 'Esta pantalla llega a ' + x[1] + '. ' : 'Esta pantalla no llega a ' + x[1] + '. ') + 'Pulsa para elegir el pitch que llegue al menos a ' + x[1] : 'Sin resolución mínima'}"`, (x[0] && r.resW >= x[2] && r.resH >= x[3] ? '✓' : '') + x[1])).join('')}</div>`);
  const cs = Math.min(84 / r.cols, 84 / r.rows);
  h += blk('m2b', 'M2B', 'Cabinets', 'var(--violeta)', `<div class="fila"><div class="rej-cab" style="grid-template-columns:repeat(${r.cols},calc(var(--u) * ${cs.toFixed(2)}));grid-auto-rows:calc(var(--u) * ${(cs * Math.min(1.6, m.cabAlto / m.cabAncho)).toFixed(2)})">${R.mezcla ? Array.from({ length: Math.min(r.cols * r.rows, 400) }, (_, i) => { const c = i % r.cols, f = Math.floor(i / r.cols); return f % 2 === 0 ? `<i style="grid-row:${f + 1}${f + 1 < r.rows ? '/span 2' : ''};grid-column:${c + 1}"></i>` : ''; }).join('') : '<i></i>'.repeat(Math.min(r.cab, 400))}</div><div class="gran" style="flex:1;text-align:right">${fmt(nCab(r))}<small>ud</small></div></div><div class="fila dos">${paso('Columnas', r.cols, 'data-cf="c" data-d="-1" aria-label="Una columna menos"', 'data-cf="c" data-d="1" aria-label="Una columna más"')}${paso('Filas', r.rows, 'data-cf="f" data-d="-1" aria-label="Una fila menos"', 'data-cf="f" data-d="1" aria-label="Una fila más"')}</div>`);
  /* INSTALACIÓN (M3D): peso, mantenimiento, receiving card y grosor, como la tarjeta de la clásica */
  h += blk('m3d', 'M3D', 'Instalación', 'var(--magenta)', `${r.peso > 0 ? `<div class="gran">${fmt(r.peso, 1)}<small>kg</small></div><div class="nota">peso total de la pantalla</div>` : ''}${+m.cabKg > 0 ? dato('Por cabinet', fmt(m.cabKg, 1) + ' kg') : ''}${dato('Mantenimiento', esc(m.mant || m.mantenimiento || '—'))}${dato('Receiving card', esc(m.card || '—'))}${dato('Grosor', m.thick ? fmt(m.thick) + ' mm' : '—')}`);
  /* v11.61 · con 3 líneas o más, el reparto en trifásica: líneas alternas a L1, L2 y L3 y la corriente de cada fase */
  h += blk('m3f', 'M3F', 'Alimentación', 'var(--rojo)', `${r.kw > 0 ? `<div class="gran">${fmt(r.kw, 2)}<small>kW máx.</small></div>` : ''}${R.ampCab > 0 ? dato('Corriente', fmt(ampT(r, R.ampCab), 1) + ' A · ' + BR['led.linea.tension'] + ' V' + (R.ampOrigen === 'catalogo' ? ' (fabricante)' : ' (FP ' + fmt(R.FP, 2) + ')')) + dato('Líneas de 16 A', R.nLin) + (fases() ? dato('Fases L1/L2/L3', fases()) : '') + (R.btu > 0 ? dato('Calor', fmt(R.btu) + ' BTU/h') : '') : ''}${+m.wMax > 0 || R.ampCab > 0 ? dato('Por cabinet', [+m.wMax > 0 ? fmt(m.wMax) + ' W' : '', R.ampCab > 0 ? fmt(R.ampCab, 2) + ' A' : ''].filter(Boolean).join(' · ')) : ''}${!(r.kw > 0) && !(R.ampCab > 0) ? '<div class="nota">Sin datos de consumo en el catálogo.</div>' : ''}`, bt('ojo', 'Ver el reparto eléctrico', 'data-ver="elec"'));
  h += blk('m3e', 'M3E', 'Señal', 'var(--ambar)', `<div class="gran">${r.lineas}<small>línea${r.lineas > 1 ? 's' : ''} Ethernet</small></div><div class="fila dos bkp">${tog(E.backup, 'data-set="backup" data-v="1" title="Un segundo cable por puerto, que entra por el último cabinet de cada cadena: + ' + r.lineas + ' cables Cat6"', 'Con backup')}${tog(!E.backup, 'data-set="backup" data-v=""', 'Sin backup')}</div><div class="fila tres op"><span>Conexión</span>${tog(E.conexion === 'directo', 'data-set="conexion" data-v="directo" title="Del procesador a los cabinets por cable de red"', 'RJ45')}${tog(E.conexion === 'fibra', 'data-set="conexion" data-v="fibra" title="Del procesador a los cabinets por fibra óptica"', 'Fibra')}</div>${dato('Cosido', R.cosido + (E.cosido === 'auto' ? ' (auto)' : ''))}<div class="fila tres op"><span>Cuadros</span>${['50', '60', '120'].map((z) => tog(String(E.hz || 60) === z, `data-set="hz" data-v="${z}" title="Imágenes por segundo de la señal: a más hercios, menos píxeles por puerto"`, z + ' Hz')).join('')}</div><div class="fila dos op"><span>Color</span>${tog(+E.bits !== 10, 'data-set="bits" data-v="8"', '8 bit')}${tog(+E.bits === 10, 'data-set="bits" data-v="10" title="A 10 bit cada puerto carga menos píxeles y quedan fuera los equipos que solo trabajan a 8 bit"', '10 bit')}</div><div class="fila dos op"><span>Imagen</span>${tog(E.v3d, `data-set="v3d" data-v="${E.v3d ? '' : '1'}" title="3D activo: dos imágenes por cuadro, cada puerto carga la mitad de píxeles"`, '3D')}${tog(E.hdr, `data-set="hdr" data-v="${E.hdr ? '' : '1'}" title="HDR: la señal va a 10 bit y quedan fuera los equipos que solo trabajan a 8 bit"`, 'HDR')}</div>${dato('Salidas 4K', r.salidas4k)}`, bt('ojo', 'Ver el cableado de señal', 'data-ver="senal"'));
  const p = R.proc, me = R.media;
  h += blk('m3b', 'M3B', 'Electrónica', 'var(--marca)', (p ? `<div style="font-weight:800;font-size:calc(var(--u)*19);line-height:1.15">${R.procs.length > 1 ? `<select class="sel" data-proc aria-label="Procesador" title="Elegir otro procesador de los que valen para este proyecto">${R.procs.map((x, i) => `<option value="${esc(x.modelo)}"${x === p ? ' selected' : ''}>${esc(x.modelo)}${i ? '' : ' · recomendado'}</option>`).join('')}</select>` : esc(p.modelo)}<div class="nota">${esc(p.marca)} · ${p.reproductor ? 'reproductor con controladora' : p.escalador ? 'con escalador' : 'sin escalador'}</div></div>${dato('Puertos', esc(p.puertos))}` : ('<div class="nota">Sin procesador que cubra este proyecto con estas opciones.</div>' + R.porque.slice(0, 2).map((q) => `<div class="nota">${esc(q.d.modelo)}: le falta ${esc(q.f.join(' · '))}</div>`).join('') + `<div class="nota">${pruebaSinProc()}</div>`)) + `<div class="fila tres op"><span>Escalador</span>${tog(E.escalador === 'con', 'data-set="escalador" data-v="con"', 'Con')}${tog(E.escalador === 'sin', 'data-set="escalador" data-v="sin"', 'Sin')}${tog(E.escalador === 'indiferente', 'data-set="escalador" data-v="indiferente" title="Da igual que el procesador lleve escalador o no"', 'Igual')}</div>` + entCtl() + entAvisos(p).map((a) => `<div class="nota cn-av">${a}</div>`).join(''), bt('ojo', 'Ver la electrónica completa', 'data-ver="equipo"'));
  /* MEDIASERVER (M3C): bloque propio, con marca, Dante y elección del modelo, como en la clásica */
  const conMs = E.marca !== 'ninguno';
  h += blk('m3c', 'M3C', 'Mediaserver', 'var(--azul)', `<div class="fila tres op"><span>Añadir</span>${tog(conMs, 'data-set="marca" data-v="todos" title="Añadir un servidor de contenidos"', 'Sí')}${tog(!conMs, 'data-set="marca" data-v="ninguno"', 'No')}</div>` + (conMs ? `<div class="fila tres op"><span>Marca</span>${tog(E.marca === 'todos', 'data-set="marca" data-v="todos"', 'Todas')}${tog(E.marca === 'novastar', 'data-set="marca" data-v="novastar"', 'Nova')}${tog(E.marca === 'pixelhue', 'data-set="marca" data-v="pixelhue"', 'Pixel')}</div><div class="fila tres op"><span>Audio Dante</span>${tog(E.dante, 'data-set="dante" data-v="1" title="Solo servidores con audio por red Dante"', 'Sí')}${tog(!E.dante, 'data-set="dante" data-v=""', 'No')}</div>` + (me ? `<select class="sel" data-media aria-label="Mediaserver" title="Elegir otro mediaserver de los que valen para este proyecto">${R.medias.map((x, i) => `<option value="${esc(x.modelo)}"${x === me ? ' selected' : ''}>${esc(x.modelo)}${i ? '' : ' · recomendado'}</option>`).join('')}</select><div class="nota">${esc(me.marca)} · ${me.out4k} salida${me.out4k > 1 ? 's' : ''} 4K (hacen falta ${me.need})</div>` : '<div class="nota" style="color:var(--ambar)">Ningún mediaserver cubre este proyecto con esta marca y estas opciones.</div>') : '<div class="nota">Servidor de contenidos para la pantalla. Actívalo si el proyecto lo lleva.</div>'), conMs && me ? bt('ojo', 'Ver la ficha del mediaserver', 'data-ver="equipo"') : '');
  /* v11.16 · avisos del cálculo (los mismos textos que ya salían repartidos por los bloques), para el veredicto de RESULTADOS */
  const AV = []; if (E.uds > 1) AV.push(['av', 'La petición es de ' + E.uds + ' pantallas iguales: este cálculo es de UNA; multiplica material y presupuesto por ' + E.uds + '.']); if (E.marco) AV.push(['av', 'Pide marco: no es una pieza del catálogo, hay que consultarlo.']); if (!p) AV.push(['mal', 'Sin procesador que cubra este proyecto con estas opciones: cambia el backup, la conexión o el escalador.']); if (conMs && !me) AV.push(['av', 'Ningún mediaserver cubre este proyecto con esta marca y estas opciones.']); if (R.relajado) AV.push(['av', R.relajado]); if (R.origen === 'cercano' || R.origen === 'sinres') AV.push(['av', ORIG[1]]); if (R.alt) AV.push(['av', R.alt]); (R.avisos || []).forEach((a) => AV.push(a)); entAvisos(p).forEach((a) => AV.push(['av', a])); AV.sort((a, b) => (a[0] === 'mal' ? 0 : a[2] === 'alt' ? 2 : 1) - (b[0] === 'mal' ? 0 : b[2] === 'alt' ? 2 : 1));   /* v12.16 · la alternativa de medida pedida va la última */
  el.innerHTML = h; zonas(el, AV);
}
function pintaPie() {
  /* el resultado aparece en la propia casilla de la petición, destacado; al tocarlo vuelve a ser casilla de escribir */
  const res = $('#pide-res'), inp = $('#pide'); if (!res) return;
  const ver = !!(R && R.r) && !EDITA && USADO;
  res.hidden = true; inp.style.visibility = '';   /* v12.14 · la casilla es solo para pegar o escribir la petición: el resultado ya no la tapa */
  if (ver) res.innerHTML = `<span>PANTALLA LED ${esc(R.m.crm)} · ${fmt(R.r.ancho * 100)} × ${fmt(R.r.alto * 100)} cm · ${fmt(R.diag / .0254)}″ · ${R.r.cols}×${R.r.rows} = ${nCab(R.r)} cabinet${nCab(R.r) === 1 ? '' : 's'}</span><span> · ${R.r.resW}×${R.r.resH} px${R.r.peso > 0 ? ' · ' + fmt(R.r.peso) + ' kg' : ''}${R.r.kw > 0 ? ' · ' + fmt(R.r.kw, 2) + ' kW' : ''} · ${R.r.lineas} línea${R.r.lineas > 1 ? 's' : ''}</span>`;
  $('#pie-l').innerHTML = '<span class="nota" data-aviso-calc role="note" title="Cálculo automático que puede contener errores: revísalo antes de presupuestar o instalar."><svg class="av-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.6 2.4 20.2h19.2z"/><path d="M12 9.6v5"/><path d="M12 17.6h.01"/></svg><span>Cálculo automático que puede contener errores: revísalo antes de presupuestar o instalar.</span></span>';
}
/* ningún texto de una línea se parte ni se corta: si no cabe, se le va bajando la letra hasta que quepa */
function encoge(el, min = 7) { if (!el || !el.clientWidth) return; el.style.fontSize = ''; let f = parseFloat(getComputedStyle(el).fontSize); min = Math.min(min, f * .6);   /* v11.14 · en ventanas pequeñas la letra ya es menuda: el tope baja con ella */ for (let i = 0; i < 40 && el.scrollWidth > el.clientWidth + 1 && f > min; i++) { f *= .96; el.style.fontSize = f + 'px'; } }
/* v10.48 · el texto guía de la casilla de petición: el más largo que quepa entero (antes se cortaba en el móvil y la tableta) */
let ctxP = null;
function ajustaPhPide() { const i = $('#pide'); if (!i || !i.clientWidth) return; const cs = getComputedStyle(i), libre = i.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 4, ls = parseFloat(cs.letterSpacing) || 0; ctxP = ctxP || document.createElement('canvas').getContext('2d'); ctxP.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  const ph = ['Pega aquí tu petición'].find((x) => { const t = tr(x); return ctxP.measureText(t).width + t.length * ls <= libre; }) || 'Pega aquí tu petición'; if (i.dataset.ph !== ph) { i.dataset.ph = ph; i.placeholder = ph; } }
/* v10.63 · casillas numéricas: si el valor no cabe entero (3000 en mm), se reduce la letra; nunca se corta */
function encogeIn(i) { i.style.removeProperty('font-size'); if (!i.clientWidth) return; let fs = parseFloat(getComputedStyle(i).fontSize), k = 0; while (i.scrollWidth > i.clientWidth + .5 && fs > 10 && k++ < 30) { fs -= .5; i.style.setProperty('font-size', fs + 'px'); } }
/* v11.14 · desplegables de la rejilla: si el nombre elegido no cabe entero, se reduce la letra (nunca se corta) */
function encogeSel(sl) { sl.style.removeProperty('font-size'); if (!sl.clientWidth || !sl.options.length) return; const cs = getComputedStyle(sl), t = (sl.options[sl.selectedIndex] || sl.options[0]).text, libre = sl.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 26; ctxP = ctxP || document.createElement('canvas').getContext('2d'); let fs = parseFloat(cs.fontSize); ctxP.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`; const w = ctxP.measureText(t).width; if (w > libre && libre > 0) sl.style.setProperty('font-size', Math.max(fs * .6, fs * libre / w).toFixed(2) + 'px'); }
/* v11.65 · los controles de la simulación nunca pisan los carteles del dibujo (cuadros de datos, cotas, la pantalla): se prueban tres
   disposiciones (en fila, en dos filas, compacta) y se queda la primera que no toca nada; si ninguna, la compacta y un poco más pequeña */
function ajustaSim() {
  document.querySelectorAll('.lienzo > .simctl').forEach((sc) => {
    const lz = sc.parentElement, svg = lz.querySelector(':scope > svg'); if (!svg) return; const L = lz.getBoundingClientRect(); if (!L.width) return;
    const obs = [...svg.querySelectorAll('rect[rx], text, image[clip-path], foreignObject')].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 2 && r.height > 2 && r.width * r.height < L.width * L.height * .5);
    const toca = () => [...sc.querySelectorAll(':scope > .elev, .simcu > .g')].some((c) => { const a = c.getBoundingClientRect(); return obs.some((o) => a.left < o.right - 1 && a.right > o.left + 1 && a.top < o.bottom - 1 && a.bottom > o.top + 1); });
    const M = ['', 'apila', 'apila compacta'];
    sc.style.transform = ''; for (const m of M) { sc.className = 'simctl ' + m; if (!toca()) return; }
    for (const k of [0.9, 0.8, 0.7]) { sc.style.transform = `scale(${k})`; if (!toca()) return; }
  });
}
/* v11.67 · en los bloques de RESULTADOS que nombran un equipo, si hay sitio: su foto oficial (el ojo abre las
   fichas en grande) y los enlaces a su PDF y a su página (la web del distribuidor, la web del fabricante o el fabricante). Si no cabe, primero se quita la foto y después todo */
function prodCifrasS() {
  if (!R || !R.r || matchMedia('(max-width: 559px)').matches) return;
  const web = (x) => (globalThis.SC_WEB ? globalThis.SC_WEB(x.id || String(x.modelo || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), x.marca) : null);
  const tira = (foto, ln, nom, mini) => `<div class="cp${mini ? ' mini' : ''}">${foto && !mini ? `<button type="button" class="cp-foto" data-ver="equipo" title="Ver la ficha en grande" aria-label="Ver la ficha en grande · ${esc(nom)}"><img src="${esc(foto)}" alt="" loading="lazy" onerror="this.closest('.cp-foto').remove()"><span class="cp-ojo">${IC.ojo}</span></button>` : ''}<div class="cp-ln"><b class="cp-n" data-crudo>${esc(nom)}</b>${ln.map(([u, t]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${t} ↗</a>`).join('')}</div></div>`;
  const { m } = R, p = R.proc, pw = p ? web(p) : null;
  [['M3D', m.urlFoto, [m.crm ? ['https://traulux.net/buscar/?q=' + encodeURIComponent(m.crm), 'traulux.net'] : null], m.crm],
   ['RSE', p && p.front, p ? [pw && pw.pdf ? [pw.pdf, 'PDF'] : null, pw && pw.web ? [pw.web, pw.charmex ? 'charmex.net' : tr('Fabricante')] : (p.urlFab || p.url) ? [p.urlFab || p.url, tr('Fabricante')] : null] : [], p && p.modelo]].forEach(([id, foto, ln, nom]) => {
    const b = document.querySelector(`#rejilla [data-blk="${id}"]`), cu = b && b.querySelector('.blk-cu'); ln = (ln || []).filter(Boolean); if (!cu || cu.querySelector('.cp') || (!foto && !ln.length)) return;
    const pon = (mini) => { const o = cu.querySelector('.cp'); if (o) o.remove(); cu.insertAdjacentHTML('beforeend', tira(foto, ln, nom || '', mini)); b.classList.add('con-prod'); return cu.scrollHeight <= cu.clientHeight + 1; };
    if (pon(false) || (ln.length && pon(true))) return; const o = cu.querySelector('.cp'); if (o) o.remove(); b.classList.remove('con-prod'); });
}
/* v11.72 · RESULTADOS nunca se corta: si no cabe, (1) Medida real · Instalación · Señal · Alimentación pasan a pestañas pequeñas
   con uno a la vista, (2) «Por qué este equipo» se queda en su primera línea, (3) y en último caso el detalle se desplaza dentro de su caja */
let SUBR = 'RME';
function ajustaRes() {
  const res = document.querySelector('#rejilla [data-blk="RES"]'); if (!res) return; const cu = res.querySelector(':scope > .blk-cu'); if (!cu) return;
  const det = cu.querySelector('.det-res'), mas = () => cu.scrollHeight > cu.clientHeight + 2 || [...cu.querySelectorAll('.det-res > .blk.sub-on > .blk-cu')].some((c) => c.scrollHeight > c.clientHeight + 2);
  cu.classList.remove('rc2', 'rc3'); if (det) { det.classList.remove('subt'); const tb = det.querySelector(':scope > .subt-tabs'); if (tb) tb.remove(); det.querySelectorAll(':scope > .blk').forEach((b) => b.classList.remove('sub-on')); }
  if (getComputedStyle(cu).overflowY === 'visible' || !mas()) return;
  if (det) { const bl = [...det.querySelectorAll(':scope > .blk')]; if (bl.length > 1) {
    if (!bl.some((b) => b.dataset.blk === SUBR)) SUBR = bl[0].dataset.blk;
    const tb = document.createElement('div'); tb.className = 'subt-tabs'; tb.setAttribute('role', 'tablist');
    tb.innerHTML = bl.map((b) => { const n = (b.querySelector('.blk-cab > b') || {}).textContent || b.dataset.blk; return `<button type="button" role="tab" data-subr="${b.dataset.blk}" aria-selected="${b.dataset.blk === SUBR}">${esc(n)}</button>`; }).join('');
    det.classList.add('subt'); det.prepend(tb); bl.forEach((b) => b.classList.toggle('sub-on', b.dataset.blk === SUBR)); } }
  if (mas()) cu.classList.add('rc2'); if (mas()) cu.classList.add('rc3');
}
window.SC_AJUSTARES = ajustaRes;
/* v11.99 · DIBUJOS TÉCNICOS LEGIBLES EN EL MÓVIL: en el teléfono (vertical o apaisado) los planos de CABLEADO (señal, eléctrico, distancia, esquema
   y planos técnicos) se ven al tamaño que hace falta para que sus textos lleguen a 11 px, y se desplazan de lado dentro de su caja. Los rótulos
   de cada cabinet que ni así llegan (paredes con muchos cabinets) se ocultan en el teléfono: el reparto se lee en las tarjetas de puertos y líneas */
const MQ_TEL = matchMedia('(max-width: 559px), (max-height: 520px)');
function legibleMovil() {
  document.querySelectorAll('[data-blk="S1B"] .lienzo > svg').forEach((sv) => {
    const cj = sv.parentElement; if (!MQ_TEL.matches) { cj.classList.remove('panea'); return; }
    const vb = (sv.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number); if (vb.length < 4 || !(vb[2] > 0) || !(vb[3] > 0)) return;
    cj.classList.add('panea'); sv.style.width = vb[2] + 'px'; sv.style.height = vb[3] + 'px';
    const T = [...sv.querySelectorAll('text')].filter((t) => t.textContent.trim()).map((t) => { const m = t.getScreenCTM(), m0 = sv.getScreenCTM(); const k = m && m0 ? Math.hypot(m.a, m.b) / Math.max(1e-6, Math.hypot(m0.a, m0.b)) : 1; return [t, parseFloat(t.getAttribute('font-size') || getComputedStyle(t).fontSize) * k]; });
    const imp = T.map((x) => x[1]).filter((z) => z >= 9), base = imp.length ? Math.min(...imp) : 11, ancho = cj.clientWidth || 320;
    const e = Math.max(ancho / vb[2], Math.min(1.25, 11 / base)); sv.style.width = Math.round(vb[2] * e) + 'px'; sv.style.height = Math.round(vb[3] * e) + 'px';
    T.forEach(([t, z]) => { if (z * e < 11) t.setAttribute('visibility', 'hidden'); });
    cj.scrollLeft = Math.max(0, (cj.scrollWidth - cj.clientWidth) / 2);
  });
}
MQ_TEL.addEventListener && MQ_TEL.addEventListener('change', () => { try { todo(); } catch (e) {} });
function ajustaTextos() { try { legibleMovil(); } catch (e) {} ajustaSim(); ajustaRes(); try { prodCifrasS(); } catch (e) {} document.querySelectorAll('.pz-res, .cif > span, .cif > b, .cif > em, .dets button, .det-res .blk-cab b').forEach((x) => encoge(x, 10)); document.querySelectorAll('.num input').forEach(encogeIn); document.querySelectorAll('.rejilla select.sel').forEach(encogeSel); ajustaPhPide(); const r = $('#pide-res'); if (r && !r.hidden) { const tr = [...r.querySelectorAll('span')]; if (tr.length && getComputedStyle(tr[0]).display === 'block') tr.forEach((x) => encoge(x)); else encoge(r); } document.querySelectorAll('#pie-l .nota, #pie-c, .elev > span').forEach((e) => encoge(e, 6)); document.querySelectorAll('.dato b').forEach((e) => encoge(e)); document.querySelectorAll('.nota.alt').forEach((e) => encoge(e, 6)); document.querySelectorAll('.gran.med, .rejilla .blk-cab b').forEach((e) => encoge(e, 9)); document.querySelectorAll('.cel b, .cel span').forEach((e) => encoge(e, 8)); }
function todo() { if (document.activeElement !== $('#pide')) EDITA = false; calcula(); pintaRejilla(); pintaPie(); guarda(); ajustaTextos(); requestAnimationFrame(ajustaTextos); if (window.SCSIMPLE) window.SCSIMPLE.aviso(); }   /* v10.49 · el modo SIMPLE se repinta con el mismo cálculo */   /* v10.45 · y otra vez cuando ya está traducido */

/* ---------- ventana grande (el ojo) y ajustes (la ruedita) ---------- */
let VENT = null;
function abre(que) {
  const v = $('#velo');
  if (que === 'ajustes') {
    const f = (lab, sub, html) => `<label>${lab}<small>${sub}</small></label><div class="fila">${html}</div>`;
    v.innerHTML = `<div class="vent ajustes" role="dialog" aria-modal="true" aria-label="Ajustes"><div class="vent-cab">${IC.rueda.replace('<svg', '<svg style="width:1.2em;height:1.2em"')} Ajustes<span class="sep"></span>${bt('x', 'Cerrar', 'data-cierra')}</div><div class="vent-cu"><div class="aj">` +
      f('Backup de señal', 'Duplica las líneas de datos', tog(E.backup, 'data-set="backup" data-v="1"', 'Con backup') + tog(!E.backup, 'data-set="backup" data-v=""', 'Sin backup')) +
      f('Escalador', 'El procesador adapta la señal', tog(E.escalador === 'con', 'data-set="escalador" data-v="con"', 'Con') + tog(E.escalador === 'sin', 'data-set="escalador" data-v="sin"', 'Sin') + tog(E.escalador === 'indiferente', 'data-set="escalador" data-v="indiferente"', 'Da igual')) +
      f('Conexión a la pantalla', 'Del procesador a los cabinets', tog(E.conexion === 'directo', 'data-set="conexion" data-v="directo"', 'RJ45 directo') + tog(E.conexion === 'fibra', 'data-set="conexion" data-v="fibra"', 'Fibra')) +
      f('Mediaserver', 'Servidor de contenidos', tog(E.marca === 'ninguno', 'data-set="marca" data-v="ninguno"', 'No') + tog(E.marca === 'todos', 'data-set="marca" data-v="todos"', 'Sí')) +
      f('Ajuste a la medida', 'Cómo se redondea a cabinets enteros', tog(E.ajuste === 'dentro', 'data-set="ajuste" data-v="dentro"', 'Que quepa') + tog(E.ajuste === 'margen', 'data-set="ajuste" data-v="margen"', 'Hasta +' + fmt((BR['led.encaje.pasarseMax'] ?? 0.05) * 100) + ' %') + tog(E.ajuste === 'cerca', 'data-set="ajuste" data-v="cerca"', 'Lo más cercano')) +
      f('Elevación del suelo', 'Borde inferior de la pantalla', num('elev', 'Altura', E.elev, 'cm', 10)) +
      f('Tema', 'Aspecto de la interfaz', tog(E.tema === 'oscuro', 'data-set="tema" data-v="oscuro"', 'Oscuro') + tog(E.tema === 'claro', 'data-set="tema" data-v="claro"', 'Gris claro')) +
      `</div><div class="fila" style="justify-content:flex-end"><button type="button" class="tog" style="flex:none" data-reset>Restablecer</button></div></div></div>`;
    VENT = { que };
  } else if (que === 'contenido') {
    const nom = (u) => { const y = String(u).match(/(?:v=|live\/|youtu\.be\/|shorts\/)([A-Za-z0-9_-]{11})/); return y ? 'YouTube · ' + y[1] : String(u).replace(/^https?:\/\/(www\.)?/, ''); };
    v.innerHTML = `<div class="vent ajustes" role="dialog" aria-modal="true" aria-label="Contenido de la pantalla"><div class="vent-cab">${IC.contenido.replace('<svg', '<svg style="width:1.2em;height:1.2em"')} Contenido de la pantalla<span class="sep"></span>${bt('x', 'Cerrar', 'data-cierra')}</div><div class="vent-cu">
      <div class="rot">Vídeo de prueba</div>
      <div class="fuentes"><div class="fuente" data-on="${!URLP}"><button type="button" class="tog" data-fu-sel="0" aria-pressed="${!URLP}" title="Elegir el vídeo de prueba">1</button><b>mediaservi.com · en bucle</b></div></div>
      <div class="rot">O usa tu propio contenido</div>
      <div class="fila"><input type="url" class="pide" id="url-propia" value="${esc(URLP)}" placeholder="Pega un enlace de YouTube, Vimeo, imagen o vídeo" aria-label="Enlace de tu contenido"><button type="button" class="tog" data-sube style="flex:none">${IC.contenido}Subir imagen / vídeo</button></div>
      <div class="fila"><button type="button" class="calcular" data-cont-aplica style="font-size:calc(var(--u)*15)">APLICAR</button>${tog(false, 'data-cont-reinicia title="Volver a la carta de ajuste inicial"', 'Reiniciar')}${tog(false, 'data-cierra', 'Cerrar')}</div></div></div>`;
    VENT = { que };
  } else if (que === 'fondo') {
    v.innerHTML = `<div class="vent ajustes" role="dialog" aria-modal="true" aria-label="Fondo propio de la pared"><div class="vent-cab">${IC.contenido.replace('<svg', '<svg style="width:1.2em;height:1.2em"')} Fondo propio de la pared<span class="sep"></span>${bt('x', 'Cerrar', 'data-cierra')}</div><div class="vent-cu">
      <div class="rot">Sube una foto de la pared o pega su enlace</div>
      <div class="fila"><input type="url" class="pide" id="url-fondo" value="${FPROP && !/^data:/.test(FPROP) ? esc(FPROP) : ''}" placeholder="Pega el enlace de una imagen" aria-label="Enlace de la imagen de fondo"><button type="button" class="tog" data-fondo-sube style="flex:none">${IC.contenido}Subir imagen</button></div>
      <div class="nota">La imagen cubre toda la pared detrás de la pantalla: mejor una foto frontal. Se guarda en este navegador.</div>
      <div class="fila"><button type="button" class="calcular" data-fondo-aplica style="font-size:calc(var(--u)*15)">APLICAR</button>${FPROP ? tog(false, 'data-fondo-quita', 'Quitar') : ''}${tog(false, 'data-cierra', 'Cerrar')}</div></div></div>`;
    VENT = { que };
  } else if (que === 'info') {
    v.innerHTML = `<div class="vent ajustes" role="dialog" aria-modal="true" aria-label="Información"><div class="vent-cab">${IC.info.replace('<svg', '<svg style="width:1.2em;height:1.2em"')} SCREENS · una pantalla LED<span class="sep"></span>${bt('x', 'Cerrar', 'data-cierra')}</div><div class="vent-cu" style="font-size:calc(var(--u)*16);line-height:1.5">
      <div class="fila"><button type="button" class="tog" data-guia style="flex:none">Ver la guía rápida</button><span class="info-comun" id="info-comun"></span><a class="tog" style="flex:none;text-decoration:none" href="https://github.com/mediaservi/SCREENS#readme" target="_blank" rel="noopener">Manual completo</a></div>
      <p style="margin:0"><b>Cómo se usa.</b> Escribe o dicta arriba la pantalla que necesitas («3 x 4 para exterior 3.9p a 8 m») y pulsa CALCULAR, o rellena los bloques de la izquierda: entorno y uso, dimensiones, cabinet y resolución. Todo se recalcula al momento.</p>
      <p style="margin:0"><b>Las dos pantallas.</b> La primera, la simulación a escala: puedes cambiar la pared, simular contenido (fuentes de prueba, un enlace de YouTube o Vimeo, o una imagen o vídeo tuyos), copiar una captura y abrirla en grande con el ojo. La segunda, el cableado de señal, el eléctrico, la distancia de visionado y el esquema de conexión.</p>
      <p style="margin:0"><b>Cada opción en su bloque.</b> Las unidades, los formatos y el ajuste a la medida están en Dimensiones; marino, alcance del público y nits mínimos en Entorno; el pitch, la distancia del público y la resolución mínima en Resolución; columnas y filas en Cabinets; el giro de 90° en Cabinet; la altura sobre el suelo en la simulación; el cosido en el cableado; backup y conexión en Señal; el escalador y el procesador en Electrónica; marca, Dante y modelo en Mediaserver. El icono de reinicio de arriba, o un toque en el logo de SCREENS, empieza un cálculo nuevo.</p>
      <p style="margin:0"><b>Proyecto y PDF.</b> En «Datos del proyecto» se ponen el nombre, el cliente, las fuentes de vídeo y las observaciones. El botón PDF enseña antes una vista previa de las tres hojas (la pantalla con sus datos; el esquema de conexión, el cableado y la lista de material; y los planos técnicos de señal y de alimentación), desde la que se puede ver a pantalla completa, imprimir o guardar. El ojo de cualquier bloque abre también la lista de material y los equipos.</p>
      <p style="margin:0"><b>Sin conexión.</b> El botón de descarga del pie instala SCREENS en el aparato y guarda una copia para usarlo sin red.</p>
      <p style="margin:0" class="nota">Cálculo automático que puede contener errores: revísalo antes de presupuestar o instalar.</p>${accesos()}</div></div>`;
    VENT = { que };
    if (movilV()) { const hc = $('#hueco-comun'), ic = $('#info-comun'); if (hc && ic) [...hc.children].filter((x) => !x.classList.contains('admin-esq')).forEach((x) => ic.appendChild(x)); }   /* v10.88 · en móvil vertical, instalar y avisar de un fallo van aquí */
  } else if (que === 'proyecto') {
    v.innerHTML = `<div class="vent ajustes" role="dialog" aria-modal="true" aria-label="Datos del proyecto"><div class="vent-cab">${IC.proyecto.replace('<svg', '<svg style="width:1.2em;height:1.2em"')} Datos del proyecto<span class="sep"></span>${bt('x', 'Cerrar', 'data-cierra')}</div><div class="vent-cu">
      <div class="rot">Proyecto y cliente</div>
      <div class="fila"><input type="text" class="pide" data-pr="proy" maxlength="80" value="${esc(E.proy || '')}" placeholder="Nombre del proyecto" aria-label="Nombre del proyecto"><input type="text" class="pide" data-pr="cliente" maxlength="80" value="${esc(E.cliente || '')}" placeholder="Cliente" aria-label="Cliente"></div>
      <div class="rot">Fuentes de vídeo</div>
      <div class="fila">${paso('Entradas', Math.max(1, +E.entradas || 1), 'data-pm="entradas" data-d="-1" aria-label="Una fuente menos"', 'data-pm="entradas" data-d="1" aria-label="Una fuente más"')}<div class="nota" style="flex:2">Ordenadores, cámaras o reproductores que entran al sistema. Salen en el esquema de conexión y en la lista de material.</div></div>
      <div class="fila op pr-op"><span>Señal de entrada</span>${[['HDMI', 'HDMI'], ['DP', 'DisplayPort'], ['SDI', 'SDI'], ['MIXTO', 'Varias'], ['', 'No lo sé']].map((o) => tog((E.tipoEntrada || '') === o[0], `data-set="tipoEntrada" data-v="${o[0]}"`, o[1])).join('')}</div>
      <div class="fila op pr-op"><span>Resolución de entrada</span>${[['HD', 'HD 720p'], ['FHD', 'Full HD 1080p'], ['4K', '4K / UHD'], ['', 'No lo sé']].map((o) => tog((E.resEntrada || '') === o[0], `data-set="resEntrada" data-v="${o[0]}"`, o[1])).join('')}</div>
      <div class="fila op pr-op"><span>Distancia de las fuentes</span>${[['3', 'Hasta 3 m'], ['5', '3–5 m'], ['10', '5–10 m'], ['15', '10–15 m'], ['20', '15–20 m'], ['0', 'No lo sé']].map((o) => tog(String(E.cableM || '0') === o[0], `data-set="cableM" data-v="${o[0]}"`, o[1])).join('')}</div>
      <div class="rot">Observaciones</div>
      <textarea class="pide obs" data-pr="obs" maxlength="900" rows="4" placeholder="Notas que saldrán en el PDF: accesos, estructura, plazos…" aria-label="Observaciones">${esc(E.obs || '')}</textarea>
      <div class="fila"><button type="button" class="calcular" data-pdf style="font-size:calc(var(--u)*15)">VER EL PDF</button>${tog(false, 'data-ver="mat"', 'Lista de material')}${tog(false, 'data-cierra', 'Cerrar')}</div></div></div>`;
    VENT = { que };
  } else {
    const LISTA = R && R.r ? [['sim', 'Simulación a escala', () => `<div class="lienzo">${svgSim((innerWidth * .88 - 30) / Math.max(200, innerHeight * .86 - 96), 0)}</div>`], ['senal', VISTAS[0][3](), () => `<div class="lienzo papel">${VISTAS[0][2]((innerWidth * .88 - 30) / Math.max(200, innerHeight * .86 - 96))}${cosidoCtl()}</div>`], ['elec', VISTAS[1][3](), () => `<div class="lienzo papel">${VISTAS[1][2]((innerWidth * .88 - 30) / Math.max(200, innerHeight * .86 - 96))}${cosidoCtl('elec')}</div>`], ['dist', VISTAS[2][3](), () => `<div class="lienzo papel">${VISTAS[2][2]()}</div>`], ['esq', VISTAS[3][3](), () => `<div class="lienzo papel">${VISTAS[3][2]()}</div>`], ['mat', 'Lista de material', () => `<div class="lienzo papel mat-caja">${tablaMaterial()}</div>`], ['equipo', 'Equipos del proyecto', fichas]] : [];
    if (!LISTA.length) return; if (que === 'vista') que = VISTAS[E.vista][0];
    let i = Math.max(0, LISTA.findIndex((x) => x[0] === que)); VENT = { que: 'visor', LISTA, i };
    const pinta = () => { const x = VENT.LISTA[VENT.i]; v.innerHTML = `<div class="vent" role="dialog" aria-modal="true" aria-label="${esc(x[1])}"><div class="vent-cab">${esc(x[1])}<span class="sep"></span><span class="nota">${VENT.i + 1} / ${VENT.LISTA.length}</span>${bt('ant', 'Anterior', 'data-paso="-1"')}${bt('sig', 'Siguiente', 'data-paso="1"')}${bt('x', 'Cerrar', 'data-cierra')}</div><div class="vent-cu">${x[2]()}</div></div>`; };
    VENT.pinta = pinta; pinta();
  }
  v.classList.add('on'); v.querySelectorAll('.pr-op .tog, .pr-op > span').forEach((b) => encoge(b, 7)); const c = v.querySelector('[data-cierra]'); if (c) c.focus();
}
const movilV = () => matchMedia('(max-width: 559px) and (orientation: portrait)').matches;
function cierra() { { const ic = $('#info-comun'), hc = $('#hueco-comun'); if (ic && hc) { const ae = hc.querySelector('.admin-esq'); [...ic.children].forEach((x) => hc.insertBefore(x, ae)); } } if (VENT && VENT.que === 'pdf') { sueltaPv(); if (enCompleta()) { try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {} } } $('#velo').classList.remove('on'); $('#velo').innerHTML = ''; VENT = null; }
function fichas() {
  const { m } = R, f = [];
  f.push(FICHA.fichaHTML({ cat: 'Cabinet LED', icono: 'led', marca: m.family || '', modelo: m.crm, foto: m.urlFoto, fotoTrasera: m.urlFotoTrasera || m.urlTrasera || m.urlFoto2, vistas: m.fotos, acento: '#b566ff', stock: enStock(m), avisos: [] /* v10.88 · la ficha es pública y sale en el PDF: el dato interno solo en el bloque CABINET del admin */,
    specs: [['Pitch', m.pitch + ' mm'], ['Cabinet', `${m.cabAncho}×${m.cabAlto}${m.thick ? '×' + m.thick : ''} mm`], ['Píxeles', `${m.cabPixAncho}×${m.cabPixAlto}`], ['Brillo', m.nits ? m.nits + ' nits' : ''], ['Refresco', m.hz ? m.hz + ' Hz' : ''], ['Peso', m.cabKg ? fmt(m.cabKg, 1) + ' kg' : ''], ['Consumo máx.', m.wMax ? fmt(m.wMax) + ' W' : ''], ['Tarjeta', m.card || ''], ['Tecnología', m.tech || '']],
    enlace: m.crm ? 'https://traulux.net/buscar/?q=' + encodeURIComponent(m.crm) : '', enlaceTxt: 'Ficha del fabricante' }));
  /* v11.81 · soluciones comparables, como SYSTEMS: la elegida arriba y marcada, cada alternativa con ELEGIR y «Volver a la recomendada» */
  const elige = (x, i) => x === R.proc ? (i ? `<div class="eq-elige"><button type="button" class="tog" data-elegir="">Volver a la recomendada</button></div>` : '') : `<div class="eq-elige"><button type="button" class="tog" data-elegir="${esc(x.modelo)}">Elegir</button></div>`;
  const ordenP = R.procs.filter((x, i) => i < 4 || x === R.proc).map((x) => [x, R.procs.indexOf(x)]).sort((a, b) => (b[0] === R.proc) - (a[0] === R.proc));
  ordenP.forEach(([x, i]) => f.push('<div class="eq-par">' + FICHA.fichaHTML({ cat: x.reproductor ? 'Reproductor multimedia con controladora' : i ? (x === R.proc ? 'Procesador elegido' : 'Procesador alternativo') : 'Procesador recomendado', icono: 'elec', marca: x.marca, modelo: x.modelo, foto: x.front, fotoTrasera: x.back, acento: '#d4ff00', stock: x.enStock ? true : null, sel: x === R.proc,
    specs: [['Puertos', x.puertos], ['Capacidad', x.capacidad], ['Escalador', x.escalador ? 'Sí' : 'No']], notas: [trM(x.resumen), x.reproductor ? 'Lleva la controladora dentro: no hace falta otro procesador.' : '', x.tbPequeno ? 'Pantalla pequeña: con su entrada HDMI hace de controladora y escala la imagen del ordenador.' : '', x.nota && x.ent != null ? trM(x.nota) : ''].filter(Boolean), enlaces: [[x.pdf, 'Ficha técnica (PDF)'], x.urlFab && x.url ? [x.url, 'Distribuidor'] : null].filter((z) => z && z[0]), piezas: (x.equipos || []).map((q) => ({ cant: q.cant, ref: q.ref, desc: trM(q.desc) })), enlace: x.urlFab || x.url, enlaceTxt: 'Ficha del fabricante' }) + elige(x, i) + '</div>'));
  /* v11.99 · (bloque 2) la escalera de equipos por píxeles: dónde cae el proyecto y qué peldaño se ha elegido */
  if (R.proc && !R.proc.reparto && ELEC.svgEscalera) f.push(`<div class="escalera-v"><b>${esc(tr('Escalera de equipos por píxeles'))}</b>${ELEC.svgEscalera(R.pixCarga || R.r.pix, { elegido: R.proc.capPx || 0, nombre: R.proc.modelo, t: tr, dec: idioma() === 'en' ? '.' : ',', colores: { linea: '#6a6a75', texto: 'currentColor', proyecto: '#ff4d5e', elegido: '#00c408', tb: '#37c8ff' } })}</div>`);
  if (!R.proc && R.porque.length) f.push(`<div class="porque-v"><b>Por qué no hay procesador</b><table><tr><th>Equipo</th><th>Le falta</th></tr>${R.porque.map((q) => `<tr><td>${esc(q.d.modelo)}</td><td>${q.f.map((z) => `<span>${esc(z)}</span>`).join(' · ')}</td></tr>`).join('')}</table><p>${pruebaSinProc()}</p></div>`);
  if (R.media) f.push(FICHA.fichaHTML({ cat: R.media.tipo === 'switcher' ? 'Switcher de presentación' : 'Mediaserver', icono: 'media', marca: R.media.marca, modelo: R.media.modelo, foto: R.media.front, fotoTrasera: R.media.back, acento: '#ffb000', enlaces: [[R.media.pdf, 'Ficha técnica (PDF)'], R.media.urlFab && R.media.url ? [R.media.url, 'Distribuidor'] : null].filter((x) => x && x[0]), specs: [['Salidas 4K', R.media.out4k], ['Necesarias', R.r.salidas4k]], notas: [trM(R.media.resumen)], enlace: R.media.urlFab || R.media.url, enlaceTxt: 'Ficha del fabricante' }));
  return `<div class="fichas-v">${f.join('')}</div>`;
}

/* ---------- plantilla fija y eventos ---------- */
function monta() {
  document.documentElement.dataset.tema = E.tema;
  $('#app').innerHTML = `<div class="blocks">
    <header class="franja f-h1"><div data-blk="H1L"><button type="button" data-nuevo title="Nuevo cálculo: lo deja todo como al empezar" aria-label="SCREENS · nuevo cálculo" style="display:flex;border:0;background:none;padding:0"><img class="logo t-osc" src="../assets/screens-logo.svg" alt="SCREENS"><img class="logo t-cla" src="../assets/screens-logo-claro.svg" alt="SCREENS"><img class="logo-iso" src="../assets/screens-icono.svg" alt="SCREENS"></button><small class="h-ver" title="${esc(VERSION)}">${esc(VERSION.split('SCREENS ')[1])}</small>${window.SCSIMPLE ? window.SCSIMPLE.sw() : ''}</div>
      <nav data-blk="H1C" class="fam" aria-label="Familia AVHUB"><a href="https://systems.mediaservi.com/"><img class="t-osc" src="../assets/fam/systems-logo.svg" alt="SYSTEMS"><img class="t-cla" src="../assets/fam/systems-logo-claro.svg" alt="SYSTEMS"></a><a href="https://adposter.mediaservi.com/"><img class="t-osc" src="../assets/fam/adposter-logo.svg" alt="ADPOSTER"><img class="t-cla" src="../assets/fam/adposter-logo-claro.svg" alt="ADPOSTER"></a><a class="av" href="https://avhub.mediaservi.com/"><img class="t-osc" src="../assets/avhub-logo.svg" alt="AVHUB"><img class="t-cla" src="../assets/avhub-logo-claro.svg" alt="AVHUB"></a><a href="https://vjshow.mediaservi.com/"><img class="t-osc" src="../assets/fam/vjshow-logo.svg" alt="VJSHOW"><img class="t-cla" src="../assets/fam/vjshow-logo-claro.svg" alt="VJSHOW"></a><a href="https://msgame.mediaservi.com/"><img src="../assets/fam/msgame-logo.svg?v=5" alt="MSGAME"></a></nav>
      <div data-blk="H1R" class="h1r">${bt('info', 'Qué es esto y cómo se usa', 'data-ver="info"', 'g')}${bt('pdf', 'Ver el PDF del proyecto', 'data-pdf', 'g')}${bt('nuevo', 'Nuevo cálculo: lo deja todo como al empezar', 'data-nuevo', 'g')}<button type="button" class="ic-bt g" data-idioma data-crudo title="${NOMBRE[idioma()]} → ${NOMBRE[IDIOMAS[(IDIOMAS.indexOf(idioma()) + 1) % 3]]}" aria-label="${NOMBRE[idioma()]} → ${NOMBRE[IDIOMAS[(IDIOMAS.indexOf(idioma()) + 1) % 3]]}" style="position:relative">${'<span class="ic ic-lang"></span>'}<small class="cod">${idioma().toUpperCase()}</small></button>${bt('tema', 'Cambiar entre gris oscuro y gris claro', 'data-cambiatema', 'g')}</div></header>
    <div class="franja f-hm"><div data-blk="HM1"><div class="fila grupo" style="flex:1">${tog(true, 'data-nada', 'Una', 'una')}<a class="tog" href="consola.html?modo=varias-led" style="text-decoration:none" title="Varias pantallas y sala inmersiva">${IC.varias}Varias</a></div><div class="fila grupo" style="flex:1.25">${tog(true, 'data-nada', 'LED', 'led')}<a class="tog" href="consola.html?modo=una-proy" style="text-decoration:none" title="Proyección">${IC.proy}Proyección</a></div></div>
      <div data-blk="HM2">${bt('proyecto', 'Datos del proyecto: nombre, cliente, fuentes de vídeo y observaciones', 'data-ver="proyecto"', 'g')}${bt('pega', 'Pegar una petición copiada', 'data-pega', 'g')}<div class="pide-caja"><input class="pide" id="pide" type="text" autocomplete="off" spellcheck="false" placeholder="Pega aquí tu petición" aria-label="Pega aquí tu petición" value="${esc(E.texto)}"><button type="button" class="pide-res" id="pide-res" hidden title="Resultado del cálculo. Toca para escribir otra petición"></button></div>${bt('copia', 'Copiar el texto de la casilla (la petición o el resultado)', 'data-copiatxt', 'g')}${bt('mic', 'Dictar la petición con el micrófono', 'data-mic', 'g')}${bt('audio', 'Pasar a texto una nota de voz (archivo de audio)', 'data-audio', 'g')}<input type="file" id="f-audio" accept="audio/*,.opus,.ogg,.m4a,.mp3,.wav,.webm" hidden><input type="file" id="f-cont" accept="image/*,video/*" hidden><input type="file" id="f-fondo" accept="image/*" hidden></div>
      <div data-blk="HM3"><button type="button" class="calcular" id="calcular">CALCULAR →</button></div></div>
    <main class="rejilla" id="rejilla"></main>
    <footer class="franja f-f1"><div data-blk="F1L" id="pie-l"></div><div data-blk="F1C" id="pie-c" class="f-cred"><span class="cred-txt">SCREENS ${esc(VERSION.split('SCREENS ')[1])} 2026 forma parte del proyecto AVHUB ideado por el fundador de <a href="https://mediaservi.com/" target="_blank" rel="noopener">mediaservi.com</a> · </span><a href="https://screens.mediaservi.com/#aviso" target="_blank" rel="noopener">Aviso legal</a></div><div data-blk="F1R" class="f1r" id="hueco-comun"></div><a class="admin-esq${esInterno() ? ' on' : ''}" href="${esc(urlAccesoInterno())}"${esInterno() ? ' data-salir-interno' : ''} title="${esInterno() ? 'Acceso interno activo (ves el stock real) · toca para cerrarlo' : 'Acceso interno'}" aria-label="Acceso interno"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></a></footer>
  </div><div class="velo" id="velo"></div><div class="tostada" id="tostada" role="status" aria-live="polite"></div>`;
  /* el pie común de AVHUB (credito.js): mismo texto que el resto de apps, editable desde el panel, y con el aviso legal en su ventana */
  if (window.AVCREDITO) { const pc = $('#pie-c'), pon2 = () => { pc.setAttribute('data-crudo', ''); { const h = window.AVCREDITO.html('SCREENS', VERSION.split('SCREENS ')[1], idioma()), k = h.indexOf(' · <a href="#aviso"'); pc.innerHTML = '<span class="cred-ver">' + esc(VERSION) + '</span>' + (k > 0 ? '<span class="cred-txt">' + h.slice(0, k) + ' · </span>' + h.slice(k + 3) : h); } };   /* v10.88 · en móvil vertical la versión va al pie */ /* v10.88 · el crédito en su span: en móvil vertical solo queda el aviso legal */ pon2(); if (window.AVCREDITO.alCambiar) window.AVCREDITO.alCambiar(() => { pon2(); ajustaTextos(); }); }
  const pide = () => { E.texto = $('#pide').value;
    /* v11.54 · también los proyectores por marca o modelo; y una sala inmersiva (o tres medidas, o un cubo) va a la consola de VARIAS, no a una pantalla */
    const tx = E.texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), esLed = /\bled\b|cabinet/.test(tx), esProy = /proyector|proyecci|proyectar|projector|projecci|projectar|projection|mapping|videoproyec|\bepson\b|\bvivitek\b|\bchristie\b|\beb-?[a-z]{0,3}\d{3,4}|\bdu\d{4}|\belpl/.test(tx);
    const esSala = /inmersiv|immersiv|\bcubo\b|\bcube\b|\d\s*(?:m\s*)?(?:x|×|por|by|per)\s*\d+(?:[.,]\d+)?\s*(?:m\s*)?(?:x|×|por|by|per)\s*\d/.test(tx) && !/sala de (?:reuniones|reunions|juntas|juntes)|meeting ?room|board ?room|\baula\b|classroom|despacho|oficina|office/.test(tx);
    if ((esProy && !esLed) || esSala) { try { localStorage.setItem('screens_peticion', E.texto); } catch (er) {} guarda(); puenteSale(); location.href = 'consola.html?modo=' + (esSala ? 'varias-' + (esLed ? 'led' : 'proy') : 'una-proy'); return; }   /* v10.48 · una petición de proyector se calcula en la consola de proyección */
    REINT = !CAT.length && !!E.texto.trim(); const nueva = E.texto.trim() !== (E.txtAnt || ''); E.txtAnt = E.texto.trim(); const v = interpreta(E.texto, nueva); EDITA = false; USADO = true; todo(); aplicaPend(); { const dd = v.find((x) => /deducido por el pitch/.test(x)); if (dd) tostada('Entorno deducido: ' + dd.split(' ')[0] + ', porque el pitch pedido (P' + String(E.pitch).replace('.', ',') + ') solo existe ahí.', 8000); } if (E.texto.trim() && !v.length) tostada('No he entendido la petición: prueba con «3 x 2 interior» o usa los botones.', 5000); };
  $('#calcular').onclick = pide; $('#pide').addEventListener('keydown', (e) => { if (e.key === 'Enter') pide(); });
  /* v12.16 · al pegar una petición se calcula sola (antes había que pulsar CALCULAR y, sin hacerlo, la pantalla seguía con lo de por defecto) */
  $('#pide').addEventListener('paste', () => setTimeout(() => { if ($('#pide') && $('#pide').value.trim().length >= 12) pide(); }, 0));
  const pon = (k, v) => { if (k === 'medAlt') { const a = String(v).split(',').map(Number); if (a.length === 2 && a[0] > 0 && a[1] > 0) { E.alt = [E.w, E.h]; E.w = a[0]; E.h = a[1]; E.crm = ''; todo(); } return; } if (k !== 'tema' && k !== 'uni') E.noCat = ''; if (k === 'tipo' || k === 'clase' || k === 'crm' || k === 'pitch') E.fam = ''; if (k === 'w' || k === 'h') E.alt = ''; if (k === 'tipoEntrada' || k === 'resEntrada') E.ent = ''; if (k === 'backup' || k === 'giro' || k === 'mezcla' || k === 'gold' || k === 'protegido' || k === 'dante' || k === 'transp' || k === 'v3d' || k === 'hdr') E[k] = !!v; else if (k === 'sol') E.sol = E.sol === v ? '' : v; else E[k] = v; if (k === 'sol') { E.nitsMin = 0; E.crm = ''; } if (k === 'tipo' || k === 'clase' || k === 'gold' || k === 'protegido' || k === 'transp') { E.crm = ''; if (k === 'transp') E.pitch = 0; } if (k === 'tipo') E.nitsMin = 0; if (k === 'resMin') { E.pitch = 0; E.crm = ''; } if (k === 'tema') document.documentElement.dataset.tema = v; todo(); if (VENT && (VENT.que === 'ajustes' || VENT.que === 'proyecto')) abre(VENT.que); else if (VENT && VENT.pinta) VENT.pinta(); };
  document.addEventListener('click', (e) => { const q = (s) => e.target.closest(s); let b; if (q('.rejilla button, .velo [data-set]')) USADO = true; if (q('a[href*="consola.html?modo"]')) puenteSale();   /* v11.17 · al saltar a varias o a proyección, el proyecto viaja */
    if (q('[data-aviso-calc]') && movilV()) { tostada('Cálculo automático que puede contener errores: revísalo antes de presupuestar o instalar. El aviso completo sale también en el PDF.', 6000); return; }
    if ((b = q('[data-alt-crm]'))) { try { $('#stk-pop').hidePopover(); } catch (x) {} E.crm = b.dataset.altCrm; E.fam = ''; E.noCat = ''; E.pitch = 0; E.pitchOtros = []; E.resMin = ''; E.dist = 0; todo(); return; }   /* v10.75 · alternativa con disponibilidad elegida desde la ficha de disponibilidad */
    if ((b = q('[data-pz]'))) { const n = +b.dataset.pz; if (PZV.includes(n)) PZA = PZA.filter((x) => PZV.includes(x) && x !== n); else PZA = PZA.filter((x) => x !== n).concat(n); PZFIT = null; try { localStorage.setItem(PZK, JSON.stringify(PZA)); } catch (x) {} pintaRejilla(); ajustaTextos(); const f = document.querySelector(`[data-pz="${n}"]`); if (f) f.focus(); return; }   /* v11.16 · abrir o plegar un paso */
    if ((b = q('.pz.pag [data-sub]')) && !q('.pz.pag [data-sub] button, .pz.pag [data-sub] select')) { const n = +b.closest('.pz').dataset.pzs; SUB[n] = b.dataset.sub; pintaRejilla(); ajustaTextos(); const f = document.querySelector(`.pz.pag [data-sub="${SUB[n]}"]`); if (f) f.focus(); return; }
    if ((b = q('[data-subr]'))) { SUBR = b.dataset.subr; const d = b.closest('.det-res'); d.querySelectorAll(':scope > .blk').forEach((x) => x.classList.toggle('sub-on', x.dataset.blk === SUBR)); d.querySelectorAll('[data-subr]').forEach((x) => x.setAttribute('aria-selected', x.dataset.subr === SUBR)); return; }
    if (q('[data-dett]')) { DETT = !DETT; try { sessionStorage.setItem('screens_detalle', DETT ? '1' : '0'); } catch (er) {} pintaRejilla(); ajustaTextos(); return; }
    if ((b = q('[data-det]'))) { DET = b.dataset.det; pintaRejilla(); ajustaTextos(); const f = document.querySelector(`.dets [data-det="${DET}"]`); if (f) f.focus(); return; }
    if ((b = q('[data-masl]'))) { const n = +b.dataset.masl; MASL = MASL === n ? 0 : n; try { localStorage.setItem('screens_mas_led', String(MASL)); } catch (e) {} if (MASL && !PZA.includes(n)) PZA.push(n); todo(); return; }
    if ((b = q('[data-rpz]'))) { (PZ.find((x) => x[0] === +b.dataset.rpz) || [0, 0, []])[2].forEach((id) => (RBLK[id] || []).forEach((k) => { E[k] = Array.isArray(DEF[k]) ? DEF[k].slice() : DEF[k]; })); todo(); return; }
    if ((b = q('[data-rblk]'))) { (RBLK[b.dataset.rblk] || []).forEach((k) => { E[k] = Array.isArray(DEF[k]) ? DEF[k].slice() : DEF[k]; }); todo(); return; }
    if ((b = q('.vent [data-reset]'))) { AJ_RESET.forEach((k) => { E[k] = DEF[k]; }); todo(); abre('ajustes'); return; }   // v10.89 · el RESTABLECER de Ajustes no hacía nada
    if ((b = q('[data-cn]'))) { cambiaEnt(b.dataset.cn, +b.dataset.d); todo(); return; }
    if ((b = q('[data-set]'))) pon(b.dataset.set, b.dataset.v);
    else if ((b = q('[data-nits]'))) { const L = [0].concat(R.nitsLista.filter((x) => x > R.nits || x === +E.nitsMin)).sort((a, b) => a - b), i = Math.max(0, L.indexOf(+E.nitsMin || 0)) + +b.dataset.nits; if (L[i] != null) { E.nitsMin = L[i]; E.crm = ''; todo(); } }
    else if ((b = q('[data-cf]'))) { const { m, r } = R, d = +b.dataset.d; if (R.holo) { if (b.dataset.cf === 'c') E.w = Math.max(+m.cabAncho, r.ancho * 1000 + d * m.cabAncho) / 1000; else E.h = (d > 0 ? R.holo.top * 2 : R.holo.top) / 1000; } else if (b.dataset.cf === 'c') E.w = Math.max(1, r.cols + d) * m.cabAncho / 1000 + .0004; else E.h = Math.max(1, r.rows + d) * m.cabAlto / 1000 + .0004; if (E.resMin) { E.pitch = R.pitch; } todo(); }
    else if ((b = q('[data-pitch]'))) { const i = R.pitches.indexOf(R.pitch) + +b.dataset.pitch; if (R.pitches[i] != null) { E.pitch = R.pitches[i]; E.pitchOtros = []; E.crm = ''; todo(); } }
    else if ((b = q('[data-pm]'))) { const k = b.dataset.pm, paso = k === 'elev' ? 10 : k === 'dist' ? .5 : k === 'entradas' ? 1 : .1; E[k] = Math.max(k === 'w' || k === 'h' ? .1 : 0, +((+E[k] || (k === 'entradas' ? 1 : 0)) + paso * +b.dataset.d).toFixed(2)); if (k === 'entradas') E.ent = ''; if (k === 'entradas') E[k] = Math.max(1, Math.min(16, Math.round(E[k]))); if (k === 'dist') { E.pitch = 0; E.crm = ''; } todo(); if (VENT && (VENT.que === 'ajustes' || VENT.que === 'proyecto')) abre(VENT.que); }
    else if (q('[data-reintenta]')) { ESTADO = 'cargando'; todo(); cargarCatalogo((lista, origen) => { if (origen === 'error') { if (!CAT.length) ESTADO = 'error'; } else { CAT = lista; ESTADO = origen; } todo(); }); }
    else if (q('[data-deshacer]')) { if (DESH) { Object.assign(E, DESH.E); $('#pide').value = E.texto || ''; USADO = DESH.usado; DESH = null; todo(); tostada('Recuperado lo de antes.'); } }
    else if (q('[data-pdf]')) pdf();
    else if ((b = q('[data-pv]'))) accionPv(b.dataset.pv);
    else if ((b = q('[data-formato]'))) { E.h = Math.max(.1, +(E.w * +b.dataset.formato).toFixed(2)); todo(); }
    else if ((b = q('[data-copia]'))) captura(b.dataset.copia);
    else if (q('#pide-res')) { EDITA = true; pintaPie(); ajustaTextos(); const i = $('#pide'); i.focus(); i.select(); }
    else if (q('[data-copiatxt]')) { const r = $('#pide-res'), res = !!(r && r.textContent && R && R.r && USADO && !EDITA), t = (res ? r.textContent : $('#pide').value).trim(); if (!t) tostada('La casilla está vacía: no hay nada que copiar.'); else (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => tostada(res ? 'Resultado copiado: pégalo en WhatsApp o donde quieras.' : 'Petición copiada.'), () => tostada('Este navegador no deja copiar desde aquí.')); }
    else if (q('[data-pega]')) { (navigator.clipboard && navigator.clipboard.readText ? navigator.clipboard.readText() : Promise.reject()).then((t) => { t = String(t || '').replace(/\s+/g, ' ').trim(); if (!t) { tostada('No hay texto copiado que pegar.'); return; } EDITA = true; pintaPie(); const i = $('#pide'); i.value = t.slice(0, 400); i.focus(); tostada('Petición pegada y calculada.'); pide(); }, () => { EDITA = true; pintaPie(); $('#pide').focus(); tostada('Este navegador no deja pegar con el botón: usa Ctrl+V en la casilla.', 5000); }); }
    else if (q('[data-guia]')) { cierra(); guia(0); }
    else if (q('[data-sube]')) $('#f-cont').click();
    else if ((b = q('[data-fu-sel]'))) { URLP = ''; abre('contenido'); }
    else if (q('[data-cont-aplica]')) { const i = $('#url-propia'); if (i) URLP = i.value.trim(); const c = URLP ? deEnlace(URLP) : fuenteMs(); sueltaCont(); CONT = c; cierra(); todo(); tostada(c ? 'Contenido aplicado a la pantalla.' : 'Esa fuente está vacía: se queda la carta de ajuste.'); }
    else if (q('[data-cont-reinicia]')) { sueltaCont(); CONT = null; URLP = ''; cierra(); todo(); tostada('Pantalla reiniciada: vuelve la carta de ajuste.'); }
    else if (q('[data-carta]')) { sueltaCont(); CONT = null; todo(); }
    else if ((b = q('[data-cnt]'))) { const k = b.dataset.cnt; if (k === 'carta') { sueltaCont(); CONT = null; URLP = ''; todo(); } else if (k === 'video') { sueltaCont(); URLP = ''; CONT = fuenteMs(); todo(); } else abre('contenido'); }
    else if (q('[data-audio]')) $('#f-audio').click();
    else if ((b = q('[data-mic]'))) dicta(b);
    else if (q('[data-idioma]')) { fijaIdioma(IDIOMAS[(IDIOMAS.indexOf(idioma()) + 1) % IDIOMAS.length]); guarda(); location.reload(); }
    else if ((b = q('[data-fondo]'))) { const f = b.dataset.fondo; if (f === 'propio' && (!FPROP || E.fondo === 'propio')) abre('fondo'); else { E.fondo = f; todo(); } }
    else if (q('[data-fondo-sube]')) $('#f-fondo').click();
    else if (q('[data-fondo-aplica]')) { const i = $('#url-fondo'), u = i ? i.value.trim() : ''; if (u && u !== FPROP) fondoUrl(u); else if (FPROP) { E.fondo = 'propio'; cierra(); todo(); } else tostada('Pega un enlace o sube una imagen.'); }
    else if (q('[data-fondo-quita]')) { FPROP = ''; try { localStorage.removeItem(FPROP_K); } catch (er) {} if (E.fondo === 'propio') E.fondo = DEF.fondo; cierra(); todo(); tostada('Fondo propio quitado.'); }
    else if ((b = q('[data-vista]'))) { E.vista = +b.dataset.vista; todo(); }
    else if ((b = q('[data-elegir]'))) { E.procSel = b.dataset.elegir; todo(); abre('equipo'); }
    else if ((b = q('[data-ver]'))) abre(b.dataset.ver);
    else if ((b = q('[data-cambiatema]'))) pon('tema', E.tema === 'oscuro' ? 'claro' : 'oscuro');
    else if ((b = q('[data-paso]'))) { VENT.i = (VENT.i + +b.dataset.paso + VENT.LISTA.length) % VENT.LISTA.length; VENT.pinta(); }
    else if (q('[data-nuevo]')) { DESH = { E: JSON.parse(JSON.stringify(E)), usado: USADO }; const tema = E.tema; Object.assign(E, DEF, { tema }); sueltaCont(); CONT = null; URLP = ''; $('#pide').value = ''; EDITA = false; USADO = false; todo(); tostada('Nuevo cálculo: todo vuelve a como al empezar.', 6500, '<button type="button" class="calcular" data-deshacer>DESHACER</button>'); }
    else if (q('[data-cierra]') || e.target.id === 'velo') cierra(); });
  document.addEventListener('change', (e) => { const t = e.target; if (t.closest('.rejilla')) USADO = true;
    if (t.dataset.num) { const k = t.dataset.num, v = parseFloat(String(t.value).replace(',', '.')); if (k === 'dist') { E.dist = v > 0 ? v : 0; E.pitch = 0; E.pitchOtros = []; E.crm = ''; } else if (v >= 0) E[k] = k === 'elev' ? v : Math.max(.1, v / UNI[E.uni]); todo(); if (VENT && VENT.que === 'ajustes') abre('ajustes'); }
    else if (t.dataset.res) { const { m } = R, v = Math.max(1, Math.round(parseFloat(t.value) || 0)), ancho = t.dataset.res === 'w'; if (ancho) E.w = Math.ceil(v / m.cabPixAncho) * m.cabAncho / 1000 + .0004; else E.h = Math.ceil(v / m.cabPixAlto) * m.cabAlto / 1000 + .0004; E.pitch = R.pitch; E.crm = m.crm; E.resMin = ''; USADO = true; todo(); if (R && R.r && (ancho ? R.r.resW : R.r.resH) !== v) tostada('Con cabinets enteros queda en ' + R.r.resW + ' × ' + R.r.resH + ' px.', 4500); }
    else if (t.dataset.crm !== undefined) { E.crm = t.value; E.pitch = 0; E.pitchOtros = []; E.resMin = ''; E.dist = 0; todo(); }
    else if (t.dataset.cnadd !== undefined) { if (t.value) { cambiaEnt(t.value, 1); todo(); } }
    else if (t.dataset.proc !== undefined) { E.procSel = t.value; todo(); }
    else if (t.dataset.media !== undefined) { E.mediaSel = t.value; todo(); }
    else if (t.dataset.pr) { E[t.dataset.pr] = String(t.value).slice(0, 900); guarda(); }
    else if (t.id === 'url-propia') URLP = t.value.trim();
    else if (t.id === 'f-fondo' && t.files && t.files[0]) { const f = t.files[0]; t.value = ''; fondoArchivo(f); }
    else if (t.id === 'f-cont' && t.files && t.files[0]) { const f = t.files[0]; sueltaCont(); if (VENT) cierra(); CONT = { url: URL.createObjectURL(f), tipo: /^video\//.test(f.type) ? 'video' : 'img' }; t.value = ''; todo(); tostada('Contenido puesto en la pantalla. La flecha circular vuelve a la carta de ajuste.'); }
    else if (t.id === 'f-audio' && t.files && t.files[0]) { const f = t.files[0]; t.value = ''; tostada('Pasando el audio a texto… la primera vez tarda un poco.', 60000);
      globalThis.SC_VOZ.transcribir(f, idioma(), () => {}).then((txt) => { if (!txt) { tostada('No se ha entendido nada en ese audio.'); return; } EDITA = true; pintaPie(); const i = $('#pide'); i.value = (i.value.trim() ? i.value.trim() + ' ' : '') + txt; tostada('Audio pasado a texto: revísalo y pulsa CALCULAR.'); }).catch(() => tostada('No se ha podido leer ese audio.')); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('#guia')) { guia(null); return; } if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.pz.pag [data-sub]')) { e.preventDefault(); e.target.click(); return; } if (!VENT) return; if (e.key === 'Enter' && e.target.id === 'url-fondo') { e.preventDefault(); const bf = document.querySelector('[data-fondo-aplica]'); if (bf) bf.click(); return; } if (e.key === 'Enter' && e.target.id === 'url-propia') { e.preventDefault(); URLP = e.target.value.trim(); const bta = document.querySelector('[data-cont-aplica]'); if (bta) bta.click(); return; } if (e.key === 'Escape') cierra(); else if (VENT.que === 'visor' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { VENT.i = (VENT.i + (e.key === 'ArrowRight' ? 1 : -1) + VENT.LISTA.length) % VENT.LISTA.length; VENT.pinta(); } });
}
/* ---------- avisos, dictado y captura ---------- */
let relojT = 0, DESH = null;   /* v10.48 · DESH: lo que había antes de «Nuevo cálculo», para DESHACER */
/* v11.86 · NORMA ACCESOS DIRECTOS (27-11): al final de la información, la dirección de este apartado (primera y resaltada), la general y las de los demás; cada línea con su nombre (abre), la dirección entera y COPIAR */
const WEB_SC = 'https://screens.mediaservi.com/';
const ACC_SC = [['Una pantalla LED', 'led'], ['Varias pantallas LED', 'varias-led'], ['Una pantalla de proyección', 'proyeccion'], ['Varias pantallas de proyección', 'varias-proy'], ['Sala inmersiva de proyección', 'sala'], ['Sala inmersiva LED', 'sala-led']];
function accesos() {
  const ln = (nom, url, on) => `<li class="acc-l${on ? ' on' : ''}"><a href="${esc(url)}" target="_blank" rel="noopener">${esc(nom)}</a><code data-crudo>${esc(url.replace(/^https:\/\//, ''))}</code><button type="button" class="tog acc-cp" data-copia-url="${esc(url)}" aria-label="Copiar la dirección"><span>COPIAR</span></button></li>`;
  return `<div class="accesos"><p class="rot">ACCESOS DIRECTOS</p><ul>${ln(ACC_SC[0][0], WEB_SC + ACC_SC[0][1], true)}${ln('SCREENS', WEB_SC)}${ACC_SC.slice(1).map(([n, d]) => ln(n, WEB_SC + d)).join('')}</ul></div>`;
}
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-copia-url]'); if (!b) return; const u = b.dataset.copiaUrl;
  const ok = () => { tostada('Dirección copiada: ' + u); b.classList.add('hecho'); setTimeout(() => b.classList.remove('hecho'), 1500); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(ok, () => tostada(u, 6000)); else tostada(u, 6000); });
function tostada(txt, ms = 3200, boton) { const t = $('#tostada'); if (!t) return; t.textContent = txt; if (boton) { t.insertAdjacentHTML('beforeend', ' ' + boton); t.classList.add('con-bt'); } else t.classList.remove('con-bt'); t.classList.add('on'); clearTimeout(relojT); relojT = setTimeout(() => t.classList.remove('on'), ms); }
let oyendo = null;
function dicta(b) {
  if (oyendo) { try { oyendo.stop(); } catch (e) {} oyendo = null; b.setAttribute('aria-pressed', 'false'); return; }
  EDITA = true; pintaPie(); const i = $('#pide'), base = i.value.trim();
  oyendo = globalThis.SC_VOZ.dictar(idioma(), (txt) => { i.value = (base ? base + ' ' : '') + txt; }, (e) => { if (e === 'sinMic') tostada('Este navegador no tiene dictado por voz.'); else if (e === 'escuchando') tostada('Te escucho: di la pantalla que necesitas y pulsa otra vez el micrófono al acabar.', 6000); else if (e === 'micFin') { oyendo = null; b.setAttribute('aria-pressed', 'false'); if (i.value.trim()) tostada('Dictado listo: pulsa CALCULAR.'); } });
  if (oyendo) b.setAttribute('aria-pressed', 'true');
}
const aDatos = (url) => fetch(url).then((r) => r.blob()).then((bl) => new Promise((ok) => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.readAsDataURL(bl); }));
/* v10.44 · una imagen de otra web que no deja copiarla (sin CORS) se pide a través de wsrv.nl, que la devuelve igual y con permiso de copia:
   así sale también en el PDF y en las capturas. wsrv.nl solo ve la dirección pública de la imagen. */
const VIA_WSRV = (u) => 'https://wsrv.nl/?url=' + encodeURIComponent(u) + '&w=1920&we&output=jpg&q=85';
const aDatosCors = (u) => { const fuera = /^https?:\/\//i.test(u) && new URL(u).origin !== location.origin, img = (d) => { if (fuera && !/^data:image\//.test(d)) throw new Error('no es una imagen'); return d; };
  return aDatos(u).then(img).catch((e) => { if (fuera) return aDatos(VIA_WSRV(u)).then(img); throw e; }); };
const aImagen = (src) => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = src; });
/* fondo propio de la pared: se reduce a 1920 px de lado como mucho y se guarda como JPEG en este navegador (así sale también en capturas y PDF) */
const reduceImg = (src) => aImagen(src).then((im) => { const e = Math.min(1, 1920 / Math.max(im.naturalWidth || 1, im.naturalHeight || 1)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.naturalWidth * e)); c.height = Math.max(1, Math.round(im.naturalHeight * e)); const x = c.getContext('2d'); x.fillStyle = '#808080'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .84); });
function ponFondo(src, aviso) {
  FPROP = src; let ok = true; try { localStorage.setItem(FPROP_K, src); } catch (e) { ok = false; }
  E.fondo = 'propio'; if (VENT) cierra(); todo(); tostada(aviso || (ok ? 'Fondo propio puesto en la pared.' : 'Fondo propio puesto. No cabe en este navegador: se usará hasta que cierres la página.'), 5000);
}
function fondoArchivo(f) {
  if (!/^image\//.test(f.type)) { tostada('Ese archivo no es una imagen.'); return; }
  const u = URL.createObjectURL(f); reduceImg(u).then((d) => ponFondo(d)).catch(() => tostada('No se ha podido leer esa imagen.')).finally(() => URL.revokeObjectURL(u));
}
function fondoUrl(u) {
  if (!/^https?:\/\/\S+$/i.test(u)) { tostada('Pega un enlace que empiece por http:// o https://', 4500); return; }
  u = u.replace(/"/g, '%22'); tostada('Cargando la imagen…', 10000);
  /* si la web deja copiarla (directamente o a través de wsrv.nl), se guarda reducida; si no, se usa el enlace tal cual (se ve en pantalla, pero no en capturas ni PDF) */
  aDatosCors(u).then((d) => reduceImg(d)).then((d) => ponFondo(d))
    .catch(() => aImagen(u).then(() => ponFondo(u, 'Fondo puesto. Esa web no deja copiar la imagen: en capturas y PDF la pared saldrá vacía; si la necesitas ahí, descárgala y súbela.')).catch(() => tostada('No se ha podido cargar esa imagen: comprueba que el enlace lleva a una foto.', 5000)));
}
let LETRAS = null;
const letras = () => LETRAS || (LETRAS = Promise.all([['Share Tech Mono', 400, '../assets/fonts/share-tech-mono-latin-400-normal.woff2'], ['Inter', 800, '../assets/fonts/inter-latin-800-normal.woff2']].map((f) => aDatos(f[2]).then((d) => `@font-face{font-family:'${f[0]}';font-weight:${f[1]};src:url(${d}) format('woff2')}`).catch(() => ''))).then((a) => a.join('')));
/* copia al portapapeles una imagen de lo que hay dentro del marco de una mini pantalla (S1A o S1B) */
async function captura(id) {
  const lz = $(`[data-blk="${id}"] .lienzo`), svg = lz && lz.querySelector('svg'); if (!svg) return;
  try {
    const r = lz.getBoundingClientRect(), k = Math.max(2, Math.min(3, 1800 / r.width)), cv = document.createElement('canvas'); cv.width = Math.round(r.width * k); cv.height = Math.round(r.height * k); const x = cv.getContext('2d'), cs = getComputedStyle(lz);
    x.fillStyle = cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' ? cs.backgroundColor : '#1a1a1d'; x.fillRect(0, 0, cv.width, cv.height);
    const fondo = /url\(["']?([^"')]+)/.exec(lz.style.backgroundImage || ''); if (fondo) { const im = await aImagen(fondo[1]), e = Math.max(cv.width / im.width, cv.height / im.height); x.drawImage(im, (cv.width - im.width * e) / 2, (cv.height - im.height * e) / 2, im.width * e, im.height * e); }
    const c = svg.cloneNode(true); c.querySelectorAll('.no-cap').forEach((n) => n.remove()); c.setAttribute('width', r.width); c.setAttribute('height', r.height); c.setAttribute('color', getComputedStyle(svg).color); c.removeAttribute('style');
    c.querySelectorAll('[fill="currentColor"]').forEach((e) => e.setAttribute('fill', getComputedStyle(svg).color)); c.querySelectorAll('[stroke="currentColor"]').forEach((e) => e.setAttribute('stroke', getComputedStyle(svg).color));
    const vid = svg.querySelector('video'), fo = c.querySelector('foreignObject');
    if (fo) { const t = document.createElement('canvas'); t.width = (vid && vid.videoWidth) || 640; t.height = (vid && vid.videoHeight) || 360; try { t.getContext('2d').drawImage(vid, 0, 0, t.width, t.height); } catch (e) {} const im = document.createElementNS('http://www.w3.org/2000/svg', 'image'); ['x', 'y', 'width', 'height'].forEach((a) => im.setAttribute(a, fo.getAttribute(a))); im.setAttribute('preserveAspectRatio', 'xMidYMid slice'); im.setAttribute('href', t.toDataURL('image/jpeg', .9)); fo.replaceWith(im); }
    for (const im of c.querySelectorAll('image')) { const h = im.getAttribute('href'); if (h && !/^data:/.test(h)) { try { im.setAttribute('href', await aDatosCors(new URL(h, document.baseURI).href)); } catch (e) { im.remove(); } } }
    const st = document.createElementNS('http://www.w3.org/2000/svg', 'style'); st.textContent = await letras(); c.insertBefore(st, c.firstChild);
    const im = await aImagen('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(c))); x.drawImage(im, 0, 0, cv.width, cv.height);
    const png = await new Promise((ok) => cv.toBlob(ok, 'image/png'));
    try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]); tostada('Captura copiada: pégala donde quieras (Ctrl+V).'); }
    catch (e) { const a = document.createElement('a'); a.href = URL.createObjectURL(png); a.download = 'SCREENS_' + id + '.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); tostada('Este navegador no deja copiar imágenes: la captura se ha descargado.'); }
  } catch (e) { console.warn('captura', e); tostada('No se ha podido hacer la captura.'); }
}
/* ---------- esquema de conexión, lista de material y PDF ---------- */
/* colores por tipo de señal, los mismos de la versión clásica (vídeo azul, Ethernet verde, fibra naranja, alimentación rojo, control violeta), en tonos que se leen en claro y en oscuro */
const COL_SENAL = { video: '#2f7fe0', eth: '#3fae4f', fibra: '#f07020', power: '#e5404f', ctrl: '#8b55e8' };
const COL_GRUPO = { pantalla: '#9aa3b2', video: COL_SENAL.video, elec: '#14a38b', fibra: COL_SENAL.fibra, eth: COL_SENAL.eth, power: COL_SENAL.power, ctrl: COL_SENAL.ctrl, extra: '#d08a00' };
/* cables HDMI PureLink FlexInstall: FI-H100 pasivo HDMI 2.1 8K hasta 3 m y FI-H150 AOC 8K de 5 a 20 m; el más corto que cubre la distancia, o el de 3 m si no se sabe */
const PURELINK_FI = [['FI-H100-005', .5, 'pasivo'], ['FI-H100-010', 1, 'pasivo'], ['FI-H100-015', 1.5, 'pasivo'], ['FI-H100-020', 2, 'pasivo'], ['FI-H100-030', 3, 'pasivo'], ['FI-H150-050', 5, 'AOC'], ['FI-H150-075', 7.5, 'AOC'], ['FI-H150-100', 10, 'AOC'], ['FI-H150-125', 12.5, 'AOC'], ['FI-H150-150', 15, 'AOC'], ['FI-H150-200', 20, 'AOC']].map((x) => ({ ref: x[0], m: x[1], tipo: x[2] }));
const cableHdmiFI = (dist) => { if (!dist) return { ...PURELINK_FI[4], estandar: true }; const c = PURELINK_FI.find((x) => x.m >= dist); return c ? { ...c, estandar: false } : null; };
/* lo que necesitan el esquema y la lista de material */
function datosProyecto() {
  const { m, r } = R, p = R.proc, me = R.media, backup = !!E.backup, rack = E.conexion === 'fibra', mult = backup ? 2 : 1, nF = Math.max(1, +E.entradas || 1), cableM = parseFloat(E.cableM) || 0;
  const cvtEq = p && (p.equipos || []).find((q) => q.ref === (ELEC.ELEC_CVT || {}).ref || q.ref === (ELEC.ELEC_MX_CVT || {}).ref), cvt = cvtEq ? cvtEq.cant : 0;
  const cab = E.tipoEntrada !== 'DP' && E.tipoEntrada !== 'SDI' ? cableHdmiFI(cableM) : null, conCable = E.tipoEntrada !== 'DP' && E.tipoEntrada !== 'SDI';
  return { m, r, p, me, backup, rack, mult, nF, cvt, cvtRef: cvtEq ? cvtEq.ref : (ELEC.ELEC_CVT || {}).ref || 'CVT10 Pro', fibras: cvt * mult, lines: r.lineas, cab, conCable, cableM, amps: fmt(ampT(r, R.ampCab), 1), kw: fmt(r.kw, 2) };
}
/* lista de material, fila a fila como en la clásica: { c, ref, url, desc, g, titulo, pieza } */
function material() {
  const d = datosProyecto(), { m, r, p, me } = d, L = [], busca = ELEC.charmexBusca || ((x) => '');
  const cabDesc = (x) => 'Cabinet LED ' + x.pitch + 'p ' + x.cabAncho + '×' + x.cabAlto + ' mm';
  if (R.holo && R.holo.comb) { [[R.holo.comb.mA, R.holo.comb.cA], [R.holo.comb.mE, R.holo.comb.cE]].forEach(([x, n]) => L.push({ c: n * r.rows, ref: x.crm, url: x.urlProd || busca(x.crm), desc: cabDesc(x), g: 'pantalla' })); }
  else if (R.mezcla) { const z = R.mezcla; L.push({ c: z.nG, ref: z.gr.crm, url: z.gr.urlProd || busca(z.gr.crm), desc: cabDesc(z.gr), g: 'pantalla' }); if (z.nP > 0) L.push({ c: z.nP, ref: m.crm, url: m.urlProd || busca(m.crm), desc: cabDesc(m), g: 'pantalla' }); }
  else L.push({ c: r.cab, ref: m.crm, url: m.urlProd || busca(m.crm), desc: cabDesc(m), g: 'pantalla' });
  entLista().forEach(([id, n]) => L.push({ c: n, ref: CONN_ID[id][1], desc: 'Fuentes de vídeo del cliente (' + GEN[CONN_ID[id][3]][0] + ')', g: 'video' }));
  if (d.conCable) { if (d.cab) L.push({ c: d.nF, ref: d.cab.ref, url: busca(d.cab.ref), desc: 'Cable HDMI PureLink FlexInstall ' + (d.cab.tipo === 'AOC' ? 'AOC' : 'pasivo') + ' 8K ' + String(d.cab.m).replace('.', ',') + ' m (fuente → ' + (me ? 'mediaserver' : 'electrónica') + ')' + (d.cab.estandar ? ' · estándar, distancia no indicada' : ''), g: 'video' });
    else L.push({ c: d.nF, ref: 'HDMI > 20 m', desc: 'Más de 20 m: consultar con el distribuidor (extensor HDMI sobre fibra / IP)', g: 'video' }); }
  if (me) L.push({ c: d.backup && !me.backupNativo ? 2 : 1, ref: me.modelo, url: me.url || busca(me.modelo), desc: (me.tipo === 'switcher' ? 'Switcher de presentación ' : 'Mediaserver ') + me.marca + (me.backupNativo ? ' (backup nativo)' : ''), g: 'video' });
  if (p) { const eq = (p.equipos || []).filter((q) => q.cant > 0), tit = p.reproductor ? 'Reproductor multimedia ' + p.marca + ' ' + (p.serie || '') + ' (controladora incluida)' : 'Electrónica ' + p.marca + ' ' + (p.serie || '') + (p.escalador ? ' con escalador' : '');
    if (p.modular) { L.push({ c: '', ref: p.modelo, desc: tit + ', montada por piezas:', g: 'elec', titulo: true }); eq.forEach((q) => L.push({ c: q.cant, ref: q.ref, url: busca(q.ref), desc: q.desc, g: 'elec', pieza: true })); }
    else { L.push({ c: 1, ref: p.modelo, url: p.url || busca(p.modelo), desc: tit, g: 'elec' }); eq.forEach((q) => L.push({ c: q.cant, ref: q.ref, url: busca(q.ref), desc: q.desc, g: 'elec' })); } }
  else L.push({ c: '', ref: 'Sin equipo adecuado', desc: 'Cambia backup, escalador o conexión', g: 'elec' });
  if (d.rack) { L.push({ c: d.fibras, ref: 'Fibra óptica', desc: 'Latiguillo electrónica → conversor' + (d.backup ? ' (+ backup)' : ''), g: 'fibra' }); L.push({ c: d.lines * d.mult, ref: 'Cat6 (RJ45)', desc: 'Conversor → pantalla' + (d.backup ? ' (+ backup)' : ''), g: 'eth' }); }
  else L.push({ c: d.lines * d.mult, ref: 'Cat6 (RJ45)', desc: 'Electrónica → pantalla' + (d.backup ? ' (+ backup)' : ''), g: 'eth' });
  L.push({ c: 1, ref: 'Distribución eléctrica', desc: (+d.amps > 0 ? d.amps + ' A · ' + d.kw + ' kW máx. · ' + R.nLin + ' × ' + BR['led.linea.amperios'] + ' A + ' : '') + 'cableado de alimentación', g: 'power' });
  L.push({ c: 1, ref: 'PC de control', desc: 'Con el software del fabricante y cable USB / Ethernet', g: 'ctrl' });
  /* v10.35 · pantalla de exterior (v10.36: y de escaparate): siempre el sensor de luz, que ajusta solo el brillo a la luz ambiente (se conecta a la electrónica) */
  if (E.tipo === 'OUTDOOR' || E.tipo === 'ESCAPARATE') L.push({ c: 1, ref: 'NS060', url: busca('NS060'), desc: 'Sensor de luz 5 m para pantalla LED (brillo automático según la luz ambiente; se conecta a la electrónica)', g: 'ctrl' });
  if (esGoldPedido(m)) L.push({ c: '', ref: 'Cabinets GOLD bajo pedido', desc: 'Bajo pedido de fábrica, consultar plazo', g: 'extra' });
  if (E.gold) L.push({ c: '', ref: 'Variante tropicalizada', desc: 'Entorno marino / húmedo: contactos chapados en oro y protección anticorrosión en cabinets, tarjetas y electrónica (consultar disponibilidad por fabricante)', g: 'extra' });
  return L;
}
const NOTA_MAT = '* Propuesta orientativa: confirmar referencias, tarjetas y cableado con el fabricante antes de ofertar.';
const vineta = (x) => `<i class="mat-v${x.pieza ? ' pz' : ''}" style="background:${COL_GRUPO[x.g] || '#999'}"></i>`;
const tablaMaterial = () => `<table class="mat"><thead><tr><th>Cant.</th><th>Referencia</th><th>Descripción</th></tr></thead><tbody>${material().map((x) => `<tr class="${x.titulo ? 'tit' : x.pieza ? 'pz' : ''}"><td>${x.c === '' ? '' : fmt(x.c) + (x.pieza ? '×' : '')}</td><td data-crudo>${vineta(x)}${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.ref)}</a>` : esc(tr(x.ref))}</td><td>${esc(x.desc)}</td></tr>`).join('')}</tbody></table><div class="nota">${NOTA_MAT}</div>`;
/* esquema de conexiones, como en la clásica: PC de control, fuentes → (mediaserver) → electrónica → (conversor de fibra) → pantalla, con el color de cada tipo de cable, el backup en discontinua, la alimentación y la leyenda */
function svgEsquema() {
  const d = datosProyecto(), { m, r, p, me } = d, W = 1000, H = 620, tc = 'currentColor', S = COL_SENAL;
  const keys = ['fuentes']; if (me) keys.push('media'); keys.push('elec'); if (d.rack) keys.push('cvt'); keys.push('pantalla');
  const n = keys.length, bw = n >= 5 ? 146 : n === 4 ? 168 : 190, by = 132, bh = 196, cy = by + bh / 2, gx = (W - 40 - bw * n) / (n - 1), X = {}; keys.forEach((k, i) => { X[k] = 20 + i * (bw + gx); }); const cx = (k) => X[k] + bw / 2;
  const T = { fuentes: ['#64748b', 'FUENTES DE VÍDEO'], media: ['#14a38b', 'MEDIASERVER'], elec: ['#14a38b', 'ELECTRÓNICA'], cvt: [S.fibra, 'CONVERSOR'], pantalla: ['#5b6472', 'PANTALLA LED'] };
  const tx = (x, y, s, o = {}) => { s = String(s); const sz = o.sz || 14, max = o.max || 0, lj = max && s.length * sz * (o.mono ? .62 : .56) > max ? ` textLength="${max}" lengthAdjust="spacingAndGlyphs"` : ''; return `<text x="${x}" y="${y}" font-size="${sz}" font-weight="${o.w || 400}" fill="${o.c || tc}" text-anchor="${o.a || 'middle'}" font-family="${o.mono ? 'Share Tech Mono, monospace' : 'Inter, sans-serif'}"${lj}>${esc(s)}</text>`; };
  const linea = (x1, y1, x2, y2, c, dash) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${S[c]}" stroke-width="3.2"${dash ? ' stroke-dasharray="8 6"' : ''} marker-end="url(#ar-${c})"/>`;
  const caja = (k, cu) => `<g><rect x="${X[k]}" y="${by}" width="${bw}" height="${bh}" rx="8" fill="${T[k][0]}" fill-opacity=".1" stroke="${T[k][0]}" stroke-width="2.5"/><path d="M${X[k]} ${by + 30}V${by + 8}a8 8 0 0 1 8-8h${bw - 16}a8 8 0 0 1 8 8V${by + 30}z" fill="${T[k][0]}"/>${tx(cx(k), by + 21, T[k][1], { c: '#fff', w: 800, sz: 13.5, max: bw - 12 })}${cu}</g>`;
  let g = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" style="color:var(--txt)" role="img" aria-label="Esquema de conexiones del proyecto"><defs>${Object.keys(S).map((c) => `<marker id="ar-${c}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="${S[c]}"/></marker>`).join('')}</defs>`;
  /* PC de control (violeta) */
  const pcK = 'elec'; g += `<rect x="${cx(pcK) - 115}" y="18" width="230" height="56" rx="8" fill="${S.ctrl}" fill-opacity=".12" stroke="${S.ctrl}" stroke-width="2.5"/>${tx(cx(pcK), 42, 'PC DE CONTROL', { w: 800, c: S.ctrl, sz: 15 })}${tx(cx(pcK), 62, 'Software del fabricante', { sz: 12.5 })}${linea(cx(pcK), 74, cx(pcK), by - 3, 'ctrl')}${tx(cx(pcK) + 10, 104, 'USB / Ethernet', { a: 'start', sz: 12.5, c: S.ctrl, w: 700 })}`;
  /* fuentes */
  const verF = Math.min(d.nF, d.nF > 4 ? 3 : 4); let cu = '';
  /* v11.82 · cada fuente con el dibujo de su conector, el color de su generación y su nombre */
  const idsF = entLista().flatMap(([id, k]) => Array(k).fill(id));
  for (let i = 0; i < verF; i++) { const x = X.fuentes + 12, y = by + 42 + i * 34, cn = CONN_ID[idsF[i] || idsF[0]], gc = (GEN[cn[3]] || GEN.k1)[1];
    cu += `<rect x="${x}" y="${y}" width="30" height="20" rx="2" fill="${tc}" fill-opacity=".15" stroke="${tc}" stroke-width="1.5"/><rect x="${x + 12}" y="${y + 20}" width="6" height="4" fill="${tc}"/><rect x="${x + 7}" y="${y + 24}" width="16" height="2.5" fill="${tc}"/>`
      + `<rect x="${x + 35}" y="${y + 1}" width="34" height="22" rx="4" fill="${gc}" fill-opacity=".45" stroke="${tc}" stroke-opacity=".5"/><g transform="translate(${x + 37} ${y + 2.5}) scale(.75)" fill="none" stroke="${tc}" stroke-width="2" stroke-linejoin="round">${CONN_SVG[cn[4]] || ''}</g>`
      + tx(x + 74, y + 16, cn[1], { a: 'start', sz: 12, w: 700, max: bw - 90 }); }
  if (d.nF > verF) cu += tx(cx('fuentes'), by + 42 + verF * 34 + 16, '+ ' + (d.nF - verF) + ' más', { sz: 12.5, w: 700 });
  g += caja('fuentes', cu);
  if (me) { cu = ''; for (let i = 0; i < 3; i++) cu += `<rect x="${X.media + 16}" y="${by + 44 + i * 24}" width="${bw - 32}" height="17" rx="2" fill="#14a38b" fill-opacity=".22" stroke="#14a38b"/><circle cx="${X.media + 28}" cy="${by + 52.5 + i * 24}" r="3" fill="#14a38b"/><line x1="${X.media + 40}" y1="${by + 52.5 + i * 24}" x2="${X.media + bw - 28}" y2="${by + 52.5 + i * 24}" stroke="#14a38b" stroke-width="1.4"/>`;
    g += caja('media', cu + tx(cx('media'), by + 140, me.modelo, { w: 800, sz: 15, max: bw - 14 }) + tx(cx('media'), by + 160, me.marca, { sz: 12.5 }) + (d.backup && !me.backupNativo ? tx(cx('media'), by + 180, '×2 (backup)', { sz: 12, c: '#d08a00', w: 800 }) : '')); }
  cu = `<rect x="${X.elec + 14}" y="${by + 42}" width="${bw - 28}" height="42" rx="3" fill="#14a38b" fill-opacity=".18" stroke="#14a38b"/>`; for (let i = 0; i < 5; i++) cu += `<circle cx="${X.elec + 28 + i * 14}" cy="${by + 54}" r="3.2" fill="${i < 2 ? S.eth : '#c6e04a'}" stroke="#14a38b" stroke-width=".7"/>`; for (let i = 0; i < 6; i++) cu += `<rect x="${X.elec + 22 + i * ((bw - 46) / 6)}" y="${by + 65}" width="11" height="10" fill="#fff" stroke="#14a38b"/>`;
  g += caja('elec', cu + (p ? tx(cx('elec'), by + 118, p.modelo, { w: 800, sz: 15, max: bw - 14 }) + tx(cx('elec'), by + 138, p.marca + (p.serie ? ' · ' + p.serie : ''), { sz: 12.5, max: bw - 14 }) + tx(cx('elec'), by + 160, d.lines + (d.lines > 1 ? ' líneas' : ' línea') + (d.backup ? ' + backup' : ''), { sz: 12.5, w: 700, max: bw - 14 }) : tx(cx('elec'), by + 128, 'Sin equipo adecuado', { sz: 13, c: S.power, w: 800, max: bw - 14 })));
  if (d.rack) g += caja('cvt', `<rect x="${X.cvt + 16}" y="${by + 46}" width="${bw - 32}" height="36" rx="4" fill="${S.fibra}" fill-opacity=".14" stroke="${S.fibra}" stroke-width="1.8"/><path d="M${X.cvt + 28} ${by + 64}h26m-6-5 6 5-6 5" stroke="${S.fibra}" stroke-width="2.4" fill="none"/><path d="M${X.cvt + bw - 56} ${by + 64}h26m-6-5 6 5-6 5" stroke="${S.eth}" stroke-width="2.4" fill="none"/>` + tx(cx('cvt'), by + 118, d.cvtRef + ' ×' + d.cvt, { w: 800, sz: 14, max: bw - 14 }) + tx(cx('cvt'), by + 138, 'Fibra → Ethernet', { sz: 12.5 }));
  { const cC = Math.min(r.cols, 12), cR = Math.min(r.rows, 7), cw = (bw - 28) / cC, ch = Math.min(64 / cR, cw * .75); cu = ''; for (let f = 0; f < cR; f++) for (let c = 0; c < cC; c++) cu += `<rect x="${X.pantalla + 14 + c * cw}" y="${by + 40 + f * ch}" width="${cw - 1.2}" height="${ch - 1.2}" fill="#0b1220" stroke="#ccff00" stroke-width=".8"/>`;
    g += caja('pantalla', cu + tx(cx('pantalla'), by + 132, r.cols + '×' + r.rows + ' cabinets', { w: 800, sz: 14, max: bw - 14 }) + tx(cx('pantalla'), by + 152, r.resW + '×' + r.resH + ' px', { sz: 12.5, mono: true }) + tx(cx('pantalla'), by + 172, String(m.pitch).replace('.', ',') + 'p · ' + fmt(r.ancho, 2) + '×' + fmt(r.alto, 2) + ' m', { sz: 12.5, max: bw - 14 })); }
  /* conexiones: el color dice el tipo de cable; el backup va en discontinua */
  const etqTipo = E.tipoEntrada === 'DP' ? 'DisplayPort' : E.tipoEntrada && E.tipoEntrada !== 'MIXTO' ? E.tipoEntrada : 'HDMI/DP/SDI', etqRes = E.resEntrada === '4K' ? '4K' : E.resEntrada === 'FHD' ? '1080p' : E.resEntrada === 'HD' ? '720p' : '';
  for (let i = 0; i < n - 1; i++) { const a = keys[i], b = keys[i + 1]; let c, l1, l2, bk;
    if (a === 'fuentes') { c = 'video'; l1 = E.ent ? entTxt() : etqTipo + ' ×' + d.nF; l2 = [etqRes, d.conCable ? (d.cab ? d.cab.ref : 'HDMI > 20 m') : ''].filter(Boolean).join(' · '); bk = false; }
    else if (a === 'media') { c = 'video'; l1 = 'HDMI/DP 4K'; l2 = '×' + (me.need || r.salidas4k || 1); bk = d.backup && !me.backupNativo; }
    else if (a === 'elec' && b === 'cvt') { c = 'fibra'; l1 = 'Fibra ×' + d.fibras + (d.backup ? ' (' + d.cvt + ' + ' + d.cvt + ' backup)' : ''); l2 = 'SM/MM'; bk = d.backup; }
    else { c = 'eth'; l1 = 'Cat6 ×' + d.lines + (d.backup ? ' + ' + d.lines + ' backup' : ''); l2 = d.backup ? '= ' + d.lines * 2 + ' cables' : ''; bk = d.backup; }
    const x1 = X[a] + bw + 2, x2 = X[b] - 4, mid = (x1 + x2) / 2, ly = by + bh + 26 + (n >= 4 && i % 2 ? 40 : 0), mx = Math.min(bw + gx - 16, 230);
    g += linea(x1, cy - (bk ? 12 : 0), x2, cy - (bk ? 12 : 0), c) + (bk ? linea(x1, cy + 14, x2, cy + 14, c, true) : '') + `<line x1="${mid}" y1="${cy + (bk ? 18 : 4)}" x2="${mid}" y2="${ly - 16}" stroke="${S[c]}" stroke-width="1" stroke-dasharray="2 3" stroke-opacity=".7"/>` + tx(mid, ly, l1, { sz: 13.5, w: 800, c: S[c], max: mx, mono: true }) + (l2 ? tx(mid, ly + 18, l2, { sz: 12, c: S[c], max: mx, mono: true }) : ''); }
  /* alimentación (rojo) */
  const pw = 250, pwX = Math.max(20, Math.min(W - 20 - pw, cx('elec') - pw / 2)), pwY = 452, ph = 58;
  g += `<rect x="${pwX}" y="${pwY}" width="${pw}" height="${ph}" rx="8" fill="${S.power}" fill-opacity=".1" stroke="${S.power}" stroke-width="2.5"/>${tx(pwX + pw / 2, pwY + 24, 'DISTRIBUCIÓN ELÉCTRICA', { w: 800, c: S.power, sz: 14, max: pw - 16 })}${tx(pwX + pw / 2, pwY + 45, d.amps + ' A · ' + d.kw + ' kW máx.', { sz: 12.5, mono: true })}`;
  g += linea(cx('elec'), pwY, cx('elec'), by + bh + 3, 'power') + tx(cx('elec') + 9, pwY - 8, BR['led.linea.tension'] + ' V', { a: 'start', sz: 12.5, w: 800, c: S.power });
  g += `<path d="M${pwX + pw} ${pwY + ph / 2}H${cx('pantalla')}V${by + bh + 3}" stroke="${S.power}" stroke-width="3.2" fill="none" marker-end="url(#ar-power)"/>` + tx((pwX + pw + cx('pantalla')) / 2, pwY + ph / 2 - 9, 'Alimentación cabinets · ' + R.nLin + ' × 16 A', { sz: 12.5, w: 800, c: S.power, max: Math.max(80, cx('pantalla') - pwX - pw - 30) });
  if (E.gold) g += `<rect x="${W - 262}" y="18" width="242" height="56" rx="8" fill="#d08a00" fill-opacity=".14" stroke="#d08a00" stroke-width="2"/>${tx(W - 141, 41, 'ENTORNO MARINO / HÚMEDO', { sz: 12.5, w: 800, c: '#d08a00' })}${tx(W - 141, 61, 'Tropicalizado · contactos oro', { sz: 12 })}`;
  /* leyenda */
  { const LEY = [['video', tr('Vídeo (' + etqTipo + ')'), 0], ['eth', tr('Ethernet Cat6 / RJ45'), 0], ['fibra', tr('Fibra óptica'), 0], ['power', tr('Alimentación'), 0], ['ctrl', tr('Control (USB/LAN)'), 0], ['eth', tr('Backup (discontinua)'), 1]], an = LEY.map((x) => 34 + 7 + x[1].length * 7.1 + 24), tot = an.reduce((a, b) => a + b, 0), k = Math.min(1, (W - 40) / tot); let x = 20 + Math.max(0, (W - 40 - tot) / 2);
    LEY.forEach(([c, l, dash], i) => { g += `<line x1="${x}" y1="${H - 26}" x2="${x + 34 * k}" y2="${H - 26}" stroke="${S[c]}" stroke-width="3.4"${dash ? ' stroke-dasharray="8 6"' : ''}/>` + tx(x + 41 * k, H - 21, l, { a: 'start', sz: 12.5 * Math.max(.8, k), max: (an[i] - 34 - 7 - 24) * k }); x += an[i] * k; }); }
  return g + '</svg>';
}
/* triángulo de aviso del pie del PDF (html2canvas solo lee atributos y estilos en línea del <svg>) */
const AV_TRI = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#555" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;width:1.2em;height:1.2em;vertical-align:-.25em;margin-right:.35em"><path d="M12 3.6 2.4 20.2h19.2z"/><path d="M12 9.6v5"/><path d="M12 17.6h.01"/></svg>';
/* un dibujo SVG de la app convertido en imagen (con sus fotos y sus letras dentro), para la hoja del PDF */
async function svgImg(svgTxt, w, h, fondo, tinta) {
  const caja = document.createElement('div'); caja.innerHTML = svgTxt; const c = caja.querySelector('svg'); c.querySelectorAll('text').forEach((e) => { if (!e.children.length) { const n = tr(e.textContent); if (n !== e.textContent) e.textContent = n; } }); c.setAttribute('width', w); c.setAttribute('height', h); c.removeAttribute('style'); c.setAttribute('color', tinta);
  c.querySelectorAll('[fill="currentColor"]').forEach((e) => e.setAttribute('fill', tinta)); c.querySelectorAll('[stroke="currentColor"]').forEach((e) => e.setAttribute('stroke', tinta));
  const fo = c.querySelector('foreignObject'); if (fo) { const vid = document.querySelector('[data-blk="S1A"] svg video'), t = document.createElement('canvas'); t.width = (vid && vid.videoWidth) || 640; t.height = (vid && vid.videoHeight) || 360; let ok = false; try { if (vid) { t.getContext('2d').drawImage(vid, 0, 0, t.width, t.height); t.toDataURL(); ok = true; } } catch (e) {} if (ok) { const im = document.createElementNS('http://www.w3.org/2000/svg', 'image'); ['x', 'y', 'width', 'height'].forEach((a) => im.setAttribute(a, fo.getAttribute(a))); im.setAttribute('preserveAspectRatio', 'xMidYMid slice'); im.setAttribute('href', t.toDataURL('image/jpeg', .9)); fo.replaceWith(im); } else {
    /* un vídeo de YouTube sale en el PDF con su miniatura; otro vídeo que no se deja copiar se avisa */
    const yt = CONT && CONT.tipo === 'marco' && (String(CONT.url).match(/youtube(?:-nocookie)?\.com\/embed\/([A-Za-z0-9_-]{11})/) || [])[1];
    if (yt) { const im = document.createElementNS('http://www.w3.org/2000/svg', 'image'); ['x', 'y', 'width', 'height'].forEach((a) => im.setAttribute(a, fo.getAttribute(a))); im.setAttribute('preserveAspectRatio', 'xMidYMid slice'); im.setAttribute('href', 'https://i.ytimg.com/vi/' + yt + '/hqdefault.jpg'); fo.replaceWith(im); }
    else { if (CONT) SIN_CONT_PDF = true; fo.remove(); } } }
  /* v10.43 · cada imagen va dentro del SVG ya reducida (una foto de móvil entera no se dibujaba en el PDF); la que no se deja copiar se avisa */
  for (const im of c.querySelectorAll('image')) { const hr = im.getAttribute('href'); if (!hr) continue; try { let d = /^data:/.test(hr) ? hr : await aDatosCors(new URL(hr, document.baseURI).href); if (d.length > 1500000 || /^data:image\/(heic|heif|webp|avif|tiff)/i.test(d)) d = await reduceImg(d); im.setAttribute('href', d); } catch (e) { if (CONT && (hr === CONT.url || /ytimg\.com/.test(hr))) SIN_CONT_PDF = true; im.remove(); } }
  const st = document.createElementNS('http://www.w3.org/2000/svg', 'style'); st.textContent = await letras(); c.insertBefore(st, c.firstChild);
  const im = await aImagen('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(c))), cv = document.createElement('canvas'), k = 2; cv.width = w * k; cv.height = h * k; const x = cv.getContext('2d');
  try { if (im.decode) await im.decode(); } catch (e) {}
  /* Safari puede pintar el SVG antes de tener sus imágenes interiores: se pinta, se espera un momento y se vuelve a pintar */
  const pinta = () => { x.fillStyle = fondo; x.fillRect(0, 0, cv.width, cv.height); x.drawImage(im, 0, 0, cv.width, cv.height); };
  pinta(); await new Promise((ok) => setTimeout(ok, 150)); pinta();
  return cv.toDataURL('image/jpeg', .9);
}
/* PDF del proyecto en tres hojas: 1) la pantalla, la simulación y todos sus datos; 2) el esquema de conexión, el cableado y la lista de material; 3) los planos técnicos de señal y de alimentación (v10.94) */
let HACIENDO_PDF = false, SIN_CONT_PDF = false;
async function pdf() {
  if (!R || !R.r) { tostada('Calcula primero una pantalla.'); return; } if (!window.AVPDF) { tostada('No se ha podido cargar el módulo de PDF.'); return; } if (HACIENDO_PDF) return; HACIENDO_PDF = true;
  const hoja = document.createElement('div'); SIN_CONT_PDF = false;
  try {
    if (VENT) cierra(); const { m, r } = R, p = R.proc, me = R.media, TI = '#17181c', G = '#c9ccd3';
    const img = async (svg, w, h, bg) => `<img src="${await svgImg(svg, w, h, bg, TI)}" alt="" style="display:block;width:100%;height:auto;border:1px solid ${G};border-radius:6px">`;
    const sim = await img(svgSim(1.5, 0, { pdf: true }), 860, 573, '#1a1a1d'), sen = await img(svgRejilla('senal', true), 1000, 620, '#f4f5f7'), ele = await img(svgRejilla('elec', true), 1000, 620, '#f4f5f7'), esq = await img(svgEsquema(), 1000, 620, '#f4f5f7');
    const pSen = await img(planoSenal(true), 1000, 540, '#fbfcfd'), pEle = await img(planoElec(true), 1000, 540, '#fbfcfd');   /* v10.94 · planos técnicos en la hoja 3 */
    const fila = (k, v) => (v === '' || v == null ? '' : `<tr><td style="padding:1.5px 0;color:#555">${k}</td><td style="padding:1.5px 0 1.5px 8px;font-weight:700;text-align:right">${v}</td></tr>`), rot = (s) => `<div style="font:800 8.5px/1.2 Inter,Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#555;margin:0 0 3px">${s}</div>`;
    const caja = (tit, filas) => `<div style="border:1px solid ${G};border-radius:6px;padding:6px 9px;background:#fff">${rot(tit)}<table style="width:100%;border-collapse:collapse;font:400 9.5px/1.35 Inter,Arial,sans-serif">${filas}</table></div>`;
    /* v10.59 · la misma cabecera que el resto de los PDF: los dos logos y, entre ellos, UNA línea pequeña (web · fecha · hora) que encoge si no cabe; el proyecto y el cliente, si se han escrito, van debajo */
    const ahora = new Date(), linCab = 'avhub.mediaservi.com · ' + ahora.toLocaleDateString(idioma() === 'en' ? 'en-GB' : 'es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' · ' + ahora.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    const cab = (sub) => `<div style="display:grid;grid-template-columns:106px minmax(0,1fr) 106px;align-items:center;column-gap:14px;border-bottom:2px solid ${TI};padding-bottom:7px;margin-bottom:${E.proy || E.cliente ? 5 : 9}px"><img src="../assets/screens-logo-claro.svg" alt="SCREENS" style="height:30px;width:auto;justify-self:start"><div style="min-width:0;overflow:hidden;text-align:center;white-space:nowrap;container-type:inline-size"><span data-crudo style="display:inline-block;font:400 10.5px/1.3 'Share Tech Mono',ui-monospace,Menlo,Consolas,monospace;color:#555;letter-spacing:.32em;margin-right:-.32em;font-size:min(10.5px,calc(100cqw / ${linCab.length} / .9))">${linCab}</span></div><img src="../assets/avhub-logo.svg" alt="AVHUB" style="height:29px;width:auto;justify-self:end"></div>` +
      (E.proy || E.cliente ? `<div data-crudo style="margin:0 0 6px;font:400 9.5px/1.3 Inter,Arial,sans-serif;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${E.proy ? '<b style="font-weight:800">' + esc(E.proy) + '</b>' : ''}${E.proy && E.cliente ? ' · ' : ''}${E.cliente ? esc(E.cliente) : ''}</div>` : '');
    const TIPO = { INDOOR: 'Interior', OUTDOOR: 'Exterior', ESCAPARATE: 'Escaparate' }[E.tipo], sob = sobraTxt(r);
    const p1 = cab('hoja 1 de 2') +
      `<div style="border:1px solid ${TI};border-radius:6px;padding:7px 10px;margin-bottom:9px;font:700 11px/1.4 Inter,Arial,sans-serif">PANTALLA LED <span data-crudo>${esc(m.crm)}</span> · ${fmt(r.ancho * 100)} × ${fmt(r.alto * 100)} cm · ${fmt(R.diag / .0254)}″ · ${r.cols}×${r.rows} = ${nCab(r)} cabinet${nCab(r) === 1 ? '' : 's'} · ${r.resW}×${r.resH} px${r.peso > 0 ? ' · ' + fmt(r.peso) + ' kg' : ''}${r.kw > 0 ? ' · ' + fmt(r.kw, 2) + ' kW' : ''}</div>` +
      `<div style="margin-bottom:9px">${sim}</div>` +
      `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px;margin-bottom:8px">` +
      caja('Dimensiones', fila('Medida pedida', fmt(E.w * 100) + ' × ' + fmt(E.h * 100) + ' cm') + fila('Medida real', fmt(r.ancho * 100) + ' × ' + fmt(r.alto * 100) + ' cm') + fila('Ajuste', sob) + fila('Diagonal', fmt(R.diag * 100) + ' cm · ' + fmt(R.diag / .0254) + '″') + fila('Formato', (R.formatoDec && R.formato !== R.formatoDec ? R.formato + " (" + R.formatoDec + ")" : R.formato)) + fila('Superficie', fmt(r.ancho * r.alto, 2) + ' m²') + fila('Elevación desde el suelo', fmt(E.elev) + ' cm')) +
      caja('Cabinet', fila('Modelo', '<span data-crudo>' + esc(m.crm) + '</span>') + fila('Familia', '<span data-crudo>' + esc(m.family || '—') + '</span>') + fila('Pitch', String(R.pitch).replace('.', ',') + ' mm') + fila('Cabinet', m.cabAncho + '×' + m.cabAlto + (m.thick ? '×' + m.thick : '') + ' mm' + (m.girado ? ' · girado 90°' : '')) + fila('Columnas × filas', r.cols + ' × ' + r.rows + ' = ' + nCab(r)) + fila('Brillo', m.nits ? fmt(m.nits) + ' nits' : '') + fila('Refresco', m.hz ? fmt(m.hz) + ' Hz' : '') + fila('Disponibilidad', enStock(m) ? 'En stock' : 'Bajo pedido')) +
      caja('Resolución', fila('Píxeles', r.resW + ' × ' + r.resH) + fila('Total', fmt(r.pix / 1e6, 2) + ' Mpx' + (R.nivel[0] ? ' · ' + R.nivel[0] : '')) + fila('Salidas 4K', r.salidas4k) + fila('Distancia mínima', fmt(dMinM(m) * 100) + ' cm') + fila('Distancia óptima', 'desde ' + fmt(dOptM(m) * 100) + ' cm') + fila('Distancia de visionado', E.dist ? fmt(E.dist, 1) + ' m' : '') + fila('Entorno', TIPO + ' · ' + (E.clase === 'RENTAL' ? 'Alquiler' : 'Fija')) + fila('Opciones', [E.transp && 'Transparente', E.gold && 'Marino / tropical', E.protegido && 'Alcance público', E.sol === 'directo' && 'Sol directo', E.sol === 'indirecto' && 'Sol indirecto'].filter(Boolean).join(' · '))) +
      caja('Instalación', fila('Peso total', r.peso > 0 ? fmt(r.peso, 1) + ' kg' : '') + fila('Por cabinet', +m.cabKg > 0 ? fmt(m.cabKg, 1) + ' kg' : '') + fila('Mantenimiento', esc(m.mant || m.mantenimiento || '')) + fila('Receiving card', '<span data-crudo>' + esc(m.card || '') + '</span>') + fila('Grosor', m.thick ? fmt(m.thick) + ' mm' : '') + fila('Estructura', 'Sin datos oficiales: no se calcula')) +
      caja('Alimentación', fila('Consumo máximo', r.kw > 0 ? fmt(r.kw, 2) + ' kW' : '') + fila('Consumo medio', r.kw > 0 ? fmt(kwMed(r.kw), 2) + ' kW' : '') + fila('Corriente', R.ampCab > 0 ? fmt(ampT(r, R.ampCab), 1) + ' A · ' + BR['led.linea.tension'] + ' V' : '') + fila('Líneas de ' + BR['led.linea.amperios'] + ' A', R.ampCab > 0 ? R.nLin : '') + (fases() ? fila('Fases L1/L2/L3 · ' + BR['led.trifasica.tension'] + ' V', fases()) : '') + fila('Por cabinet', [+m.wMax > 0 ? fmt(m.wMax) + ' W' : '', R.ampCab > 0 ? fmt(R.ampCab, 2) + ' A' : ''].filter(Boolean).join(' · '))) +
      caja('Señal y electrónica', fila('Procesador', p ? '<span data-crudo>' + esc(p.modelo) + '</span>' : '—') + fila('Puertos', p ? esc(p.puertos) : '') + fila('Escalador', p ? (p.escalador ? 'Sí' : 'No') : '') + fila('Mediaserver', me ? '<span data-crudo>' + esc(me.modelo) + '</span>' : 'No') + fila('Líneas Ethernet', r.lineas + (E.backup ? ' + ' + r.lineas + ' de backup' : '')) + fila('Conexión', E.conexion === 'fibra' ? 'Fibra' : 'RJ45') + fila('Cosido', R.cosido) + fila('Fuentes de vídeo', Math.max(1, +E.entradas || 1) + ' × ' + (E.tipoEntrada && E.tipoEntrada !== 'MIXTO' ? E.tipoEntrada : 'HDMI/DP/SDI') + (E.resEntrada ? ' ' + E.resEntrada : ''))) + `</div>` +
      /* v11.62 · el PDF dice por qué este equipo: lo pedido frente a lo propuesto ya está en DIMENSIONES */
      (() => { const t = document.createElement('div'); t.innerHTML = '<ul>' + [...document.querySelectorAll('.porque li')].map((li) => '<li>' + li.innerHTML + '</li>').join('') + '</ul>'; return t.querySelector('li') ? `<div style="border:1px solid ${G};border-radius:6px;padding:6px 9px;margin-bottom:8px">${rot(tr('Por qué este equipo'))}<ul style="margin:0;padding-left:14px;font:400 9.5px/1.45 Inter,Arial,sans-serif">${t.querySelector('ul').innerHTML}</ul></div>` : ''; })() +
      (globalThis.SC_SOFT ? globalThis.SC_SOFT.html(R.proc, idioma(), true) : '') +
      (E.obs && E.obs.trim() ? `<div style="border:1px solid ${G};border-radius:6px;padding:6px 9px">${rot('Observaciones')}<div data-crudo style="font:400 9.5px/1.45 Inter,Arial,sans-serif;white-space:pre-wrap">${esc(E.obs.trim())}</div></div>` : '');
    const p2 = cab('hoja 2 de 2') + rot('Esquema de conexión') + `<div style="margin-bottom:9px">${esq}</div>` +
      `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:9px"><div>${rot('Cableado de señal')}${sen}</div><div>${rot('Cableado eléctrico')}${ele}</div></div>` +
      rot('Lista de material') + `<table style="width:100%;border-collapse:collapse;font:400 9.5px/1.4 Inter,Arial,sans-serif;margin-bottom:5px"><thead><tr>${['Cant.', 'Referencia', 'Descripción'].map((s, i) => `<th style="text-align:${i ? 'left' : 'right'};padding:3px 6px;border-bottom:1.5px solid ${TI};font-weight:800">${s}</th>`).join('')}</tr></thead><tbody>${material().map((x) => `<tr><td style="text-align:right;padding:3px 6px;border-top:1px ${x.pieza ? 'dotted' : 'solid'} ${G};font-weight:700;white-space:nowrap">${x.c === '' ? '' : fmt(x.c) + (x.pieza ? '×' : '')}</td><td data-crudo style="padding:3px 6px 3px ${x.pieza ? 22 : 6}px;border-top:1px ${x.pieza ? 'dotted' : 'solid'} ${G};white-space:nowrap;font-weight:700"><span style="display:inline-block;width:${x.pieza ? 6 : 8}px;height:${x.pieza ? 6 : 8}px;border-radius:${x.pieza ? 1 : 4}px;margin-right:6px;vertical-align:0;background:${COL_GRUPO[x.g] || '#999'}"></span>${esc(x.url ? x.ref : tr(x.ref))}</td><td style="padding:3px 6px;border-top:1px ${x.pieza ? 'dotted' : 'solid'} ${G}">${esc(x.desc)}</td></tr>`).join('')}</tbody></table>` +
      `<div style="font:400 8.5px/1.4 Inter,Arial,sans-serif;color:#555">${tr(NOTA_MAT)}</div>`;
    const p3 = cab('hoja 3 de 3') + rot('Plano de señal') + `<div style="margin-bottom:10px">${pSen}</div>` + rot('Plano de alimentación') + `<div style="margin-bottom:6px">${pEle}</div>` +
      `<div style="font:400 8.5px/1.4 Inter,Arial,sans-serif;color:#555">${tr('* Planos orientativos calculados por SCREENS: confirmar con el fabricante el cosido, la cascada y la protección antes de instalar.')}</div>`;
    hoja.id = 'hoja'; hoja.style.cssText = `position:fixed;left:-20000px;top:0;width:702px;background:#fff;color:${TI};font:400 10px/1.4 Inter,Arial,sans-serif`;
    hoja.innerHTML = `<div class="pdf-p1"><div style="padding:0 0 6px">${p1}</div></div><div style="height:60px"></div><div class="pdf-p2"><div style="padding:0 0 6px">${p2}</div></div><div style="height:60px"></div><div class="pdf-p3"><div style="padding:0 0 6px">${p3}</div></div>`;
    document.body.appendChild(hoja); await Promise.all([...hoja.querySelectorAll('img')].map((i) => (i.complete ? 0 : new Promise((ok) => { i.onload = i.onerror = ok; })))); await new Promise((ok) => setTimeout(ok, 60));
    const pv = await window.AVPDF.exporta({ previa: true, raiz: hoja, paginas: [['.pdf-p1'], ['.pdf-p2'], ['.pdf-p3']], margen: 12, claro: false, nombre: window.AVPDF.sello('SCREENS'), titulo: 'SCREENS · ' + (E.proy || m.crm),
      /* v10.38 · el pie del PDF es el mismo que el de la pantalla: aviso con su triángulo y, debajo, la línea de crédito común */
      pieHtml: AV_TRI + tr('Cálculo automático que puede contener errores: revísalo antes de presupuestar o instalar.') + '\n' + (window.AVCREDITO ? window.AVCREDITO.html('SCREENS', VERSION.split('SCREENS ')[1], idioma(), { sinEnlaces: true }) : VERSION + ' ' + new Date().getFullYear() + ' · mediaservi.com'),
      alClonar: (doc, raiz) => { raiz.style.setProperty('position', 'absolute', 'important'); raiz.style.setProperty('left', '0', 'important'); raiz.style.setProperty('top', '0', 'important'); [...doc.body.children].forEach((e) => { if (e !== raiz && !e.contains(raiz)) e.style.setProperty('display', 'none', 'important'); }); } });
    previa(pv);
    if (SIN_CONT_PDF) tostada('La imagen de la pantalla viene de una web que no deja copiarla: en el PDF la pantalla sale sin ella. Descárgala y súbela.', 6500);
  } catch (e) { console.warn('pdf', e); tostada('No se ha podido generar el PDF.', 5000); }
  finally { hoja.remove(); HACIENDO_PDF = false; }
}
/* vista previa del PDF: ventana al 80 % de la pantalla con las hojas tal cual salen, y botones de pantalla completa, imprimir, guardar y cerrar */
let PV = null;
function previa(pv) {
  if (!pv || !pv.blob) return; sueltaPv(); PV = { ...pv, url: URL.createObjectURL(pv.blob) };
  const v = $('#velo'), b = (k, ic, txt) => `<button type="button" class="tog pv-bt" data-pv="${k}" title="${txt}" aria-label="${txt}">${IC[ic]}<span>${txt}</span></button>`;
  v.innerHTML = `<div class="vent previa" role="dialog" aria-modal="true" aria-label="Vista previa del PDF"><div class="vent-cab">${IC.pdf.replace('<svg', '<svg style="width:1.2em;height:1.2em;flex:none"')}<span class="pv-tit">Vista previa del PDF</span><span class="sep"></span>${b('completa', 'completa', 'Pantalla completa')}${b('imprime', 'imprime', 'Imprimir')}${b('guarda', 'guarda', 'Guardar')}${b('cierra', 'x', 'Cerrar')}</div>
    <div class="vent-cu pv-hojas">${pv.paginas.map((src, i) => `<img class="pv-hoja" src="${src}" alt="Hoja ${i + 1} de ${pv.paginas.length}">`).join('')}</div></div>`;
  VENT = { que: 'pdf' }; v.classList.add('on'); const c = v.querySelector('[data-pv="guarda"]'); if (c) c.focus({ preventScroll: true }); ajustaPv();
}
function sueltaPv() { if (PV && PV.url) URL.revokeObjectURL(PV.url); PV = null; }
const enCompleta = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
function ajustaPv() { const w = $('.vent.previa'); if (!w) return; const full = w.classList.contains('completa'), bt2 = w.querySelector('[data-pv="completa"]'); if (bt2) { const txt = full ? 'Salir de pantalla completa' : 'Pantalla completa'; bt2.innerHTML = (full ? IC.normal : IC.completa) + `<span>${tr(txt)}</span>`; bt2.title = tr(txt); bt2.setAttribute('aria-label', tr(txt)); } w.querySelectorAll('.pv-bt span').forEach((s) => encoge(s, 8)); }
async function accionPv(k) {
  const w = $('.vent.previa'); if (!w || !PV) return;
  if (k === 'cierra') { if (enCompleta()) { try { await (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {} } cierra(); return; }
  if (k === 'completa') { const poner = !w.classList.contains('completa');
    if (poner) { w.classList.add('completa'); try { const el = $('#velo'), rf = el.requestFullscreen || el.webkitRequestFullscreen; if (rf) await rf.call(el); } catch (e) {} }
    else { w.classList.remove('completa'); if (enCompleta()) { try { await (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {} } }
    ajustaPv(); return; }
  if (k === 'guarda') { const a = document.createElement('a'); a.href = PV.url; a.download = PV.nombre; document.body.appendChild(a); a.click(); a.remove(); tostada(tr('PDF guardado: ' + PV.nombre + '.'), 5000); return; }
  if (k === 'imprime') {
    /* se imprimen las mismas hojas de la vista previa, una por página A4 y sin márgenes (funciona igual en todos los navegadores) */
    const f = document.createElement('iframe'); f.setAttribute('aria-hidden', 'true'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';
    f.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(PV.nombre)}</title><style>@page{size:A4;margin:0}html,body{margin:0;padding:0;background:#fff}img{display:block;width:210mm;height:297mm;page-break-after:always;break-after:page}img:last-child{page-break-after:auto;break-after:auto}</style></head><body>${PV.paginas.map((s) => `<img src="${s}" alt="">`).join('')}</body></html>`;
    f.onload = () => { const cw = f.contentWindow; const fuera = () => setTimeout(() => f.remove(), 1000); try { cw.addEventListener('afterprint', fuera); cw.focus(); cw.print(); } catch (e) { tostada(tr('Este navegador no deja imprimir desde aquí: guarda el PDF e imprímelo desde el archivo.'), 6000); f.remove(); } setTimeout(() => { if (f.isConnected) f.remove(); }, 120000); };
    document.body.appendChild(f); return; }
}
document.addEventListener('fullscreenchange', () => { const w = $('.vent.previa'); if (w && !enCompleta() && w.classList.contains('completa')) { w.classList.remove('completa'); ajustaPv(); } });
/* ---------- guía rápida (la primera vez, o desde Información) ---------- */
const GUIA = [
  [null, 'Hola 👋', 'Hay dos formas de calcular una pantalla LED. Te las enseño en tres pasos.'],
  [['HM2', 'HM3'], '1 · Dímelo', 'Escribe, dicta o suelta un audio con lo que necesitas y pulsa CALCULAR.'],
  [['M1A', 'M2A', 'M1B', 'M2B', 'M3A', 'M3B'], '2 · O elige con los botones', 'Entorno, medidas, cabinet y resolución. Se calcula al momento.'],
  [['S1A', 'S1B', 'M3C', 'M3D', 'M3E', 'M3F'], '3 · Y retócalo', 'Lo que salga se puede cambiar desde los mismos botones: todo se recalcula solo.']];
function guia(n) {
  let g = $('#guia'); const fin = () => { if (g) g.remove(); try { localStorage.setItem('screens-blocks-guia', '1'); } catch (e) {} };
  if (n == null || n >= GUIA.length) { fin(); return; }
  if (!g) { g = document.createElement('div'); g.id = 'guia'; g.className = 'guia'; document.body.appendChild(g); g.addEventListener('click', (e) => { const b = e.target.closest('[data-g]'); if (b) { e.stopPropagation(); guia(b.dataset.g === 'x' ? null : +b.dataset.g); } }); }
  const [ids, tit, txt] = GUIA[n], W = innerWidth, H = innerHeight; let r = null;
  if (ids && W < 1200) { const e0 = ids.map((i) => document.querySelector(`[data-blk="${i}"]`)).find((e) => e && e.getBoundingClientRect().width > 0); if (e0) try { e0.scrollIntoView({ block: 'start' }); } catch (er) {} }   /* v10.48 · en el móvil, primero se ve lo que se señala */
  if (ids) { const rs = ids.map((i) => document.querySelector(`[data-blk="${i}"]`)).filter(Boolean).map((e) => e.getBoundingClientRect()).filter((x) => x.width > 0); if (rs.length) { const m = 6; r = { l: Math.max(4, Math.min(...rs.map((x) => x.left)) - m), t: Math.max(4, Math.min(...rs.map((x) => x.top)) - m), r: Math.min(W - 4, Math.max(...rs.map((x) => x.right)) + m), b: Math.max(...rs.map((x) => x.bottom)) + m }; const zona = $('#rejilla').getBoundingClientRect(); if (r.t >= zona.top - 8) { r.t = Math.max(r.t, zona.top); r.b = Math.min(r.b, zona.bottom); } r.b = Math.min(H - 4, r.b); if (r.b - r.t < 20) r = null; } }
  g.innerHTML = (r ? `<div class="guia-foco" style="left:${r.l}px;top:${r.t}px;width:${r.r - r.l}px;height:${r.b - r.t}px"></div>` : '<div class="guia-foco nada"></div>') + `<div class="guia-caja" role="dialog" aria-modal="true" aria-label="Guía rápida"><i class="guia-flecha"></i><b>${tit}</b><p>${txt}</p><div class="guia-pie"><span>${GUIA.map((x, i) => `<i class="${i === n ? 'on' : ''}"></i>`).join('')}</span><button type="button" class="tog" data-g="x">Cerrar guía</button><button type="button" class="calcular" data-g="${n + 1}">${n === GUIA.length - 1 ? 'Empezar' : 'Siguiente →'}</button></div></div>`;
  /* la caja se coloca donde haya más sitio junto a lo resaltado y la flecha apunta hacia ello */
  const c = g.querySelector('.guia-caja'), fl = g.querySelector('.guia-flecha'), cw = c.offsetWidth, ch = c.offsetHeight, sep = 18; let x = (W - cw) / 2, y = (H - ch) / 2, lado = '';
  if (r) { const esp = { abajo: H - r.b, arriba: r.t, dcha: W - r.r, izda: r.l };
    lado = esp.abajo > ch + sep + 8 ? 'abajo' : esp.dcha > cw + sep + 8 ? 'dcha' : esp.izda > cw + sep + 8 ? 'izda' : esp.arriba > ch + sep + 8 ? 'arriba' : '';
    const cx = (r.l + r.r) / 2, cy = (r.t + r.b) / 2;
    if (lado === 'abajo') { x = cx - cw / 2; y = r.b + sep; } else if (lado === 'arriba') { x = cx - cw / 2; y = r.t - sep - ch; } else if (lado === 'dcha') { x = r.r + sep; y = cy - ch / 2; } else if (lado === 'izda') { x = r.l - sep - cw; y = cy - ch / 2; }
    x = Math.max(8, Math.min(W - cw - 8, x)); y = Math.max(8, Math.min(H - ch - 8, y));
    if (lado) { fl.className = 'guia-flecha ' + lado; if (lado === 'abajo' || lado === 'arriba') fl.style.left = Math.max(18, Math.min(cw - 18, cx - x)) + 'px'; else fl.style.top = Math.max(18, Math.min(ch - 18, cy - y)) + 'px'; } }
  if (!lado) fl.remove(); c.style.left = x + 'px'; c.style.top = y + 'px'; const sig = c.querySelector('.calcular'); if (sig) sig.focus();
}
monta(); todo(); vigila(); requestAnimationFrame(ajustaTextos); if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustaTextos); { let rz = 0; addEventListener('resize', () => { ajustaTextos(); clearTimeout(rz); rz = setTimeout(() => { if (R && R.r && !document.querySelector('.rejilla :focus')) { pintaRejilla(); ajustaTextos(); } }, 250); }); }
{ let vista = false; try { vista = !!localStorage.getItem('screens-blocks-guia'); } catch (e) {} /* v11.40 · vista única: la guía ya no salta sola */ }   /* v10.49 · en SIMPLE no: la guía de PRO sale la primera vez que se pasa a PRO */
addEventListener('resize', () => { const g = $('#guia'); if (g) { const n = [...g.querySelectorAll('.guia-pie span i')].findIndex((i) => i.classList.contains('on')); guia(Math.max(0, n)); } });
/* botones comunes de la familia: instalar y avisar de un fallo (los mismos de la versión clásica) */
{ const h = $('#hueco-comun'); if (h) { if (window.AVINSTALA) { try { h.appendChild(window.AVINSTALA.boton({ app: 'SCREENS', idioma: () => idioma(), sw: '../sw.js' })   /* v12.15 · la portada registra el mismo service worker de la raíz (la base de esta página es vista/) */); } catch (e) {} } if (window.AVFALLO) { try { h.appendChild(window.AVFALLO.boton({ app: 'SCREENS', version: VERSION, idioma: () => idioma() })); } catch (e) {} }
  /* v10.42 · el candado del panel, el último del grupo de la derecha (pegado a la esquina lo recortaban las ventanas redondeadas) */
  const ae = document.querySelector('.admin-esq'); if (ae) h.appendChild(ae); } }
cargarEquipos(() => { if (R) todo(); });
cargarCatalogo((lista, origen) => { if (origen === 'error') { if (!CAT.length) ESTADO = 'error'; } else { CAT = lista; ESTADO = origen; } todo();
  if (REINT && CAT.length) { REINT = false; const b = $('#calcular'); if (b) b.click(); }   /* v12.16 · la petición escrita sin catálogo se interpreta ahora, con los modelos delante */
  /* v12.6 · con el acceso interno, aviso de las filas del catálogo que se quedan fuera del cálculo (se corrigen en el panel) */
  if (origen === 'vivo' && esInterno() && descartadas.length) tostada('Catálogo: ' + descartadas.length + (descartadas.length > 1 ? ' filas sin medidas o píxeles por cabinet no entran' : ' fila sin medidas o píxeles por cabinet no entra') + ' en el cálculo (' + descartadas.join(', ') + '). Corrígelas en el panel.', 9000);
  /* v11.54 · petición LED escrita en la consola: aquí se lee entera (escaparate, sol, distancia…), no solo las medidas del puente */
  try { const pp = localStorage.getItem('screens_peticion_led'); if (pp && CAT.length) { localStorage.removeItem('screens_peticion_led'); const i = $('#pide'), b = $('#calcular'); if (i && b) { i.value = pp; b.click(); } } } catch (e) {} });
cargarBrian(() => { aplicaBrian(); todo(); });   /* v11.49 · parámetros en vivo */
window.__blocks = { puente: () => puenteSale(), E, DEF, get R() { return R; }, todo, sim: (p, a, o) => svgSim(p, a, o), guia: () => guia(0), estado: () => ESTADO, enStock, nivelStock, cabeEnBatch, AV_BATCH };   /* v10.49 · lo que usa el modo SIMPLE (vista/simple.js) */
if (window.SCSIMPLE) window.SCSIMPLE.aviso();
/* v10.53 · COSIDO y MANGUERA (SEÑAL y ELÉCTRICO) caben siempre en su dibujo: si la fila es más ancha que el lienzo, se reduce entera (también en «Ver en grande») */
(() => { let pend = 0; const encaja = () => { pend = 0; document.querySelectorAll('.cosidos, .mangas').forEach((f) => { const p = f.parentElement; if (!p || !p.clientWidth) return; f.style.transform = ''; const w = f.scrollWidth, max = p.clientWidth * .96; f.style.transformOrigin = '50% 0'; if (w > max) f.style.transform = `translateX(-50%) scale(${(max / w).toFixed(3)})`; }); };
  const pide = () => { if (!pend) pend = requestAnimationFrame(encaja); };
  try { new MutationObserver(pide).observe(document.body, { childList: true, subtree: true }); } catch (e) {} addEventListener('resize', pide); pide(); })();
