/* SCREENS · asistente y frase del resultado de la VISTA ÚNICA (v11.40)
   SCREENS ya no tiene dos vistas (SIMPLE y PRO): hay una sola, con lo básico en cada paso y lo profesional en su cajón MÁS AJUSTES.
   Este módulo pone lo que venía de SIMPLE, con el mismo estado y el mismo cálculo de la portada (vista/una-led.js → window.__blocks)
   y de la consola (screens/app.js → window.__consola):
   - el botón AYÚDAME A ELEGIR junto al logo, que abre el asistente (una pregunta por pantalla, botones grandes y siempre «No lo sé»);
     no se abre solo: solo con su botón o al llegar de la otra página a mitad de las preguntas (?asis=);
   - encima de RESULTADOS, la frase del resultado (el equipo, la medida y cuántos) y COMPARTIR, que copia el resumen en texto.
   Los enlaces antiguos con ?vista=simple|pro siguen funcionando: se aceptan y se ignoran. Textos en español, inglés y catalán.
   Licencia GPL-3.0 · mediaservi.com */
import { PROYECTORES } from '../screens/proyeccion.js?v=12.14';
import { BR } from '../screens/brian.js?v=12.14';

const VERSION = 'v12.14';
const PAG = document.getElementById('consola') ? 'consola' : 'portada';
const RAIZ = new URL('../', import.meta.url).href;
/* v11.20 · al saltar de página desde aquí, lo escrito viaja igual que desde la vista completa */
const ir = (u) => { try { const o = window.__blocks || window.__consola; o && o.puente && o.puente(); } catch (e) {} location.href = u; };
const K_VISTA = 'screens_vista', K_ASIS = 'screens_simple_asis', K_PIDE = 'screens_simple_pide';
const lee = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const pon = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} };
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- vista: SIMPLE o PRO ---------- */
const QS = new URLSearchParams(location.search);
/* v11.40 · VISTA ÚNICA: ya no hay interruptor; ?vista= y screens_vista se aceptan y se ignoran (los enlaces de antes siguen funcionando).
   De SIMPLE quedan el asistente (botón AYÚDAME A ELEGIR junto al logo), la frase del resultado y COMPARTIR, encima de RESULTADOS. */
const vista = 'pro'; pon(K_VISTA, null);
const ASIS_URL = QS.get('asis');
if (ASIS_URL) { try { QS.delete('asis'); const q = QS.toString(); history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash); } catch (e) {} }
document.documentElement.classList.toggle('sc-simple', vista === 'simple');
/* apilado (móvil, vertical y poca altura; en la consola, también sin la plantilla escalada de escritorio): las piezas una debajo de otra */
/* v12.6 · en la portada la disposición de tableta llega hasta 1199 px (blocks.css): por debajo, la letra de escritorio no se lee */
const ANCHO_TAB = PAG === 'portada' ? 1199 : 900;
const MQ_MOV = matchMedia(`(orientation: portrait), (max-width: ${ANCHO_TAB}px), (max-height: 560px)`), MQ_BK = matchMedia(`(min-width: ${ANCHO_TAB + 1}px) and (min-height: 521px)`);
const apila = () => MQ_MOV.matches || (PAG === 'consola' && !MQ_BK.matches);
const ponApila = () => document.documentElement.classList.toggle('ss-apila', apila());
ponApila();

