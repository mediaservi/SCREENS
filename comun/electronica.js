/*
  SCREENS · motor común de electrónica de control LED (una pantalla LED y varias)
  Procesadores, tarjetas, conversores y mediaservers con especificaciones de fabricante,
  y el cálculo de las configuraciones adecuadas para un proyecto (líneas Ethernet y píxeles).
  Se carga como script clásico en led.html y con import en la consola de SCREENS: expone globalThis.SC_ELEC.
  Licencia GPL-3.0 · mediaservi.com
*/
(function () {
  'use strict';
  let ELEC_PX_PUERTO = 650000;          // píxeles por puerto Ethernet (8 bit, 60 Hz)
  const ELEC_PX_4K = 3840 * 2160;         // píxeles de una salida 4K UHD (la misma constante que la consola)
  const ELEC_CVT = { ref: 'CVT10 Pro', porCvt: 10, desc: 'Conv. fibra→10 RJ45 (pantalla)' };
  const CHARMEX_NOVASTAR = 'https://charmex.net/novastar-';
  // Búsqueda en Charmex por modelo: sirve de enlace cuando no hay URL directa de producto
  const charmexBusca = (modelo) => 'https://charmex.net/productos-search/' + encodeURIComponent(String(modelo).replace(/\s*\(.*\)\s*$/, '').trim());

  /* v10.45 · las tablas de equipos salen de las listas por fabricante: comun/equipos.js (de fábrica) o las del panel AVHUB ADMIN
     (aplicaListas). rj = salidas RJ45 · opt = salidas ópticas 10G · ppo = puertos que lleva cada fibra · capPx = capacidad total en píxeles ·
     maxW/maxH = ancho y alto máximos · escalador true / false · reproductor = lleva la controladora dentro. */
  const ELEC_DEVICES = [], ELEC_H_CHASIS = [], ELEC_MEDIASERVERS = [], ELEC_BLEND = [];
  let LISTAS = null;
  const numE = (v) => { const n = Number(v); return isFinite(n) ? n : 0; };
  const siE = (v) => v === true || v === 1 || /^(si|sí|true|1)$/i.test(String(v == null ? '' : v).trim());
  function aplicaListas(listas) {
    const marcas = listas && listas.marcas ? listas.marcas : listas;
    if (!marcas || typeof marcas !== 'object') return false;
    const dev = [], hc = [], ms = [], bl = [];
    Object.keys(marcas).forEach((fab) => (Array.isArray(marcas[fab]) ? marcas[fab] : []).forEach((x) => {
      if (!x || x.activo === false || !x.modelo) return;
      const base = { id: String(x.id || x.modelo), marca: String(x.marca || fab).toUpperCase(), serie: x.serie || '', modelo: String(x.modelo), resumen: x.resumen || '', url: x.url || null, urlFab: x.urlFab || null, pdf: x.pdf || null, nota: x.nota || '', front: x.front || null, back: x.back || null };
      if (x.tipo === 'controladora' || x.tipo === 'reproductor') {
        if (siE(x.cincoG)) return;   // las controladoras 5G piden tarjetas receptoras 5G: no entran en el cálculo
        dev.push({ ...base, rj: numE(x.rj), opt: numE(x.opt), ppo: numE(x.ppo), capPx: numE(x.capPx), maxW: numE(x.maxW), maxH: numE(x.maxH), escalador: x.escalador === 'reduce' ? 'reduce' : siE(x.escalador), reproductor: x.tipo === 'reproductor', soloFibra: siE(x.soloFibra), chasis: x.chasis || undefined, entradas: x.entradas ? String(x.entradas) : '' });
      } else if (x.tipo === 'chasis-h') hc.push({ id: base.id, ref: x.ref || base.modelo + '-MAINFRAME', maxTarj: numE(x.maxTarj), maxIn: numE(x.maxIn) });
      else if (x.tipo === 'mediaserver' || x.tipo === 'switcher') ms.push({ ...base, tipo: x.tipo === 'switcher' ? 'switcher' : 'media', out4k: numE(x.out4k), dante: siE(x.dante), inp: x.inp == null || x.inp === '' ? null : numE(x.inp), backupNativo: siE(x.backupNativo) });
      if (numE(x.fhd) || numE(x.wuxga) || numE(x.k4)) bl.push({ ...base, fhd: numE(x.fhd), wuxga: numE(x.wuxga), k4: numE(x.k4), inp: numE(x.inp), dante: siE(x.dante) });
    }));
    if (!dev.length) return false;   // una lista sin controladoras no sustituye a la que ya hay
    [[ELEC_DEVICES, dev], [ELEC_H_CHASIS, hc.sort((a, b) => a.maxTarj - b.maxTarj)], [ELEC_MEDIASERVERS, ms], [ELEC_BLEND, bl]].forEach(([a, b]) => { a.length = 0; b.forEach((z) => a.push(z)); });
    LISTAS = marcas; return true;
  }
  aplicaListas(globalThis.SC_EQUIPOS || {});
  // COEX MX Pro modulares (solo chasis): hay que añadir tarjetas de salida, módulos ópticos y tarjetas de entrada.
  // Fichas del fabricante: MX2000 Pro = 2 ranuras de entrada + 2 de salida; MX6000 Pro = 8 + 8.
  // Salida 1G: MX_4x10G_Fiber (4 puertos ópticos SFP+, módulos aparte) + conversor CVT10 estándar
  // (el CVT10-M ya trae de serie sus módulos SFP+ multimodo). Entradas: MX6000 Pro admite 2×HDMI 2.1,
  // 4×HDMI 2.0, 2×DP 1.4 y 4×12G-SDI; MX2000 Pro admite 4×HDMI 2.0 y 2×DP 1.4.
  const ELEC_MX_CHASIS = {
    MX2000: { slotsIn: 2, slotsOut: 2, entradas: { HDMI: { ref: 'MX_4xHDMI 2.0', n: 4, r: 3, desc: 'Tarjeta entrada MX 4×HDMI 2.0' }, DP: { ref: 'MX_2xDP 1.4', n: 2, r: 4, desc: 'Tarjeta entrada MX 2×DP 1.4' } } },
    MX6000: { slotsIn: 8, slotsOut: 8, entradas: { HDMI: { ref: 'MX-2XHDMI2.1', n: 2, r: 4, desc: 'Tarjeta entrada MX 2×HDMI 2.1' }, DP: { ref: 'MX_2xDP 1.4', n: 2, r: 4, desc: 'Tarjeta entrada MX 2×DP 1.4' }, SDI: { ref: 'MX_4x12G-SDI', n: 4, r: 3, desc: 'Tarjeta entrada MX 4×12G-SDI' } } }
  };
  const ELEC_MX_TARJ_OUT = { ref: 'MX-4X10G-OPT-M', opt: 4, desc: 'Tarjeta salida serie MX 4×OPT multimodo' };
  const ELEC_MX_SFP = { ref: '10G SFP Module-M', desc: 'Módulo SFP+ 10G multimodo (puertos de la tarjeta de salida)' };
  const ELEC_MX_CVT = { ref: 'CVT10-M', desc: 'Conv. fibra→10 RJ45 multimodo (incluye sus módulos SFP+)' };

  // H Series: equipo modular (se monta por piezas como un PC): chasis + tarjetas de salida + tarjetas de entrada / previo.
  // maxTarj = nº máximo de tarjetas de salida; maxIn = posiciones para tarjetas de entrada o de previo (fichas NovaStar).
  // ref = referencia comercial del chasis en Charmex.
  /* ELEC_H_CHASIS sale de las listas (tipo «chasis-h»): id, ref, maxTarj, maxIn */
  // Tarjeta de entrada mínima (si no se indicó tipo ni número de entradas) y tarjeta base de previo y salidas, recomendada en todos los proyectos
  const ELEC_H_IN_BASE = { ref: 'H-INPC-1XHDMI2.0', desc: 'Tarjeta de entrada 1×HDMI 2.0 (mínima del equipo)' };
  const ELEC_H_PREVIO = { ref: 'H-OUT2RJ45-1HDMI-MVR', desc: 'Tarjeta base 2×RJ45 + 1×HDMI de previo / monitorización (recomendada)' };
  // Referencias comerciales de Charmex (H-OUTC… salidas, H-INPC… entradas)
  const ELEC_H_TARJ_RJ = { ref: 'H-OUTC-20XRJ45', puertos: 20 };
  const ELEC_H_TARJ_FIB = { ref: 'H-OUTC-16RJ45-2OPT', opt: 2, ppo: 8 }; // 16 RJ45 + 2 fibras (8 puertos por fibra)
  // Tarjetas de entrada H Series (n = entradas por tarjeta)
  const ELEC_H_TARJ_IN = {
    HDMI: { ref: 'H-INPC-4XHDMI',    n: 4, desc: 'Tarjeta entrada 4×HDMI' },
    HDMI4K: { ref: 'H-INPC-2XHDMI2.0', n: 2, desc: 'Tarjeta entrada 2×HDMI 2.0 (4K)' },
    DP:   { ref: 'H-INPC-1XDP1.2',   n: 1, desc: 'Tarjeta entrada 1×DP 1.2' },
    SDI:  { ref: 'H-INPC-4X3GSDI',   n: 4, desc: 'Tarjeta entrada 4×3G-SDI' },
    /* SCREENS v12.1 · SYSTEMS v3.21 · 12G-SDI (CRM de Charmex) y HDMI 2.1 + DP 1.4 (tarjeta del fabricante, sin referencia en el CRM: se pide confirmar) */
    SDI12G: { ref: 'H-INPC-1X12GSDI', n: 1, desc: 'Tarjeta entrada 1×12G-SDI + loop' },
    HDMI21DP14: { ref: 'H_1xHDMI2.1+1xDP1.4', n: 1, desc: 'Tarjeta entrada 1×HDMI 2.1 + 1×DP 1.4 (consultar disponibilidad)' }
  };

  /* SYSTEMS v3.20 · SCREENS v11.99 · FILTRO POR ENTRADA: lo que entra en cada equipo sale del campo «entradas» de la lista del panel o, si no lo
     trae, de lo que nombra su resumen. Familia (HDMI · DP · SDI; DVI cuenta como HDMI de 1080p) y generación (1 = 1080p, 2 = 4K30, 3 = 4K60, 4 = 8K).
     Un equipo sin datos de entradas no se descarta: pasa detrás de los que sí las tienen y se avisa. */
  const ENT_RANGO = { k1: 1, k430: 2, k460: 3, k8: 4 };
  const ENT_PAT = [[/hdmi\s*2\.1/, 'HDMI', 4], [/hdmi\s*2\.0/, 'HDMI', 3], [/hdmi\s*1\.4/, 'HDMI', 2], [/hdmi/, 'HDMI', 1], [/\bdp\s*1\.4/, 'DP', 4], [/\bdp\s*1\.2/, 'DP', 3], [/\bdp\b|displayport/, 'DP', 1],
    [/dvi/, 'HDMI', 1], [/12g-?sdi/, 'SDI', 3], [/6g-?sdi/, 'SDI', 2], [/sdi/, 'SDI', 1]];
  const ENT_CACHE = new Map();
  function entradasDe(d) {
    if (!d) return null; const key = d.id + '|' + (d.entradas || '') + '|' + (d.resumen || ''); if (ENT_CACHE.has(key)) return ENT_CACHE.get(key);
    const fuente = d.entradas ? [d.entradas] : String(d.resumen || '').split(' · ').filter((x) => /hdmi|dvi|\bdp\b|sdi/i.test(x) && !/puertos?|ethernet|mpx|capas?|ranuras|tarjetas/i.test(x));
    if (/^\s*(ninguna|none)\b/i.test(d.entradas || '')) { ENT_CACHE.set(key, []); return []; }   // reproductores asíncronos: sin entrada de vídeo
    const L = []; fuente.join(', ').split(/,|\by\b|\band\b|\+/i).forEach((it) => { const t = it.trim().toLowerCase(); if (!t) return; const m = /^(\d+)(?:\s*[×x])?\s+/.exec(t);
      const q = ENT_PAT.find((z) => z[0].test(t)); if (q) L.push({ f: q[1], r: q[2], n: m ? +m[1] : 1 }); });
    const out = L.length ? L : null; ENT_CACHE.set(key, out); return out;
  }
  /* lo que pide el proyecto: o.ent = [[id del conector, n], …] (comun/conectores.js) → una unidad { f, r } por fuente HDMI, DP o SDI.
     La generación que hace falta es la menor entre la del conector y la que pide la imagen de cada entrada (o.pxEntrada o, si no, la pantalla entera):
     una pantalla de 0,5 Mpx con la fuente en HDMI 2.0 se alimenta con una entrada de 1080p */
  const rangoPx = (px) => (px <= 2304000 ? 1 : px <= 4147200 ? 2 : px <= 8847360 ? 3 : 4);
  function pideEnt(o, px) {
    const C = globalThis.SC_CONN; if (!C || !o || !Array.isArray(o.ent) || !o.ent.length) return null;
    const rp = rangoPx(o.pxEntrada > 0 ? o.pxEntrada : px > 0 ? px : 8847360);
    const U = []; o.ent.forEach(([id, n]) => { const c = C.CONN_ID[id]; if (!c || !['HDMI', 'DP', 'SDI'].includes(c[2])) return; for (let i = 0; i < Math.min(16, +n || 0); i++) U.push({ f: c[2], r: Math.min(ENT_RANGO[c[3]] || 1, rp) }); });
    return U.sort((a, b) => b.r - a.r);
  }
  const ENT_NOM = { HDMI: ['', 'HDMI', 'HDMI 1.4', 'HDMI 2.0', 'HDMI 2.1'], DP: ['', 'DP', 'DP 1.2', 'DP 1.2', 'DP 1.4'], SDI: ['', '3G-SDI', '6G-SDI', '12G-SDI', '12G-SDI'] };
  const nomEnt = (u) => 'entrada ' + ENT_NOM[u.f][u.r];
  /* ¿le valen al equipo las entradas pedidas? k = 2 sí · 1 con adaptador, sin datos o con menos entradas de las pedidas · 0 no (le falta la familia o la generación) */
  function cubreEnt(d, U) {
    if (!U || !U.length) return { k: 2, falta: [], acc: [] };
    const I = entradasDe(d); if (!I) return { k: 1, falta: ['sin datos de entradas'], acc: [] };
    const libres = []; I.forEach((x) => { for (let i = 0; i < Math.min(16, x.n); i++) libres.push({ f: x.f, r: x.r, usada: false }); });
    let k = 2; const falta = [], adapt = {}, pon = (t) => { if (!falta.includes(t)) falta.push(t); };
    U.forEach((u) => {
      const otra = u.f === 'HDMI' ? 'DP' : u.f === 'DP' ? 'HDMI' : '', llega = (f) => I.some((x) => x.f === f && x.r >= u.r);
      if (!llega(u.f) && !(otra && llega(otra))) { k = 0; pon(nomEnt(u)); return; }
      let e = libres.find((x) => !x.usada && x.f === u.f && x.r >= u.r);
      if (!e && otra) { e = libres.find((x) => !x.usada && x.f === otra && x.r >= u.r); if (e) adapt[u.f + '>' + otra] = (adapt[u.f + '>' + otra] || 0) + 1; }
      if (e) e.usada = true; else { k = Math.min(k, 1); pon('menos entradas ' + u.f + ' de las pedidas'); }
    });
    if (Object.keys(adapt).length) k = Math.min(k, 1);
    const acc = Object.entries(adapt).map(([p, n]) => { const [a, b] = p.split('>'); return { ref: a + '→' + b, cant: n, desc: 'Adaptador activo ' + a + ' → ' + b, acc: true }; });
    if (acc.length) pon('adaptador ' + acc.map((x) => x.ref).join(' · '));
    return { k, falta, acc };
  }
  /* accesorios de las fuentes que no llegan directas al procesador (una por fuente) */
  function accesoriosEnt(o) {
    const C = globalThis.SC_CONN; if (!C || !o || !Array.isArray(o.ent)) return [];
    const n = (f) => o.ent.reduce((a, [id, k]) => a + (f(id, C.CONN_ID[id] || []) ? (+k || 0) : 0), 0), A = [];
    const ana = n((id, c) => c[2] === 'ANA'), hd = n((id) => /^hdbt/.test(id)), ndi = n((id) => id === 'ndi' || id === 'rj45'), st = n((id) => id === 'st2110'), fib = n((id) => id === 'fibra');
    if (ana) A.push({ ref: 'VGA/CVBS→HDMI', cant: ana, desc: 'Conversor de señal analógica a HDMI', acc: true });
    if (hd) A.push({ ref: 'HDBaseT RX', cant: hd, desc: 'Receptor HDBaseT a HDMI junto al procesador', acc: true });
    if (ndi) A.push({ ref: 'NDI→HDMI', cant: ndi, desc: 'Decodificador de vídeo por red a HDMI', acc: true });
    if (st) A.push({ ref: 'ST 2110→HDMI', cant: st, desc: 'Pasarela ST 2110 a HDMI', acc: true });
    if (fib) A.push({ ref: 'HDMI TX+RX LC', cant: fib, desc: 'Par de conversores HDMI por fibra (emisor y receptor)', acc: true });
    return A;
  }
  /* tarjetas de entrada de los equipos modulares, por familia y mezcladas (2 × HDMI 2.0 + 1 × DP…). Sin o.ent, las de siempre (tipo y número) */
  const unidadesDe = (o, U) => U && U.length ? U : Array.from({ length: Math.max(1, o.entradas || 0) }, () => ({ f: o.tipoEntrada && o.tipoEntrada !== 'MIXTO' ? o.tipoEntrada : 'HDMI', r: o.resEntrada === '4K' ? 3 : 1 }));
  function tarjetasMX(ch, U, o) {
    const V = unidadesDe(o, U), por = {}, filas = [], acc = {}; let k = 2, slots = 0;
    V.forEach((u) => { let f = u.f, t = ch.entradas[f]; if (!t || t.r < u.r) { const otra = f === 'HDMI' ? 'DP' : f === 'DP' ? 'HDMI' : '', t2 = otra && ch.entradas[otra]; if (t2 && t2.r >= u.r) { acc[f + '>' + otra] = (acc[f + '>' + otra] || 0) + 1; f = otra; t = t2; } else t = null; }
      if (!t) { k = 0; (por['-' + u.f] = por['-' + u.f] || { falta: u, n: 0 }).n++; return; } (por[f] = por[f] || { t, n: 0 }).n++; });
    Object.values(por).forEach((x) => { if (x.falta) { filas.push({ ref: '+ Tarjeta ' + nomEnt(x.falta), cant: 0, desc: 'no disponible en este chasis: verificar con el fabricante' }); return; }
      const c = Math.ceil(x.n / x.t.n); slots += c; filas.push({ ref: x.t.ref, cant: c, desc: x.t.desc }); });
    Object.entries(acc).forEach(([p, n]) => { const [a, b] = p.split('>'); filas.push({ ref: a + '→' + b, cant: n, desc: 'Adaptador activo ' + a + ' → ' + b, acc: true }); if (k > 1) k = 1; });
    return { filas, slots, k: U && U.length ? k : 2 };
  }
  function tarjetasH(U, o) {
    const V = unidadesDe(o, U), fams = new Set(V.map((u) => u.f));
    if (V.length <= 1 && fams.has('HDMI') && V[0].r <= 3) return { filas: [{ ref: ELEC_H_IN_BASE.ref, cant: 1, desc: ELEC_H_IN_BASE.desc }], n: 1, k: 2, base: true };
    const g = { HDMI4K: 0, HDMI: 0, DP: 0, SDI: 0, SDI12G: 0 }, falta = []; let h21 = 0, d14 = 0;
    V.forEach((u) => { if (u.f === 'HDMI') { if (u.r >= 4) h21++; else g[u.r >= 2 ? 'HDMI4K' : 'HDMI']++; } else if (u.f === 'DP') { if (u.r >= 4) d14++; else g.DP++; } else if (u.f === 'SDI') { if (u.r >= 2) g.SDI12G++; else g.SDI++; } });
    const filas = []; let n = 0;
    Object.keys(g).forEach((f) => { if (!g[f]) return; const t = ELEC_H_TARJ_IN[f], c = Math.ceil(g[f] / t.n); n += c; filas.push({ ref: t.ref, cant: c, desc: t.desc }); });
    if (h21 || d14) { const t = ELEC_H_TARJ_IN.HDMI21DP14, c = Math.max(h21, d14); n += c; filas.push({ ref: t.ref, cant: c, desc: t.desc }); falta.push({ f: 'CRM' }); }
    [...new Set(falta.filter((u) => u.f !== 'CRM').map(nomEnt))].forEach((x) => filas.push({ ref: '+ Tarjeta ' + x, cant: 0, desc: 'verificar con el fabricante' }));
    return { filas, n: Math.max(1, n), k: falta.length && U && U.length ? 1 : 2 };
  }

  /* ELEC_MEDIASERVERS sale de las listas (tipos «mediaserver» y «switcher»): out4k = salidas 4K simultáneas, dante, inp = entradas, backupNativo */

  const elecNorm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const elecMpx = (n) => (n / 1000000).toFixed(1).replace('.0', '');

  // Enriquecimiento opcional (stock / enlace). Nunca condiciona el cálculo.
  const elecDeHoja = (modelo, hoja) => {
    const k = elecNorm(modelo);
    const f = (hoja || []).find(h => k && elecNorm(h.modelo).includes(k));
    if (!f) return { enStock: false, url: null, front: null, back: null, logo: null };
    const ok = (v) => { const t = String(v || '').trim(); return /^https?:\/\//i.test(t) ? t : null; };
    return {
      enStock: String(f.stock || '').toUpperCase() === 'SI',
      url: ok(f.url || f.urlprod || f.link || f.web),
      front: ok(f.front || f.frontal || f.img1 || f.imagen),
      back: ok(f.back || f.trasera || f.img2),
      logo: ok(f.logo)
    };
  };

  // Motor de cálculo: devuelve las configuraciones adecuadas para el proyecto
  const calcularElectronicas = (stats, o, hoja) => {
    if (!stats || !stats.lines) return [];
    const lines = stats.lines, totalPix = stats.totalPix || 0;
    const mult = o.backup ? 2 : 1;
    const directo = o.conexion === 'directo';
    // v7.9 · varias pantallas separadas (stats.porSup = líneas de cada una): con fibra, cada pantalla lleva sus propios conversores
    // detrás (una fibra no reparte sus líneas entre pantallas alejadas); sin ese dato, se cuentan juntas como hasta ahora
    const porSup = Array.isArray(stats.porSup) ? stats.porSup.filter(l => l > 0) : [];
    const conversores = (ppo) => (porSup.length > 1 ? porSup.reduce((a, l) => a + Math.ceil(l / ppo), 0) : Math.ceil(lines / ppo));
    const reparto = (ppo) => (porSup.length > 1 ? ' · ' + porSup.map(l => Math.ceil(l / ppo)).join(' + ') + ' conv. por pantalla' : '');
    let res = [];
    let hItem = null;

    const porSerie = {}, reps = [], U = pideEnt(o, totalPix), accE = accesoriosEnt(o);
    ELEC_DEVICES.forEach((d, idx) => {
      let entK = 2, entFalta = [], entAcc = [];
      if (!d.chasis) { const ce = cubreEnt(d, U); if (ce.k === 0) return; entK = ce.k; entFalta = ce.falta; entAcc = ce.acc; }   /* v3.20 · filtro por entrada */
      // escalador: «con» pide uno que escale y «sin» uno que no; «indiferente» (Igual) admite los dos
      if (o.escalador === 'con' && !d.escalador) return;
      if (o.escalador === 'sin' && d.escalador === true) return;
      if (totalPix > d.capPx) return;
      if ((d.maxW && stats.resW > d.maxW) || (d.maxH && stats.resH > d.maxH)) return;
      let det;
      if (directo) {
        if (d.rj === 0 || lines * mult > d.rj) return;
        det = { puertos: lines + (lines === 1 ? ' línea' : ' líneas') + (o.backup ? ' + ' + lines + ' backup' : '') + ' (de ' + d.rj + ' RJ45)', equipos: [] };
      } else {
        if (d.opt === 0) return;
        const ppo = Math.min(ELEC_CVT.porCvt, d.ppo);
        const cvt = conversores(ppo), fibras = cvt * mult;
        if (fibras > d.opt || (d.rj > 0 && lines > d.rj)) return;
        if (d.chasis) {
          // Chasis modular: despiece de tarjetas de salida, módulos SFP+, conversores y tarjetas de entrada
          const ch = ELEC_MX_CHASIS[d.chasis];
          const tOut = Math.ceil(fibras / ELEC_MX_TARJ_OUT.opt);
          if (tOut > ch.slotsOut) return;
          const tm = tarjetasMX(ch, U, o);   /* v3.20 · tarjetas de entrada mezcladas por familia */
          if (tm.slots > ch.slotsIn || tm.k === 0) return;
          entK = tm.k;
          det = {
            puertos: fibras + ' fibra' + (fibras > 1 ? 's' : '') + (o.backup ? ' (' + cvt + ' + ' + cvt + ' backup)' : '') + ' (' + tOut * ELEC_MX_TARJ_OUT.opt + ' OPT)' + reparto(ppo),
            equipos: tm.filas.concat([
              { ref: ELEC_MX_TARJ_OUT.ref, cant: tOut, desc: ELEC_MX_TARJ_OUT.desc },
              { ref: ELEC_MX_CVT.ref, cant: cvt, desc: ELEC_MX_CVT.desc },
              { ref: ELEC_MX_SFP.ref, cant: fibras, desc: ELEC_MX_SFP.desc }
            ])
          };
        } else
        det = {
          puertos: fibras + ' fibra' + (fibras > 1 ? 's' : '') + (o.backup ? ' (' + cvt + ' + ' + cvt + ' backup)' : '') + ' (de ' + d.opt + ' OPT)' + reparto(ppo),
          equipos: [{ ref: ELEC_CVT.ref, cant: cvt, desc: ELEC_CVT.desc }]
        };
      }
      det.equipos = det.equipos.concat(entAcc, accE);   /* v3.20 · accesorios de las fuentes */
      const cand = { d, idx, det, entK, entFalta };
      // v10.45 · de las controladoras, la menor de cada serie; de los reproductores (llevan la controladora dentro), todos los que llegan
      // v3.20 · dentro de la serie, antes la que acepta las entradas pedidas
      if (d.reproductor) { reps.push(cand); return; }
      const ya = porSerie[d.serie]; if (!ya || ya.entK < entK || (ya.entK === entK && ya.idx > idx)) porSerie[d.serie] = cand;
    });
    const aRes = (c) => {
      const h = elecDeHoja(c.d.modelo, hoja);
      return {
        key: c.d.id, marca: c.d.marca, serie: c.d.serie, modelo: c.d.modelo, escalador: c.d.escalador === true, reproductor: !!c.d.reproductor,
        puertos: c.det.puertos, capacidad: elecMpx(c.d.capPx) + ' Mpx (proyecto ' + elecMpx(totalPix) + ' Mpx)',
        equipos: c.det.equipos, url: h.url || c.d.url || charmexBusca(c.d.modelo), enStock: h.enStock, ent: c.entK, entFalta: c.entFalta || [], capPx: c.d.capPx,
        nota: U ? (c.entFalta && c.entFalta.length ? 'Entradas: ' + c.entFalta.join(' · ') : '') : (o.entradas ? o.entradas + '× ' + (o.tipoEntrada || 'HDMI') + (o.resEntrada ? ' ' + o.resEntrada : '') + ' (verificar entradas en ficha)' : ''),
        front: c.d.front || h.front, back: c.d.back || h.back, logo: c.d.logo || h.logo, resumen: c.d.resumen || '', urlFab: c.d.urlFab || null, pdf: c.d.pdf || null
      };
    };
    /* v3.20 · ESCALERA DE EQUIPOS POR PÍXELES: primero los que aceptan las entradas pedidas y, entre ellos, el peldaño más pequeño que cubre el proyecto */
    Object.values(porSerie).sort((a, b) => (b.entK - a.entK) || (a.d.capPx - b.d.capPx) || (a.idx - b.idx)).forEach(c => res.push(aRes(c)));
    // todos los reproductores que llegan, en el orden de la lista, detrás de las controladoras
    let resRep = reps.sort((a, b) => a.idx - b.idx).map(aRes);
    /* v3.20 · TB PEQUEÑO: en pantallas de hasta elec.tbPequeno.maxPx (BRIAN, 650.000 px) va delante el reproductor más pequeño con entrada HDMI
       (modo síncrono: la imagen del ordenador se escala a toda la pantalla), si acepta las entradas pedidas */
    let tb = null;
    if (o.tbPequeno !== false && !o.sinReparto && porSup.length <= 1 && totalPix <= TB_MAX) {
      const c = reps.filter((x) => x.d.capPx <= TB_MAX && x.entK === 2 && (entradasDe(x.d) || []).some((e) => e.f === 'HDMI')).sort((a, b) => (a.d.capPx - b.d.capPx) || (a.idx - b.idx))[0];
      if (c) { tb = Object.assign(aRes(c), { tbPequeno: true }); resRep = resRep.filter((x) => x.key !== tb.key); }
    }

    // H Series (solo con escalador): chasis + tarjetas de salida
    if ((o.escalador === 'con' || o.escalador === 'indiferente') && (lines >= 8 || res.length === 0)) {   /* v11.53 · «Igual» también admite la H Series (lleva escalador) */
      let tarj, equipos, puertos;
      if (directo) {
        tarj = Math.ceil(lines * mult / ELEC_H_TARJ_RJ.puertos);
        equipos = [{ ref: ELEC_H_TARJ_RJ.ref, cant: tarj, desc: 'Tarjeta de salida 20×RJ45' }];
        puertos = lines + (lines === 1 ? ' línea' : ' líneas') + (o.backup ? ' + ' + lines + ' backup' : '') + ' (' + tarj * ELEC_H_TARJ_RJ.puertos + ' RJ45)';
      } else {
        const cvt = conversores(ELEC_H_TARJ_FIB.ppo), fibras = cvt * mult;
        tarj = Math.ceil(fibras / ELEC_H_TARJ_FIB.opt);
        equipos = [
          { ref: ELEC_H_TARJ_FIB.ref, cant: tarj, desc: 'Tarjeta de salida 16×RJ45 + 2×fibra' },
          { ref: ELEC_CVT.ref, cant: cvt, desc: ELEC_CVT.desc }
        ];
        puertos = fibras + ' fibra' + (fibras > 1 ? 's' : '') + (o.backup ? ' (' + cvt + ' + ' + cvt + ' backup)' : '') + reparto(ELEC_H_TARJ_FIB.ppo);
      }
      // entradas: una HDMI (o sin datos) → 1×HDMI 2.0; HDMI 4K → 2×HDMI 2.0; HDMI 1080p → 4×HDMI; DP → 1×DP; SDI → 4×3G-SDI (v3.20 · mezcladas por familia)
      const th = tarjetasH(U, o), tarjIn = th.n;
      // las tarjetas de entrada y la de previo ocupan las posiciones de entrada; las de salida, las suyas
      const ch = ELEC_H_CHASIS.find(c => c.maxTarj >= tarj && c.maxIn >= tarjIn + 1);
      if (ch) {
        equipos.unshift({ ref: ch.ref, cant: 1, desc: 'Chasis (mainframe)' });
        equipos.push({ ref: ELEC_H_PREVIO.ref, cant: 1, desc: ELEC_H_PREVIO.desc });
        th.filas.forEach((q) => equipos.push(q)); accE.forEach((q) => equipos.push(q));
        const capPx = directo ? tarj * ELEC_H_TARJ_RJ.puertos * ELEC_PX_PUERTO : tarj * ELEC_H_TARJ_FIB.opt * ELEC_H_TARJ_FIB.ppo * ELEC_PX_PUERTO;
        if (totalPix <= capPx) {
          hItem = ({
            key: 'H-' + ch.id, marca: 'NOVASTAR', serie: 'H Series', modelo: 'H Series ' + ch.id, escalador: true, modular: true,
            puertos: puertos, capacidad: elecMpx(capPx) + ' Mpx (proyecto ' + elecMpx(totalPix) + ' Mpx)',
            equipos: equipos, url: null, enStock: false, ent: th.k, entFalta: th.k < 2 ? ['tarjeta de entrada por confirmar'] : [], capPx
          });
        }
      }
    }
    /* v11.53 · REPARTO EN VARIAS CONTROLADORAS (como ROE Calculator 2.0): si ningún equipo solo cubre la pantalla, se parte en n zonas de columnas
       iguales (n ≤ BRIAN elec.reparto.maxEquipos) y se busca el equipo más pequeño que cubra una zona. La imagen llega a cada equipo por su entrada. */
    if (!res.length && !hItem && !reps.length && !o.sinReparto) {
      /* v11.80 · (auditoría LED, bloque 0 punto 6) también en rejilla de columnas × filas: una pantalla muy alta (más de 16.384 px) no cabe partida solo en columnas */
      const W0 = stats.resW || 0, H0 = stats.resH || 0;
      for (let n = 2; n <= REPARTO_MAX && !res.length; n++) for (let nr = 1; nr <= n && !res.length; nr++) { if (n % nr) continue; const nc = n / nr;
        const zw = Math.ceil(W0 / nc), zh = Math.ceil(H0 / nr);
        const sub = calcularElectronicas({ lines: Math.ceil(lines / n), totalPix: Math.ceil(totalPix / n), porSup: null, resW: zw, resH: zh }, { ...o, sinReparto: true }, hoja).filter((x) => !x.reproductor);   /* v11.80 · la serie H también vale por zona */
        if (sub.length) { const x = sub[0]; res.push({ ...x, key: 'R' + n + '-' + x.key, modelo: n + ' × ' + x.modelo, reparto: n, equipos: (x.equipos || []).map((q) => ({ ...q, cant: q.cant * n })),
          puertos: n + ' zonas de ' + zw + '×' + zh + ' px · cada una ' + x.puertos, capacidad: elecMpx(totalPix) + ' Mpx repartidos en ' + n + ' equipos',
          nota: 'Pantalla repartida en ' + n + ' zonas: hace falta una fuente con ' + n + ' salidas sincronizadas (mediaserver o splitter).' }); } } }
    // Máximo 4 controladoras (una fila en el PDF): si hay H Series, se reserva un hueco para ella; los reproductores van detrás
    return (tb ? [tb] : []).concat(hItem ? res.slice(0, 3).concat([hItem]) : res.slice(0, 4)).concat(resRep);
  };
  /* v3.20 · la escalera de equipos por píxeles (para dibujarla): los procesadores de la lista, sin reproductores ni modulares, de menor a mayor capacidad */
  const escalera = (marca) => { const v = new Map(); ELEC_DEVICES.filter((d) => !d.reproductor && !d.chasis && d.capPx > 0 && (!marca || marca === 'todas' || d.marca === marca)).forEach((d) => { if (!v.has(d.capPx)) v.set(d.capPx, d); });
    return [...v.values()].sort((a, b) => a.capPx - b.capPx); };
  /* el dibujo de la escalera: una regla de capacidad (escala logarítmica) con un peldaño por equipo, la zona del TB pequeño, el proyecto y el equipo elegido.
     o = { elegido: capPx, nombre, t: traductor, dec: ',' | '.', colores: { linea, texto, proyecto, elegido, tb } } */
  function svgEscalera(totalPix, o) {
    o = o || {}; const t = o.t || ((x) => x), C = Object.assign({ linea: '#6a6a75', texto: 'currentColor', proyecto: '#ff4d5e', elegido: '#00c408', tb: '#37c8ff' }, o.colores || {});
    const L = escalera(o.marca); if (!L.length || !(totalPix > 0)) return '';
    const W = 480, H = 136, x0 = 18, x1 = W - 18, lo = Math.log10(Math.min(L[0].capPx, TB_MAX, totalPix) * 0.8), hi = Math.log10(Math.max(L[L.length - 1].capPx, totalPix) * 1.1), X = (v) => x0 + (Math.log10(v) - lo) / (hi - lo) * (x1 - x0);
    const mpx = (v) => (v / 1e6).toFixed(v < 1e6 ? 2 : 1).replace('.', o.dec || ',') + ' Mpx', yb = 96;
    let g = `<rect x="${x0}" y="${yb - 40}" width="${Math.max(2, X(TB_MAX) - x0)}" height="40" fill="${C.tb}" fill-opacity=".16"/><text x="${x0 + 6}" y="${yb - 26}" font-size="16" font-weight="700" fill="${C.tb}">TB</text>`;
    L.forEach((d, i) => { const x = X(d.capPx), h = 10 + 30 * (i + 1) / L.length, ok = d.capPx >= totalPix; g += `<rect x="${x - 3}" y="${yb - h}" width="6" height="${h}" rx="1.5" fill="${ok ? C.texto : C.linea}" fill-opacity="${ok ? .55 : .35}"/>`; });
    g += `<line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" stroke="${C.linea}" stroke-width="2"/>`;
    const xp = X(totalPix); g += `<line x1="${xp}" y1="${yb - 52}" x2="${xp}" y2="${yb + 6}" stroke="${C.proyecto}" stroke-width="3"/><path d="M${xp - 7} ${yb + 16}l7 -10 7 10z" fill="${C.proyecto}"/>`;
    const lado = (x) => (x > W * .62 ? 'end' : x < W * .38 ? 'start' : 'middle');
    g += `<text x="${xp}" y="${yb + 38}" text-anchor="${lado(xp)}" font-size="17" font-weight="700" fill="${C.proyecto}">${t('Proyecto')} · ${mpx(totalPix)}</text>`;
    if (o.elegido > 0) { const xe = X(o.elegido); g += `<circle cx="${xe}" cy="${yb - 50}" r="7" fill="${C.elegido}"/><text x="${xe}" y="${yb - 64}" text-anchor="${lado(xe)}" font-size="17" font-weight="700" fill="${C.elegido}">${String(o.nombre || '').replace(/[<&>]/g, '')} · ${mpx(o.elegido)}</text>`; }
    return `<svg class="escalera" viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('Escalera de equipos por píxeles')}" preserveAspectRatio="xMidYMid meet" font-family="Inter, sans-serif">${g}</svg>`;
  }

  /* v10.39 · procesadores con edge blending de proyectores por hardware (varios proyectores sin mediaserver): salen de las listas, de los equipos
     con salidas para proyectores (fhd = hasta 1920×1080, wuxga = hasta 2560×1600, k4 = 4K). No reproducen contenido: les llega por sus entradas. */
  /* calcularBlending(n, clase): los procesadores que llegan a n proyectores de esa clase de resolución ('fhd' | 'wuxga' | 'k4'), de menos a más salidas */
  const calcularBlending = (n, clase) => {
    const k = clase === 'k4' || clase === 'wuxga' ? clase : 'fhd', need = Math.max(1, n || 0);
    return ELEC_BLEND.filter((m) => m[k] >= need).sort((a, b) => a[k] - b[k]).map((m) => ({ ...m, need, cap: m[k], clase: k }));
  };

  // Mediaservers adecuados (marca: todos|novastar|pixelhue; dante: exige audio Dante; soloMedia: sin los switchers de presentación)
  const calcularMediaservers = (stats, o) => {
    if (!stats) return [];
    /* v9.7 · salidas 4K por rejilla (ancho y alto del lienzo entre 3840 × 2160), como la consola: una tira de 6144 px de ancho no cabe en una sola salida aunque tenga pocos píxeles */
    const need = stats.resW > 0 && stats.resH > 0 ? Math.max(1, Math.ceil(stats.resW / 3840) * Math.ceil(stats.resH / 2160)) : Math.max(1, Math.ceil((stats.totalPix || 0) / ELEC_PX_4K));
    const lista = ELEC_MEDIASERVERS.filter(m =>
      m.out4k >= need && (!o.entradas || m.inp == null || m.inp >= o.entradas) &&
      (o.marca === 'todos' || m.marca.toLowerCase() === o.marca) &&
      (!o.dante || m.dante) && (!o.soloMedia || m.tipo !== 'switcher')
    );
    const out = [];
    [...new Set(ELEC_MEDIASERVERS.map(m => m.marca))].forEach(marca => {
      lista.filter(m => m.marca === marca).sort((a, b) => a.out4k - b.out4k).slice(0, 2).forEach(m => out.push({ ...m, need }));
    });
    return out;
  };
  /* v11.49 · BRIAN (panel AVHUB ADMIN, tema «Electrónica LED · motor común», app TODAS): capacidades de puertos, conversores, ranuras y tarjetas.
     Sin dato, las de siempre. Se llama con el objeto de parámetros ya leído por la app. */
  let REPARTO_MAX = 4, TB_MAX = 650000;
  const ELEC_DEF = { px: 650000, cvt: 10, mx2i: 2, mx2o: 2, mx6i: 8, mx6o: 8, mxOpt: 4, hRj: 20, hOpt: 2, hPpo: 8 };
  function fijaParams(b) { const v = (k, d) => { const n = Number(String(b && b[k] != null ? b[k] : '').replace(',', '.')); return isFinite(n) && n > 0 ? n : d; };
    ELEC_PX_PUERTO = v('elec.pixelesPorPuerto', ELEC_DEF.px); ELEC_CVT.porCvt = v('elec.conversor.puertos', ELEC_DEF.cvt);
    ELEC_MX_CHASIS.MX2000.slotsIn = v('elec.mx2000.ranurasEntrada', ELEC_DEF.mx2i); ELEC_MX_CHASIS.MX2000.slotsOut = v('elec.mx2000.ranurasSalida', ELEC_DEF.mx2o);
    ELEC_MX_CHASIS.MX6000.slotsIn = v('elec.mx6000.ranurasEntrada', ELEC_DEF.mx6i); ELEC_MX_CHASIS.MX6000.slotsOut = v('elec.mx6000.ranurasSalida', ELEC_DEF.mx6o);
    ELEC_MX_TARJ_OUT.opt = v('elec.mx.tarjetaSalida.fibras', ELEC_DEF.mxOpt); ELEC_H_TARJ_RJ.puertos = v('elec.h.tarjetaRJ45.puertos', ELEC_DEF.hRj);
    ELEC_H_TARJ_FIB.opt = v('elec.h.tarjetaFibra.fibras', ELEC_DEF.hOpt); ELEC_H_TARJ_FIB.ppo = v('elec.h.tarjetaFibra.puertosPorFibra', ELEC_DEF.hPpo);
    REPARTO_MAX = v('elec.reparto.maxEquipos', 8); TB_MAX = v('elec.tbPequeno.maxPx', 650000);
    if (globalThis.SC_ELEC) globalThis.SC_ELEC.ELEC_PX_PUERTO = ELEC_PX_PUERTO; }
  globalThis.SC_ELEC = { fijaParams, aplicaListas, listas: () => LISTAS, ELEC_BLEND, calcularBlending, ELEC_PX_PUERTO, ELEC_PX_4K, ELEC_CVT, CHARMEX_NOVASTAR, charmexBusca, ELEC_DEVICES, ELEC_MX_CHASIS, ELEC_MX_TARJ_OUT, ELEC_MX_SFP, ELEC_MX_CVT, ELEC_H_CHASIS, ELEC_H_IN_BASE, ELEC_H_PREVIO, ELEC_H_TARJ_RJ, ELEC_H_TARJ_FIB, ELEC_H_TARJ_IN, ELEC_MEDIASERVERS, elecNorm, elecMpx, elecDeHoja, calcularElectronicas, calcularMediaservers, entradasDe, pideEnt, cubreEnt, accesoriosEnt, escalera, svgEscalera, tbMax: () => TB_MAX };
})();
