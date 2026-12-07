/* AVHUB · línea de crédito (pie) común a todas las apps (SCREENS, SYSTEMS, ADPOSTER, VJSHOW y MSGAME).
   El texto del pie llega del servidor en tres idiomas (español, inglés y catalán). Cada app muestra el de su idioma y, si falta, el español.
   Al abrirse pinta enseguida con los tres textos guardados en el navegador (localStorage «avhub-pie») o, la primera vez, con los de fábrica; luego pide el texto al servidor
   (máximo 4 s) y, si han cambiado, los guarda y vuelve a pintar. Al cambiar de idioma vuelve a pintar sin pedir nada.
   {APP} y {VERSION} (vX.Y) los pone cada app · {AÑO} = {YEAR} = {ANY} es el año en curso · * es el icono · [texto](https://…) es un enlace.
   Detrás de la línea va el enlace «Aviso legal», que abre el aviso común (gratuito, hecho por afición, sin garantías); avisoHTML() lo da para incrustarlo en las ventanas de información.
   Licencia GPL-3.0 · mediaservi.com */
(function () {
  'use strict';
  var URL_ADMIN = 'https://script.google.com/macros/s/AKfycbwkc12y4LODbFe-kQidnR2MbbA6cbW1WbhU3UiqmDmshx-ncAdGYrFRy8PNjm9Wg6Mx3w/exec?accion=credito';
  /* textos de fábrica: se usan mientras no hay nada guardado y para el idioma que el servidor no traiga */
  var DEF = {
    es: '{APP} {VERSION} {AÑO} es un proyecto hecho con * by [mediaservi.com](https://mediaservi.com/)',
    en: '{APP} {VERSION} {YEAR} is a project made with * by [mediaservi.com](https://mediaservi.com/)',
    ca: '{APP} {VERSION} {ANY} és un projecte fet amb * by [mediaservi.com](https://mediaservi.com/)'
  }, IDIOMAS = ['es', 'en', 'ca'], CLAVE = 'avhub-pie', LIMITE = 4000;
  /* icono «settings_heart» de Material Symbols (Apache-2.0), a la altura del texto y de su mismo color */
  var ICONO = '<svg class="cred-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false" style="display:inline-block;width:1.15em;height:1.15em;vertical-align:-.22em;fill:currentColor"><path d="M12.05,16l3.5-3.5q0.43-0.43 0.55-1.04t-0.13-1.19T15.23,9.35T14.1,9T12.98,9.39T12.05,10.2Q11.6,9.77 11.11,9.39T10,9T8.86,9.34T8.1,10.25T7.99,11.44T8.55,12.5l3.5,3.5Zm-2.8,6l-0.4-3.2q-0.32-0.13-0.61-0.3T7.68,18.13L4.7,19.38L1.95,14.63l2.58-1.95Q4.5,12.5 4.5,12.34q0-0.16 0-0.34t0-0.34t0.03-0.34L1.95,9.38L4.7,4.63L7.68,5.88Q7.95,5.68 8.25,5.5t0.6-0.3L9.25,2h5.5l0.4,3.2q0.33,0.13 0.61,0.3t0.56,0.38L19.3,4.63l2.75,4.75l-2.57,1.95q0.02,0.18 0.02,0.34t0,0.34t0,0.34t-0.05,0.34l2.57,1.95l-2.75,4.75l-2.95-1.25q-0.27,0.2-0.57,0.38t-0.6,0.3L14.75,22H9.25ZM11,20h1.98l0.35-2.65q0.78-0.2 1.44-0.59t1.21-0.94l2.47,1.03l0.98-1.7l-2.15-1.63q0.13-0.35 0.17-0.74T17.5,12t-0.05-0.79q-0.05-0.39-0.17-0.74l2.15-1.63l-0.98-1.7L15.98,8.2q-0.55-0.57-1.21-0.96T13.33,6.65L13,4H11.03L10.68,6.65Q9.9,6.85 9.24,7.24T8.03,8.17L5.55,7.15L4.58,8.85l2.15,1.6Q6.6,10.83 6.55,11.2T6.5,12q0,0.4 0.05,0.77t0.17,0.75L4.58,15.15l0.98,1.7L8.03,15.8q0.55,0.58 1.21,0.96t1.44,0.59L11,20Zm1-8Z"/></svg>';
  /* aviso legal común, en lenguaje llano: [título, entrada, [[negrita, texto]…], cierre, enlace, cerrar, versión de una línea] */
  var AVISO = {
    es: ['Aviso importante (es corto, léelo)', '{APP} es software gratuito y de código abierto, hecho con pasión por un aficionado en su tiempo libre, sin publicidad ni ingresos de ningún tipo. No es un producto profesional ni lo desarrolla una empresa de software: es un proyecto personal del autor, ajeno a su empleador, que no lo encarga, financia ni respalda.', [
      ['Se ofrece «tal cual», sin garantías de ningún tipo.', 'Puede tener errores, fallar, cambiar o dejar de estar disponible sin previo aviso. No se garantiza que funcione de forma continua ni que sirva para un fin concreto.'],
      ['Los resultados son orientativos.', 'Cálculos, medidas, pesos, consumos, compatibilidades y recomendaciones pueden contener errores. Compruébalos siempre con tu propio método o con un técnico cualificado antes de presupuestar, comprar, instalar o montar nada.'],
      ['No es un proyecto técnico ni un asesoramiento profesional.', 'Lo que ofrece no son proyectos técnicos, certificaciones, cálculos estructurales homologados ni asesoramiento profesional, y no sustituye el criterio de un técnico cualificado. Comprueba siempre los datos y las condiciones reales; la seguridad eléctrica, de cargas y estructuras, de aforo y cualquier otra norma aplicable son responsabilidad tuya.'],
      ['La usas bajo tu propia responsabilidad.', 'Hasta donde lo permita la ley aplicable, el autor no responde de errores u omisiones, de usos incorrectos, de decisiones tomadas a partir de los resultados, de daños indirectos, de pérdidas económicas ni de interrupciones o fallos de servicios externos. Esto no excluye las responsabilidades que la ley no permite excluir, como las que nacen del dolo, de la negligencia cuando corresponda o de daños personales.'],
      ['Tus derechos irrenunciables se respetan.', 'Nada de lo anterior limita los derechos que la ley de tu país te reconozca y a los que no se pueda renunciar. Si alguna parte de este aviso no fuera válida donde vives, el resto sigue en vigor.'],
      ['Marcas y productos', 'citados pertenecen a sus dueños y se nombran solo como referencia. No hay relación comercial ni aval de esas marcas.'],
      ['Licencia y ley.', 'Se distribuye bajo licencia GPL-3.0, que ya excluye garantías y responsabilidad (secciones 15 y 16). Este aviso se rige por la ley española, sin perjuicio de las normas imperativas de tu país.'],
      ['Privacidad y contacto.', 'La aplicación no instala cookies propias ni usa publicidad; solo cuenta las visitas de forma anónima, sin cookies ni identificadores. Guarda tus ajustes en tu propio navegador y recurre a algunos servicios externos necesarios para funcionar; los contenidos externos que abras (por ejemplo, vídeos) pueden usar sus propias cookies. Contacto: mediaservibcn@gmail.com.']],
      '¿Has visto un fallo? Cuéntanoslo con el botón rojo: lo miraremos con mucho gusto, pero sin compromiso de plazo. Usar la aplicación significa que aceptas este aviso.', 'Aviso legal', 'Cerrar', 'Software gratuito hecho por afición, sin garantías: comprueba siempre los resultados. Uso bajo tu responsabilidad.'],
    en: ['Important notice (it is short, please read it)', '{APP} is free, open-source software, made with passion by a hobbyist in his spare time, with no advertising and no income of any kind. It is not a professional product and it is not developed by a software company: it is a personal project of the author, unrelated to his employer, which does not commission, fund or endorse it.', [
      ['It is provided “as is”, with no warranties of any kind.', 'It may contain errors, fail, change or become unavailable without notice. There is no guarantee that it will work continuously or that it is fit for any particular purpose.'],
      ['Results are for guidance only.', 'Calculations, measurements, weights, power figures, compatibilities and recommendations may contain errors. Always check them with your own method or with a qualified technician before quoting, buying, installing or rigging anything.'],
      ['It is not a technical project or professional advice.', 'What it provides are not engineering projects, certifications, approved structural calculations or professional advice, and it does not replace the judgement of a qualified technician. Always check the data and the real conditions; electrical safety, loads and structures, capacity and any other applicable rules are your responsibility.'],
      ['You use it at your own risk.', 'To the fullest extent permitted by applicable law, the author is not liable for errors or omissions, incorrect use, decisions taken on the basis of the results, indirect damage, financial loss, or interruptions or failures of external services. This does not exclude any liability that the law does not allow to be excluded, such as liability arising from wilful misconduct, from negligence where applicable, or from personal injury.'],
      ['Your non-waivable rights are respected.', 'Nothing above limits the rights that the law of your country grants you and that cannot be waived. If any part of this notice is not valid where you live, the rest remains in force.'],
      ['Brands and products', 'mentioned belong to their owners and are named for reference only. There is no commercial relationship with those brands and no endorsement by them.'],
      ['Licence and law.', 'It is distributed under the GPL-3.0 licence, which already excludes warranties and liability (sections 15 and 16). This notice is governed by Spanish law, without prejudice to the mandatory rules of your country.'],
      ['Privacy and contact.', 'The app sets no cookies of its own and uses no advertising; it only counts visits anonymously, without cookies or identifiers. It keeps your settings in your own browser and relies on a few external services that it needs in order to work; external content that you open (videos, for example) may use its own cookies. Contact: mediaservibcn@gmail.com.']],
      'Found a bug? Tell us with the red button: we will gladly look at it, but with no commitment on timing. Using the app means that you accept this notice.', 'Legal notice', 'Close', 'Free software made as a hobby, with no warranties: always check the results. Use at your own risk.'],
    ca: ['Avís important (és curt, llegeix-lo)', '{APP} és programari gratuït i de codi obert, fet amb passió per un aficionat en el seu temps lliure, sense publicitat ni ingressos de cap mena. No és un producte professional ni el desenvolupa una empresa de programari: és un projecte personal de l’autor, aliè al seu ocupador, que no l’encarrega, finança ni avala.', [
      ['S’ofereix «tal com és», sense garanties de cap mena.', 'Pot tenir errors, fallar, canviar o deixar d’estar disponible sense avís previ. No es garanteix que funcioni de manera contínua ni que serveixi per a una finalitat concreta.'],
      ['Els resultats són orientatius.', 'Càlculs, mides, pesos, consums, compatibilitats i recomanacions poden contenir errors. Comprova’ls sempre amb el teu propi mètode o amb un tècnic qualificat abans de pressupostar, comprar, instal·lar o muntar res.'],
      ['No és un projecte tècnic ni un assessorament professional.', 'El que ofereix no són projectes tècnics, certificacions, càlculs estructurals homologats ni assessorament professional, i no substitueix el criteri d’un tècnic qualificat. Comprova sempre les dades i les condicions reals; la seguretat elèctrica, de càrregues i estructures, d’aforament i qualsevol altra norma aplicable són responsabilitat teva.'],
      ['La fas servir sota la teva responsabilitat.', 'Fins on ho permeti la llei aplicable, l’autor no respon d’errors o omissions, d’usos incorrectes, de decisions preses a partir dels resultats, de danys indirectes, de pèrdues econòmiques ni d’interrupcions o fallades de serveis externs. Això no exclou les responsabilitats que la llei no permet excloure, com les que neixen del dol, de la negligència quan correspongui o de danys personals.'],
      ['Els teus drets irrenunciables es respecten.', 'Res de l’anterior limita els drets que la llei del teu país et reconegui i als quals no es pugui renunciar. Si alguna part d’aquest avís no fos vàlida on vius, la resta continua en vigor.'],
      ['Marques i productes', 'esmentats pertanyen als seus propietaris i es citen només com a referència. No hi ha relació comercial ni aval d’aquestes marques.'],
      ['Llicència i llei.', 'Es distribueix sota llicència GPL-3.0, que ja exclou garanties i responsabilitat (seccions 15 i 16). Aquest avís es regeix per la llei espanyola, sens perjudici de les normes imperatives del teu país.'],
      ['Privacitat i contacte.', 'L’aplicació no instal·la galetes pròpies ni fa servir publicitat; només compta les visites de manera anònima, sense galetes ni identificadors. Desa els teus ajustos al teu propi navegador i recorre a alguns serveis externs necessaris per funcionar; els continguts externs que obris (per exemple, vídeos) poden fer servir les seves pròpies galetes. Contacte: mediaservibcn@gmail.com.']],
      'Has vist un error? Explica’ns-ho amb el botó vermell: ens el mirarem de bon grat, però sense compromís de termini. Fer servir l’aplicació vol dir que acceptes aquest avís.', 'Avís legal', 'Tancar', 'Programari gratuït fet per afició, sense garanties: comprova sempre els resultats. Ús sota la teva responsabilitat.']
  };
  /* los tres textos en uso: los guardados en el navegador o, si no hay, los de fábrica */
  var limpio = function (x) { return typeof x === 'string' ? x.replace(/[\r\n]+/g, ' ').trim() : ''; }, valido = function (x) { return !!x && x.length <= 300 && !/[<>]/.test(x); };   // 06-12-2026 · un texto con etiquetas (p. ej. un <svg> pegado) se descarta: el icono es siempre *
  var textos = { es: DEF.es, en: DEF.en, ca: DEF.ca, actualizado: '' }, oyentes = [];
  try { var g = JSON.parse(localStorage.getItem(CLAVE) || 'null'); if (g && typeof g === 'object') { IDIOMAS.forEach(function (l) { var t = limpio(g[l]); if (valido(t)) textos[l] = t; }); textos.actualizado = limpio(g.actualizado); } } catch (e) {}
  try { localStorage.removeItem('avhub:credito'); } catch (e) {}   // la clave antigua (un solo texto en español) ya no se usa
  var idi = function (l) { l = String(l || 'es').slice(0, 2).toLowerCase(); return IDIOMAS.indexOf(l) >= 0 ? l : 'es'; };
  var elegido = function (l) { return textos[idi(l)] || textos.es || DEF.es; };
  var av = function (l) { l = String(l || 'es').slice(0, 2).toLowerCase(); return AVISO[l] || AVISO.en; };
  var esc = function (x) { return String(x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ver = function (v) { v = String(v || '').trim(); return /^\d/.test(v) ? 'v' + v : v; };   // {VERSION} siempre como vX.Y
  /* html(app, version, idioma, opciones): la línea ya montada, en el idioma pedido (o en español si no es es/en/ca). opciones.sinEnlaces deja los enlaces en texto (pantallas, PDF) */
  function html(app, version, idioma, o) {
    var l = String(idioma || 'es').slice(0, 2).toLowerCase(), t = elegido(l);
    /* primero se escapa todo; después, los enlaces [texto](https://…) (solo https) y los marcadores */
    t = esc(t).replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, o && o.sinEnlaces ? '$1' : '<a href="$2" target="_blank" rel="noopener">$1</a>');
    t = t.replace(/\{APP\}/g, esc(app || '')).replace(/\{VERSION\}/g, esc(ver(version))).replace(/\{A(Ñ|N)O\}|\{YEAR\}|\{ANY\}/g, new Date().getFullYear()).replace(/\s{2,}/g, ' ').replace(/(<[^>]*>)|\*|\{ICONO\}/g, function (m, etiqueta) { return etiqueta || ICONO; });   // * es el icono (nunca dentro de una etiqueta)
    if (!(o && (o.sinEnlaces || o.sinAviso))) t += ' · <a href="#aviso" class="cred-aviso" data-aviso="' + esc(app || 'AVHUB') + '" data-idioma="' + esc(l) + '">' + esc(av(l)[4]) + '</a>';
    return t;
  }
  /* plano(app, version, idioma): [antes del icono, después del icono], sin etiquetas (para pies de impresión) */
  function plano(app, version, idioma) {
    var d = document.createElement('div'); d.innerHTML = html(app, version, idioma, { sinEnlaces: true }).replace(ICONO, '\u0001'); var p = (d.textContent || '').split('\u0001'); return [p[0] || '', p.slice(1).join(' ')];
  }
  var avisa = function () { oyentes.forEach(function (f) { try { f(); } catch (e) {} }); };
  /* pide los tres textos al servidor (máximo 4 s): {texto, textos:{es,en,ca}, actualizado} o solo {texto}, en español */
  try {
    var ctl = window.AbortController ? new AbortController() : null, reloj = setTimeout(function () { try { if (ctl) ctl.abort(); } catch (e) {} }, LIMITE);
    fetch(URL_ADMIN + '&lang=' + idi(document.documentElement.lang), { cache: 'no-store', credentials: 'omit', signal: ctl ? ctl.signal : undefined }).then(function (r) { return r.json(); }).then(function (j) {
      clearTimeout(reloj); if (!j || typeof j !== 'object') return;
      var n = { es: DEF.es, en: DEF.en, ca: DEF.ca, actualizado: limpio(j.actualizado) };
      if (j.textos && typeof j.textos === 'object') IDIOMAS.forEach(function (l) { var t = limpio(j.textos[l]); if (valido(t)) n[l] = t; });
      else { var t = limpio(j.texto); if (!valido(t)) return; n.es = t; }
      if (IDIOMAS.every(function (l) { return n[l] === textos[l]; })) return;
      textos = n; try { localStorage.setItem(CLAVE, JSON.stringify(n)); } catch (e) {} avisa();
    }).catch(function () { clearTimeout(reloj); });
  } catch (e) {}
  /* al cambiar el idioma de la página (<html lang>) vuelve a pintar con el texto de ese idioma, sin pedir nada */
  try { var lAnt = document.documentElement.lang; new MutationObserver(function () { var l = document.documentElement.lang; if (l === lAnt) return; lAnt = l; avisa(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }); } catch (e) {}
  /* avisoHTML(app, idioma): el aviso completo, para incrustarlo en una ventana de información · avisoCorto(idioma): una sola línea · abrirAviso(app, idioma): lo abre en una ventana propia */
  function avisoHTML(app, idioma) { var a = av(idioma); return '<div class="av-aviso"><h3>' + esc(a[0]) + '</h3><p><b>' + esc(a[1].replace('{APP}', app || 'AVHUB')) + '</b></p><ol>' + a[2].map(function (x) { return '<li><b>' + esc(x[0]) + '</b> ' + esc(x[1]) + '</li>'; }).join('') + '</ol><p>' + esc(a[3]) + '</p>' + docs(app, idioma) + '</div>'; }
  var REPO = { SCREENS: 'SCREENS', SYSTEMS: 'SYSTEMS', ADPOSTER: 'ADPOSTER', VJSHOW: 'VJSHOW', MSGAME: 'MSGAME', AVHUB: 'AVHUB' }, DOCS = { es: ['Aviso legal completo', 'Privacidad', 'Cookies', 'Garantías y responsabilidad', 'Licencia GPL-3.0'], en: ['Full legal notice', 'Privacy', 'Cookies', 'Warranties and liability', 'GPL-3.0 licence'], ca: ['Avís legal complet', 'Privacitat', 'Galetes', 'Garanties i responsabilitat', 'Llicència GPL-3.0'] };
  function docs(app, idioma) { var r = REPO[String(app || '').toUpperCase()]; if (!r) return ''; var l = String(idioma || 'es').slice(0, 2).toLowerCase(), d = DOCS[l] || DOCS.en, u = 'https://github.com/mediaservi/' + r + '/blob/main/'; return '<p class="av-docs">' + ['LEGAL.md', 'PRIVACY.md', 'COOKIES.md', 'DISCLAIMER.md', 'LICENSE'].map(function (f, i) { return '<a href="' + u + f + '" target="_blank" rel="noopener">' + esc(d[i]) + '</a>'; }).join(' · ') + '</p>'; }
  function abrirAviso(app, idioma) {
    if (document.querySelector('.av-ov')) return;
    if (!document.getElementById('av-css')) { var st = document.createElement('style'); st.id = 'av-css'; st.textContent = '.av-ov{position:fixed;inset:0;z-index:2147483002;display:grid;place-items:center;padding:12px;box-sizing:border-box;background:rgba(4,4,8,.74);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}' +
      '.av-win{width:min(38rem,100%);max-height:calc(100dvh - 24px);overflow:auto;box-sizing:border-box;border-radius:14px;background:linear-gradient(180deg,#2b2c31,#1b1c20);border:1px solid #000;box-shadow:0 0 0 1px rgba(255,255,255,.08) inset,0 1.4rem 3rem rgba(0,0,0,.7);padding:18px 20px 16px;color:#d6dbe2;font:500 14.5px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;text-align:left;letter-spacing:0;text-transform:none}' +
      '.av-win h3{margin:0 0 10px;font:800 1.1rem/1.25 inherit;color:#fff}.av-win p{margin:0 0 10px}.av-win ol{margin:0 0 12px;padding-left:1.3em}.av-win li{margin:0 0 7px}.av-win a{color:#ffd76a}.av-docs{font-size:.86em}.av-win b{color:#fff;font-weight:700}' +
      '.av-win button{display:block;margin:6px 0 0 auto;padding:10px 18px;border-radius:9px;border:1px solid #000;font:800 .8rem/1 inherit;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;color:#e9ecf1;background:linear-gradient(180deg,#4a4c54,#2e3036);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 2px 0 #000}.av-win button:focus-visible{outline:2px solid #fff;outline-offset:2px}'; document.head.appendChild(st); }
    var antes = document.activeElement, ov = document.createElement('div'); ov.className = 'av-ov'; ov.innerHTML = '<div class="av-win" role="dialog" aria-modal="true">' + avisoHTML(app, idioma) + '<button type="button"></button></div>'; var b = ov.querySelector('button'); b.textContent = av(idioma)[5];
    var cerrar = function () { document.removeEventListener('keydown', tecla, true); ov.remove(); try { if (antes && antes.focus) antes.focus(); } catch (e) {} }, tecla = function (e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cerrar(); } };
    document.addEventListener('keydown', tecla, true); b.onclick = cerrar; ov.addEventListener('mousedown', function (e) { if (e.target === ov) cerrar(); }); document.body.appendChild(ov); try { b.focus({ preventScroll: true }); } catch (e) {}
  }
  document.addEventListener('click', function (e) { var a = e.target && e.target.closest ? e.target.closest('[data-aviso]') : null; if (!a) return; e.preventDefault(); e.stopPropagation(); abrirAviso(a.getAttribute('data-aviso'), a.getAttribute('data-idioma') || document.documentElement.lang); }, true);
  /* la dirección «…/#aviso» abre el aviso legal al cargar la página */
  try { if (location.hash === '#aviso') setTimeout(function () { var a = document.querySelector('[data-aviso]'); abrirAviso(a ? a.getAttribute('data-aviso') : 'SCREENS', a ? a.getAttribute('data-idioma') : document.documentElement.lang); }, 700); } catch (e) {}
  /* contador de visitas anónimo y sin cookies, el mismo de la portada AVHUB (ver PRIVACY.md): manda solo el sitio y la página,
     las etiquetas utm del enlace y el dominio de procedencia. Sin cookies, sin identificadores y sin guardar nada en el navegador; respeta «Do Not Track» y
     «Global Privacy Control». Solo cuenta en las direcciones publicadas de las apps (no en beta ni en local), nunca dentro de un marco y no en las pantallas de cartelería de ADPOSTER */
  try { (function () { var h = location.hostname, m = /^(screens|systems|adposter|vjshow|msgame)\.mediaservi\.com$/.exec(h);
    if (!m || window.MS_STATS_HECHO || window.top !== window || navigator.globalPrivacyControl || navigator.doNotTrack === '1' || /[?&]vigia=1/.test(location.search)) return;
    if (m[1] === 'adposter' && /^\/(p|cine|klub|foto)\//.test(location.pathname)) return; window.MS_STATS_HECHO = 1;
    var q = new URLSearchParams(location.search), g = function (k) { return (q.get(k) || '').slice(0, 80); }, r = ''; try { r = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {} if (r === h) r = '';
    var d = JSON.stringify({ t: 'stats', s: h, p: location.pathname, us: g('utm_source'), uc: g('utm_campaign'), ut: g('utm_content'), r: r }), u = 'https://script.google.com/macros/s/AKfycbwkc12y4LODbFe-kQidnR2MbbA6cbW1WbhU3UiqmDmshx-ncAdGYrFRy8PNjm9Wg6Mx3w/exec';
    if (window.fetch) fetch(u, { method: 'POST', mode: 'no-cors', credentials: 'omit', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: d }).catch(function () {});
    else if (navigator.sendBeacon) navigator.sendBeacon(u, new Blob([d], { type: 'text/plain;charset=utf-8' })); })(); } catch (e) {}
  window.AVCREDITO = { html: html, plano: plano, icono: ICONO, alCambiar: function (f) { oyentes.push(f); }, texto: function (l) { return elegido(l || document.documentElement.lang); }, textos: function () { return { es: textos.es, en: textos.en, ca: textos.ca, actualizado: textos.actualizado }; }, avisoHTML: avisoHTML, avisoCorto: function (l) { return av(l)[6]; }, abrirAviso: abrirAviso };
})();