/* ---------- textos ---------- */
const T = {
  es: {
    sw: 'Te hago unas preguntas sencillas y te digo qué necesitas', ayu: 'AYÚDAME A ELEGIR', bDatos: 'DATOS', bSim: 'SIMULACIÓN', bRes: 'RESULTADO', bPdf: 'PDF',
    rCabs: 'cabinets', rVis: (a, b) => 'Visionado: mín. ' + a + ' · ópt. ' + b,     pides: 'LO QUE PIDES', necesitas: 'LO QUE NECESITAS', nCabs: 'Cabinets', nProc: 'Procesador LED', nMedia: 'Mediaserver', nRed: 'Cableado de datos', nRedV: (a) => a + ' líneas Ethernet + ' + a + ' de backup', nLuz: 'Electricidad', nLuzV: (k, n) => k + ' kW · ' + n + ' líneas de 16 A', sim: 'SIMULACIÓN A ESCALA', arrAmbos: 'ARRASTRA EL PROYECTOR O LA PERSONA', arrProy: 'ARRASTRA EL PROYECTOR', arrPub: 'ARRASTRA LA PERSONA', arrProyA: 'Distancia del proyector a la imagen', arrPubA: 'Distancia desde la que mira la gente', res: 'RESULTADO', cambiar: 'Cambiar', repetir: 'REPETIR LAS PREGUNTAS',
    pdf: 'VER PDF', compartir: 'COMPARTIR', enPro: 'VER EL RESULTADO', copiado: 'Resumen copiado: pégalo donde quieras.', copiadoEnlace: 'Resumen y enlace copiados: quien lo abra verá este mismo cálculo.', noCopia: 'No se ha podido copiar.',
    calculando: 'Calculando…', cargando: 'Cargando el catálogo…', sinCat: 'No se ha podido leer el catálogo. Revisa la conexión.', reintentar: 'REINTENTAR', vacio: 'No hay pantallas para estos datos: cambia dónde va o el tamaño.',
    sinMotor: 'No se ha podido cargar el cálculo. Vuelve a cargar la página.', recargar: 'VOLVER A CARGAR',
    ajPro: (n) => (n === 1 ? '1 ajuste de PRO activo' : n + ' ajustes de PRO activos'), ajProT: 'Hay ajustes hechos en PRO que esta vista no enseña: por eso el resultado no es el automático.', restablecer: 'RESTABLECER',
    soloLed: 'Una sola pantalla LED se calcula en su propia página.', soloVarias: 'Varias pantallas de proyección por separado solo se calculan en PRO.', verPro: 'VER EN PRO', unaLed: 'UNA PANTALLA LED', unProy: 'UNA PROYECCIÓN', salaEntera: 'UNA SALA ENTERA',
    paso: (a, b) => 'Paso ' + a + ' de ' + b, fases: ['Dónde', 'Tamaño', 'Ajustes'], atras: '← ATRÁS', saltar: 'SALTAR', sig: 'SIGUIENTE →', listo: 'LISTO', ver: 'VER MI RESULTADO', seguir: 'SEGUIR →', cerrar: 'Cerrar',
    hola: 'Hola. Te hago unas preguntas muy sencillas y te digo qué necesitas.', q0: '¿Qué quieres poner?',
    o0led: ['Una pantalla LED', 'Hecha de piezas de luz: se ve bien con luz y en la calle'], o0proy: ['Un proyector', 'Ilumina una pared, una pantalla o una sala entera'], o0no: ['No lo sé, ayúdame', 'Te hago dos preguntas y te digo'],
    qCalle: '¿Va en la calle o le da el sol?', qOscuro: '¿Puedes bajar las luces del sitio?', si: 'Sí', no: 'No',
    recLed: 'Te recomiendo una pantalla LED', recLedCalle: 'Con sol o en la calle, un proyector no se vería: el LED da mucha más luz.', recLedLuz: 'Si no puedes bajar la luz, el LED se sigue viendo bien.',
    recProy: 'Te recomiendo un proyector', recProyT: 'Con la luz baja, un proyector se ve bien y, en tamaños grandes, suele salir más barato.',
    qDonde: '¿Dónde va a estar la pantalla?', oIn: ['Dentro de un local', 'Una tienda, una sala, una oficina'], oOut: ['En la calle', 'Al aire libre'], oEsc: ['Detrás de un cristal', 'Un escaparate'],
    qSol: '¿Le da el sol de lleno?', oSolD: ['Sí, sol directo'], oSolI: ['Sombra o sol a ratos'], oSolN: ['No lo sé', 'Mejor contar con sol directo'],
    qMar: '¿Está cerca del mar?', oMarSi: ['Sí, a menos de 1 km'], oMarNo: ['No'],
    qUso: '¿Se queda puesta o es para un evento?', oFija: ['Se queda fija', 'Siempre en el mismo sitio'], oRental: ['La montamos y desmontamos', 'Eventos y alquiler'],
    qMed: '¿Cuánto mide el sitio donde va?', ayMed: 'Mide el hueco con un metro. Si no lo sabes exacto, pon una medida aproximada.', ancho: 'Ancho', alto: 'Alto', fondo: 'Fondo', tele: 'No sé el alto: como una tele',
    qDist: '¿Desde qué distancia la va a mirar la gente?', ayDist: 'Cuanto más cerca, más finos tienen que ser los puntos de luz.',
    d1: ['Muy cerca', 'Menos de 2 m'], d2: ['Como en una tienda', 'De 2 a 5 m'], d3: ['Desde lejos', 'De 5 a 10 m'], d4: ['Muy lejos', 'Más de 10 m'], metros: 'o escribe los metros', dNoSe: () => ['No lo sé', 'El pitch más grande que haya en stock'],
    qToca: '¿La gente podrá tocarla?', oTocaSi: ['Sí, a la altura de la mano'], oTocaNo: ['No, está alta o protegida'],
    qAlt: '¿A qué altura del suelo empieza?', a0: ['En el suelo'], a80: ['A la altura de una mesa', '80 cm'], a200: ['Alta', '2 m'], cms: 'o escribe los centímetros',
    qPtipo: '¿Dónde vas a proyectar?', pPared: ['En una pared o una pantalla', 'Una sala, un auditorio, una oficina'], pMap: ['En la fachada de un edificio', 'De noche'], pSala: ['En toda una sala', 'Para meterse dentro de la imagen'],
    qPtam: '¿De qué tamaño quieres la imagen?', ayPtam: 'Ancho y alto de lo que se ilumina.', qSala: '¿Cuánto mide la sala?', paredes: '¿En qué paredes?',
    frontal: 'Frontal', izquierda: 'Izquierda', derecha: 'Derecha', trasera: 'Trasera', suelo: 'Suelo',
    qLuz: '¿Cuánta luz hay en el sitio?', ayLuz: 'La luz del sitio hace que la imagen se vea más lavada.',
    l10: ['Casi a oscuras', 'Cine, sala inmersiva'], l50: ['Luz baja', 'Auditorio, salón'], l140: ['Luz normal', 'Oficina, sala de reuniones'], l300: ['Mucha luz', 'Aula, feria'],
    qPub: '¿A qué distancia mira la gente?', ayPub: 'De la gente a la imagen, más o menos.', noSe5: ['No lo sé', 'Cuento 5 m'],
    qMont: '¿Dónde puede ir el proyector?', mCol: ['Colgado del techo'], mApo: ['Encima de una mesa o en el suelo'], mAuto: ['Me da igual', 'Donde mejor vaya'],
    qTecho: '¿Qué altura tiene el techo?', noSe3: ['No lo sé', 'Cuento 3 m'],
    finT: '¡Listo!', finS: 'Ya tienes el resultado. Cambia lo que quieras en los pasos de la izquierda; los ajustes finos están en MÁS AJUSTES.',
    sDonde: 'Dónde', sUso: 'Uso', sTam: 'Tamaño del hueco', sDist: 'Se mira desde', sToca: 'Se puede tocar', sAlt: 'Altura del suelo',
    vIn: 'Dentro', vOut: 'En la calle', vEsc: 'Escaparate', vSolD: 'sol directo', vSolI: 'sombra', vMar: 'junto al mar', vFija: 'Fija', vRental: 'Eventos', vNormal: 'lo normal', vSuelo: 'En el suelo',
    vPared: 'Pared o pantalla', vMap: 'Fachada', vSala: 'Sala entera', sImg: 'Imagen', sSala: 'Sala', sLuz: 'Luz', sPub: 'La gente mira desde', sMont: 'Proyector', sTecho: 'Techo',
    vCol: 'Colgado', vApo: 'Apoyado', vAuto: 'Donde mejor vaya',
    /* resultado de la pantalla LED: la línea resumen (la del pie de la simulación de PRO), el semáforo y las cifras que no repite la línea */
    lLed: 'TU PANTALLA LED', ajMenosW: (n) => n + ' cm menos de ancho', ajMasW: (n) => n + ' cm más de ancho', ajMenosH: (n) => n + ' cm menos de alto', ajMasH: (n) => n + ' cm más de alto', ajY: ' y ', ajFin: 'para usar piezas enteras',
    semLedV: 'Encaja con lo que has pedido.',
    kCal: 'Calidad', kCalS: (p, f) => 'Pitch ' + p + ' mm · ' + f, kCalF: (f) => 'Formato ' + f, kNit: 'Nítida desde', kNitS: (o) => 'Lo ideal: a ' + o + ' m', kElec: 'Electricidad', kMed: 'Consumo medio', kElecS: (n) => n + (n === 1 ? ' línea' : ' líneas') + ' de 16 A',
    kPeso: 'Peso', kPesoS: (k) => 'Cada pieza: ' + k + ' kg', kCtrl: 'Control',
    /* resultado de la proyección */
    lProy: 'TU PROYECCIÓN', lSala: 'TU SALA', proys: (n) => (n === 1 ? '1 proyector' : n + ' proyectores'),
    semV: 'Se verá bien con esta luz.', semA: (a) => 'Se verá algo lavada: ' + a + '.', semR: (a) => 'Se verá muy lavada: ' + a + '.', accLuz: 'hacen falta más lúmenes o controlar la luz ambiente', accMas: 'haz la imagen más pequeña o añade un proyector',
    pNoCabe: 'No hay un buen sitio para el proyector con estas medidas: cambia la distancia o míralo en PRO.',
    kLum: 'Lúmenes', kLumS1: 'Brillo del proyector', kLumSn: 'Cada uno', kOpt: (o) => 'Óptica ' + o, sCabe: 'El proyector cabe', vCabe: (a, b) => (a && b ? 'entre ' + a + ' y ' + b + ' m' : a ? 'a más de ' + a + ' m' : 'a menos de ' + b + ' m'), vCabeN: 'sin límite de distancia', sQue: 'Qué', vSalaLed: 'Sala LED entera', vVariasLed: 'Varias pantallas LED', sPants: 'Pantallas', vPants: (n, a, b) => n + ' de ' + a + ' × ' + b + ' m', qLtipo: '¿Qué vas a montar?',
    oLuna: ['Una pantalla LED', 'Una sola, del tamaño que quieras'], oLvarias: ['Varias pantallas LED', 'Hasta 4, una al lado de otra'], oLsala: ['Una sala LED entera', 'Las paredes de la sala, para meterse dentro de la imagen'],
    qPants: '¿Cuántas pantallas y de qué tamaño?', ayPants: 'Hasta 4, cada una con su medida. Todas llevan el mismo cabinet.', cuantas: 'Cuántas', qDondeV: '¿Dónde van a estar las pantallas?', qUsoV: '¿Se quedan puestas o son para un evento?',
    lSalaLed: 'TU SALA LED', lPantsLed: 'TUS PANTALLAS LED', cabs: (n) => n + (+String(n).replace(/\D/g, '') === 1 ? ' cabinet' : ' cabinets'), kLienzo: (w, h) => w + ' × ' + h + ' px', kCabs: 'Cabinets', kCabsS: (a, b) => 'De ' + a + ' × ' + b + ' mm', ajCab: (a, b) => 'pedías ' + a + ' × ' + b + ' m: se ajusta a cabinets enteros', vCabeE: (a) => 'a ' + a + ' m', vPubNS: 'no se sabe', noSePub: ['No lo sé', 'El proyector irá al centro de lo que permite su óptica'], sMarca: 'Marcas', qMarca: '¿Con qué marcas quieres calcular?', ayMarca: 'Se calcula con los proyectores de las marcas encendidas. Siempre queda una.',
    noVale: (n) => 'Con ' + n + ' no se puede conseguir lo que pides.', queHago: 'QUÉ PUEDO HACER', qConsejo: 'Con este proyector no se puede', ayConsejo: (n) => n + ' no da esa imagen desde esa distancia, o la imagen pasa de su tamaño máximo.',
    cAlt: (n) => 'Usar ' + n, cAltS: (d) => 'Lo más parecido que sí puede' + (d ? ' · ' + d : ''), cOos: 'Activar fuera de especificación', cOosS: 'Imagen más grande que la que garantiza el fabricante: el enfoque en los bordes, la uniformidad y el brillo pueden ser peores. Pruébalo con la imagen real antes de instalar.',
    cAuto: 'Que elija el cálculo', cAutoS: 'El proyector y la óptica que mejor encajan', semOos: 'Fuera de especificación: el enfoque en los bordes, la uniformidad y el brillo pueden ser peores.', semOosC: 'Y con esta luz se verá apagado.', quitar: 'QUITAR', qCabe: '¿A qué distancia puedes instalar el proyector?', ayCabe: 'De la imagen al sitio más cercano y al más lejano donde lo puedes poner (si solo hay un sitio, pon lo mismo en los dos). Con eso se sabe qué óptica vale.', minimo: 'Mínimo', maximo: 'Máximo', noSeCabe: ['No lo sé', 'Donde mejor vaya'], sOpt: 'Óptica', sPdist: 'Proyector a la pared', sPdistM: 'Proyector a la fachada', vAutoC: 'automática', qOpt: '¿Qué óptica lleva el proyector?', ayOpt: 'Este proyector lleva la óptica aparte. Cada una da esta imagen desde una distancia distinta.', oAuto: ['Automática', 'La que mejor encaja'], oOptD: (a, b) => (a === b ? 'a ' + a + ' m' : 'de ' + a + ' a ' + b + ' m'), qPdist: '¿A qué distancia va el proyector?', ayPdistL: (o, a, b) => 'Con la óptica ' + o + ', para esta imagen puede estar entre ' + a + ' y ' + b + ' m.', ayPdistA: 'Pon la distancia que tengas y se elige la óptica que da esta imagen desde ahí.', noSeAuto: ['No lo sé', 'Que la elija el cálculo'], lOpt: 'óptica', kCon: 'Contraste', kConS: (lx) => 'Con ' + lx + ' lx en el sitio',
    kDis: 'A la pared', kDisF: 'A la fachada', kDisC: 'Colgado del techo', kDisA: 'Apoyado en una mesa', kBri: 'Brillo', kBriS: 'En las superficies', kRes: 'Imagen', kResS: (w, h) => w + ' × ' + h + ' px nativos',
    vSinDist: 'Sin decir · te propongo el más habitual',
    sPitch: 'Pitch', qPitch: '¿Qué pitch quieres?', ayPitch: 'La distancia entre puntos de luz, en milímetros. Sin pitch, se elige el que mejor encaja con la medida.', noSePitch: ['No lo sé', 'El más grande que haya en stock'],
    lReunion: ['Sala de reuniones', 'Oficina, reuniones'], lAula: ['Aula', 'Clase, formación'], lEvento: ['Sala de eventos', 'Congresos, presentaciones'], lSalon: ['Salón de casa', 'Luz de casa'], lTeatro: ['Cine en casa', 'Casi a oscuras'], luxMano: 'o escribe los lux', vMano: 'A mano',
    qAvisos: 'Lo que hay que mirar', nAvisos: (n) => '+' + n + (n === 1 ? ' AVISO' : ' AVISOS'), cUnaS: 'Una sola imagen, sin solapes', cMulti: (n) => 'Usar multiproyección · ' + n + ' proyectores', cMultiS: 'Varias imágenes unidas con blending sobre la misma pantalla', cUnaSola: ['Volver a una imagen', 'Una pantalla, un proyector'], cOosNo: ['Quitar fuera de especificación', 'Volver a lo que garantiza el fabricante'], vVert: 'en vertical', pantK: (k) => 'Pantalla ' + k,
    lSinProc: 'Sin procesador que cubra este proyecto con estas opciones: cambia el backup, la conexión o el escalador en PRO.', lSinMedia: 'Ningún mediaserver cubre este proyecto con esta marca y estas opciones.', lCerca: (a, b) => 'No hay pitch ' + a + ': se usa el más cercano, ' + b + ' mm.', lSinRes: (r) => 'Ningún pitch llega a ' + r + ' con esta medida: se usa el más fino.',
    pers: 'Persona de 1,75 m', proy: 'Proyector'
  },
  en: {
    sw: 'A few simple questions and I tell you what you need', ayu: 'HELP ME CHOOSE', bDatos: 'INPUT', bSim: 'SIMULATION', bRes: 'RESULT', bPdf: 'PDF',
    rCabs: 'cabinets', rVis: (a, b) => 'Viewing: min. ' + a + ' · best ' + b,     pides: 'WHAT YOU ASK FOR', necesitas: 'WHAT YOU NEED', nCabs: 'Cabinets', nProc: 'LED processor', nMedia: 'Media server', nRed: 'Data cabling', nRedV: (a) => a + ' Ethernet lines + ' + a + ' backup', nLuz: 'Power', nLuzV: (k, n) => k + ' kW · ' + n + ' 16 A circuits', sim: 'SCALE SIMULATION', arrAmbos: 'DRAG THE PROJECTOR OR THE PERSON', arrProy: 'DRAG THE PROJECTOR', arrPub: 'DRAG THE PERSON', arrProyA: 'Distance from the projector to the image', arrPubA: 'Distance people watch from', res: 'RESULT', cambiar: 'Change', repetir: 'ASK THE QUESTIONS AGAIN',
    pdf: 'SEE PDF', compartir: 'SHARE', enPro: 'SEE THE RESULT', copiado: 'Summary copied: paste it anywhere.', copiadoEnlace: 'Summary and link copied: whoever opens it will see this same calculation.', noCopia: 'Could not copy.',
    calculando: 'Calculating…', cargando: 'Loading the catalogue…', sinCat: 'The catalogue could not be read. Check your connection.', reintentar: 'RETRY', vacio: 'No screens for these details: change where it goes or the size.',
    sinMotor: 'The calculation could not be loaded. Reload the page.', recargar: 'RELOAD',
    ajPro: (n) => (n === 1 ? '1 PRO setting on' : n + ' PRO settings on'), ajProT: 'There are settings made in PRO that this view does not show: that is why the result is not the automatic one.', restablecer: 'RESET',
    soloLed: 'A single LED screen is calculated on its own page.', soloVarias: 'Several separate projection screens are only calculated in PRO.', verPro: 'SEE IN PRO', unaLed: 'ONE LED SCREEN', unProy: 'ONE PROJECTION', salaEntera: 'A WHOLE ROOM',
    paso: (a, b) => 'Step ' + a + ' of ' + b, fases: ['Where', 'Size', 'Settings'], atras: '← BACK', saltar: 'SKIP', sig: 'NEXT →', listo: 'DONE', ver: 'SEE MY RESULT', seguir: 'CONTINUE →', cerrar: 'Close',
    hola: 'Hi. I will ask you a few very simple questions and tell you what you need.', q0: 'What do you want to put up?',
    o0led: ['An LED screen', 'Made of light panels: looks good in bright places and outdoors'], o0proy: ['A projector', 'Lights up a wall, a screen or a whole room'], o0no: ['I don’t know, help me', 'Two questions and I’ll tell you'],
    qCalle: 'Is it outdoors or in the sun?', qOscuro: 'Can you dim the lights in the place?', si: 'Yes', no: 'No',
    recLed: 'I recommend an LED screen', recLedCalle: 'In the sun or outdoors a projector would not be visible: LED is far brighter.', recLedLuz: 'If you can’t dim the lights, LED still looks good.',
    recProy: 'I recommend a projector', recProyT: 'With the lights down a projector looks good and, at large sizes, it is usually cheaper.',
    qDonde: 'Where will the screen be?', oIn: ['Indoors', 'A shop, a room, an office'], oOut: ['Outdoors', 'In the open air'], oEsc: ['Behind glass', 'A shop window'],
    qSol: 'Does it get direct sunlight?', oSolD: ['Yes, direct sun'], oSolI: ['Shade or some sun'], oSolN: ['I don’t know', 'Better to plan for direct sun'],
    qMar: 'Is it near the sea?', oMarSi: ['Yes, less than 1 km away'], oMarNo: ['No'],
    qUso: 'Will it stay up or is it for an event?', oFija: ['It stays fixed', 'Always in the same place'], oRental: ['We set it up and take it down', 'Events and rental'],
    qMed: 'How big is the space where it goes?', ayMed: 'Measure the space with a tape. If you are not sure, an approximate size is fine.', ancho: 'Width', alto: 'Height', fondo: 'Depth', tele: 'I don’t know the height: like a TV',
    qDist: 'How far away will people watch it from?', ayDist: 'The closer they are, the finer the light dots must be.',
    d1: ['Very close', 'Under 2 m'], d2: ['Like in a shop', '2 to 5 m'], d3: ['From afar', '5 to 10 m'], d4: ['Very far', 'Over 10 m'], metros: 'or type the metres', dNoSe: () => ['I don’t know', 'The largest pitch in stock'],
    qToca: 'Will people be able to touch it?', oTocaSi: ['Yes, at hand height'], oTocaNo: ['No, it is high up or protected'],
    qAlt: 'How high off the floor does it start?', a0: ['On the floor'], a80: ['At table height', '80 cm'], a200: ['High', '2 m'], cms: 'or type the centimetres',
    qPtipo: 'Where will you project?', pPared: ['On a wall or a screen', 'A room, an auditorium, an office'], pMap: ['On a building façade', 'At night'], pSala: ['On a whole room', 'To step inside the image'],
    qPtam: 'How big do you want the image?', ayPtam: 'Width and height of the lit area.', qSala: 'How big is the room?', paredes: 'On which walls?',
    frontal: 'Front', izquierda: 'Left', derecha: 'Right', trasera: 'Back', suelo: 'Floor',
    qLuz: 'How much light is there?', ayLuz: 'Room light makes the image look washed out.',
    l10: ['Almost dark', 'Cinema, immersive room'], l50: ['Low light', 'Auditorium, living room'], l140: ['Normal light', 'Office, meeting room'], l300: ['Bright light', 'Classroom, trade fair'],
    qPub: 'How far away are people watching?', ayPub: 'From the audience to the image, roughly.', noSe5: ['I don’t know', 'I’ll assume 5 m'],
    qMont: 'Where can the projector go?', mCol: ['Hanging from the ceiling'], mApo: ['On a table or the floor'], mAuto: ['I don’t mind', 'Wherever works best'],
    qTecho: 'How high is the ceiling?', noSe3: ['I don’t know', 'I’ll assume 3 m'],
    finT: 'Done!', finS: 'Your result is ready. Change anything in the steps on the left; fine-tuning is under MORE SETTINGS.',
    sDonde: 'Where', sUso: 'Use', sTam: 'Space size', sDist: 'Viewed from', sToca: 'Can be touched', sAlt: 'Height off the floor',
    vIn: 'Indoors', vOut: 'Outdoors', vEsc: 'Shop window', vSolD: 'direct sun', vSolI: 'shade', vMar: 'by the sea', vFija: 'Fixed', vRental: 'Events', vNormal: 'the usual', vSuelo: 'On the floor',
    vPared: 'Wall or screen', vMap: 'Façade', vSala: 'Whole room', sImg: 'Image', sSala: 'Room', sLuz: 'Light', sPub: 'Audience at', sMont: 'Projector', sTecho: 'Ceiling',
    vCol: 'Hanging', vApo: 'On a table', vAuto: 'Wherever works best',
    lLed: 'YOUR LED SCREEN', ajMenosW: (n) => n + ' cm narrower', ajMasW: (n) => n + ' cm wider', ajMenosH: (n) => n + ' cm shorter', ajMasH: (n) => n + ' cm taller', ajY: ' and ', ajFin: 'to use whole panels',
    semLedV: 'It fits what you asked for.',
    kCal: 'Quality', kCalS: (p, f) => 'Pitch ' + p + ' mm · ' + f, kCalF: (f) => 'Format ' + f, kNit: 'Sharp from', kNitS: (o) => 'Best: at ' + o + ' m', kElec: 'Power', kMed: 'Avg. power', kElecS: (n) => n + ' 16 A ' + (n === 1 ? 'line' : 'lines'),
    kPeso: 'Weight', kPesoS: (k) => 'Each panel: ' + k + ' kg', kCtrl: 'Control',
    lProy: 'YOUR PROJECTION', lSala: 'YOUR ROOM', proys: (n) => (n === 1 ? '1 projector' : n + ' projectors'),
    semV: 'It will look good with this light.', semA: (a) => 'It will look a bit washed out: ' + a + '.', semR: (a) => 'It will look very washed out: ' + a + '.', accLuz: 'it needs more lumens or controlled ambient light', accMas: 'make the image smaller or add a projector',
    pNoCabe: 'There is no good spot for the projector with these sizes: change the distance or check it in PRO.',
    kLum: 'Lumens', kLumS1: 'Projector brightness', kLumSn: 'Each', kOpt: (o) => o + ' lens', sCabe: 'Projector fits', vCabe: (a, b) => (a && b ? 'between ' + a + ' and ' + b + ' m' : a ? 'more than ' + a + ' m away' : 'less than ' + b + ' m away'), vCabeN: 'no distance limit', sQue: 'What', vSalaLed: 'Whole LED room', vVariasLed: 'Several LED screens', sPants: 'Screens', vPants: (n, a, b) => n + ' of ' + a + ' × ' + b + ' m', qLtipo: 'What are you setting up?',
    oLuna: ['One LED screen', 'A single one, any size you like'], oLvarias: ['Several LED screens', 'Up to 4, side by side'], oLsala: ['A whole LED room', 'The walls of the room, to step inside the image'],
    qPants: 'How many screens and what size?', ayPants: 'Up to 4, each with its own size. All use the same cabinet.', cuantas: 'How many', qDondeV: 'Where will the screens be?', qUsoV: 'Are they staying up or are they for an event?',
    lSalaLed: 'YOUR LED ROOM', lPantsLed: 'YOUR LED SCREENS', cabs: (n) => n + (+String(n).replace(/\D/g, '') === 1 ? ' cabinet' : ' cabinets'), kLienzo: (w, h) => w + ' × ' + h + ' px', kCabs: 'Cabinets', kCabsS: (a, b) => a + ' × ' + b + ' mm each', ajCab: (a, b) => 'you asked for ' + a + ' × ' + b + ' m: it adjusts to whole cabinets', vCabeE: (a) => 'at ' + a + ' m', vPubNS: 'not known', noSePub: ['I don’t know', 'The projector will go at the middle of what its lens allows'], sMarca: 'Brands', qMarca: 'Which brands do you want to calculate with?', ayMarca: 'The calculation uses the projectors of the brands that are on. One always stays on.',
    noVale: (n) => 'With ' + n + ' you cannot get what you are asking for.', queHago: 'WHAT CAN I DO', qConsejo: 'This projector cannot do it', ayConsejo: (n) => n + ' cannot give that image from that distance, or the image exceeds its maximum size.',
    cAlt: (n) => 'Use ' + n, cAltS: (d) => 'The closest one that can' + (d ? ' · ' + d : ''), cOos: 'Turn on out of specification', cOosS: 'An image larger than the manufacturer guarantees: edge focus, uniformity and brightness may be worse. Test it with the real image before installing.',
    cAuto: 'Let the calculation choose', cAutoS: 'The projector and lens that fit best', semOos: 'Out of specification: edge focus, uniformity and brightness may be worse.', semOosC: 'And with this light it will look dull.', quitar: 'REMOVE', qCabe: 'How far away can you install the projector?', ayCabe: 'From the image to the nearest and the farthest place where you can put it (if there is only one place, enter the same in both). That tells which lens works.', minimo: 'Minimum', maximo: 'Maximum', noSeCabe: ['I don’t know', 'Wherever works best'], sOpt: 'Lens', sPdist: 'Projector to wall', sPdistM: 'Projector to façade', vAutoC: 'automatic', qOpt: 'Which lens does the projector use?', ayOpt: 'This projector takes a separate lens. Each one gives this image from a different distance.', oAuto: ['Automatic', 'The best fit'], oOptD: (a, b) => (a === b ? 'at ' + a + ' m' : 'from ' + a + ' to ' + b + ' m'), qPdist: 'How far away is the projector?', ayPdistL: (o, a, b) => 'With the ' + o + ' lens, for this image it can be between ' + a + ' and ' + b + ' m away.', ayPdistA: 'Enter the distance you have and the lens that gives this image from there is chosen.', noSeAuto: ['I don’t know', 'Let the calculation choose'], lOpt: 'lens', kCon: 'Contrast', kConS: (lx) => 'With ' + lx + ' lx in the place',
    kDis: 'To the wall', kDisF: 'To the façade', kDisC: 'Ceiling mounted', kDisA: 'On a table', kBri: 'Brightness', kBriS: 'On the surfaces', kRes: 'Image', kResS: (w, h) => w + ' × ' + h + ' px native',
    vSinDist: 'Not given · I suggest the usual one',
    sPitch: 'Pitch', qPitch: 'Which pitch do you want?', ayPitch: 'The distance between the light dots, in millimetres. Without a pitch, the one that best fits the size is chosen.', noSePitch: ['I don’t know', 'The largest one in stock'],
    lReunion: ['Meeting room', 'Office, meetings'], lAula: ['Classroom', 'Lessons, training'], lEvento: ['Event hall', 'Conferences, presentations'], lSalon: ['Living room', 'Home lighting'], lTeatro: ['Home theatre', 'Almost dark'], luxMano: 'or type the lux', vMano: 'Custom',
    qAvisos: 'What needs checking', nAvisos: (n) => '+' + n + (n === 1 ? ' WARNING' : ' WARNINGS'), cUnaS: 'A single image, no overlap', cMulti: (n) => 'Use multi-projection · ' + n + ' projectors', cMultiS: 'Several images joined with blending on the same screen', cUnaSola: ['Back to one image', 'One screen, one projector'], cOosNo: ['Turn off out of specification', 'Back to what the manufacturer guarantees'], vVert: 'portrait', pantK: (k) => 'Screen ' + k,
    lSinProc: 'No processor covers this project with these options: change the backup, the connection or the scaler in PRO.', lSinMedia: 'No media server covers this project with this brand and these options.', lCerca: (a, b) => 'There is no ' + a + ' pitch: the nearest one is used, ' + b + ' mm.', lSinRes: (r) => 'No pitch reaches ' + r + ' at this size: the finest one is used.',
    pers: '1.75 m person', proy: 'Projector'
  },
  ca: {
    sw: 'Et faig unes preguntes senzilles i et dic què necessites', ayu: 'AJUDA’M A TRIAR', bDatos: 'DADES', bSim: 'SIMULACIÓ', bRes: 'RESULTAT', bPdf: 'PDF',
    rCabs: 'cabinets', rVis: (a, b) => 'Visionat: mín. ' + a + ' · òpt. ' + b,     pides: 'EL QUE DEMANES', necesitas: 'EL QUE NECESSITES', nCabs: 'Cabinets', nProc: 'Processador LED', nMedia: 'Mediaserver', nRed: 'Cablejat de dades', nRedV: (a) => a + ' línies Ethernet + ' + a + ' de backup', nLuz: 'Electricitat', nLuzV: (k, n) => k + ' kW · ' + n + ' línies de 16 A', sim: 'SIMULACIÓ A ESCALA', arrAmbos: 'ARROSSEGA EL PROJECTOR O LA PERSONA', arrProy: 'ARROSSEGA EL PROJECTOR', arrPub: 'ARROSSEGA LA PERSONA', arrProyA: 'Distància del projector a la imatge', arrPubA: 'Distància des d’on mira la gent', res: 'RESULTAT', cambiar: 'Canvia', repetir: 'TORNA A FER LES PREGUNTES',
    pdf: 'VEURE PDF', compartir: 'COMPARTEIX', enPro: 'VEURE EL RESULTAT', copiado: 'Resum copiat: enganxa’l on vulguis.', copiadoEnlace: 'Resum i enllaç copiats: qui l’obri veurà aquest mateix càlcul.', noCopia: 'No s’ha pogut copiar.',
    calculando: 'Calculant…', cargando: 'Carregant el catàleg…', sinCat: 'No s’ha pogut llegir el catàleg. Revisa la connexió.', reintentar: 'TORNA-HO A PROVAR', vacio: 'No hi ha pantalles per a aquestes dades: canvia on va o la mida.',
    sinMotor: 'No s’ha pogut carregar el càlcul. Torna a carregar la pàgina.', recargar: 'TORNA A CARREGAR',
    ajPro: (n) => (n === 1 ? '1 ajust de PRO actiu' : n + ' ajustos de PRO actius'), ajProT: 'Hi ha ajustos fets en PRO que aquesta vista no mostra: per això el resultat no és l’automàtic.', restablecer: 'RESTABLEIX',
    soloLed: 'Una sola pantalla LED es calcula a la seva pròpia pàgina.', soloVarias: 'Diverses pantalles de projecció per separat només es calculen en PRO.', verPro: 'VEURE EN PRO', unaLed: 'UNA PANTALLA LED', unProy: 'UNA PROJECCIÓ', salaEntera: 'UNA SALA SENCERA',
    paso: (a, b) => 'Pas ' + a + ' de ' + b, fases: ['On', 'Mida', 'Ajustos'], atras: '← ENRERE', saltar: 'SALTA', sig: 'SEGÜENT →', listo: 'FET', ver: 'VEURE EL MEU RESULTAT', seguir: 'CONTINUA →', cerrar: 'Tanca',
    hola: 'Hola. Et faig unes preguntes molt senzilles i et dic què necessites.', q0: 'Què vols posar?',
    o0led: ['Una pantalla LED', 'Feta de peces de llum: es veu bé amb llum i al carrer'], o0proy: ['Un projector', 'Il·lumina una paret, una pantalla o una sala sencera'], o0no: ['No ho sé, ajuda’m', 'Et faig dues preguntes i t’ho dic'],
    qCalle: 'Va al carrer o hi toca el sol?', qOscuro: 'Pots abaixar els llums del lloc?', si: 'Sí', no: 'No',
    recLed: 'Et recomano una pantalla LED', recLedCalle: 'Amb sol o al carrer, un projector no es veuria: el LED fa molta més llum.', recLedLuz: 'Si no pots abaixar la llum, el LED es continua veient bé.',
    recProy: 'Et recomano un projector', recProyT: 'Amb la llum baixa, un projector es veu bé i, en mides grans, sol sortir més barat.',
    qDonde: 'On serà la pantalla?', oIn: ['Dins d’un local', 'Una botiga, una sala, una oficina'], oOut: ['Al carrer', 'A l’aire lliure'], oEsc: ['Darrere d’un vidre', 'Un aparador'],
    qSol: 'Hi toca el sol de ple?', oSolD: ['Sí, sol directe'], oSolI: ['Ombra o sol a estones'], oSolN: ['No ho sé', 'Millor comptar amb sol directe'],
    qMar: 'És a prop del mar?', oMarSi: ['Sí, a menys d’1 km'], oMarNo: ['No'],
    qUso: 'Es queda posada o és per a un esdeveniment?', oFija: ['Es queda fixa', 'Sempre al mateix lloc'], oRental: ['La muntem i desmuntem', 'Esdeveniments i lloguer'],
    qMed: 'Quant fa el lloc on va?', ayMed: 'Mesura el lloc amb un metre. Si no ho saps exacte, posa una mida aproximada.', ancho: 'Amplada', alto: 'Alçada', fondo: 'Fondària', tele: 'No sé l’alçada: com una tele',
    qDist: 'Des de quina distància la mirarà la gent?', ayDist: 'Com més a prop, més fins han de ser els punts de llum.',
    d1: ['Molt a prop', 'Menys de 2 m'], d2: ['Com en una botiga', 'De 2 a 5 m'], d3: ['Des de lluny', 'De 5 a 10 m'], d4: ['Molt lluny', 'Més de 10 m'], metros: 'o escriu els metres', dNoSe: () => ['No ho sé', 'El pitch més gran que hi hagi en estoc'],
    qToca: 'La gent la podrà tocar?', oTocaSi: ['Sí, a l’alçada de la mà'], oTocaNo: ['No, és alta o protegida'],
    qAlt: 'A quina alçada de terra comença?', a0: ['A terra'], a80: ['A l’alçada d’una taula', '80 cm'], a200: ['Alta', '2 m'], cms: 'o escriu els centímetres',
    qPtipo: 'On projectaràs?', pPared: ['En una paret o una pantalla', 'Una sala, un auditori, una oficina'], pMap: ['A la façana d’un edifici', 'De nit'], pSala: ['En tota una sala', 'Per ficar-se dins de la imatge'],
    qPtam: 'De quina mida vols la imatge?', ayPtam: 'Amplada i alçada del que s’il·lumina.', qSala: 'Quant fa la sala?', paredes: 'A quines parets?',
    frontal: 'Frontal', izquierda: 'Esquerra', derecha: 'Dreta', trasera: 'Posterior', suelo: 'Terra',
    qLuz: 'Quanta llum hi ha al lloc?', ayLuz: 'La llum del lloc fa que la imatge es vegi més rentada.',
    l10: ['Gairebé a les fosques', 'Cinema, sala immersiva'], l50: ['Llum baixa', 'Auditori, saló'], l140: ['Llum normal', 'Oficina, sala de reunions'], l300: ['Molta llum', 'Aula, fira'],
    qPub: 'A quina distància mira la gent?', ayPub: 'De la gent a la imatge, més o menys.', noSe5: ['No ho sé', 'Compto 5 m'],
    qMont: 'On pot anar el projector?', mCol: ['Penjat del sostre'], mApo: ['Sobre una taula o a terra'], mAuto: ['M’és igual', 'On vagi millor'],
    qTecho: 'Quina alçada té el sostre?', noSe3: ['No ho sé', 'Compto 3 m'],
    finT: 'Fet!', finS: 'Ja tens el resultat. Canvia el que vulguis als passos de l’esquerra; els ajustos fins són a MÉS AJUSTOS.',
    sDonde: 'On', sUso: 'Ús', sTam: 'Mida del lloc', sDist: 'Es mira des de', sToca: 'Es pot tocar', sAlt: 'Alçada de terra',
    vIn: 'Dins', vOut: 'Al carrer', vEsc: 'Aparador', vSolD: 'sol directe', vSolI: 'ombra', vMar: 'a prop del mar', vFija: 'Fixa', vRental: 'Esdeveniments', vNormal: 'el normal', vSuelo: 'A terra',
    vPared: 'Paret o pantalla', vMap: 'Façana', vSala: 'Sala sencera', sImg: 'Imatge', sSala: 'Sala', sLuz: 'Llum', sPub: 'La gent mira des de', sMont: 'Projector', sTecho: 'Sostre',
    vCol: 'Penjat', vApo: 'Recolzat', vAuto: 'On vagi millor',
    lLed: 'LA TEVA PANTALLA LED', ajMenosW: (n) => n + ' cm menys d’amplada', ajMasW: (n) => n + ' cm més d’amplada', ajMenosH: (n) => n + ' cm menys d’alçada', ajMasH: (n) => n + ' cm més d’alçada', ajY: ' i ', ajFin: 'per fer servir peces senceres',
    semLedV: 'Encaixa amb el que has demanat.',
    kCal: 'Qualitat', kCalS: (p, f) => 'Pitch ' + p + ' mm · ' + f, kCalF: (f) => 'Format ' + f, kNit: 'Nítida des de', kNitS: (o) => 'L’ideal: a ' + o + ' m', kElec: 'Electricitat', kMed: 'Consum mitjà', kElecS: (n) => n + (n === 1 ? ' línia' : ' línies') + ' de 16 A',
    kPeso: 'Pes', kPesoS: (k) => 'Cada peça: ' + k + ' kg', kCtrl: 'Control',
    lProy: 'LA TEVA PROJECCIÓ', lSala: 'LA TEVA SALA', proys: (n) => (n === 1 ? '1 projector' : n + ' projectors'),
    semV: 'Es veurà bé amb aquesta llum.', semA: (a) => 'Es veurà una mica rentada: ' + a + '.', semR: (a) => 'Es veurà molt rentada: ' + a + '.', accLuz: 'calen més lúmens o controlar la llum ambient', accMas: 'fes la imatge més petita o afegeix un projector',
    pNoCabe: 'No hi ha un bon lloc per al projector amb aquestes mides: canvia la distància o mira-ho en PRO.',
    kLum: 'Lúmens', kLumS1: 'Brillantor del projector', kLumSn: 'Cada un', kOpt: (o) => 'Òptica ' + o, sCabe: 'El projector hi cap', vCabe: (a, b) => (a && b ? 'entre ' + a + ' i ' + b + ' m' : a ? 'a més de ' + a + ' m' : 'a menys de ' + b + ' m'), vCabeN: 'sense límit de distància', sQue: 'Què', vSalaLed: 'Sala LED sencera', vVariasLed: 'Diverses pantalles LED', sPants: 'Pantalles', vPants: (n, a, b) => n + ' de ' + a + ' × ' + b + ' m', qLtipo: 'Què vols muntar?',
    oLuna: ['Una pantalla LED', 'Una de sola, de la mida que vulguis'], oLvarias: ['Diverses pantalles LED', 'Fins a 4, una al costat de l’altra'], oLsala: ['Una sala LED sencera', 'Les parets de la sala, per ficar-se dins de la imatge'],
    qPants: 'Quantes pantalles i de quina mida?', ayPants: 'Fins a 4, cadascuna amb la seva mida. Totes porten el mateix cabinet.', cuantas: 'Quantes', qDondeV: 'On estaran les pantalles?', qUsoV: 'Es queden posades o són per a un esdeveniment?',
    lSalaLed: 'LA TEVA SALA LED', lPantsLed: 'LES TEVES PANTALLES LED', cabs: (n) => n + (+String(n).replace(/\D/g, '') === 1 ? ' cabinet' : ' cabinets'), kLienzo: (w, h) => w + ' × ' + h + ' px', kCabs: 'Cabinets', kCabsS: (a, b) => 'De ' + a + ' × ' + b + ' mm', ajCab: (a, b) => 'demanaves ' + a + ' × ' + b + ' m: s’ajusta a cabinets sencers', vCabeE: (a) => 'a ' + a + ' m', vPubNS: 'no se sap', noSePub: ['No ho sé', 'El projector anirà al centre del que permet la seva òptica'], sMarca: 'Marques', qMarca: 'Amb quines marques vols calcular?', ayMarca: 'Es calcula amb els projectors de les marques enceses. Sempre en queda una.',
    noVale: (n) => 'Amb ' + n + ' no es pot aconseguir el que demanes.', queHago: 'QUÈ PUC FER', qConsejo: 'Amb aquest projector no es pot', ayConsejo: (n) => n + ' no dona aquesta imatge des d’aquesta distància, o la imatge passa de la seva mida màxima.',
    cAlt: (n) => 'Fer servir ' + n, cAltS: (d) => 'El més semblant que sí que pot' + (d ? ' · ' + d : ''), cOos: 'Activar fora d’especificació', cOosS: 'Imatge més gran que la que garanteix el fabricant: l’enfocament a les vores, la uniformitat i la brillantor poden ser pitjors. Prova-ho amb la imatge real abans d’instal·lar.',
    cAuto: 'Que triï el càlcul', cAutoS: 'El projector i l’òptica que encaixen millor', semOos: 'Fora d’especificació: l’enfocament a les vores, la uniformitat i la brillantor poden ser pitjors.', semOosC: 'I amb aquesta llum es veurà apagat.', quitar: 'TREURE', qCabe: 'A quina distància pots instal·lar el projector?', ayCabe: 'De la imatge al lloc més proper i al més llunyà on el pots posar (si només hi ha un lloc, posa el mateix als dos). Amb això se sap quina òptica val.', minimo: 'Mínim', maximo: 'Màxim', noSeCabe: ['No ho sé', 'On vagi millor'], sOpt: 'Òptica', sPdist: 'Projector a la paret', sPdistM: 'Projector a la façana', vAutoC: 'automàtica', qOpt: 'Quina òptica porta el projector?', ayOpt: 'Aquest projector porta l’òptica a part. Cadascuna dona aquesta imatge des d’una distància diferent.', oAuto: ['Automàtica', 'La que encaixa millor'], oOptD: (a, b) => (a === b ? 'a ' + a + ' m' : 'de ' + a + ' a ' + b + ' m'), qPdist: 'A quina distància va el projector?', ayPdistL: (o, a, b) => 'Amb l’òptica ' + o + ', per a aquesta imatge pot estar entre ' + a + ' i ' + b + ' m.', ayPdistA: 'Posa la distància que tinguis i es tria l’òptica que dona aquesta imatge des d’allà.', noSeAuto: ['No ho sé', 'Que la triï el càlcul'], lOpt: 'òptica', kCon: 'Contrast', kConS: (lx) => 'Amb ' + lx + ' lx al lloc',
    kDis: 'A la paret', kDisF: 'A la façana', kDisC: 'Penjat del sostre', kDisA: 'Recolzat en una taula', kBri: 'Brillantor', kBriS: 'A les superfícies', kRes: 'Imatge', kResS: (w, h) => w + ' × ' + h + ' px natius',
    vSinDist: 'Sense dir · et proposo el més habitual',
    sPitch: 'Pitch', qPitch: 'Quin pitch vols?', ayPitch: 'La distància entre punts de llum, en mil·límetres. Sense pitch, es tria el que millor encaixa amb la mida.', noSePitch: ['No ho sé', 'El més gran que hi hagi en estoc'],
    lReunion: ['Sala de reunions', 'Oficina, reunions'], lAula: ['Aula', 'Classe, formació'], lEvento: ['Sala d’esdeveniments', 'Congressos, presentacions'], lSalon: ['Saló de casa', 'Llum de casa'], lTeatro: ['Cinema a casa', 'Gairebé a les fosques'], luxMano: 'o escriu els lux', vMano: 'A mà',
    qAvisos: 'El que cal mirar', nAvisos: (n) => '+' + n + (n === 1 ? ' AVÍS' : ' AVISOS'), cUnaS: 'Una sola imatge, sense solapaments', cMulti: (n) => 'Fer servir multiprojecció · ' + n + ' projectors', cMultiS: 'Diverses imatges unides amb blending sobre la mateixa pantalla', cUnaSola: ['Tornar a una imatge', 'Una pantalla, un projector'], cOosNo: ['Treure fora d’especificació', 'Tornar al que garanteix el fabricant'], vVert: 'en vertical', pantK: (k) => 'Pantalla ' + k,
    lSinProc: 'Sense processador que cobreixi aquest projecte amb aquestes opcions: canvia el backup, la connexió o l’escalador en PRO.', lSinMedia: 'Cap mediaserver cobreix aquest projecte amb aquesta marca i aquestes opcions.', lCerca: (a, b) => 'No hi ha pitch ' + a + ': es fa servir el més proper, ' + b + ' mm.', lSinRes: (r) => 'Cap pitch arriba a ' + r + ' amb aquesta mida: es fa servir el més fi.',
    pers: 'Persona d’1,75 m', proy: 'Projector'
  }
};
const LG = () => { const l = String(document.documentElement.lang || 'es').slice(0, 2).toLowerCase(); return T[l] ? l : 'es'; };
const t = (k) => T[LG()][k];
const fmt = (n, d = 0, m) => { const v = Number(n); if (!isFinite(v)) return '—'; return v.toLocaleString(LG() === 'en' ? 'en-GB' : LG() === 'ca' ? 'ca-ES' : 'es-ES', { minimumFractionDigits: m == null ? d : m, maximumFractionDigits: d, useGrouping: Math.abs(v) >= 10000 }); };
const fm = (n) => fmt(n, 2, 0);   /* medidas: hasta dos decimales, sin ceros de sobra */

