/* SCREENS · service worker: uso sin conexión.
   Estrategia: red primero (datos siempre actualizados) y, si no hay red, la copia guardada
   (aplicación, librerías e imágenes). */
const CACHE = 'screens-offline-v197';
const EXCLUIR = /youtube|googlevideo|ytimg|google-analytics|script\.google\.com|docs\.google\.com|googleusercontent|google\.com/;

self.addEventListener('install', () => self.skipWaiting());
// al activarse borra las copias guardadas con otro nombre (versiones anteriores)
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

/* 24-11-2026 · una navegación que el servidor redirige (carpeta sin la barra final) recibe una redirección limpia: una respuesta ya redirigida no se puede entregar a una navegación (ERR_FAILED) */
const limpia = p => Promise.resolve(p).then(r => (r && r.redirected ? Response.redirect(r.url, 302) : r));
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || !/^https?:/.test(req.url) || EXCLUIR.test(req.url)) return;
  if (req.headers.has('range')) return;   /* v11.26 · los vídeos se piden por tramos: los sirve el navegador directamente (una respuesta parcial no se puede guardar) */
  e.respondWith((req.mode === 'navigate' ? limpia : (x) => x)((async () => {
    const cache = await caches.open(CACHE);
    try {
      // v10.68 · sin caché: lo de la propia app se pide siempre al servidor (revalidando), sin pasar por la copia del navegador;
      // GitHub Pages no deja poner cabeceras propias y sirve con 10 minutos de caducidad
      const res = await (new URL(req.url).origin === self.location.origin ? fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(req));
      if (res && !res.redirected && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()).catch(() => {});
      return res;
    } catch (err) {
      /* v12.15 · sin red: la copia exacta; si no, la misma página sin los parámetros (?modo=…, ?lang=…) y, solo al final, la portada */
      const hit = await cache.match(req, { ignoreSearch: false }) || (req.mode === 'navigate' ? await cache.match(req, { ignoreSearch: true }) || await cache.match('./index.html') || await cache.match(self.registration.scope) : null);
      if (hit) return hit;
      throw err;
    }
  })()));
});

/* v12.15 · copia sin conexión de toda la app desde la portada: instalar.js manda las direcciones ya cargadas ({t:'pre'}) y aquí se guardan
   y, una sola vez por versión, también la consola (vista/consola.html) con sus guiones, estilos y módulos, para que las cuatro modalidades abran sin red */
const MARCA = new URL('./.copia-completa', self.registration.scope).href, MAX = 450;
const mismo = (u) => { try { return new URL(u, self.registration.scope).origin === self.location.origin; } catch (e) { return false; } };
const pesado = /\.(mp3|mp4|webm|m4v|mov|wav|ogg)(\?|$)/i;
async function guarda(cache, u) {
  if (!mismo(u) || pesado.test(u)) return null;
  const req = new Request(u);
  if (await cache.match(req)) return cache.match(req);
  try { const r = await fetch(u, { cache: 'no-cache', credentials: 'same-origin' }); if (r && r.ok && !r.redirected) { await cache.put(req, r.clone()); return r; } } catch (e) {}
  return null;
}
/* lee un HTML, CSS o JS y devuelve lo que carga: src/href, url(), import … from, import() y el mapa de módulos («three») */
function referencias(texto, base, esJs) {
  const out = new Set(), add = (x) => { if (!x || /^(data:|blob:|#|mailto:|javascript:)/i.test(x)) return; try { const u = new URL(x, base); if (u.origin === self.location.origin) out.add(u.href.split('#')[0]); } catch (e) {} };
  let m;
  const re = [/(?:src|href)\s*=\s*["']([^"']+)["']/gi, /url\(\s*["']?([^"')]+)["']?\s*\)/gi, /(?:from|import)\s*["'](\.{0,2}\/[^"']+)["']/g, /import\(\s*["'](\.{0,2}\/[^"']+)["']\s*\)/g, /"[\w@\/-]+\/?"\s*:\s*"(\.\/[^"]+)"/g];
  (esJs ? [re[2], re[3]] : [re[0], re[1], re[4]]).forEach((r) => { while ((m = r.exec(texto))) add(m[1]); });
  return out;
}
let enCurso = null;   /* un solo rastreo a la vez */
function copiaCompleta(cache) { return enCurso || (enCurso = copiaCompleta0(cache).finally(() => { enCurso = null; })); }
async function copiaCompleta0(cache) {
  if (await cache.match(MARCA)) return 0;
  const vistos = new Set(), cola = [new URL('vista/consola.html', self.registration.scope).href];
  let n = 0, fallos = 0;
  while (cola.length && vistos.size < MAX) {
    const u = cola.shift(); if (vistos.has(u)) continue; vistos.add(u);
    const r = await guarda(cache, u); if (!r) { fallos++; continue; } n++;
    if (/\.(html|css|js)(\?|$)/i.test(u)) { try { const t = await r.clone().text(); const base = /\.html(\?|$)/i.test(u) && /<base\s+href="([^"]+)"/i.test(t) ? new URL(/<base\s+href="([^"]+)"/i.exec(t)[1], u).href : u; referencias(t, base, /\.js(\?|$)/i.test(u)).forEach((x) => { if (!vistos.has(x)) cola.push(x); }); } catch (e) {} }
  }
  if (n && fallos <= 3) await cache.put(MARCA, new Response('ok'));   /* sin marca se reintenta en la próxima visita */
  return n;
}
self.addEventListener('message', (e) => {
  const d = e.data || {}; if (d.t !== 'pre') return;
  const puerto = e.ports && e.ports[0];
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE); let ok = 0;
    const lista = (d.urls || []).filter((u) => typeof u === 'string' && mismo(u)).slice(0, MAX);
    for (let i = 0; i < lista.length; i += 6) ok += (await Promise.all(lista.slice(i, i + 6).map((u) => guarda(cache, u)))).filter(Boolean).length;
    try { ok += await copiaCompleta(cache); } catch (err) {}
    if (puerto) puerto.postMessage({ t: 'fin', ok, total: ok });
  })());
});