/* ---------- iconos (trazo, 24 × 24) ---------- */
const P = {
  led: '<rect x="3" y="4" width="18" height="13" rx="1"/><path d="M7.5 4v13M12 4v13M16.5 4v13M3 8.3h18M3 12.6h18M9 21h6M12 17v4"/>',
  proy: '<rect x="2" y="8" width="13" height="9" rx="2"/><circle cx="8.5" cy="12.5" r="2.5"/><path d="M15 10.5l7-3.5v11l-7-3.5"/>',
  duda: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.7.3-1 .9-1 1.6v.6M12 17h.01"/>',
  casa: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  calle: '<circle cx="17.5" cy="6" r="2.6"/><path d="M7 21v-6"/><path d="M7 15c-2.8 0-4-1.9-4-4 0-3 2-6 4-6s4 3 4 6c0 2.1-1.2 4-4 4z"/><path d="M2 21h20"/>',
  escaparate: '<path d="M3 21V9h18v12"/><path d="M2 9l2-5h16l2 5"/><rect x="6" y="12" width="12" height="6"/>',
  sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  sombra: '<path d="M7 19h10a4 4 0 0 0 0-8 5 5 0 0 0-9.6 1.5A3.3 3.3 0 0 0 7 19z"/><path d="M15 3.5v1.3M19.6 5.4l-.9.9"/>',
  mar: '<path d="M2 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 13c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
  nada: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
  pin: '<path d="M12 21v-7"/><path d="M8 3h8l-1 5 3 3H6l3-3z"/>',
  camion: '<rect x="1.5" y="6" width="12.5" height="10.5" rx="1"/><path d="M14 9.5h4l3.5 3.5v3.5H14"/><circle cx="6" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>',
  tele: '<rect x="2" y="5" width="20" height="12" rx="1"/><path d="M8 21h8M12 17v4"/>',
  mano: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4.2-2.6 8-6.4 8-2.5 0-4-1.4-5.4-3.8L3.7 13.6a1.5 1.5 0 0 1 2.6-1.5L8 14"/>',
  escudo: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  pared: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M2 21h20M7 16v5M17 16v5"/>',
  edificio: '<path d="M4 21V6l8-3 8 3v15"/><path d="M9.5 21v-5h5v5M8 8.5h2M14 8.5h2M8 12.5h2M14 12.5h2"/><path d="M2 21h20"/>',
  cubo: '<path d="M3 7.5l9-4.5 9 4.5v9l-9 4.5-9-4.5z"/><path d="M3 7.5l9 4.5 9-4.5M12 12v9"/>',
  luna: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  media: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>',
  bombilla: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
  techo: '<path d="M3 3h18M12 3v4"/><rect x="6.5" y="7" width="11" height="6.5" rx="1.5"/><circle cx="12" cy="10.2" r="1.6"/><path d="M8 20l4-4 4 4"/>',
  mesa: '<rect x="6.5" y="5" width="11" height="6.5" rx="1.5"/><circle cx="12" cy="8.2" r="1.6"/><path d="M3 14h18M5 14v7M19 14v7"/>',
  chispa: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  lapiz: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  pdf: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
  compartir: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.9l7.6-3.8M8.2 13.1l7.6 3.8"/>',
  pro: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  varita: '<path d="M4 20L15 9"/><path d="M15 3.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/><path d="M19.5 10.5l.6 1.3 1.4.7-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.7z"/>',
  regla: '<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
  fabrica: '<path fill="currentColor" stroke="none" d="M2,22V9.98L9,7V9l5-2v3h8V22H2Zm2-2H20V12H12V9.95l-5,2V10L4,11.34V20Zm7-2h2V14H11v4ZM7,18H9V14H7v4Zm8,0h2V14H15v4Zm7-8H17l1-8h3l1,8ZM4,20H7h5h8H4Z"/>',   /* v10.59 · las marcas llevan la fábrica, no el proyector */
  ojo: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  altura: '<path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4"/>',
  persona: '<circle cx="12" cy="6" r="3"/><path d="M6 21v-5a6 6 0 0 1 12 0v5"/>',
  sim: '<path fill="currentColor" stroke="none" d="M8,17V16.43q0-1.1 1.1-1.76T12,14t2.9,0.66T16,16.43V17H8Zm2.59-4.59Q10,11.87 10,11q0-0.83 0.59-1.41T12,9t1.41,0.59T14,11t-0.59,1.41T12,13t-1.41-0.59ZM3,9.2v7.65q0.35,0.32 0.85,0.56T5,17.77V9.85Q4.45,9.73 3.94,9.56T3,9.2ZM21,9.17q-0.42,0.2-0.92,0.36T19,9.82v7.95q0.65-0.13 1.15-0.36T21,16.85V9.17ZM7,20.15Q4.13,19.8 2.56,18.98T1,17V7Q1,5.57 3.84,4.8T12,4.02T20.16,4.8T23,7V17q0,1.15-1.56,1.98T17,20.15v-12q1.28-0.2 2.26-0.49q0.99-0.29 1.41-0.56Q19.6,6.68 17,6.34T12,6T7,6.34Q4.4,6.68 3.33,7.1Q3.75,7.4 4.74,7.68T7,8.15v12ZM3,9.2v8.57q0-0.13 0-0.36t0-0.56V9.2ZM21,9.17v7.68q0,0.32 0,0.56t0,0.36V9.17Z"/>',   /* v10.55 · el icono de simulación, relleno */
  res: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  lista: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.3"/><circle cx="4.5" cy="12" r="1.3"/><circle cx="4.5" cy="18" r="1.3"/>',
  calidad: '<rect x="2.5" y="4" width="19" height="13" rx="1.5"/><path d="M7 10.5h2.4M7 8v5M12 8v5h2a2.5 2.5 0 0 0 0-5z"/><path d="M9 21h6M12 17v4"/>',
  rayo: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  peso: '<path d="M6.5 8h11l2.5 13H4z"/><circle cx="12" cy="5.2" r="2.2"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/><rect x="9.5" y="9.5" width="5" height="5"/>',
  contraste: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
  dist: '<path d="M2 12h20M5 8l-3 4 3 4M19 8l3 4-3 4"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  alerta: '<path d="M12 3.5 2.5 20h19L12 3.5z"/><path d="M12 10v4.5"/><path d="M12 17.4v.2"/>',
  ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  red: '<rect x="4" y="9" width="16" height="10" rx="1"/><path d="M8 9V6h8v3M9 13v2M12 13v2M15 13v2"/>'
};
const ic = (k, c) => `<svg class="ss-ic${c ? ' ' + c : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k] || ''}</svg>`;

/* ---------- motor: la portada (LED) o la consola (proyección) ---------- */
const B = () => window.__blocks, C = () => window.__consola;
const listo = () => (PAG === 'portada' ? !!B() : !!C());
const ED = () => (PAG === 'portada' ? B().E : C().E);
let tRe = 0;
const recalc = () => { if (PAG === 'portada') B().todo(); else { clearTimeout(tRe); tRe = setTimeout(() => C().actualizar(), 0); } };
/* v12.6 · distancias mínima y óptima con las reglas de los parámetros, como la portada */
const kMin = () => BR['led.distancia.metrosPorMmPitch'] || 1, kOpt = () => kMin() * (BR['led.distancia.optimaFactor'] || 3);
/* v12.7 · consumo medio = % del máximo (parámetros led.consumo.medio, 33 por defecto) */
const kwMed = (kw) => kw * (BR['led.consumo.medio'] || 33) / 100;
const distDef = () => (ED().tipo === 'OUTDOOR' ? BR['led.distancia.exterior'] : BR['led.distancia.interior']);   /* v11.49 · parámetros */
/* en la consola, qué se puede enseñar en SIMPLE: una proyección (pared o fachada) o una sala entera de proyección */
/* v10.55 · también varias pantallas LED iguales y la sala LED entera (una sola pantalla LED se calcula en la portada) */
const modoCons = () => { const E = C().E; if (E.tecnologia === 'led') return E.cantidad === 'varias' ? (E.esp.tipo === 'sala' ? 'salaLed' : 'variasLed') : 'led'; if (E.cantidad === 'varias') return E.esp.tipo === 'sala' ? 'sala' : 'varias'; return E.proy.tipo === 'mapping' ? 'mapping' : 'pared'; };
const esLedC = () => PAG === 'consola' && /Led$/.test(modoCons());
/* v10.63 · los escalones de luz (los mismos que PRO): [clave, lux, texto, icono] */
const LUCES = [['reunion', 140, 'lReunion', 'bombilla'], ['aula', 210, 'lAula', 'sol'], ['evento', 140, 'lEvento', 'media'], ['salon', 70, 'lSalon', 'casa'], ['teatro', 14, 'lTeatro', 'luna']];
const luzDe = (E) => LUCES.find((x) => x[0] === E.proy.luzUso && x[1] === Number(E.proy.lux));
/* v10.63 · medidas de cada pantalla LED (hasta 4) */
const tamsDe = (q) => { const n = Math.max(1, Math.min(4, q.n | 0)), g = Array.isArray(q.tams) ? q.tams : []; return Array.from({ length: n }, (_, i) => { const x = g[i] || []; return [+x[0] > 0 ? +x[0] : q.ancho, +x[1] > 0 ? +x[1] : q.alto]; }); };
const tamsTxt = (L) => (L.every((x) => Math.abs(x[0] - L[0][0]) < .005 && Math.abs(x[1] - L[0][1]) < .005) ? null : L.map((x) => fm(x[0]) + ' × ' + fm(x[1])).join(' + ') + ' m');
const PAREDES = ['frontal', 'izquierda', 'derecha', 'trasera', 'suelo'];

/* ajustes que solo se tocan en PRO: si alguno no es el de fábrica, el resultado no es el automático */
const AJ_LED = ['backup', 'escalador', 'conexion', 'marca', 'cosido', 'transp', 'nitsMin', 'resMin', 'giro', 'crm', 'ajuste', 'procSel', 'mediaSel', 'dante', 'entradas', 'tipoEntrada', 'resEntrada'];
const AJ_PROY_T = ['cuerpo', 'optica', 'idSuelo', 'solape', 'ganancia', 'orient', 'altura', 'oos'];
/* v10.53 · la óptica y la distancia del proyector se eligen también en SIMPLE: no cuentan como ajuste de PRO */
const AJ_PROY = ['idSuelo', 'solape', 'ganancia', 'orient', 'altura'];
const proyC = () => { const c = C().c; return c && c.proyector && c.filas && c.filas.length ? c : null; };
const paredF = () => { const c = proyC(); return c ? (c.filas.find((x) => x.s.tipo !== 'suelo') || c.filas[0]) : null; };
const lentes = () => { const c = proyC(); return c ? PROYECTORES.filter((q) => q.modelo === c.proyector.modelo && q.optica) : []; };
const trTxt = (q) => (q.trMax - q.trMin > .005 ? fmt(q.trMin, 2) + '–' + fmt(q.trMax, 2) : fmt(q.trMin, 2)) + ':1';
/* ancho nativo de la imagen de cada proyector con la óptica de ahora: con él, la distancia que da cada óptica es su relación × ese ancho */
const anchoNat = () => { const c = proyC(), f = paredF(); return c && f && f.p && f.p.tMin > 0 && c.proyector.trMin > 0 ? f.p.tMin / c.proyector.trMin : 0; };
const AJ_ELEC = ['proyEq', 'sel', 'selMedia', 'selBlend', 'marca', 'dante'];
const AJ_LEDC = ['crm', 'ajuste', 'transp', 'gold', 'protegido', 'sol', 'nitsMin'];   /* el LED de la consola: lo que solo se toca en PRO */
/* ---------- la raíz del asistente ----------
   La portada lo pone detrás de #rejilla, dentro de la plantilla de PRO (su fila del medio). La consola, detrás de #app (en el cuerpo escalado
   a 1920 de ancho en escritorio); el asistente y los avisos van fuera de esa escala, en <html>, como las ventanas de la consola. */
let raiz = null, W = null, tPinta = 0, FALLO = false;
function raizNueva() {
  if (raiz) return raiz;
  raiz = document.createElement('div'); raiz.id = 'ss-raiz'; raiz.className = 'ss ss-raiz'; raiz.setAttribute('data-crudo', ''); raiz.innerHTML = '<div id="ss-asis"></div>';
  (PAG === 'consola' ? document.documentElement : document.body).appendChild(raiz);
  raiz.addEventListener('click', clic); raiz.addEventListener('keydown', tecla); raiz.addEventListener('input', entrada);
  return raiz;
}
const sw = () => `<button type="button" class="ss-ayu" data-ss-ayu title="${esc(t('sw'))}" aria-label="${esc(t('ayu'))}">${ic('varita')}<span>${esc(t('ayu'))}</span></button>`;
const cab = (k, txt, extra) => `<h2 class="ss-tit" data-crudo>${ic(k)}<span class="ss-fit">${esc(txt)}</span>${extra || ''}</h2>`;
const espera = () => (FALLO ? `<p class="ss-msg" data-crudo>${esc(t('sinMotor'))}</p><button type="button" class="ss-mini ss-grande" data-ss="recarga">${esc(t('recargar'))}</button>` : `<p class="ss-espera" data-crudo>${esc(t('calculando'))}</p>`);

/* LO QUE PIDES: una línea por dato, y cada una abre solo su pregunta */
let TXT = '';
const nb = (x) => String(x).replace(/(\d) × (\d)/g, '$1 × $2').replace(/(\d) (m|cm|kg|kW|lx|nits|lm|A)\b/g, '$1 $2');
const cifra = (k, v, u, sub, icono, color, extra, sub2) => `<div class="ss-cifra" style="--c:${color}" data-crudo><span class="ss-ci">${ic(icono)}</span><div class="ss-cd"><small class="ss-fit">${esc(k)}</small><b class="ss-fit">${esc(v)}${u ? `<i>${esc(u)}</i>` : ''}${extra || ''}</b>${sub ? `<span class="ss-fit">${esc(sub)}</span>` : ''}${sub2 ? `<span class="ss-fit">${esc(sub2)}</span>` : ''}</div></div>`;
const botones = () => `<div class="ss-acc" data-crudo><button type="button" class="ss-bt2" data-ss="pdf">${ic('pdf')}<span class="ss-fit">${esc(t('pdf'))}</span></button><button type="button" class="ss-bt2" data-ss="compartir">${ic('compartir')}<span class="ss-fit">${esc(t('compartir'))}</span></button><button type="button" class="ss-bt2 ss-pro" data-ss="pro">${ic('pro')}<span class="ss-fit">${esc(t('enPro'))}</span></button></div>`;
/* la línea resumen: en una sola línea en escritorio (se encoge entera si no cabe); apilada, en dos (cada una se encoge por su lado) */
const linea = (l1, l2) => `<p class="ss-linea ss-fit" data-crudo><span class="ss-l1 ss-fit">${l1}</span><span class="ss-l2 ss-fit"><i class="ss-lsep"> · </i>${l2}</span></p>`;
const cabRes = (conBot) => `<header class="ss-res-cab">${cab('res', t('res'))}${conBot ? botones() : ''}</header>`;
/* v10.63 · UN SOLO VEREDICTO: el semáforo enseña el aviso más grave del cálculo (el mismo que PRO pone arriba de RESULTADOS) y, si hay más,
   un botón que abre la lista entera con lo que se puede hacer para corregirlos */
let AV = [];
const semHtml = (nivel, txt, bt, small, crudo) => `<p class="ss-sem ss-sem-${nivel}"${crudo === false ? '' : ' data-crudo'}><i></i><span class="ss-fit">${esc(txt)}${small ? ` <small data-crudo>${esc(nb(small))}</small>` : ''}</span>${bt || ''}</p>`;
const btAvisos = (n, que) => (que ? `<button type="button" class="ss-mini" data-ss-q="pconsejo">${esc(t('queHago'))}</button>` : n > 1 ? `<button type="button" class="ss-mini" data-ss-q="pconsejo">${esc(t('nAvisos')(n - 1))}</button>` : '');
function resLed() {
  const R = B().R, E = B().E;
  if (!R) return cabRes(false) + (B().estado() === 'error' ? `<p class="ss-msg" data-crudo>${esc(t('sinCat'))}</p><button type="button" class="ss-mini ss-grande" data-ss="reintenta">${esc(t('reintentar'))}</button>` : `<p class="ss-espera" data-crudo>${esc(B().estado() === 'cargando' ? t('cargando') : t('calculando'))}</p>`);
  if (R.vacio || !R.r) return cabRes(false) + `<p class="ss-msg" data-crudo>${esc(t('vacio'))}</p>`;
  const r = R.r, m = R.m, dw = Math.round((E.w - r.ancho) * 100), dh = Math.round((E.h - r.alto) * 100), aj = [];
  if (dw > 0) aj.push(t('ajMenosW')(dw)); else if (dw < 0) aj.push(t('ajMasW')(-dw));
  if (dh > 0) aj.push(t('ajMenosH')(dh)); else if (dh < 0) aj.push(t('ajMasH')(-dh));
  const st = window.SC_FICHA && window.SC_FICHA.stockIc ? window.SC_FICHA.stockIc(B().enStock(m), null) : '';
  const l1 = esc(t('lLed')) + ' <b>' + esc(m.crm) + '</b>' + st, l2 = esc(nb(`${fmt(r.ancho * 100)} × ${fmt(r.alto * 100)} cm · ${fmt(R.diag / .0254)}″ · ${r.cols}×${r.rows} = ${r.cab} cabinet${r.cab === 1 ? '' : 's'} · ${r.resW}×${r.resH} px`));
  AV = [];
  if (R.relajado) AV.push({ n: 'A', txt: R.relajado, crudo: false });
  if (R.alt) AV.push({ n: 'A', txt: R.alt, crudo: false });   /* v10.69 · alternativa de alquiler disponible */
  /* v10.88 · el aviso de lote es dato interno: fuera de los avisos públicos (sale en pantalla y en el PDF); el admin lo ve en PRO, bloque CABINET */
  if (R.origen === 'cercano') AV.push({ n: 'A', txt: t('lCerca')(fm(E.pitch), fm(R.pitch)) });
  if (R.origen === 'sinres') AV.push({ n: 'A', txt: t('lSinRes')(E.resMin) });
  if (!R.proc) AV.push({ n: 'A', txt: t('lSinProc') });
  if (E.marca !== 'ninguno' && !R.media) AV.push({ n: 'A', txt: t('lSinMedia') });
  const sem = AV.length ? 'A' : 'V', semTxt = AV.length ? AV[0].txt : t('semLedV'), ajTxt = aj.length ? '(' + aj.join(t('ajY')) + ', ' + t('ajFin') + ')' : '';
  const lin = R.nLin || Math.max(1, Math.ceil((r.amp || 0) / (BR['led.linea.amperios'] || 16))), nivel = R.nivel && R.nivel[0] ? (R.nivel[0] === 'FHD' ? 'FULL HD' : R.nivel[0]) : '', pt = fm(R.pitch);
  /* calidad: el nivel de imagen (HD, FULL HD, 4K, 8K) o, por debajo de HD, el pitch; sin repetir el formato */
  const C5 = [cifra(t('kCal'), nivel || 'P' + pt, '', nivel ? t('kCalS')(pt, R.formato || '') : t('kCalF')(R.formato || ''), 'calidad', 'var(--ss-azul)'),
    cifra(t('kNit'), fm(R.pitch * kMin()), 'm', t('kNitS')(fm(R.pitch * kOpt())), 'ojo', 'var(--ss-acento)')];
  if (r.kw > 0) C5.push(cifra(t('kElec'), fmt(r.kw, 2), 'kW', R.ampCab > 0 ? t('kElecS')(lin) : '', 'rayo', 'var(--ss-rojo)', '', t('kMed') + ' ' + fmt(kwMed(r.kw), 2) + ' kW'));
  if (r.peso > 0) C5.push(cifra(t('kPeso'), fmt(r.peso, 0), 'kg', +m.cabKg > 0 ? t('kPesoS')(fmt(m.cabKg, 1)) : '', 'peso', 'var(--ss-magenta)'));
  /* el procesador, con su icono de disponibilidad solo si lo hay (el dato es interno: nunca en texto) */
  if (R.proc && R.proc.modelo) C5.push(cifra(t('kCtrl'), R.proc.modelo, '', R.proc.marca || '', 'chip', 'var(--ss-violeta-t)', R.proc.enStock && window.SC_FICHA && window.SC_FICHA.stockIc ? window.SC_FICHA.stockIc(true) : ''));
  TXT = t('lLed') + ' ' + m.crm + ' · ' + `${fmt(r.ancho * 100)} × ${fmt(r.alto * 100)} cm · ${fmt(R.diag / .0254)}″ · ${r.cols}×${r.rows} = ${r.cab} cabinet${r.cab === 1 ? '' : 's'} · ${r.resW}×${r.resH} px` + '\n' + semTxt + (ajTxt ? ' ' + ajTxt : '') + '\n' +
    [nivel ? t('kCal') + ': ' + nivel : '', t('kNit') + ' ' + fm(R.pitch) + ' m', r.kw > 0 ? t('kElec') + ': ' + fmt(r.kw, 2) + ' kW' : '', r.kw > 0 ? t('kMed') + ': ' + fmt(kwMed(r.kw), 2) + ' kW' : '', r.peso > 0 ? t('kPeso') + ': ' + fmt(r.peso, 0) + ' kg' : ''].filter(Boolean).join('\n');
  return cabRes(true) + linea(l1, l2) + semHtml(sem, semTxt, btAvisos(AV.length), ajTxt, AV.length && AV[0].crudo === false ? false : true) + `<div class="ss-cifras" style="--n:${C5.length}">${C5.join('')}</div>`;
}
/* v10.55 · varias pantallas LED o sala LED (consola): el cabinet elegido, cuántos hacen falta y las cifras del conjunto */
function resLedC(m) {
  const c = C().c, E = C().E, est = C().estadoCat;
  if (!c || !c.modelo || !c.filas.length || !c.tot) return cabRes(false) + (est === 'cargando' ? `<p class="ss-espera" data-crudo>${esc(t('cargando'))}</p>` : `<p class="ss-msg" data-crudo>${esc(c && c.lista && !c.lista.length && est !== 'error' ? t('vacio') : t('sinCat'))}</p><button type="button" class="ss-mini ss-grande" data-ss="reintenta">${esc(t('reintentar'))}</button>`);
  const T2 = c.tot, mo = c.modelo, sL = E.esp.sueltas, pt = fm(+mo.pitch), pr = c.elec && c.elec.proc;
  const l1 = esc(m === 'salaLed' ? t('lSalaLed') : t('lPantsLed')) + ' <b>' + esc(mo.crm) + '</b>';
  /* las pantallas salen con cabinets enteros: se da su medida real y, si no es la pedida, se dice */
  /* v10.63 · cada pantalla con su medida: la real (cabinets enteros) y, si no es la pedida, se dice */
  const fr = c.filas.filter((f) => f.r), pide = tamsDe(sL), real = m === 'variasLed' ? fr.map((f) => [f.r.ancho, f.r.alto]) : null;
  const ajTxt = real && real.some((x, i) => pide[i] && (Math.abs(x[0] - pide[i][0]) > .01 || Math.abs(x[1] - pide[i][1]) > .01)) ? '(' + (pide.length === 1 || !tamsTxt(pide) ? t('ajCab')(fm(pide[0][0]), fm(pide[0][1])) : t('ajCab')(pide.map((x) => fm(x[0])).join('/'), pide.map((x) => fm(x[1])).join('/'))) + ')' : '';
  const med = m === 'salaLed' ? `${fm(E.esp.ancho)} × ${fm(E.esp.fondo)} × ${fm(E.esp.alto)} m · ${PAREDES.filter((p) => p !== 'suelo' && E.esp.paredes[p]).map((p) => t(p)).join(', ')}` : (tamsTxt(real) ? real.length + ' · ' + tamsTxt(real) : t('vPants')(real.length, fm(real[0][0]), fm(real[0][1])));
  AV = ((c.veredicto && c.veredicto.motivos) || []).map((x) => ({ n: x.n, txt: x.txt, crudo: false }));
  const l2 = esc(nb(med + ' · ' + t('cabs')(fmt(T2.cab, 0)))), sem = AV.length ? 'A' : 'V', semTxt = AV.length ? AV[0].txt : t('semLedV');
  const C5 = [cifra(t('kCal'), 'P' + pt, '', t('kLienzo')(fmt(T2.lienzoW, 0), fmt(T2.lienzoH, 0)), 'calidad', 'var(--ss-azul)'),
    cifra(t('kNit'), fm(+mo.pitch * kMin()), 'm', t('kNitS')(fm(+mo.pitch * kOpt())), 'ojo', 'var(--ss-acento)'),
    cifra(t('kCabs'), fmt(T2.cab, 0), '', +mo.cabAncho > 0 && +mo.cabAlto > 0 ? t('kCabsS')(String(+mo.cabAncho).replace('.', ','), String(+mo.cabAlto).replace('.', ',')) : '', 'led', 'var(--ss-violeta-t)')];
  if (T2.kw > 0) C5.push(cifra(t('kElec'), fmt(T2.kw, 2), 'kW', T2.amp > 0 ? fmt(T2.amp, 1) + ' A · ' + BR['led.linea.tension'] + ' V' : '', 'rayo', 'var(--ss-rojo)', '', t('kMed') + ' ' + fmt(kwMed(T2.kw), 2) + ' kW'));
  if (T2.peso > 0) C5.push(cifra(t('kPeso'), fmt(T2.peso, 0), 'kg', +mo.cabKg > 0 ? t('kPesoS')(fmt(+mo.cabKg, 1)) : '', 'peso', 'var(--ss-magenta)'));
  TXT = (m === 'salaLed' ? t('lSalaLed') : t('lPantsLed')) + ' ' + mo.crm + ' · ' + med + ' · ' + t('cabs')(fmt(T2.cab, 0)) + '\n' + semTxt + (ajTxt ? ' ' + ajTxt : '') + '\n' + [t('kCal') + ': P' + pt + ' · ' + t('kLienzo')(fmt(T2.lienzoW, 0), fmt(T2.lienzoH, 0)), T2.kw > 0 ? t('kElec') + ': ' + fmt(T2.kw, 2) + ' kW' : '', T2.kw > 0 ? t('kMed') + ': ' + fmt(kwMed(T2.kw), 2) + ' kW' : '', T2.peso > 0 ? t('kPeso') + ': ' + fmt(T2.peso, 0) + ' kg' : '', pr && pr.modelo ? t('kCtrl') + ': ' + pr.modelo : ''].filter(Boolean).join('\n');
  return cabRes(true) + linea(l1, l2) + semHtml(sem, semTxt, btAvisos(AV.length), ajTxt) + `<div class="ss-cifras" style="--n:${C5.length}">${C5.join('')}</div>`;
}
function resProy() {
  const m = modoCons();
  if (m === 'salaLed' || m === 'variasLed') return resLedC(m);
  if (m === 'led' || m === 'varias') return cabRes(false) + `<div class="ss-acc ss-acc-solo">` + (m === 'led' ? `<button type="button" class="ss-bt2" data-ss="ir-led">${ic('led')}<span class="ss-fit">${esc(t('unaLed'))}</span></button><button type="button" class="ss-bt2" data-ss="ir-proy">${ic('proy')}<span class="ss-fit">${esc(t('unProy'))}</span></button>` : `<button type="button" class="ss-bt2" data-ss="ir-proy">${ic('pared')}<span class="ss-fit">${esc(t('unProy'))}</span></button><button type="button" class="ss-bt2" data-ss="ir-sala">${ic('cubo')}<span class="ss-fit">${esc(t('salaEntera'))}</span></button>`) + `<button type="button" class="ss-bt2 ss-pro" data-ss="pro">${ic('pro')}<span class="ss-fit">${esc(t('verPro'))}</span></button></div>`;
  const c = C().c, E = C().E;
  if (!c || !c.filas || !c.filas.length || !c.proyector) return cabRes(false) + `<p class="ss-espera" data-crudo>${esc(t('calculando'))}</p>`;
  const f = c.filas.find((x) => x.s.tipo !== 'suelo') || c.filas[0], pr = c.proyector, n = c.tot.n, con = c.tot.contrasteMin, pos = f.pos || {};
  /* v10.63 · el veredicto es el del cálculo (el mismo que PRO): el aviso más grave en el semáforo y los demás en su ventana */
  const V = c.veredicto || { nivel: 'V', motivos: [] }, M = V.motivos, m0 = M[0], kj = c.consejo, lx = c.lx;
  const nomQ = (q) => [q.marca, q.modelo].filter(Boolean).join(' ') + (q.optica ? ' + ' + q.optica : ''), G = c.grupos && c.grupos.length ? c.grupos : [{ q: pr, n }];
  const nomb = G.length > 1 ? G.map((g) => g.n + ' × ' + nomQ(g.q)).join(' + ') : nomQ(pr);
  AV = M.map((x) => ({ n: x.n, txt: x.k === 'consejo' ? t('noVale')(kj.nombre) : x.k === 'oos' ? t('semOos') : x.txt }));
  const conR = Math.round(con * 10) / 10, semC = conR >= 15 ? 'V' : conR >= 7 ? 'A' : 'R', sem = V.nivel, semTxt = m0 ? AV[0].txt : t('semV');
  const soloOos = M.length === 1 && m0.k === 'oos', semBt = soloOos ? `<button type="button" class="ss-mini" data-ss="oos-no">${esc(t('quitar'))}</button>` : btAvisos(M.length, !!(kj || c.unaImagen || c.multiPosible || (c.multi && E.proy.multi)));
  /* la línea: el proyector y, detrás, la imagen (o la sala) y cuántos hacen falta, sin repetir el número */
  const vert = c.filas.some((x) => x.p && x.p.vert) ? ' · ' + t('vVert') : '';
  const l1 = esc(m === 'sala' ? t('lSala') : t('lProy')) + ' <b>' + esc(nomb) + '</b>';
  const l2 = m === 'sala' ? esc(nb(`${fm(E.esp.ancho)} × ${fm(E.esp.fondo)} × ${fm(E.esp.alto)} m · ${PAREDES.filter((p) => E.esp.paredes[p]).map((p) => t(p)).join(', ')} · ${t('proys')(n)}${vert}`))
    : esc(nb(`${fm(f.s.ancho)} × ${fm(f.s.alto)} m · ${fmt(Math.hypot(f.s.ancho, f.s.alto) / .0254)}″ · ${t('proys')(n)}${vert}`));
  /* las mismas cifras que PRO: lúmenes TOTALES (debajo, cuántos de cada modelo), el lienzo completo y el contraste con el color de su valor */
  const lmTot = c.tot.lumenes > 0 ? c.tot.lumenes : pr.lumens, lz = n > 1 && c.tot.lienzoW > 0 && c.tot.lienzoH > 0, lmSub = n > 1 ? G.map((g) => fmt(g.n, 0) + ' × ' + fmt(g.q.lumens, 0)).join(' + ') + ' lm' : pr.optica ? t('kOpt')(pr.optica) : t('kLumS1');
  const conTxt = isFinite(con) ? fmt(con, 1, 0) : '∞';   /* v10.63 · como PRO: «7:1», no «7,0:1» */
  const C5 = [cifra(t('kLum'), fmt(lmTot, 0), 'lm', lmSub, 'bombilla', 'var(--ss-ambar)'),
    cifra(t('kCon'), conTxt, ':1', t('kConS')(fmt(lx, 0)), 'contraste', semC === 'V' ? 'var(--ss-acento)' : semC === 'A' ? 'var(--ss-ambar)' : 'var(--ss-rojo)')];
  if (m === 'sala') { if (c.tot.nitsMin > 0) C5.push(cifra(t('kBri'), fmt(c.tot.nitsMin, 0), 'nits', t('kBriS'), 'sol', 'var(--ss-acento)')); }
  else if (pos.dist > 0) C5.push(cifra(m === 'mapping' ? t('kDisF') : t('kDis'), fm(pos.dist), 'm', m === 'pared' ? (pos.apoyo ? t('kDisA') : t('kDisC')) : '', 'dist', 'var(--ss-azul)'));
  if (lz) C5.push(cifra(t('kRes'), fmt(c.tot.lienzoW, 0).replace(/\./g, '') + '×' + fmt(c.tot.lienzoH, 0).replace(/\./g, ''), 'px', fmt(n, 0) + ' × ' + (String(pr.resTxt || '').split('(')[0].trim() || pr.resX + '×' + pr.resY), 'calidad', 'var(--ss-violeta-t)'));
  else if (pr.resX > 0 && pr.resY > 0) C5.push(cifra(t('kRes'), String(pr.resTxt || '').split('(')[0].trim() || pr.resX + '×' + pr.resY, '', t('kResS')(pr.resX, pr.resY), 'calidad', 'var(--ss-violeta-t)'));
  TXT = (m === 'sala' ? t('lSala') : t('lProy')) + ' ' + nomb + ' · ' + t('proys')(n) + '\n' + semTxt + (AV.length > 1 ? '\n' + AV.slice(1).map((x) => '· ' + x.txt).join('\n') : '') + '\n' + t('kLum') + ': ' + fmt(lmTot, 0) + ' lm' + (n > 1 ? ' (' + lmSub + ')' : '') + '\n' + t('kCon') + ': ' + conTxt + ':1';
  return cabRes(true) + linea(l1, l2) + semHtml(sem, semTxt, semBt) + `<div class="ss-cifras" style="--n:${C5.length}">${C5.join('')}</div>`;
}

/* el texto nunca se parte ni se corta: si no cabe, la letra se reduce */
function encaja(r) { if (!r) return; r.querySelectorAll('.ss-fit').forEach((el) => { el.style.removeProperty('font-size'); if (!el.clientWidth) return; let fs = parseFloat(getComputedStyle(el).fontSize), k = 0; while (el.scrollWidth > el.clientWidth + 1 && fs > 7 && k++ < 40) { fs -= .5; el.style.fontSize = fs + 'px'; } }); }

function aviso() { cancelAnimationFrame(tPinta); tPinta = requestAnimationFrame(pintaUnica); }
/* v11.40 · VISTA ÚNICA: encima de RESULTADOS, la frase del resultado (la de SIMPLE: el equipo, la medida y cuántos) y COMPARTIR, que copia
   el resumen en texto; el asistente se abre con su botón y sigue al día con el cálculo */
let arrancado = false;
function pintaUnica() {
  document.querySelectorAll('[data-ss-ayu]').forEach((b) => { const s2 = b.querySelector('span'); if (s2) s2.textContent = t('ayu'); b.title = t('sw'); b.setAttribute('aria-label', t('ayu')); });
  if (!listo()) return;
  raizNueva();
  const dest = PAG === 'portada' ? document.querySelector('#rejilla [data-blk="RES"] .blk-cu') : document.getElementById('res');
  if (dest) {
    TXT = ''; const tp = document.createElement('template'); tp.innerHTML = PAG === 'portada' ? resLed() : resProy();
    const ln = tp.content.querySelector('.ss-linea'); let f = dest.querySelector(':scope > .vu-frase');
    if (!ln || !TXT) { if (f) f.remove(); }
    else {
      if (!f) { f = document.createElement('div'); f.className = 'ss vu-frase'; f.setAttribute('data-crudo', ''); f.addEventListener('click', clic); dest.insertAdjacentElement('afterbegin', f); }
      f.innerHTML = ln.outerHTML + `<button type="button" class="vu-bt" data-ss="compartir" title="${esc(t('compartir'))}">${ic('compartir')}<span>${esc(t('compartir'))}</span></button>`;
    }
  }
  if (window.SC_AJUSTARES) window.SC_AJUSTARES();   /* v11.72 · la frase de arriba cambia el alto de RESULTADOS */
  barra();
  if (W) pintaAsis();
  if (!arrancado) { arrancado = true; arranque(); }
}
/* v11.43 · móvil en vertical: barra fija abajo para saltar a cada parte (los datos, la simulación y el resultado) y compartir */
const ZONAS = PAG === 'portada' ? { d: '#rejilla [data-blk="M1A"]', s: '#rejilla [data-blk="S1A"]', r: '#rejilla [data-blk="RES"]' } : { d: '#panelA', s: '#escena', r: '#res' };
function barra() {
  let b = document.getElementById('vu-barra');
  if (!b) { b = document.createElement('nav'); b.id = 'vu-barra'; b.className = 'ss vu-barra'; b.setAttribute('data-crudo', ''); document.body.appendChild(b);
    b.addEventListener('click', (e) => { const x = e.target.closest('button'); if (!x) return; const z = x.dataset.vz;
      if (z) { const el = document.querySelector(ZONAS[z]); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      clic(e); }); }
  const lg = LG(); if (b.dataset.lg === lg) return; b.dataset.lg = lg;
  b.setAttribute('aria-label', 'SCREENS');
  b.innerHTML = [['d', 'lista', 'bDatos'], ['s', 'cubo', 'bSim'], ['r', 'res', 'bRes']].map(([z, i, k]) => `<button type="button" data-vz="${z}">${ic(i)}<span>${esc(t(k))}</span></button>`).join('')
    + `<button type="button" data-ss="compartir">${ic('compartir')}<span>${esc(t('compartir'))}</span></button>`;   /* el PDF ya está en la cabecera */
}
addEventListener('resize', ponApila);
[MQ_MOV, MQ_BK].forEach((q) => { try { q.addEventListener('change', () => { ponApila(); aviso(); }); } catch (e) {} });

/* ---------- el asistente ---------- */
const FASE = { donde: 1, sol: 1, mar: 1, uso: 1, ptipo: 1, ltipo: 1, medida: 2, dist: 2, lpitch: 2, ptam: 2, luz: 2, pub: 2, pcabe: 2, ltam: 2, ldonde: 2, tocar: 3, altura: 3, mont: 3, techo: 3, popt: 3, pmarca: 3, luso: 3, ldist: 3 };
const PREG = {
  /* rama LED (portada) */
  donde: { rama: 'led', ic: 'casa', t: 'qDonde', op: () => [['INDOOR', 'oIn', 'casa'], ['OUTDOOR', 'oOut', 'calle'], ['ESCAPARATE', 'oEsc', 'escaparate']], val: () => ED().tipo,
    pon: (v) => { const E = ED(); if (E.tipo !== v) { E.tipo = v; E.nitsMin = 0; E.crm = ''; E.sol = ''; if (v !== 'OUTDOOR') E.gold = false; if (v !== 'INDOOR') E.protegido = false; } } },
  sol: { rama: 'led', si: () => ED().tipo !== 'INDOOR', t: 'qSol', op: () => [['directo', 'oSolD', 'sol'], ['indirecto', 'oSolI', 'sombra'], ['nose', 'oSolN', 'duda']], val: () => ED().sol || '',
    pon: (v) => { const E = ED(); E.sol = v === 'indirecto' ? 'indirecto' : 'directo'; E.nitsMin = 0; E.crm = ''; } },
  mar: { rama: 'led', si: () => ED().tipo === 'OUTDOOR', t: 'qMar', op: () => [[true, 'oMarSi', 'mar'], [false, 'oMarNo', 'nada']], val: () => !!ED().gold, pon: (v) => { const E = ED(); E.gold = !!v; E.crm = ''; } },
  uso: { rama: 'led', t: 'qUso', op: () => [['INSTALL', 'oFija', 'pin'], ['RENTAL', 'oRental', 'camion']], val: () => ED().clase, pon: (v) => { const E = ED(); if (E.clase !== v) { E.clase = v; E.crm = ''; } } },
  medida: { rama: 'led', t: 'qMed', ay: 'ayMed', num: () => [['w', t('ancho'), ED().w, .3, 100, 'm'], ['h', t('alto'), ED().h, .2, 60, 'm']], tele: true,
    pon: (v) => { const E = ED(); if (v.w) E.w = v.w; if (v.h) E.h = v.h; if (v.tele) E.h = Math.round(E.w * 9 / 16 * 100) / 100; } },
  dist: { rama: 'led', t: 'qDist', ay: 'ayDist', op: () => [[1.5, 'd1', 'ojo'], [3, 'd2', 'ojo'], [7, 'd3', 'ojo'], [15, 'd4', 'ojo']], val: () => +ED().dist || 0,
    num: () => [['d', t('metros'), ED().dist || '', .5, 200, 'm', true]], nose: () => t('dNoSe')(distDef()),
    pon: (v) => { const E = ED(); E.dist = typeof v === 'object' ? (v.d || 0) : v === 'nose' ? 0 : v; E.pitch = 0; E.pitchOtros = []; E.crm = ''; } },
  lpitch: { rama: 'led', si: () => false, t: 'qPitch', ay: 'ayPitch', num: () => [['p', t('sPitch'), +ED().pitch || '', .5, 20, 'mm', true]], nose: () => t('noSePitch'),
    pon: (v) => { const E = ED(), p = typeof v === 'object' ? +v.p || 0 : 0; E.pitch = p; E.pitchOtros = []; E.crm = ''; } },
  tocar: { rama: 'led', si: () => ED().tipo === 'INDOOR', t: 'qToca', op: () => [[true, 'oTocaSi', 'mano'], [false, 'oTocaNo', 'escudo']], val: () => !!ED().protegido, pon: (v) => { const E = ED(); E.protegido = !!v; E.crm = ''; } },
  altura: { rama: 'led', t: 'qAlt', op: () => [[0, 'a0', 'altura'], [80, 'a80', 'mesa'], [200, 'a200', 'altura']], val: () => +ED().elev,
    num: () => [['e', t('cms'), ED().elev, 0, 3000, 'cm', true]], pon: (v) => { const E = ED(); E.elev = typeof v === 'object' ? Math.round(v.e || 0) : v; } },
  /* v10.55 · rama LED de varias pantallas o sala entera (consola). «ltipo» es también el primer paso del LED en la portada */
  ltipo: { rama: 'ledc', t: 'qLtipo', op: () => [['una', 'oLuna', 'led'], ['varias', 'oLvarias', 'pared'], ['sala', 'oLsala', 'cubo']], val: () => (PAG === 'portada' ? 'una' : modoCons() === 'salaLed' ? 'sala' : modoCons() === 'variasLed' ? 'varias' : null), pon: () => {} },
  ltam: { rama: 'ledc', t: () => (modoCons() === 'salaLed' ? 'qSala' : 'qPants'), ay: () => (modoCons() === 'salaLed' ? '' : 'ayPants'), paredes: () => modoCons() === 'salaLed',
    /* v10.63 · varias LED: hasta 4, cada una con su medida (pants) */
    num: () => { const e = ED().esp; return modoCons() === 'salaLed' ? [['a', t('ancho'), e.ancho, 1, 60, 'm'], ['f', t('fondo'), e.fondo, 1, 60, 'm'], ['h', t('alto'), e.alto, 1.5, 20, 'm']] : []; }, pants: () => modoCons() === 'variasLed',
    pon: (v) => { const E = ED(), e = E.esp; if (typeof v !== 'object') return; if (modoCons() === 'salaLed') { if (v.a) e.ancho = v.a; if (v.f) e.fondo = v.f; if (v.h) e.alto = v.h; } else { const q = e.sueltas, L = tamsDe(q); L.forEach((x, i) => { if (v['w' + i]) x[0] = v['w' + i]; if (v['h' + i]) x[1] = v['h' + i]; }); q.tams = L; q.ancho = L[0][0]; q.alto = L[0][1]; } } },
  ldonde: { rama: 'ledc', si: () => modoCons() === 'variasLed', t: 'qDondeV', op: () => [['INDOOR', 'oIn', 'casa'], ['OUTDOOR', 'oOut', 'calle'], ['ESCAPARATE', 'oEsc', 'escaparate']], val: () => ED().led.tipo,
    pon: (v) => { const L = ED().led; if (L.tipo !== v) { L.tipo = v; L.crm = ''; L.nitsMin = 0; L.sol = ''; } } },
  luso: { rama: 'ledc', t: () => (modoCons() === 'salaLed' ? 'qUso' : 'qUsoV'), op: () => [['INSTALL', 'oFija', 'pin'], ['RENTAL', 'oRental', 'camion']], val: () => ED().led.clase, pon: (v) => { const L = ED().led; if (L.clase !== v) { L.clase = v; L.crm = ''; } } },
  ldist: { rama: 'ledc', si: () => modoCons() === 'variasLed', t: 'qDist', ay: 'ayDist', op: () => [[1.5, 'd1', 'ojo'], [3, 'd2', 'ojo'], [7, 'd3', 'ojo'], [15, 'd4', 'ojo']], val: () => +ED().esp.sueltas.dist || 0,
    num: () => [['d', t('metros'), ED().esp.sueltas.dist || '', .5, 200, 'm', true]], pon: (v) => { const E = ED(), d = typeof v === 'object' ? v.d : v; if (d > 0) { E.esp.sueltas.dist = d; E.led.crm = ''; } } },
  /* rama PROYECTOR (consola) */
  ptipo: { rama: 'proy', t: 'qPtipo', op: () => [['pared', 'pPared', 'pared'], ['mapping', 'pMap', 'edificio'], ['sala', 'pSala', 'cubo']], val: () => (modoCons() === 'sala' ? 'sala' : modoCons() === 'mapping' ? 'mapping' : 'pared'),
    pon: (v) => { const E = ED(), antes = modoCons(); E.tecnologia = 'proy'; if (v === 'sala') { E.cantidad = 'varias'; E.esp.tipo = 'sala'; } else { E.cantidad = 'una'; E.esp.tipo = 'sueltas'; E.proy.tipo = v; } if (v === 'mapping' && antes !== 'mapping' && C().mapping) C().mapping(); } },   /* v10.63 · la luz no cambia sola; el mapping arranca con 6 m de alto y a 6 m */
  ptam: { rama: 'proy', t: () => (modoCons() === 'sala' ? 'qSala' : 'qPtam'), ay: () => (modoCons() === 'sala' ? '' : 'ayPtam'), tele: () => modoCons() !== 'sala',
    num: () => (modoCons() === 'sala' ? [['a', t('ancho'), ED().esp.ancho, 1, 60, 'm'], ['f', t('fondo'), ED().esp.fondo, 1, 60, 'm'], ['h', t('alto'), ED().esp.alto, 1.5, 20, 'm']] : [['w', t('ancho'), ED().esp.sueltas.ancho, .5, 200, 'm'], ['h', t('alto'), ED().esp.sueltas.alto, .3, 120, 'm']]),
    paredes: () => modoCons() === 'sala',
    pon: (v) => { const E = ED(); if (modoCons() === 'sala') { if (v.a) E.esp.ancho = v.a; if (v.f) E.esp.fondo = v.f; if (v.h) E.esp.alto = v.h; } else { const s = E.esp.sueltas; if (v.w) s.ancho = v.w; if (v.h) s.alto = v.h; if (v.tele) s.alto = Math.round(s.ancho * 9 / 16 * 100) / 100; } } },
  /* v10.63 · los escalones de Epson, o a mano (0 lx es 0) */
  luz: { rama: 'proy', t: 'qLuz', ay: 'ayLuz', op: () => LUCES.map((l) => [l[0], l[2], l[3]]), val: () => { const l = luzDe(ED()); return l ? l[0] : null; },
    num: () => [['lx', t('luxMano'), luzDe(ED()) ? '' : Number(ED().proy.lux), 0, 5000, 'lx', true]],
    pon: (v) => { const P = ED().proy; if (typeof v === 'object') { if (v.lx != null) { P.lux = v.lx; P.luzUso = ''; } return; } const l = LUCES.find((x) => x[0] === v); if (l) { P.lux = l[1]; P.luzUso = l[0]; } } },
  pub: { rama: 'proy', si: () => modoCons() === 'pared', t: 'qPub', ay: 'ayPub', num: () => [['d', t('metros'), ED().proy.pubNS ? '' : ED().esp.sueltas.dist, 1, 100, 'm']], nose: () => t('noSePub'),
    /* v10.54 · «no lo sé»: el proyector va al centro de lo que permite su óptica (se cuenta 5 m para el resto) */
    pon: (v) => { const E = ED(), n = typeof v === 'object' && v.d > 0; E.esp.sueltas.dist = n ? v.d : 5; E.proy.pubNS = !n; } },
  mont: { rama: 'proy', si: () => modoCons() !== 'mapping', t: 'qMont', op: () => [['colgado', 'mCol', 'techo'], ['apoyado', 'mApo', 'mesa'], ['auto', 'mAuto', 'chispa']], val: () => ED().proy.montaje || 'auto', pon: (v) => { ED().proy.montaje = v; } },
  techo: { rama: 'proy', si: () => modoCons() === 'pared' && ED().proy.montaje === 'colgado', t: 'qTecho', num: () => [['h', t('alto'), ED().esp.sueltas.techo || 3, 2, 30, 'm']], nose: () => t('noSe3'),
    pon: (v) => { ED().esp.sueltas.techo = typeof v === 'object' ? (v.h || 3) : 3; } },
  /* v10.54 · dónde cabe el proyector: de qué distancia a qué distancia de la imagen se puede instalar (lo mismo en los dos = un sitio fijo).
     Decide la óptica; si el proyector o la óptica están elegidos a mano y no pueden, se dice en el resultado (no se cambian solos) */
  pcabe: { rama: 'proy', si: () => modoCons() === 'pared' || modoCons() === 'mapping', t: 'qCabe', ay: 'ayCabe',
    num: () => { const p = ED().proy, d = Number(p.dist) || 0; return [['a', t('minimo'), d || Number(p.distMin) || '', .2, 200, 'm'], ['b', t('maximo'), d || Number(p.distMax) || '', .2, 200, 'm']]; }, nose: () => t('noSeCabe'),
    pon: (v) => { const E = ED(); let a = typeof v === 'object' ? (v.a || 0) : 0, b = typeof v === 'object' ? (v.b || 0) : 0; if (a && b && a > b) { const x = a; a = b; b = x; } a = Math.round(a * 100) / 100; b = Math.round(b * 100) / 100;
      if (a && a === b) { E.proy.dist = a; E.proy.distMin = 0; E.proy.distMax = 0; } else { E.proy.dist = 0; E.proy.distMin = a; E.proy.distMax = b; } } },
  /* fuera del asistente (solo desde LO QUE PIDES): la óptica, las marcas y qué hacer cuando el proyector elegido no puede */
  popt: { rama: 'proy', si: () => lentes().length > 0, t: 'qOpt', ay: 'ayOpt',
    op: () => { const nw = anchoNat(); return [['', t('oAuto'), 'chispa']].concat(lentes().map((q) => [q.optica, [q.optica + ' · ' + trTxt(q), nw > 0 ? t('oOptD')(fm(q.trMin * nw), fm(q.trMax * nw)) : ''], 'proy'])); },
    val: () => ED().proy.optica || '',
    pon: (v) => { const E = ED(), c = proyC(); if (v) { if (c) E.proy.cuerpo = c.proyector.modelo; E.proy.optica = v; } else { E.proy.optica = ''; E.proy.cuerpo = C().DEF().proy.cuerpo; } } },
  pmarca: { rama: 'proy', t: 'qMarca', ay: 'ayMarca', marcas: () => true, pon: () => {} },
  /* v10.63 · los avisos del veredicto (los mismos que PRO) y, debajo, lo que se puede hacer para corregirlos */
  pconsejo: { t: () => (PAG === 'consola' && proyC() && proyC().consejo ? 'qConsejo' : 'qAvisos'), avisos: true,
    op: () => { const c = PAG === 'consola' && !esLedC() ? proyC() : null, k = c && c.consejo, o = []; if (!c) return o;
      if (k && k.alt) { const q = k.alt; o.push(['alt', [t('cAlt')([q.marca, q.nombre].filter(Boolean).join(' ')), t('cAltS')([q.lumens > 0 ? fmt(q.lumens, 0) + ' lm' : '', String(q.resTxt || '').split('(')[0].trim()].filter(Boolean).join(' · '))], 'proy']); }
      if (c.unaImagen) { const q = c.unaImagen; o.push(['una', [t('cAlt')([q.marca, q.nombre].filter(Boolean).join(' ')), t('cUnaS') + (q.lumens > 0 ? ' · ' + fmt(q.lumens, 0) + ' lm' : '')], 'proy']); }
      if (c.multiPosible) o.push(['multi', [t('cMulti')(c.multiPosible.n), t('cMultiS')], 'proy']);   /* v10.66 */
      if (c.multi && ED().proy.multi) o.push(['unasola', t('cUnaSola'), 'proy']);
      if (k && k.oos) o.push(['oos', [t('cOos'), t('cOosS')], 'alerta']);
      if (ED().proy.oos) o.push(['oosno', t('cOosNo'), 'alerta']);
      if (k || ED().proy.cuerpo || ED().proy.optica) o.push(['auto', [t('cAuto'), t('cAutoS')], 'chispa']); return o; },
    val: () => null,
    pon: (v) => { const E = ED(), c = proyC(), k = c && c.consejo; if (v === 'alt' && k && k.alt) { E.proy.cuerpo = k.alt.modelo; E.proy.optica = k.alt.optica || ''; } else if (v === 'una' && c && c.unaImagen) { E.proy.cuerpo = c.unaImagen.modelo; E.proy.optica = c.unaImagen.optica || ''; } else if (v === 'multi') E.proy.multi = true; else if (v === 'unasola') E.proy.multi = false; else if (v === 'oos') E.proy.oos = true; else if (v === 'oosno') E.proy.oos = false; else if (v === 'auto') { E.proy.cuerpo = C().DEF().proy.cuerpo; E.proy.optica = ''; } } }
};
const RAMA = { led: ['ltipo', 'donde', 'sol', 'mar', 'uso', 'medida', 'dist', 'tocar', 'altura'], ledc: ['ltipo', 'ltam', 'ldonde', 'luso', 'ldist'], proy: ['ptipo', 'ptam', 'luz', 'pub', 'pcabe', 'mont', 'techo'] };
const visibles = (r) => RAMA[r].filter((id) => !PREG[id].si || PREG[id].si());
const tx = (v) => (typeof v === 'function' ? v() : v);

function abre(paso, full, rama) { raizNueva(); W = { paso, full: !!full, rama: rama || (PREG[paso] && PREG[paso].rama) || null, hist: [], ayuda: '' }; pintaAsis(); }
function cierra(hecho) { if (hecho !== false) pon(K_ASIS, '1'); W = null; const a = document.getElementById('ss-asis'); if (a) a.innerHTML = ''; if (raiz) raiz.classList.remove('ss-con-asis'); aviso(); }
function va(paso) { if (!W) return; W.hist.push(W.paso); W.paso = paso; pintaAsis(); }
function siguiente() {
  if (!W) return;
  if (!W.full) { cierra(); return; }
  const lista = visibles(W.rama), i = lista.indexOf(W.paso);
  if (i >= 0 && i < lista.length - 1) va(lista[i + 1]); else va('fin');
}
/* elegir rama: si la rama vive en la otra página, se va allí con el asistente abierto en su primera pregunta */
function rama(r) {
  if (r === 'led' && PAG !== 'portada') r = 'ledc';   /* v10.55 · en la consola, la rama LED es la de varias pantallas o sala (una sola lleva a la portada) */
  if (r === 'proy' && PAG !== 'consola') { ir(RAIZ + 'vista/consola.html?modo=una-proy&asis=proy'); return; }
  if (r === 'proy') { const E = ED(); if (E.tecnologia !== 'proy' || modoCons() === 'varias') { E.tecnologia = 'proy'; E.cantidad = 'una'; E.esp.tipo = 'sueltas'; recalc(); } }
  W.rama = r; va(visibles(r)[0]);
}
function pintaAsis() {
  const el = document.getElementById('ss-asis'); if (!el || !W) return;
  raiz.classList.add('ss-con-asis');
  const Lx = T[LG()], p = W.paso, q = PREG[p];
  let cuerpoA = '', pie = '', cont = '';
  const opcion = (v, k, icono, sel, extra) => { const tx2 = Array.isArray(k) ? k : Lx[k]; return `<button type="button" class="ss-op${sel ? ' on' : ''}" data-ss-op='${esc(JSON.stringify(v))}' aria-pressed="${!!sel}">${ic(icono)}<span class="ss-op-t"><b class="ss-fit">${esc(tx2[0])}</b>${tx2[1] ? `<small>${esc(tx2[1])}</small>` : ''}</span>${extra || ''}</button>`; };
  if (p === 'que') {
    cuerpoA = `<p class="ss-hola">${esc(Lx.hola)}</p><h2 class="ss-q" id="ss-q">${esc(Lx.q0)}</h2><div class="ss-ops ss-ops3">${opcion('led', 'o0led', 'led')}${opcion('proy', 'o0proy', 'proy')}${opcion('no', 'o0no', 'duda')}</div>`;
  } else if (p === 'calle') {
    cuerpoA = `<h2 class="ss-q" id="ss-q">${esc(Lx.qCalle)}</h2><div class="ss-ops ss-ops2">${opcion(true, [Lx.si], 'sol')}${opcion(false, [Lx.no], 'casa')}</div>`;
  } else if (p === 'oscuro') {
    cuerpoA = `<h2 class="ss-q" id="ss-q">${esc(Lx.qOscuro)}</h2><div class="ss-ops ss-ops2">${opcion(true, [Lx.si], 'luna')}${opcion(false, [Lx.no], 'bombilla')}</div>`;
  } else if (p === 'rec') {
    const led = W.rec !== 'proy';
    cuerpoA = `<div class="ss-rec">${ic(led ? 'led' : 'proy')}<h2 class="ss-q" id="ss-q">${esc(led ? Lx.recLed : Lx.recProy)}</h2><p class="ss-ay">${esc(led ? (W.ayuda === 'calle' ? Lx.recLedCalle : Lx.recLedLuz) : Lx.recProyT)}</p></div>`;
    pie = `<button type="button" class="ss-sig" data-ss="rec-sigue"><span class="ss-fit">${esc(Lx.seguir)}</span></button>`;
  } else if (p === 'fin') {
    cuerpoA = `<div class="ss-rec">${ic('ok')}<h2 class="ss-q" id="ss-q">${esc(Lx.finT)}</h2><p class="ss-ay">${esc(Lx.finS)}</p></div>`;
    pie = `<button type="button" class="ss-sig" data-ss="fin"><span class="ss-fit">${esc(Lx.ver)}</span></button>`;
  } else if (q) {
    const ay = tx(q.ay), vals = q.val ? q.val() : null, ops = q.op ? q.op() : [], nums = q.num ? q.num() : [], mucho = ops.length >= 4;
    cuerpoA = `<h2 class="ss-q" id="ss-q">${esc(Lx[tx(q.t)])}</h2>${ay ? `<p class="ss-ay">${esc(typeof Lx[ay] === 'string' ? Lx[ay] : ay)}</p>` : ''}`;
    if (q.avisos) { cuerpoA += `<ul class="ss-avisos">${AV.map((x) => `<li class="ss-av-${x.n}"${x.crudo === false ? '' : ''}>${esc(x.txt)}</li>`).join('')}</ul>`;
      pie = `<button type="button" class="ss-sig" data-ss="pro"><span class="ss-fit">${esc(Lx.enPro)}</span></button>`; }
    if (q.pants && q.pants()) { const sL = ED().esp.sueltas, L = tamsDe(sL);
      cuerpoA += `<div class="ss-pars" role="group" aria-label="${esc(Lx.cuantas)}">${[2, 3, 4].map((k) => `<button type="button" class="ss-par${L.length === k ? ' on' : ''}" data-ss-pn="${k}" aria-pressed="${L.length === k}"><span class="ss-fit">${k}</span></button>`).join('')}</div>`;
      cuerpoA += `<div class="ss-pants">${L.map((x, i) => `<span class="ss-pant-k ss-fit">${esc(Lx.pantK(i + 1))}</span>` + [['w', Lx.ancho, x[0], .3, 100], ['h', Lx.alto, x[1], .2, 60]].map((n2) => `<label class="ss-num"><span class="ss-fit">${esc(n2[1])}</span><span class="ss-num-c"><input type="text" inputmode="decimal" data-ss-n="${n2[0] + i}" value="${esc(fm(n2[2]))}" data-min="${n2[3]}" data-max="${n2[4]}" aria-label="${esc(Lx.pantK(i + 1) + ' · ' + n2[1])}"><i>m</i></span></label>`).join('')).join('')}</div>`;
      pie = `<button type="button" class="ss-sig" data-ss="num-ok"><span class="ss-fit">${esc(W.full ? Lx.sig : Lx.listo)}</span></button>`; }
    /* v10.57 · con más de 12 opciones (un proyector con muchas ópticas), en lista de tres columnas: caben todas sin desplazar la ventana
       (con las fichas grandes, cuatro filas ya no cabían en pantallas de 720 de alto ni en la tableta) */
    /* v11.67 · (encargo de SYSTEMS, punto 2) en «¿Qué hago?», cada solución con el semáforo en su lateral: verde = cumple (otro equipo, una
       sola imagen, varios proyectores, AUTO), ámbar = se puede pero fuera de especificación, sin color = deshacer una opción */
    const SEM = p === 'pconsejo' ? { alt: 'v', una: 'v', multi: 'v', auto: 'v', oos: 'a' } : {};
    if (ops.length) cuerpoA += `<div class="ss-ops ${ops.length > 12 ? 'ss-ops3 ss-ops-lista' : mucho ? 'ss-ops4' : ops.length === 2 ? 'ss-ops2' : 'ss-ops3'}">${ops.map((o) => { const h = opcion(o[0], o[1], o[2], vals !== null && JSON.stringify(vals) === JSON.stringify(o[0])), sm = SEM[o[0]]; return sm ? h.replace('class="ss-op', `class="ss-op sem-${sm}`) : h; }).join('')}</div>`;
    if (nums.length) {
      const solo = nums.length === 1 && nums[0][6];
      cuerpoA += `<div class="ss-nums${solo ? ' ss-nums-o' : ''}">${nums.map((n) => `<label class="ss-num"><span class="ss-fit">${esc(n[1])}</span><span class="ss-num-c"><input type="text" inputmode="decimal" data-ss-n="${n[0]}" value="${n[2] === '' || n[2] == null ? '' : esc(fm(n[2]))}" data-min="${n[3]}" data-max="${n[4]}" aria-label="${esc(n[1])}"><i>${esc(n[5])}</i></span></label>`).join('')}${solo ? `<button type="button" class="ss-mini ss-grande" data-ss="num-ok">${esc(Lx.sig)}</button>` : ''}</div>`;
      if (tx(q.tele)) cuerpoA += `<button type="button" class="ss-op ss-op-l" data-ss="tele">${ic('tele')}<span class="ss-op-t"><b class="ss-fit">${esc(Lx.tele)}</b></span></button>`;
      if (q.paredes && q.paredes()) { const E = ED(); cuerpoA += `<p class="ss-ay">${esc(Lx.paredes)}</p><div class="ss-pars">${PAREDES.filter((pp) => !(esLedC() && pp === 'suelo')).map((pp) => `<button type="button" class="ss-par${E.esp.paredes[pp] ? ' on' : ''}" data-ss-par="${pp}" aria-pressed="${!!E.esp.paredes[pp]}"><span class="ss-fit">${esc(Lx[pp])}</span></button>`).join('')}</div>`; }
      if (!solo) pie = `<button type="button" class="ss-sig" data-ss="num-ok"><span class="ss-fit">${esc(W.full ? Lx.sig : Lx.listo)}</span></button>`;
    }
    if (q.marcas && q.marcas()) { const act = C().marcas(); cuerpoA += `<div class="ss-pars">${C().MARCAS.map((mm) => `<button type="button" class="ss-par${act.includes(mm) ? ' on' : ''}" data-ss-marca="${esc(mm)}" aria-pressed="${act.includes(mm)}"><span class="ss-fit">${esc(mm)}</span></button>`).join('')}</div>`; pie = `<button type="button" class="ss-sig" data-ss="fin"><span class="ss-fit">${esc(Lx.listo)}</span></button>`; }
    if (q.nose) { const k = q.nose(); cuerpoA += `<button type="button" class="ss-op ss-op-l ss-op-nose" data-ss-op='"nose"'>${ic('duda')}<span class="ss-op-t"><b class="ss-fit">${esc(k[0])}</b>${k[1] ? `<small>${esc(k[1])}</small>` : ''}</span></button>`; }
    /* v11.60 · tres fases fijas en lugar de «Paso X de Y», que crecía según las respuestas: DÓNDE · TAMAÑO · AJUSTES; la barra nunca retrocede ni crece */
    if (W.full && W.rama) { const lista = visibles(W.rama), i = lista.indexOf(p); if (i >= 0) { const fz = lista.map((x, j) => Math.max(...lista.slice(0, j + 1).map((y) => FASE[y] || 1))), fa = fz[i], dela = lista.filter((x, j) => fz[j] === fa), k = dela.indexOf(p), clv = 'f' + fa; if (!W.fmax) W.fmax = {}; const anchoF = W.fmax[clv] = Math.max(W.fmax[clv] || 0, Math.round(100 * (k + 1) / Math.max(1, dela.length)));   /* la barra no retrocede; */ /* la fase de cada pregunta nunca es menor que la de las anteriores */
      cont = `<span class="ss-fases" role="progressbar" aria-valuemin="1" aria-valuemax="3" aria-valuenow="${fa}">${Lx.fases.map((n, j) => `<span class="ss-fase${j + 1 < fa ? ' ya' : j + 1 === fa ? ' on' : ''}"><b class="ss-fit">${j + 1} · ${esc(n)}</b><i><em style="width:${j + 1 < fa ? 100 : j + 1 === fa ? anchoF : 0}%"></em></i></span>`).join('')}</span>`; } }
  }
  const atras = W.hist.length ? `<button type="button" class="ss-mini" data-ss="atras">${esc(Lx.atras)}</button>` : '';
  const salir = W.full ? `<button type="button" class="ss-mini ss-saltar" data-ss="saltar">${esc(Lx.saltar)}</button>` : `<button type="button" class="ss-x" data-ss="saltar" aria-label="${esc(Lx.cerrar)}">${ic('x')}</button>`;
  el.innerHTML = `<div class="ss-velo"></div><div class="ss-dlg" role="dialog" aria-modal="true" aria-labelledby="ss-q"><div class="ss-dlg-cab">${cont || '<span></span>'}${salir}</div><div class="ss-dlg-cu">${cuerpoA}</div><div class="ss-dlg-pie">${atras}${pie}</div></div>`;
  encaja(el);
  const f = el.querySelector('.ss-op.on, input[data-ss-n], .ss-op, .ss-sig'); if (f) f.focus({ preventScroll: true });
}
function leeNums() { const v = {}; let ok = true; document.querySelectorAll('#ss-asis input[data-ss-n]').forEach((i) => { const s = String(i.value).trim().replace(',', '.'); if (!s) return; const n = parseFloat(s); if (!isFinite(n) || n < +i.dataset.min || n > +i.dataset.max) { ok = false; i.classList.add('mal'); i.setAttribute('aria-invalid', 'true'); return; } v[i.dataset.ssN] = n; }); return ok ? v : null; }
/* la consola pasa a varias pantallas LED o a sala LED (la sala es siempre de interior) */
function ponLedC(sala) { const E = ED(); E.tecnologia = 'led'; E.cantidad = 'varias'; E.esp.tipo = sala ? 'sala' : 'sueltas'; if (sala && E.led.tipo !== 'INDOOR') { E.led.tipo = 'INDOOR'; E.led.crm = ''; E.led.nitsMin = 0; E.led.sol = ''; } }
function responde(v) {
  if (!W) return; const p = W.paso;
  if (p === 'que') { if (v === 'no') { va('calle'); return; } rama(v); return; }
  if (p === 'calle') { if (v) { W.rec = 'led'; W.ayuda = 'calle'; va('rec'); } else va('oscuro'); return; }
  if (p === 'oscuro') { W.rec = v ? 'proy' : 'led'; W.ayuda = 'luz'; va('rec'); return; }
  if (p === 'ltipo') {   /* v10.55 · una pantalla se calcula en la portada; varias o una sala, en la consola */
    if (v === 'una') { if (PAG === 'portada') { if (W.full) setTimeout(siguiente, 140); else cierra(); } else ir(RAIZ + 'index.html' + (W.full ? '?asis=led' : '')); return; }
    if (PAG !== 'consola') { ir(RAIZ + 'vista/consola.html?modo=varias-led&asis=' + (v === 'sala' ? 'leds' : 'ledv')); return; }
    ponLedC(v === 'sala'); recalc(); if (W.full) { W.rama = 'ledc'; setTimeout(siguiente, 140); } else setTimeout(() => cierra(), 140); return;
  }
  const q = PREG[p]; if (!q) return;
  q.pon(v); recalc();
  if (W.full) setTimeout(siguiente, 140); else setTimeout(() => cierra(), 140);
}

/* ---------- arranque: el asistente la primera vez (o al llegar de la otra página a mitad) ---------- */
function arranque() {
  /* una petición escrita en la consola que resultó ser de una pantalla LED: se calcula aquí */
  if (PAG === 'portada') { const pp = lee(K_PIDE); if (pp) { pon(K_PIDE, null); const i = document.getElementById('pide'), b = document.getElementById('calcular'); if (i && b) { i.value = pp; b.click(); } } }
  if (ASIS_URL === 'led' && PAG === 'portada') { abre('donde', true, 'led'); return; }
  if (ASIS_URL === 'proy' && PAG === 'consola') { abre('ptipo', true, 'proy'); return; }
  if ((ASIS_URL === 'leds' || ASIS_URL === 'ledv') && PAG === 'consola') { ponLedC(ASIS_URL === 'leds'); C().actualizar(); abre('ltam', true, 'ledc'); return; }
}   /* v11.40 · el asistente ya no se abre solo: tiene su botón (AYÚDAME A ELEGIR) */

/* ---------- acciones ---------- */
function ponVista() {}   /* v11.40 · ya no hay dos vistas */
function sincroniza() {}
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-ss-ayu]'); if (b) { e.preventDefault(); abre('que', true); } });
/* en la consola, una petición de una pantalla LED lleva a la portada: allí se calcula (también en SIMPLE) */
if (PAG === 'consola') {
  const guardaPide = () => { if (vista !== 'simple') return; const i = document.getElementById('nl-texto'), s = i ? i.value.trim() : ''; if (!s) return; pon(K_PIDE, s);
    setTimeout(() => { const E = C() && C().E; if (!E || !(E.cantidad === 'una' && E.tecnologia === 'led')) pon(K_PIDE, null); }, 0); };
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-accion="nl-calcular"]')) guardaPide(); }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target && e.target.id === 'nl-texto') guardaPide(); }, true);
}
/* v11.59 · COMPARTIR con enlace que reabre el mismo cálculo (#c= con el estado de la página; sin imágenes propias ni textos largos) */
function enlaceCalculo() {
  try { const k = PAG === 'portada' ? 'screens-blocks-1' : 'screens_estado', o = JSON.parse(localStorage.getItem(k) || 'null'); if (!o) return '';
    const limpia = (x) => { if (Array.isArray(x)) return x.map(limpia); if (x && typeof x === 'object') { const r = {}; Object.keys(x).forEach((n) => { const v = x[n]; if (typeof v === 'string' && (v.length > 600 || /^(data|blob):/.test(v))) return; r[n] = limpia(v); }); return r; } return x; };
    const j = JSON.stringify(limpia(o)), b = btoa(unescape(encodeURIComponent(j))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return location.origin + location.pathname + location.search + '#c=' + b; } catch (e) { return ''; }
}
function compartir() {
  if (!TXT) return; const url = enlaceCalculo(), txt = TXT + (url ? '\n' + url : ''), ok = () => tostada(t(url ? 'copiadoEnlace' : 'copiado')), mal = () => tostada(t('noCopia'));
  if (navigator.share && matchMedia('(pointer: coarse)').matches) { navigator.share({ title: 'SCREENS', text: TXT, url: url || undefined }).catch(() => {}); return; }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, mal); else mal();
}
let tTos = 0;
function tostada(s) { raizNueva(); let d = raiz.querySelector('.ss-tos'); if (!d) { d = document.createElement('div'); d.className = 'ss-tos'; d.setAttribute('role', 'status'); raiz.appendChild(d); } d.textContent = s; d.classList.add('on'); clearTimeout(tTos); tTos = setTimeout(() => d.classList.remove('on'), 3200); }
function clic(e) {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.ssOp != null) { let v; try { v = JSON.parse(b.dataset.ssOp); } catch (x) { v = b.dataset.ssOp; } responde(v); return; }
  if (b.dataset.ssQ) { abre(b.dataset.ssQ, false); return; }
  if (b.dataset.ssMarca) { if (C().marca(b.dataset.ssMarca)) { recalc(); pintaAsis(); } return; }
  if (b.dataset.ssPn) { const q = ED().esp.sueltas, v = leeNums() || {}, L = tamsDe(q); L.forEach((x, i) => { if (v['w' + i]) x[0] = v['w' + i]; if (v['h' + i]) x[1] = v['h' + i]; }); q.tams = L; q.n = +b.dataset.ssPn; q.tams = tamsDe(q); recalc(); pintaAsis(); return; }   /* v10.63 · cuántas pantallas LED (2 a 4) */
  if (b.dataset.ssPar) { const E = ED(), k = b.dataset.ssPar; E.esp.paredes[k] = !E.esp.paredes[k]; if (!PAREDES.some((p) => E.esp.paredes[p] && !(esLedC() && p === 'suelo'))) E.esp.paredes.frontal = true; recalc(); pintaAsis(); return; }
  const a = b.dataset.ss; if (!a) return;
  if (a === 'asis') abre('que', true);
  else if (a === 'pdf') { const x = PAG === 'portada' ? document.querySelector('[data-blk="H1R"] [data-pdf]') : document.getElementById('btn-pdf'); if (x) x.click(); }
  else if (a === 'compartir') compartir();
  else if (a === 'pro') cierra();
  else if (a === 'oos-no') { ED().proy.oos = false; ED().proy.oosArr = false; recalc(); }
  else if (a === 'reintenta') { const x = document.querySelector('[data-reintenta], [data-accion="reintentar"]'); if (x) x.click(); }
  else if (a === 'recarga') location.reload();
  else if (a === 'ir-led') { ir(RAIZ + 'index.html'); }
  else if (a === 'ir-proy') { const E = ED(); E.tecnologia = 'proy'; E.cantidad = 'una'; E.esp.tipo = 'sueltas'; C().actualizar(); }
  else if (a === 'ir-sala') { const E = ED(); E.tecnologia = 'proy'; E.cantidad = 'varias'; E.esp.tipo = 'sala'; C().actualizar(); }
  else if (a === 'saltar') cierra();
  else if (a === 'atras') { if (W && W.hist.length) { W.paso = W.hist.pop(); pintaAsis(); } }
  else if (a === 'rec-sigue') rama(W.rec === 'proy' ? 'proy' : 'led');
  else if (a === 'fin') cierra();
  else if (a === 'tele') { const v = leeNums() || {}; v.tele = true; responde(v); }
  else if (a === 'num-ok') { const v = leeNums(); if (v) responde(v); }
}
function tecla(e) {
  if (e.key === 'Escape' && W) { e.stopPropagation(); cierra(); return; }
  if (e.key === 'Enter' && e.target.matches && e.target.matches('input[data-ss-n]')) { e.preventDefault(); const v = leeNums(); if (v) responde(Object.keys(v).length ? v : 'nose'); }
}
function entrada(e) { if (e.target.matches && e.target.matches('input[data-ss-n]')) { e.target.classList.remove('mal'); e.target.removeAttribute('aria-invalid'); } }

/* ---------- el interruptor va junto al logo de PRO, en las dos páginas y en los dos modos ---------- */
window.SCSIMPLE = { activo: () => false, unica: true, sw, aviso, vista: () => {}, asistente: () => abre('que', true) };
if (PAG === 'consola') { const d = document.querySelector('.cab-izq'); if (d && !d.querySelector('.ss-ayu')) d.insertAdjacentHTML('beforeend', sw()); }
/* en SIMPLE: la consola ya tiene su #app (el cuerpo va en su sitio); la portada lo pone al montar su plantilla (aviso desde una-led.js) */
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', aviso); else aviso();
/* si el cálculo no llega (sin conexión o una copia vieja de la página en caché), se dice y se puede volver a cargar */
setTimeout(() => { if (!listo()) { FALLO = true; aviso(); } }, 15000);
