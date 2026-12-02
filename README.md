<p align="center"><img src="assets/screens-logo.svg" alt="SCREENS" height="56"></p>

# SCREENS

Web app de mediaservi.com para calcular pantallas LED y de proyección, desde una sola pantalla hasta salas inmersivas de 4 paredes y suelo. Todo funciona en **una sola pantalla fija**, sin desplazar la página en ordenador ni en TV: cabecera, franja de modo y petición, bloques de mandos, dos vistas grandes, una fila de cifras y pie. En el móvil, las mismas piezas se apilan y se recorren por dentro.

**Versión actual: v12.3** · Web: **https://screens.mediaservi.com** · Licencia GPL-3.0

- **Una pantalla LED** → la portada (`index.html` + `vista/una-led.js`).
- **Varias pantallas, sala inmersiva y proyección** → la consola (`vista/consola.html?modo=varias-led | varias-proy | una-proy`, con el cálculo de `screens/app.js`), con el mismo formato.
- **Una sola vista para todos:** cada paso enseña lo básico y guarda lo profesional en su cajón **MÁS AJUSTES** (con el número de ajustes cambiados). Junto al logo, **AYÚDAME A ELEGIR** abre un asistente de preguntas sencillas; encima de los resultados, la frase del resultado y **COMPARTIR**. Los enlaces antiguos con `?vista=simple|pro` siguen funcionando.

Desde la v10.29 **no hay versión clásica**: `led.html` y `clasica.html` solo llevan los enlaces antiguos a la portada, y cualquier parámetro antiguo (`?led`, `?clasica`, datos) se quita al entrar.

SCREENS es uno de los apartados de AVHUB, cada uno con su subdominio: screens, systems, adposter, vjshow y msgame (`*.mediaservi.com`); avhub.mediaservi.com los reúne.


## Icono

Icono de pestaña y de app: el isotipo original de la app, con su color. El icono en estilo de placa de noviembre de 2026 se retiró el 29-11-2026 por decisión de Josep.

## Para qué sirve

Para pasar de una petición como *"pantalla led para exterior de 6x2 metros que se lea bien a 4 m"* a una propuesta técnica verificable: modelo de cabinet o proyector, número de equipos, resolución, peso, consumo, líneas de señal y eléctricas, electrónica y mediaserver, esquema de conexión, planos técnicos de señal y de alimentación, lista de material y PDF.

## Funciones

**Comunes a todas las vistas**
- **Cabecera:** logo (nuevo cálculo), familia AVHUB y botones redondos: información, datos del proyecto, PDF, nuevo cálculo, idioma (castellano, inglés y catalán) y tema (gris oscuro / gris claro, el mismo en todas las vistas).
- **Modo y petición:** Una / Varias · LED / Proyección; la petición se escribe, se pega, se dicta o se pasa desde una nota de voz, y se calcula con CALCULAR. Se interpreta con reglas locales, sin servicios externos de IA.
- **Datos del proyecto:** nombre, cliente y observaciones (en una pantalla LED, también las fuentes de vídeo: número, tipo, resolución y distancia). Salen en el PDF.
- **PDF con vista previa:** primero se ve en una ventana al 80 % con pantalla completa, imprimir, guardar y cerrar.
- **Pie:** el aviso de cálculo automático, los créditos de AVHUB y los botones de instalar la app (uso sin conexión) y de avisar de un fallo.

**Una pantalla LED (portada)**
- **Bloques:** entorno y uso, dimensiones, resolución, cabinet (con su ficha y foto), cabinets, electrónica, mediaserver, instalación, señal (con o sin backup, RJ45 o fibra, cosido) y alimentación.
- **Simulación a escala:** la pantalla en su pared, con figura humana y cotas; arriba, botones de CONTENIDO (carta, vídeo de prueba, propio) y de PARED (cemento, madera, mármol, ladrillos con sus variantes, propia). Pared a elegir: hormigón, madera, mármol, tres ladrillos, **sin fondo** o **fondo propio** (una foto subida o un enlace pegado, que se guarda en este navegador).
- **Cableado:** señal, eléctrico, distancia de visionado y esquema de conexión. Con backup, cada puerto lleva un segundo cable por el último cabinet de su cadena. La **manguera** se dibuja como un solo tubo hasta la salida elegida con las flechas ← ↑ ↓ → (4 esquinas y 4 centros de lateral), con el número de cables.
- **Lista de material** completa (cabinets, fuentes, cable HDMI PureLink según la distancia, mediaserver, electrónica, fibra, Cat6, distribución eléctrica, PC de control).
- **Planos técnicos (v10.94):** con PLANO · Técnico, el cableado de señal pasa a plano con «tarjeta-puerto-orden», X/Y/W/H en píxeles, E/S y redundancia, y el eléctrico a circuitos en cascada con su entrada de corriente, cada uno con su cuadro de información.
- **PDF de tres hojas:** resumen con simulación y datos; esquema, cableados y material; planos técnicos de señal y de alimentación.

**Varias pantallas, sala inmersiva y proyección (consola)**
- **Mandos** en las dos primeras columnas: tipo, tamaño y distancias (medidas, elevación, distancia del público, techo, puertas y obstáculos), luz y superficie, material, ajuste del equipo y electrónica o mediaserver; cada bloque con su RESTABLECER. Si no caben, los que no se usan se pliegan con su resumen.
- **Simulación a escala en 3D** (three.js): seis vistas en la propia caja (exterior, dentro, planta, lateral, frontal y cenital); contenido: carta de ajuste, **simular** (vuelo de dron en 3D sobre pirámides aztecas en la jungla) o propio; **indicadores** (rótulos, cotas, avisos, figuras y safety zone) que se encienden o apagan; se puede ver en grande. Cada proyector se dibuja con **el cuerpo de su familia** (`screens/cuerpos.js`), a su medida real y en gris medio, y el haz sale de su óptica.
- **Resultados:** tabla por superficie, vistas técnicas de proyección (lateral, frontal y cenital, con el proyector arrastrable), posición, sombras, electrónica y equipo elegido; y las **seis cifras clave** en su fila.
- **PDF** con la captura 3D, los resultados, la electrónica y los equipos.
- **Proyectores:** Epson, Vivitek y Christie, cada cuerpo con sus ópticas compatibles (relación de proyección, desplazamiento, tamaño de imagen y chasis de cada combinación), dentro de la app y sin conexión. Las marcas se encienden y se apagan; en automático manda la prioridad EPSON > VIVITEK > CHRISTIE: la siguiente marca solo sale si con la anterior no hay una instalación limpia.

**Software de los reproductores NovaStar:** con un Taurus (TB, TU) o un TCC en el proyecto, RESULTADOS y el PDF recomiendan VNNOX (nube) y ViPlex (Express y Handy, red local), con su resumen y el enlace a su página oficial (`comun/software.js`, logotipos en `comun/img/soft/`).

**Fichas y motor común:** cabinets, proyectores, electrónicas y mediaservers se muestran con la misma ficha (`comun/ficha.js`, `comun/ficha.css`); el motor de electrónica es común (`comun/electronica.js`: NovaStar MCTRL, VX Pro, NovaPro, COEX MX, MBOX, reproductores Taurus TB y TU y H Series, con tarjetas de salida y de entrada, backup, escalador y fibra con CVT10 Pro; mediaservers NovaStar ET y PIXELHUE X400; switchers PIXELHUE). Los equipos salen de **una lista por marca** (`comun/equipos.js` de fábrica) que se gestiona desde el panel AVHUB ADMIN (EQUIPOS): lo guardado allí sustituye a la de fábrica sin publicar la app.

**Otras páginas:** `admin/anuncios.html` (AVHUB ADMIN: firmas, newsletter y catálogo) y `configuradores/` (compara SCREENS con el configurador oficial de TRAULUX).

## Datos

La app obtiene el catálogo en vivo del panel AVHUB ADMIN (la hoja de Google Sheets está desconectada desde la v10.63) y lo guarda cifrado en el dispositivo; no se expone como tabla ni se puede exportar. Nunca usa datos de muestra: sin conexión y sin copia guardada, avisa de que no se ha podido cargar el catálogo.

## Tecnología y despliegue

JavaScript sin compilación: módulos en `vista/` (portada y consola), `screens/` (cálculo de la consola, three.js r160 en `assets/lib/three/`) y `comun/`; PDF con html2canvas-pro y jsPDF (`pdf.js`, `assets/lib/pdf/`). Fuentes Inter y Share Tech Mono incluidas. Rutas relativas: funciona igual en GitHub Pages y en Netlify. `sw.js` guarda una copia para usarla sin conexión.

## Ramas

- `main`: versión oficial y pública, aprobada.
- `beta`: última entrega para pruebas; `beta-anterior`: la entrega previa. Solo pasan a `main` cuando se aprueban.

## Estética (AVHUB)

Bloques en burbuja sobre gris (tema gris oscuro o gris claro), cabecera oscura con los logos en sus colores, lima de SCREENS (`#c6e04a`) para lo seleccionado, violeta (`#b03cff` → `#7a00e0`) para CALCULAR, y un color de acento por bloque (azul, lima, violeta, ámbar, magenta, rojo). Tipografía **Inter** para textos y botones y **Share Tech Mono** para datos y medidas. Ningún texto se parte ni se corta: si no cabe, se reduce. El PDF sale en claro sobre papel blanco.

## Aviso

*Cálculo automático que puede contener errores: revísalo antes de presupuestar o instalar.* Es el mismo en todas las apps de cálculo de AVHUB, en pantalla y en el PDF. El pie del PDF es el mismo de la pantalla: el aviso con su triángulo y, debajo, «SCREENS vX.Y año forma parte del proyecto AVHUB ideado por el fundador de mediaservi.com».

## SYSTEMS

Los calculadores de audio y escenario que nacieron aquí (primero como «Hardware») son ya una app propia, **SYSTEMS**, con su repositorio (`mediaservi/SYSTEMS`) y su dirección (systems.mediaservi.com). Este repositorio vuelve a contener solo SCREENS.

## Cambios de la versión actual (v12.3)
- **Vistas técnicas legibles en el ordenador:** en el bloque de cifras de la consola (proyección y salas), las tres vistas pequeñas (lateral, frontal y cenital) llevan la letra en proporción a la miniatura: pasa de unos 5 px a 10 px en 1366 × 768. La vista en grande no cambia.

## Cambios de la v12.2
- **Varias pantallas LED y sala inmersiva LED también filtran por entradas:** las fuentes de vídeo que nombra la petición («2 HDMI 2.0 y un DP 1.4», «12G-SDI», «HDMI 2.1») pasan al cálculo de la electrónica, como en la portada de una pantalla: van delante los equipos que las aceptan y se avisa de lo que falta.

## Cambios de la v12.1
- **Entradas de los equipos NovaStar, según la ficha del fabricante:** VX600 Pro y VX1000 Pro (1 HDMI 2.0, 2 HDMI 1.3 y 1 3G-SDI) y VX2000 Pro (2 HDMI 2.0, 4 HDMI 1.3, 1 DP 1.2 y 1 12G-SDI). Ya no salen como «sin datos de entradas».
- **Reproductores asíncronos sin entrada de vídeo** (TB10 Plus, TB30 y TCC160): quedan fuera cuando el proyecto lleva una fuente de vídeo.
- **Serie H con 12G-SDI:** tarjeta H-INPC-1X12GSDI (1×12G-SDI + loop). Con HDMI 2.1 o DP 1.4, la tarjeta 1×HDMI 2.1 + 1×DP 1.4, marcada para consultar disponibilidad.

## Cambios de la v12.0
- **Proyectores Vivitek DU7099Z y DU7199Z:** 8000 y 9000 lúmenes, como en el catálogo de Charmex (versión actual de la serie; el DU7299Z sigue en 10000).
- **Desplazamiento de lente de la serie DU7000Z:** vertical +50 % / −45 % y horizontal ±12 %, el rango de trabajo que da el fabricante (antes se usaba el máximo mecánico).
- **DU9057Z y DU9059Z:** desplazamiento vertical ±50 % (antes −30 % hacia abajo); lo heredan sus ópticas sin dato propio.
- **Ópticas D86/D88 de la serie DU7000Z:** imagen mínima de cada una y rendimiento de brillo (la D86-1929 rinde el 89 %); se añade la D88-SMLZ01 (2,22–3,67:1).
- **Óptica 0,8–1,2:1 de los DU5051Z/DU5053Z:** foco máximo 5,25 m.

## Cambios de la v11.99
- **Un solo archivo de conectores** para SCREENS y SYSTEMS: `comun/conectores.js` (los 20 tipos de ENTRADAS con su dibujo, su generación y su resolución máxima). La portada ya no lleva su propia copia.
- **Escalera de equipos por píxeles:** el procesador recomendado es el peldaño más pequeño que cubre la pantalla. En «Equipos del proyecto», una regla con todos los peldaños, dónde cae el proyecto y el equipo elegido.
- **Taurus pequeño para pantallas pequeñas:** hasta 650.000 px (BRIAN `elec.tbPequeno.maxPx`) va delante el reproductor más pequeño con entrada HDMI, que hace de controladora y escala la imagen del ordenador.
- **Filtro por entrada y tarjetas de entrada:** el procesador se elige por las ENTRADAS pedidas (familia y generación que hace falta para la imagen). Fuera los que no tienen esa entrada (con 12G-SDI ya no sale un equipo sin SDI); con adaptador o sin datos de entradas, detrás y avisado. En los equipos modulares (serie H y MX), una tarjeta de entrada por cada familia pedida. «Sin procesador» dice también la entrada que falta.
- **Accesorios de las fuentes** en el despiece y en la lista de material: conversores analógicos a HDMI, receptores HDBaseT, decodificadores NDI, pasarelas ST 2110, conversores HDMI por fibra y adaptadores DP ↔ HDMI.
- **Carga por puerto con 3D y HDR** (Señal, fila IMAGEN): con 3D activo cada puerto carga la mitad de píxeles (BRIAN `elec.factor3D`, 0,5) y el HDR va siempre a 10 bit, con los equipos de 8 bit fuera. La capacidad de cada procesador se compara con los píxeles equivalentes a 60 Hz y 8 bit.
- **Cableado de señal y eléctrico con su carga:** cada tarjeta de puerto dice el % de píxeles que lleva y cada línea sus amperios, con una barra de carga.
- **Móvil · planos legibles:** en el teléfono, los dibujos de CABLEADO (señal, eléctrico, distancia, esquema y planos técnicos) se ven al tamaño que hace falta para que la letra no baje de 11 px y se desplazan de lado; los mandos de cosido, manguera y plano se quedan fijos encima.
- **Móvil · «Nuevo cálculo» se puede deshacer** también en varias pantallas, proyección y salas: un aviso con DESHACER recupera lo de antes durante unos segundos.
- Textos en español, inglés y catalán. Caché nueva `screens-offline-v178`.

## Cambios de la v11.98
- **Contador de visitas anónimo y sin cookies**, el mismo de la portada de AVHUB: al abrir SCREENS en su dirección publicada manda al panel solo el sitio, la página, las etiquetas utm del enlace y el dominio de procedencia. Sin cookies, sin identificadores, sin guardar nada en el navegador; respeta «Do Not Track» y «Global Privacy Control»; no cuenta en beta, en local ni dentro de un marco. Va en `credito.js`, común a todas las apps.
- **Aviso legal y PRIVACY.md al día:** ya no dicen «sin analítica», sino que solo se cuentan las visitas de forma anónima (es/en/ca).
- La portada ya no borra de la dirección las etiquetas `utm_source`, `utm_campaign` y `utm_content`, para que el contador sepa de qué campaña llega la visita.
- Caché nueva `screens-offline-v177`.

## Cambios de la v11.97
- **Lúmenes pedidos por escrito = lúmenes del cuerpo:** quien pide «un proyector de 20.000 lm» nombra la gama del proyector, no lo que queda con la óptica puesta. Antes, un EB-PU2220B (20.000 lm) con la ELPLM11 (19.000 lm) quedaba fuera; ahora entra, y la tarjeta sigue mostrando los lúmenes reales con la óptica. Ajuste de BRIAN `proy.lumenes.porCuerpo` (1 = cuerpo, 0 = combinación). Vale para Epson, Vivitek y Christie.
- **«WUXGA» filtra:** escrito en la petición, AUTO elige solo proyectores de 1920 × 1200, igual que «4K» solo elige 4K. El veredicto lo muestra («≥ 20.000 lm · WUXGA»).
- Caché nueva `screens-offline-v176`.

## Cambios de la v11.96
- **Sala inmersiva · soporte:** el EB-815E lleva de serie el soporte de techo EUROMET Arakno OMNIA 29600 (±30 cm lateral y en profundidad), confirmado por el PM de proyección; el Arakno Mini 09504 queda como alternativa.

## Cambios de la v11.95
- **Sala inmersiva con el ET2S-G, corregido tras la respuesta de Gestión de Señal:** el reproductor solo tiene 2 salidas activas. Ahora se usa una sola salida HDMI hasta el primer proyector y los demás van encadenados (HDMI Out → HDMI1), con un cable HDMI PureLink entre proyectores; el software reparte un slide de 1920 × 1080 por pared con su corrección geométrica y fusión. Desaparece el adaptador IS101. A más de 15 m se usa un cable HDMI de fibra hasta el primer proyector, porque el HDMI Out del Epson solo emite con la señal entrando por HDMI1.

## Cambios de la v11.94
- **Sala inmersiva como solución, no como kit:** el aviso de los soportes dice «Cada sala es un mundo: la solución se ajusta tras su estudio previo» (es, en y ca).

## Cambios de la v11.93
- **Kit de sala inmersiva, tras la validación técnica:** con hasta 3 proyectores Full HD o WUXGA el reproductor propuesto es el NovaStar ET2S-G (2 HDMI + 1 DisplayPort, una salida por proyector), parámetro de BRIAN `proy.media.preferido3`.
- **Señal con el ET2S-G:** cable HDMI 4K PureLink PI1000 de 10 o 15 m a cada proyector y adaptador activo IS101 en la salida DisplayPort. A más de 15 m, emisor HDBaseT o cable de fibra.
- **Soportes:** se añaden como opción los Arakno OMNIA (±30 cm lateral y en profundidad), con la placa de cada proyector a confirmar con EUROMET; opcionales de audio y control, y un aviso de que cada sala se valida con su estudio previo.

## Cambios de la v11.92
- **Stock interno (solo con la llave):** cuando un cabinet viene en camino, la misma fila del stock enseña la llegada prevista, por ejemplo «* llega 04/12/26 · 258 uds». Antes solo se veía abriendo la ficha de stock.

## Cambios de la v11.91
- **Kit de sala inmersiva de proyección:**
  - El servidor de medios por defecto es el NovaStar ET4S-G (P2), por delante del A4. Se cambia desde BRIAN con `proy.media.preferido`.
  - En ELECTRÓNICA salen los soportes de techo de cada proyector: con el EB-815E, el EUROMET Arakno Mini 09504 (20 kg).
  - Se indican los opcionales Arakno según la sala: columna extensora, brazo de pared para tiro ultracorto, adaptador inclinable y abrazadera de truss.
  - Cada modelo de proyector puede llevar su propio soporte desde BRIAN, con `proy.soporte.<modelo>`.
  - Textos en español, inglés y catalán.

## Cambios de la v11.90
- **Cabinets EN CAMINO** (panel v12.35): si un cabinet no tiene stock disponible pero hay una reposición prevista en el CRM hasta final del mes de dentro de dos meses, en el desplegable de cabinets sale con un **asterisco (\*)** en lugar del punto de stock. Se propone antes que los que van bajo pedido y después de los que están en stock.
- Con el acceso interno (candado verde), la ficha de stock del cabinet añade la línea «\* En camino · reposición» con la fecha y las unidades previstas.

## Cambios de la v11.89
- **Señal a los proyectores** (ELECTRÓNICA en proyección): casilla «Distancia del rack a los proyectores» (por defecto 10 m; también «rack a 25 m» en la petición). Hasta 15 m (BRIAN `proy.senal.cableMax`), un cable DisplayPort a HDMI PureLink por proyector; más lejos, adaptador PureLink IS101 + emisor HDBaseT Pixelhue HDMI-HBT-T al receptor HDBaseT del proyector (EB-815E, EB-805F, L695SE/L795SE/L695SU, PU/PQ; otros con BRIAN `proy.hdbt.<modelo>` = 1), o cable HDMI de fibra FX-I352 si no lo lleva. El cable de red no se incluye. En español, inglés y catalán.

## Cambios de la v11.88
- **Sala inmersiva con ultracortas de óptica fija (EB-815E):** cuando la pared entera no se puede cubrir con lo que admite el proyector, se monta una franja de imagen a lo ancho (una fila, colgada bajo el techo) en vez de elegir una imagen por encima de su máximo y dar la sala por «no realizable». Antes la franja solo se usaba en lugar de varias filas, y el EB-815E solo admite una.
- **La misma altura de imagen en todas las paredes** de una sala con ópticas fijas en una fila: la de la pared más baja (como en el Museu Egipci, 242 cm en las tres).
- **Pared más estrecha que la imagen máxima:** en sala con ópticas fijas, si cubrir la pared pide una imagen mayor que el máximo del proyector (aun fuera de especificación), se usa la mayor que admite y se enmascara lo que sobra a los lados (la frontal de 3,28 m sale con la misma altura de imagen que los laterales de 4,4 m).
- **«3 paredes de 3,5 x 2 m»:** dos medidas que van con las paredes son el ancho y el alto de cada pared (antes salía una sala de 3,5 × 2 m de planta, con las laterales de 2 m).
- **Arranque seguro:** el cálculo de proyección también se carga con la versión en la dirección.

## Cambios de la v11.87
- **Ayuda «i» entera en inglés y catalán:** tres párrafos que salían en castellano (dónde está cada opción, proyecto y PDF, y uso sin conexión).

## Cambios de la v11.86
- **ACCESOS DIRECTOS** al final de la información (botón «i»): la dirección de una pantalla LED, la primera y resaltada; después la general de SCREENS y las de varias pantallas LED, una y varias de proyección y las dos salas inmersivas. Cada línea lleva su nombre (abre la dirección), la dirección entera y COPIAR, en español, inglés y catalán.

## Cambios de la v11.85
- **Arranque seguro tras una actualización:** el cálculo LED y BRIAN se cargan con la versión en la dirección, para que el navegador nunca mezcle un archivo nuevo con otro antiguo guardado (con la v11.84 recién publicada, la portada podía quedarse en blanco).

## Cambios de la v11.84
- **Cuadros por segundo y color de la señal** (ELECTRÓNICA Y SEÑAL): 50, 60 o 120 Hz y 8 o 10 bit. Cada puerto carga los píxeles que le tocan: × 60/Hz y, a 10 bit, × el factor de BRIAN (`elec.factor10bit`), igual que SYSTEMS. A 10 bit quedan fuera los equipos que solo trabajan a 8 bit (BRIAN `elec.bitMax.<modelo>`, según la información de los fabricantes). Cambian las líneas, el cosido y el procesador.

## Cambios de la v11.83
- **La petición escrita entiende las entradas de vídeo:** «2 entradas HDMI 2.0 y NDI», «12G-SDI», «DP 1.4», «HDMI 2.1», «DVI», «HDBaseT»… se ponen solas en ENTRADAS (con el número de cada una) y cuentan para elegir el procesador.

## Cambios de la v11.82
- **El esquema de conexión dibuja las fuentes con su conector:** cada fuente lleva el dibujo de su conector, el color de su generación (1080p · 4K30 · 4K60 · 8K · IP) y su nombre («HDMI 2.0», «NDI»…), y la flecha hacia la electrónica dice las entradas elegidas («2× HDMI 2.0 · 1× NDI»). También en el PDF. Las fotos del frontal y la trasera de cada procesador ya salían en «Equipos del proyecto», con zoom.

## Cambios de la v11.81
- **Soluciones comparables:** en «Equipos del proyecto», cada procesador alternativo lleva ELEGIR. El elegido pasa arriba y marcado, y cambia el cálculo y el PDF; «Volver a la recomendada» lo deshace. El desplegable del bloque ELECTRÓNICA sigue igual.

## Cambios de la v11.80
- **Pantallas enormes repartidas en varios procesadores:** si ningún equipo solo cubre la pantalla, se reparte en zonas (columnas, o columnas y filas si es muy alta) y cada zona puede llevar también un procesador modular de la serie H. Hasta 8 equipos (parámetro de BRIAN `elec.reparto.maxEquipos`). Ejemplo: 60 × 30 m a pitch 1,5 con backup → 6 × H Series H20, en lugar de «sin procesador».

## Cambios de la v11.79
- **«Sin procesador» explicado:** si ningún procesador cubre el proyecto con las opciones elegidas, el bloque ELECTRÓNICA nombra los dos más cercanos y lo que les falta (capacidad, ancho o alto máximo, puertos RJ45, salida de fibra, escalador) y qué probar. En «Equipos del proyecto», la tabla con los cuatro más cercanos. En español, inglés y catalán.

## Cambios de la v11.78
- **Controladoras COEX KU20 y MX20 · tamaño máximo de imagen:** la lista de fábrica pasa de 4096 × 4096 a 3840 × 2560, como en sus fichas técnicas y en la lista del panel AVHUB ADMIN.

## Cambios de la v11.77
- **Icono de la app instalada:** ficha oscura a sangre con el isotipo todo lo grande que cabe sin que el móvil lo recorte (del 80 al 85 % del lado; en la versión recortable de Android, lo que cabe en su círculo seguro).

## Cambios de la v11.76
- **Icono de pestaña:** el isotipo solo, sin placa de fondo, con su color y ocupando toda la extensión (un píxel de margen a 32 px).

## Cambios de la v11.75
- **Icono de pestaña y de app:** vuelve el isotipo original con su color. Se retira el icono en estilo de placa de noviembre.

## Cambios de la v11.74
- **Desplegable de cabinets · el indicio de stock se ve en todos los equipos:** los modelos con stock llevan un punto discreto (●) detrás del nombre. El fondo de color de la lista se mantiene donde el navegador lo pinta; en Mac y en el móvil, donde la lista la dibuja el sistema, el punto es lo que se ve. Sigue siendo el único indicio público de stock.

## Cambios de la v11.73
- **Columna de los pasos sin franjas vacías:** los bloques de un paso abierto van pegados arriba, uno tras otro; el sitio que sobra queda abajo.

## Cambios de la v11.72
- **RESULTADOS ya no se corta** en pantallas de poco alto (portátiles de 720–860 px o ventanas reducidas). Si no cabe:
  1. Medida real, Instalación, Señal y Alimentación pasan a pestañas pequeñas, con una a la vista.
  2. «Por qué este equipo» se queda en su primera línea.
  3. En último caso, el detalle se desplaza dentro de su caja.
- En pantallas grandes (1920 × 1080 o más) se ve todo como antes.

## Cambios de la v11.71
- **ENTRADAS como tarjetas de conector** (Electrónica y señal): 20 tipos dibujados con su forma (HDMI 1.3/1.4/2.0/2.1, DP 1.1/1.2/1.4, DVI, VGA, CVBS, 3G/6G/12G-SDI, HDBaseT 2K60/4K30, NDI, RJ45 IP, ST 2110 25G, fibra y USB). Cada tarjeta lleva una franja de color por generación (1080p · 4K30 · 4K60 · 8K · IP), su contador −/+ y la resolución máxima al pasar por encima. La tarjeta «+» añade otro tipo.
- El cálculo de la electrónica toma el total de entradas, la familia (HDMI, DP, SDI o varias) y si alguna es 4K. Las que necesitan algo más se avisan: VGA y CVBS con conversor, NDI, RJ45 IP y ST 2110 con decodificador o tarjeta IP, fibra con un conversor en cada extremo, USB con reproductor, y 8K con un procesador de serie H o MX.
- La lista de material separa las fuentes por tipo de conector, y el resumen del bloque plegado dice qué entradas hay.

## Cambios de la v11.70
- **Formato estándar primero:** si la pantalla es 16:9 (o 4:3, 21:9, 32:9, 16:10…) por píxeles o por medida, se destaca así y debajo va el decimal (16:9 · 1,78:1). Se aplica en el cuadro de datos de la simulación, en el rótulo de la carta, en Dimensiones y en el PDF.

## Cambios de la v11.69
- **El cartel de elevación ya no tapa el resumen de abajo:** cuando no cabe entre la pantalla y el suelo, se coloca encima de la cota de ANCHO.

## Cambios de la v11.68
- **Botones en los carteles de medidas de la simulación:** ANCHO con flechas para una columna de cabinets menos o más, y ALTO con flechas para una fila más o menos (icono cuadrado). La elevación se sube y se baja 10 cm desde su propio cartel (icono redondo).
- **Cartel de elevación técnico:** «Elevación 90 cm» en texto blanco con halo oscuro, sin fondo ni bocadillo, legible sobre cualquier pared; sale siempre (si no cabe bajo la pantalla, encima de la cota de ANCHO).
- **Se quita la barra ELEVACIÓN DESDE EL SUELO de arriba:** solo queda la línea de contenido y texturas.
- Los botones no salen en la captura, en el PDF ni en la vista en grande.

## Cambios de la v11.67
- **Producto en RESULTADOS:** en los bloques que nombran un equipo (Instalación = el cabinet; Señal = el procesador), si hay sitio, su foto oficial (el ojo abre las fichas en grande) y los enlaces a su PDF y a su página (charmex.net, traulux.net o el fabricante). Si no cabe, primero se quita la foto y después la tira.
- **Pantalla de proyección real:** al proyectar sobre una pantalla, SCREENS propone un modelo real de charmex.net (ORAY, Da-Lite, Stumpfl…) de la misma proporción y la medida más cercana, con su PDF y su página; si no hay ninguno, lo dice (pantalla a medida o pared preparada). También en el PDF.
- **Semáforo en «¿Qué hago?»:** cada solución lleva en su lateral el verde (cumple) o el ámbar (fuera de especificación).

## Cambios de la v11.66
- **«Que quepa» nunca se pasa de la medida.** El margen del 5 % es una opción aparte, «Hasta +5 %», con su aviso. Si en el hueco no cabe ni un cabinet, se avisa en rojo, se dicen los modelos que sí caben y la elección automática prefiere los que caben.
- **Etiqueta de formato exacta:** FHD, 4K, QHD, HD u 8K solo si el lienzo es ese estándar en ancho y alto (±3 %); si no, se enseña la proporción (3840 × 2112 ya no es «FHD»).
- **Lo que sobra o se pasa, por eje:** «sobran 50 cm de ancho · se pasa 31 cm de alto».
- **Receiving card legible:** del texto del catálogo se quedan los modelos de tarjeta reconocibles (por ejemplo, «A8S-N»).
- **Salidas de la fuente por ancho de banda:** unos 8,85 Mpx por salida HDMI 2.0 / DP 1.2 a 60 Hz, plegando la imagen en tiras (una tira de 7680 × 540 cabe en una salida).
- La alternativa en 16:9 solo se propone si la pantalla ya se parece a un 16:9.
- Umbrales nuevos ajustables desde el panel AVHUB ADMIN.

## Cambios de la v11.65
- **Controles de la simulación, pulidos:** icono de subir archivo nuevo y centrado; la elevación se sube y se baja con flechas técnicas (flecha con su cota). Las variantes de los ladrillos salen dentro del propio grupo PARED, en círculos.
- **Nunca pisan el dibujo:** los controles prueban tres disposiciones (en fila, en dos filas, compacta) y se quedan con la primera que no toca los cuadros de datos, las cotas ni la pantalla; si ninguna cabe, se reducen un poco.

## Cambios de la v11.64
- **Personalizar la simulación sin ventanas:** bajo ELEVACIÓN DESDE EL SUELO, al mismo ancho, dos grupos de botones. CONTENIDO: carta de ajuste, vídeo de prueba de mediaservi.com (en bucle) y contenido propio (vídeo, foto o enlace). PARED: cemento, madera, mármol, ladrillos y pared propia. Con ladrillos salen unos círculos con sus variantes de color. Nada de esto sale en la captura.
- **Electrónica y señal juntas:** el backup y la conexión (RJ45 o fibra) están ahora en el mismo apartado que el procesador y el escalador.
- **Lo elegido, a la vista:** cada apartado plegado enseña en su cabecera lo que tiene elegido (procesador, backup y conexión; mediaserver o «No»; medida; pitch…), y la cabecera del paso 4 dice también el backup y el mediaserver.

## Cambios de la v11.63
- **Software NovaStar (VNNOX y ViPlex):** si el proyecto lleva un reproductor NovaStar (Taurus TB y TU, TCC), RESULTADOS y el PDF avisan y recomiendan sus aplicaciones oficiales, con un resumen de lo que permiten en control y en gestión de contenido. Pulsando en el logotipo de cada una se abre su página oficial; en el PDF va además su dirección escrita. En la portada LED y en varias pantallas LED, en los tres idiomas.

## Cambios de la v11.62
- **Proyector fuera del público:** sin distancia fijada, el proyector se coloca 1 m más cerca de la pantalla que el público (antes quedaba justo a su distancia, entre la gente y haciendo sombra).
- **4K filtra:** pedir «4K» en la petición escrita elige solo proyectores 4K (antes se decía «no usado»).
- **PDF más completo:** lo que SCREENS ha entendido de la petición (con los supuestos) y «Por qué este equipo», en proyección y en la pantalla LED; en LED también una alternativa de pitch más económica que sigue nítida y la misma pantalla en 16:9.
- **Cifras limpias:** la resolución a menos del 0,1 % de la nativa sale redonda (3840, no 3839); con blending, la medida y la diagonal son las de la imagen conjunta, con dos decimales.
- **Tablet vertical:** las tres cifras del veredicto en una fila.
- Umbrales nuevos ajustables desde el panel AVHUB ADMIN.

## Cambios de la v11.61
- **Por qué este equipo también en la pantalla LED de la portada:** qué cubren los cabinets, desde qué distancia se ve nítida (y a qué distancia está el público) y por qué se ha elegido ese cabinet.
- **Reparto en trifásica:** con tres líneas o más, ALIMENTACIÓN y el PDF dan la corriente de cada fase (L1/L2/L3, 400 V) con las líneas alternadas entre fases.
- **Estructura solo con datos oficiales:** el PDF indica que el colgado y el apilado no se calculan mientras el fabricante no publique esos datos.
- Umbrales nuevos ajustables desde el panel AVHUB ADMIN.

## Cambios de la v11.60
- **AYÚDAME A ELEGIR en tres fases fijas:** en lugar de «Paso X de Y» (que cambiaba según las respuestas), arriba se ven siempre las mismas tres fases, DÓNDE · TAMAÑO · AJUSTES, con su barra; la barra nunca retrocede.
- **Accesibilidad:** las vistas a escala (lateral, frontal y cenital) se anuncian con su nombre en los lectores de pantalla, en los tres idiomas.

## Cambios de la v11.59
- **COMPARTIR con enlace:** además del resumen en texto, copia un enlace que abre el mismo cálculo (en el móvil, abre el menú de compartir del teléfono). El estado va en el propio enlace, tras el «#»: no pasa por ningún servidor.
- **Recibo de la petición:** lo que SCREENS ha entendido de la petición escrita queda fijo arriba de RESULTADOS (antes flotaba unos segundos y tapaba títulos); se cierra con × o al tocar cualquier dato a mano.
- **Por qué este equipo:** en RESUMEN, tres razones sacadas del cálculo (qué cubre, qué brillo y contraste da con la luz del sitio y por qué se ha elegido).

## Cambios de la v11.58
- **Sin blending absurdo en pantallas pequeñas:** con mucha luz, una pantalla de menos de 6 m ya no se resuelve con 3 o 4 proyectores; SCREENS recomienda LED o monitor de gran formato, pantalla ALR o controlar la luz.
- **Contraste por uso:** entre 10:1 y 15:1 la imagen es válida para presentaciones y visión pasiva y ya no sale como aviso (sigue en su cifra); por debajo de 10:1, aviso.
- **Salas inmersivas más limpias:** lo que sobra de imagen arriba o abajo dentro del recorte admitido se enmascara y ya no es un aviso.
- **Entradas validadas:** una medida vacía, cero, negativa o desorbitada (sala de más de 60 m, alto de más de 20 m, pantalla de más de 100 m), una luz negativa o una ganancia fuera de rango ya no se calculan: SCREENS dice qué dato revisar (antes podía salir en verde o colgar la página).
- Vivitek DU7099Z y DU7199Z con los lúmenes de la hoja del fabricante también sin conexión (7.600 y 8.600).
- Umbrales nuevos ajustables desde el panel AVHUB ADMIN.

## Cambios de la v11.57
- **Modo claro legible:** el botón AYÚDAME A ELEGIR, el icono de la simulación, el veredicto (estado, punto y texto), el contador de AVISOS, las pestañas en azul, los criterios ✓ / ✗, el aviso de contraste y las referencias de las fichas de equipo ya se leen bien sobre fondo claro.

## Cambios de la v11.56
- **RESULTADOS con el veredicto primero** (pantalla LED, una proyección y varias pantallas): arriba el estado en una palabra (LISTO PARA OFERTAR, REVISA N AVISOS, FALTAN DATOS DEL CATÁLOGO o NO RECOMENDABLE) con el primer aviso, y debajo solo las 3 cifras clave, cada una con su criterio (✓ / ✗): en LED, resolución frente a la distancia del público, consumo con sus líneas de 16 A y señal; en proyección, brillo frente al objetivo, contraste frente al mínimo recomendado y distancia frente al zoom.
- El botón **DETALLE**, junto a las pestañas, enseña las 6 cifras de siempre; se recuerda mientras dura la sesión. No se ha quitado ningún dato.

## Cambios de la v11.55
- **Vídeo de prueba sin subtítulos:** el vídeo de mediaservi.com de la simulación sale siempre sin subtítulos (la traducción automática quedaba mal).

## Cambios de la v11.54
- **La petición escrita entiende el sitio:** en salas de uso diario (reuniones, aulas, despachos), «sala de 6 × 4 m» es la sala y SCREENS deduce el tamaño de la pantalla (regla 4-6-8) enseñándolo como supuesto; en pabellones y naves la medida sigue siendo la de la imagen. Las ventanas o el sol suben la luz ambiente, y se entiende dónde se sienta el público.
- Una petición LED escrita en la consola llega entera a la pantalla LED (medida, escaparate, sol y distancia).
- **Contenido de la simulación:** un solo vídeo de prueba, el de mediaservi.com, recortado y en bucle; para otro contenido, enlace propio o subir imagen o vídeo.

## Cambios de la v11.53
- **LED: nunca «Sin avisos» con datos que faltan.** Si al cabinet le falta el consumo, el peso o la receiving card en el catálogo, se dice qué no se ha podido calcular; sin consumo, no se dibuja un reparto eléctrico inventado.
- **Medida pedida:** aviso cuando la pantalla con cabinets enteros se aparta más de un 10 % de lo pedido (con la alternativa de «Lo más cercano» y el límite de filas del HOLO). «Que quepa» admite pasarse hasta un 5 % para no perder una fila o columna entera, y lo avisa.
- **Alimentación:** la corriente dice de dónde sale (dato del fabricante o cálculo con factor de potencia 0,8), cada línea de 16 A se carga como mucho al 80 % y se da el calor en BTU/h.
- **Electrónica:** con el escalador en «Igual» también se ofrece la serie H; una pantalla que no cabe en un solo procesador se reparte entre varios, con su aviso de fuente sincronizada.
- **Pitch frente a distancia:** aviso cuando el público está más cerca de lo que permite el pitch.
- **Entradas validadas:** una medida vacía, negativa o desorbitada ya no se calcula a ciegas.
- Textos nuevos en castellano, inglés y catalán; umbrales ajustables desde el panel AVHUB ADMIN.

## Cambios de la v11.52
- **Salas inmersivas con el brillo justo:** la propuesta automática ya no elige pocos proyectores muy potentes para una sala pequeña a oscuras; prueba todos los modelos de cada marca de menos a más lúmenes y avisa si el brillo es excesivo.
- **Suelo inmersivo posible:** el suelo ya no se calcula con ultracortas plegadas (no proyectan bajo su vertical) ni con imágenes fuera de lo que da la óptica, y entra en el veredicto (avisos de suelo y de solape alto). Si los cenitales chocan, se apartan dentro de su desplazamiento de lente.
- **Lentes por encima de la cabeza:** en salas, ningún proyector con la lente por debajo de 2,1 m (o del margen al techo en salas de techo bajo); a la altura de las personas sale en rojo.
- Los umbrales nuevos se ajustan desde el panel AVHUB ADMIN.

## Cambios de la v11.51
- **Fotos de los proyectores Vivitek:** la ficha de cada proyector Vivitek enseña ya su foto oficial.

## Cambios de la v11.50
- **Todos los datos del cálculo, ajustables desde el panel AVHUB ADMIN:** también la ficha de cada combinación de proyector y óptica (relación de tiro, lúmenes, desplazamiento de la óptica, imagen mínima y máxima, máximo fuera de especificación y foco), los criterios de AUTO (brillo objetivo, contraste para preferir una sola imagen, blending por brillo, puntos por marca) y las capacidades de la electrónica LED (píxeles por puerto, conversores, ranuras y tarjetas). Sin dato en el panel, el de la ficha del fabricante; el resultado no cambia con los valores actuales.

## Cambios de la v11.49
- **Todo el cálculo con ajuste fino desde el panel AVHUB ADMIN:** además de los umbrales de proyección, salen del panel en vivo las reglas de LED (brillo según el sol y el entorno, distancia de visionado por defecto, encaje del cabinet, tolerancias de pitch y de formato 16:9, píxeles por puerto, líneas de alimentación y tensión, cabinets HOLO), el orden de marcas de proyección, los proyectores preferidos en salas inmersivas y el chasis y la separación de cada proyector. Sin conexión, la última copia guardada; sin dato, el valor de siempre. El resultado del cálculo no cambia con los valores actuales.

## Cambios de la v11.48
- **Parámetros del cálculo en vivo desde el panel AVHUB ADMIN:** los umbrales de la proyección (contraste mínimo, recomendado, analítico y de vídeo; solape mínimo, recomendado y máximo del blending; recorte; holguras entre chasis; proyectores por superficie y luz ambiente de cada uso de sala) se leen en vivo del panel y se guardan para funcionar sin conexión. Si el panel no tiene un valor, se usa el de siempre; el resultado del cálculo no cambia.

## Cambios de la v11.47
- **Desplazamiento de la óptica compartido:** en la vista técnica frontal, la zona posible de la lente es un rombo (lo que se usa en horizontal se resta del vertical), con su explicación al pasar por encima.

## Cambios de la v11.46
- **SIMULAR · de la Luna a la playa, rehecha:**
  - Despegue más lento: se ve el suelo de cráteres y la curva de la Luna al alejarnos, que de lejos queda en sombra con su borde iluminado.
  - La Tierra se queda siempre en la pared frontal y crece hasta llenarla (ya no se escondía bajo el suelo a mitad de viaje); al llegar, la sala se endereza con el horizonte a la altura de los ojos sobre Australia.
  - Bajada atravesando un banco de nubes doradas por el sol del atardecer, que suben a toda velocidad por las cuatro paredes, y salida a la noche sobre el mar hasta la playa.

## Cambios de la v11.45
- **Cuerpos 3D de Christie** en la simulación, cada serie con su forma y la medida real de su chasis (Captiva, Inspire, GS, Jazz, Korus y gran formato).
- **Consejos en el RESUMEN de proyección:** cómo dejar la pared ideal para proyectar y, con blending, cómo se ajusta (curva de mezcla, nivel de negro, corrección de área, brillo y tono, escala y ajuste final).
- **Fotos de los cabinets:** solo las oficiales del fabricante; sin foto oficial, la ficha enseña su dibujo.

## Cambios de la v11.44
- **Varias pantallas LED · petición por modelo:** escribir el modelo por su nombre («UFIX-COB-1.2», «slim fix 2.6 50») lo elige, con su entorno y su uso, como ya hacía una pantalla LED.
- **Salas inmersivas en AUTO:** si el montaje no sale bien (proyectores que chocan, fuera de la sala o franjas sin imagen), SCREENS prueba los demás proyectores de las marcas activas y se queda con el que monta mejor, con la marca preferida por delante. La búsqueda se hace aparte, sin frenar la página, y se recuerda para esa sala. Ejemplo: 8 × 6 × 3,5 m con 4 paredes y suelo pasa de «no realizable» a 10 × EB-L695SE.

## Cambios de la v11.43
- **Fuera de especificación:** en ordenador y TV, el paso solo lleva el botón; el tamaño garantizado y el máximo fuera de especificación salen en el aviso de RESULTADOS. En el móvil sigue todo junto al botón.
- **Móvil en vertical:** barra fija abajo con DATOS · SIMULACIÓN · RESULTADO · COMPARTIR para saltar a cada parte.
- Limpieza: fuera el código de la antigua pantalla SIMPLE (el asistente y la frase del resultado siguen igual).

## Cambios de la v11.42
- **Límites de mosaico del fabricante:** el EB-815E solo mezcla en una fila y con 4 proyectores como mucho; en el resto, hasta 15 proyectores por superficie.
- **Blending en la serie D5000Z de Vivitek:** el DU5051Z y el DU5053Z no lo hacen por sí mismos (solo el DK5153Z); si se elige «En los proyectores», se avisa de que hay que hacerlo en la electrónica.

## Cambios de la v11.41
- **Christie vuelve al cálculo** como tercera marca (EPSON > VIVITEK > CHRISTIE), con sus hojas de datos oficiales; el Crimson WU31 queda fuera por estar descatalogado. En AUTO solo se propone cuando las otras dos no dan una instalación limpia.
- **Blending: en los proyectores o en la electrónica.** Con multiproyección, en AVANZADO › MÁS AJUSTES se elige quién hace la mezcla. Si la hacen proyectores EPSON con 4K Enhancement, se avisa de que lo pierden; en la electrónica, se usa el procesador de blending o el mediaserver.
- **Direcciones directas:** screens.mediaservi.com/led, /proyeccion, /varias-led, /varias-proy, /sala y /sala-led abren cada modalidad.

## Cambios de la v11.40
- **Vista única:** se quita el interruptor SIMPLE · PRO; todo el mundo entra en la misma vista. Lo que tenía SIMPLE pasa a esta vista:
  - **AYÚDAME A ELEGIR** junto al logo abre el asistente de preguntas sencillas (ya no se abre solo al entrar; en el móvil y en la tableta, solo su icono).
  - **La frase del resultado** («Tu proyección…», «Tu pantalla LED…») y **COMPARTIR**, que copia el resumen en texto, encima de RESULTADOS.
  - La guía de tres pasos ya no salta sola: se abre desde INFORMACIÓN.
- **Una pantalla LED · MÁS AJUSTES:** el paso 2 guarda la resolución en su cajón y el paso 3 el reparto de cabinets, con el número de ajustes cambiados. En el móvil todo sigue a la vista, en una columna.
- **Móvil tumbado:** la página entera se desplaza (antes el contenido quedaba en una caja de 165–180 px de alto).
- Los enlaces antiguos con `?vista=simple` o `?vista=pro` siguen funcionando y llevan a la vista única.

## Cambios de la v11.39
- **Vista completa · MÁS AJUSTES en cada paso:** cada uno de los cuatro pasos enseña lo básico y guarda los ajustes profesionales en un cajón «MÁS AJUSTES» dentro del propio paso, con el número de ajustes que has cambiado respecto a los de fábrica. Abrir un cajón cierra el que estuviera abierto; se recuerda cuál dejaste abierto y RESTABLECER de cada paso los devuelve a fábrica. Igual en varias pantallas LED, una proyección y varias proyecciones.
  - LED: paso 2, alto de imagen, elevación, puertas y obstáculos; paso 3, el ajuste del cabinet.
  - Proyección: paso 1, techo, montaje, altura, marcas y proyector; paso 2, la posición de la pantalla; paso 4, orientación, imágenes por pantalla y electrónica.

## Cambios de la v11.38
- **Proyección · regla nueva del cálculo:** cuando algo no se puede hacer de forma normal (no cabe, no cubre, choques, sombras, el proyector elegido no llega o queda una franja sin imagen), el cálculo prueba fuera de especificación:
  - si así se puede, lo muestra fuera de especificación con todas sus advertencias;
  - si no se puede de ninguna manera, el resultado dice «Configuración no realizable» y qué cambiar (medidas, paredes o colocación).
  - Una franja sin imagen que tampoco se cubre fuera de especificación se sigue mostrando con su aviso, porque se puede montar así. El contraste bajo no cuenta como imposible: tiene su propio aviso.

## Cambios de la v11.37
- **Simulación a escala · el contenido de cada pared se dibuja a su altura real.** Cuando parte de la imagen de un proyector cae por debajo del suelo (se pierde), el contenido ya no se dibuja más alto de lo que llega de verdad. Antes, en una sala con ultracortas colgadas, las laterales parecían cubrir más alto que la frontal aunque las cuatro paredes llegan a la misma altura.

## Cambios de la v11.36
- **SIMULAR · transiciones nuevas entre pistas:** las pistas ya no pasan por negro; la que sale y la que entra se funden directamente, al azar en cada corte, con un fundido aditivo (la luz sube y se queda la nueva), un quemado con el borde al rojo que sube desde el zócalo o un quemado por luz (la nueva prende primero por sus zonas más claras).
- **SIMULAR · AVHUB es un ascensor de cristal** que sube por una torre de estilo cyberpunk: una planta por cada app del rack (SCREENS, SYSTEMS, ADPOSTER, VJSHOW y MSGAME) y, arriba del todo, AVHUB. En la pared frontal, la pantalla con la captura real de la app; en las laterales, su logotipo en neón; detrás, la ciudad de noche con lluvia; en el suelo de la cabina, el isotipo de AVHUB con las apps.
- **SIMULAR · de la Luna a la Tierra al estilo de un globo terráqueo:** se despega de la Luna, la Tierra (imágenes de la NASA, de día y con las luces de las ciudades de noche) crece delante, la sala gira hasta tenerla bajo los pies y se baja en picado sobre Australia y la Gran Barrera de Coral hasta entrar en la bruma del mar y llegar a la playa de noche.
- **SIMULAR · Sagrada Família con la orientación real del Eixample:** la montaña con el Tibidabo detrás del ábside, el mar delante de la fachada de la Gloria y Montjuïc hacia el Llobregat; la avenida de Gaudí en diagonal desde la plaza de Gaudí hasta el Hospital de Sant Pau, cortando las manzanas; las torres de la fachada de la Gloria, aún sin construir, ya no se dibujan.

## Cambios de la v11.35
- **Proyección · luminosidad con cada óptica, revisada en toda la gama láser de ópticas intercambiables** según la información del fabricante:
  - ELPLW05 con los EB-PQ2010, EB-PQ2008 y EB-PQ2213: unos 8.750, 7.000 y 11.400 lm (antes se calculaba con la luminosidad completa del proyector).
  - ELPLM08 con los EB-PQ2213, EB-PQ2216 y EB-PQ2220: tope de 10.000 lm (antes 9.600); con el EB-PQ2008, unos 7.700 lm (antes 8.000).
- El resto de combinaciones ya coincidía y no cambia.

## Cambios de la v11.34
- **Proyección · las ópticas que se ofrecen son las de catálogo.** Las ópticas de la serie nueva (referencias acabadas en «H») dejan de proponerse hasta que estén disponibles. Las que tienen equivalente en la serie actual (gran angular W06 y W08; estándar y media distancia M15, M10 y M11) se ofrecen con esa referencia, con las mismas relaciones de proyección, desplazamientos y luminosidad según la información del fabricante. Con el EB-XQ2030B, estas ópticas quedan en 20.000 lm.
- Proyección · el ELPLW05 con el EB-PU2010 da 8.900 lm (antes se calculaba con 10.000), según la información del fabricante.

## Cambios de la v11.33
- **SIMULAR · de la Luna a la playa:** al posarse, la vista gira hacia el mar y la luna llena queda de frente, más baja y más grande, con palmeras en primer término junto al agua. Mientras el vídeo carga ya no asoma el volcán antiguo: se ve un cielo de noche con estrellas.
- **SIMULAR · El Misterio de Ek Chuah:** el título entra bien grande en la pared frontal, en un zoom hacia el espectador, y da paso al alux saltando; a la derecha, la galería de la pantera de jade; a la izquierda, el altar dorado; detrás, el pasadizo del cacao.
- **SIMULAR · WONDERWALK:** el título ocupa la pared frontal y se escribe a pluma, de izquierda a derecha, durante los primeros segundos.
- **SIMULAR · Barcelona:** todo el suelo es panot de flor (se retiran el mosaico hidráulico del centro y el panot hexagonal).

## Cambios de la v11.32
- **SIMULAR · la pista de la Luna cambia de destino:** despega de la superficie lunar con la Tierra delante y, ya sobre el Pacífico, llega en un vuelo en arco a una isla tropical hasta posarse en la playa, de noche: palmeras, luna llena con su reflejo en el mar, nubes en el horizonte y cielo estrellado. Ya no baja al volcán.
- **SIMULAR · WONDERWALK a ritmo de paseo:** el recorrido va ahora del final del bosque al castillo, pasando por el puente, a un tercio de la velocidad anterior.
- **SIMULAR · Barcelona sin paseo:** las fotografías antiguas ocupan cada pared entera (dos por pared, una tras otra, con un fundido a media pista), se colorean como postales iluminadas a mano y se acercan muy despacio. El suelo queda fijo. Se retira la galería con los cuadros.
- **Proyección · solo se ofrece material dado de alta.** La óptica ELPLX04H sale del cálculo (ni en AUTO ni a mano) hasta que esté disponible; sus datos se conservan para activarla entonces.

## Cambios de la v11.31
- **SIMULAR · la pista del volcán pasa a ser un recorrido 3D en 360°:** despegue desde la superficie de la Luna, con sus cráteres y la Tierra delante; llegada a la Tierra y reentrada; caída sobre la isla entre nubes y descenso por la chimenea de basalto, con vetas encendidas, hasta el lago de lava rodeado de tótems y antorchas.
- **SIMULAR · la pista de Barcelona pasa a ser un paseo en 360° por una galería modernista** (suelo de baldosa hidráulica, arrimadero de azulejo, arcos y globos de luz) con las ocho fotografías antiguas colgadas: cada una entra en blanco y negro y se colorea, como una postal iluminada a mano, al llegar a ella.
- Con esto, las seis pistas son imagen en movimiento. Cada vídeo se descarga cuando le toca o cuando va a ser el siguiente, no todos al abrir SIMULAR; mientras uno carga se ve la pista anterior.
- Una pantalla LED · en el tema claro, el rótulo VISTA de la barra de fondos se lee (va en azul claro sobre la barra oscura).

## Cambios de la v11.30
- Desplegable de cabinets · el fondo que señala los modelos con stock pasa del azul al verde del logotipo de Traulux, en su versión oscura o clara según el tema.

## Cambios de la v11.29
- **Desplegable de cabinets · el indicio de stock se ve mejor.** Los modelos con stock llevan ahora un fondo ligeramente distinto en la lista (azulado), en lugar de solo un color de letra casi igual al resto. La lista sigue el tema: oscura en el tema oscuro y clara en el claro. En el móvil, el selector propio del sistema puede no mostrarlo.

## Cambios de la v11.28
- **Petición escrita de una pantalla LED · una petición nueva ya no hereda «exterior» ni «alquiler» de la anterior.** Si se borra del texto la referencia a exterior (o a alquiler) y se vuelve a calcular, el resultado vuelve a interior y a instalación fija; antes se quedaba con lo de la petición previa. Con el mismo texto, lo elegido con los botones se respeta.
- **SIMULAR · la pista de AVHUB pasa a ser un recorrido en 360°:** un túnel de rack con tiras de luz en los colores de la marca, una pantalla por app con su captura real y su logotipo oficial (y enfrente su icono en una matriz de puntos), hasta llegar al logotipo de AVHUB. Paredes y suelo casan en toda la vuelta. Mientras el vídeo carga se ve la pista anterior.

## Cambios de la v11.27
- **Petición escrita · un exterior negado es interior.** «No es necesario que sea de exterior», «no hace falta exterior», «no exterior» o «not outdoor» ya no eligen una pantalla de exterior: se toma como interior, igual que «dentro de…». Vale para una pantalla LED y para varias. Antes bastaba con que apareciera la palabra «exterior».
- **SIMULAR · la pista de WONDERWALK pasa a ser un recorrido en 360°.** Es el camino del propio juego, grabado desde dentro: de la pradera al atardecer, por el bosque y el puente, hasta el castillo de noche, con Mevi por delante. Las paredes dan la vuelta completa sin costuras (frente, lados y lo que queda atrás) y el suelo es el camino que pasa bajo los pies. El título entra al principio y se retira. Mientras el vídeo carga se ven las imágenes fijas de antes.

## Cambios de la v11.26
- **SIMULAR · la pista de El Misterio de Ek Chuah pasa a ser imagen en movimiento.** Cada pared muestra una escena animada original del juego (el alux, el santuario, el pasadizo del cacao y la galería de jade), las cuatro a la vez y al compás, con la cámara entrando en cada sala durante los 12 segundos. En las paredes más anchas que la escena, los lados continúan en penumbra. El suelo de losas recoge en vivo la luz de cada pared (dorada junto al santuario, verde junto al jade). El título oficial entra al principio y se retira. Mientras el vídeo carga se ve la imagen fija de cada escena, como antes.
- El uso sin conexión deja pasar las peticiones de vídeo por tramos, para que el vídeo de la pista se reproduzca y se recoloque bien.

## Cambios de la v11.25
- **SIMULAR · pistas de 12 segundos y transiciones al azar.** Cada pista dura ahora 12 segundos (antes 10) y en cada corte se elige al azar una de doce transiciones, sin repetir la anterior: fundido a negro, quemado, pixelado, destello a blanco, cortina que da la vuelta a la sala, persianas, trama de puntos, fallo de señal, apagado de tubo, mosaico, onda de calor y lluvia. Se aplican a la vez en las paredes y en el suelo.

## Cambios de la v11.24
- SIMULAR · la pista de Barcelona queda con sus ocho fotografías antiguas definitivas, dos por pared: el Moll de la Fusta, la Rambla de les Flors, el Saló de Sant Joan, los monumentos a Prim y a Colón, la escalinata del Park Güell, el Hospital de Sant Pau recién construido y una estación de mercancías con sus trenes de vapor. Todas en dominio público (créditos en `assets/sim/pistas/CREDITOS.md`).

## Cambios de la v11.23
- SIMULAR · en la pista de El Misterio de Ek Chuah el suelo pasa a ser un enlosado como el de las escenas del juego: losas rectangulares desiguales, junta oscura, matas de musgo y muescas, a la luz de las antorchas (antes repetía el emblema del altar, que ya sale en una pared).

## Cambios de la v11.22
- **SIMULAR · las pistas de El Misterio de Ek Chuah y de WONDERWALK usan solo imágenes originales de cada juego:** una escena a sangre en cada pared, con corte exacto en las esquinas, su título oficial en la pared frontal y una imagen propia en el suelo. Cada escena se acerca despacio durante los 10 segundos.

## Cambios de la v11.21
- **SIMULAR por pistas.** El contenido simulado pasa a ser una lista de seis pistas de 10 segundos que se suceden al azar y en bucle, con fundido entre ellas. Todas pintan las cuatro paredes en 360° continuo y también el suelo (casan en el zócalo); cada proyecto enseña solo las superficies que tiene.
  - Vuelo sobre el templo modernista, ahora con un suelo de trencadís.
  - AVHUB: muro de píxeles con los colores de la marca, un haz que da la vuelta a la sala y un rótulo distinto en cada pared.
  - El Misterio de Ek Chuah: una escena del juego en cada pared y un enlosado de piedra en el suelo.
  - WONDERWALK: una escena del juego en cada pared y la pradera en el suelo.
  - Volcán: desde la Luna, con la Tierra en el horizonte, caída y entrada en la atmósfera, y descenso por la chimenea del cráter hasta el lago de lava, con tótems tiki y antorchas.
  - Barcelona: fotografías antiguas que se colorean (pendiente de las fotografías) sobre un suelo de panots y mosaico hidráulico.

## Cambios de la v11.20
- **Lo escrito viaja también desde la vista SIMPLE.** Al saltar de una pantalla LED a varias o a proyección (y al volver) desde SIMPLE o desde su asistente, se conservan las medidas y el resto de datos, igual que en la vista completa.
- Los enlaces con `?modo=` conservan el idioma y el asistente indicados en la dirección.
- En varias pantallas LED, el pie de cada pantalla del esquema (medidas, resolución y líneas) baja a dos líneas en vez de cortarse.

## Cambios de la v11.19
- **El stock es un dato interno.** Los iconos de stock, el rótulo «Por stock» y el aviso de alternativa de alquiler en stock ya no se muestran al público, ni en las fichas ni en el PDF. En el desplegable de cabinets, los modelos disponibles se distinguen solo por el color del nombre.

## Cambios de la v11.18
- **Los controles de vista ya no recalculan.** En varias pantallas y en proyección, cambiar el contenido (carta, simular, propio), los indicadores o el modo del medio repinta solo la simulación: los paneles no se rehacen y el foco se queda en el botón pulsado. La cámara también conserva el foco.
- **Ningún paso se abre recortado.** En la columna de datos de varias pantallas y de proyección, un paso solo se abre si cabe entero; el sitio que sobra se reparte entre los pasos abiertos, sin huecos al pie ni desplazamiento por dentro. Solo un paso que no cabe ni él solo conserva su desplazamiento.

## Cambios de la v11.17
- **El proyecto viaja al cambiar de modalidad.** Al pasar de una pantalla LED a varias o a proyección, y al volver, se conservan las medidas, la elevación, la distancia de visionado, el entorno y el uso, el modelo y la electrónica. Las medidas viajan siempre (al volver a una LED, solo si se trabajaba con una pantalla o con pantallas sueltas); el resto, solo lo que se ha cambiado, para que un salto no altere nada que no se haya tocado. Al recargar la página no se aplica nada.
- **La consola usa su distribución de escritorio desde 901 × 521 px**, igual que la portada: en televisores de 960 × 540 ya no cae a la maqueta de móvil.
- La leyenda de colores ya no recorta el título de Resultados en portátil.

## Cambios de la v11.16
- **Una sola estructura de pantalla para toda la app.** La portada de una pantalla LED pasa a la misma distribución que varias pantallas y proyección: a la izquierda los datos en cuatro pasos numerados (Entorno y uso · Tamaño y resolución · Equipo · Electrónica de control), en el centro la simulación en grande con los planos debajo, y a la derecha los resultados. Los bloques ya no cambian de sitio ni de tamaño al pasar de una modalidad a otra. Se conservan todas las funciones.
- **Resultados con veredicto también en una pantalla LED:** seis cifras clave, un semáforo con los avisos del cálculo y tres pestañas (Resumen, Material y Avisos). Las lecturas que estaban mezcladas con los campos (medida real, peso, consumo, líneas) pasan a esta zona.
- **Tres colores con un solo significado:** verde, lo que tú decides y entra en el cálculo; blanco, lo que sale del cálculo; azul, lo que solo cambia la vista (cámara, contenido, indicadores, fondos, tipo de plano, unidades, pestañas). Hay una leyenda en la cabecera de Resultados y vale para las cuatro modalidades.
- **Pasos que nunca se cortan:** si los pasos abiertos no caben, se pliega el más antiguo; en un portátil pequeño, los apartados de un paso se ven de uno en uno.
- **Cableado sin controles encima del dibujo:** cosido, manguera y tipo de plano van en una tira sobre el plano, en todos los formatos.
- **Misma escala en toda la app:** la portada usa la plantilla de portátil (letra más grande) igual que el resto.

## Cambios de la v11.15
- **Portada de una pantalla LED en portátil:** se retira la recomposición de bloques de la v11.14; la portada vuelve a su distribución de siempre en todos los tamaños.

## Cambios de la v11.14
- **Textos que encogen en vez de cortarse:** el título de cada bloque, el nombre elegido en los desplegables, la medida real y las cuatro cifras de Dimensiones reducen la letra si no caben.
- **Separación entre proyectores según el manual de cada modelo:** EB-815E 20 cm; EB-805F y serie EB-L695SE / L795SE / L695SU 40 cm; EB-PQ 30 cm (con mampara entre equipos). Los modelos sin dato leído siguen con la general de 40 cm.
- **Resultados de varias pantallas y proyección:** las tablas de RESUMEN y TABLAS que no caben a lo ancho pasan a una ficha por superficie, con el rótulo de cada dato encima (antes había columnas escondidas a la derecha); la línea pequeña de las tarjetas de cifras sale entera; el botón CENTRAR de las vistas técnicas ya no se corta en portátil.
- **Petición escrita:** «4K», la retroproyección y un formato que no cuadra con la medida ya no se pasan por alto: se avisa de que no se han aplicado. «Láser» se da por entendido (todos los proyectores del catálogo lo son).

## Cambios de la v11.13
- **Los proyectores ya no se mueven más allá de lo que da su óptica:** al separar dos equipos que chocan o que se hacen sombra, SCREENS solo sube, baja o corre un proyector dentro del desplazamiento de lente que tiene; las ultracortas de óptica fija o plegada no se mueven, porque con ellas se movería la imagen. Una altura marcada a mano no se cambia.
- **En una sala inmersiva ningún proyector va en el suelo:** los EB-815E, EB-805F y las ópticas ultracortas plegadas van colgados, en una sola fila y con la imagen por debajo; lo que no llega hasta el suelo se avisa como cobertura parcial.
- **Separación entre proyectores de paredes distintas según el manual del fabricante:** 20 cm para el EB-815E; en los demás, 40 cm.

## Cambios de la v11.12
- **AUTO busca más allá cuando lo mejor no cubre bien:** si entre los diez primeros candidatos ninguno cubre la superficie (no llega, recorte excesivo, imagen fuera de tamaño o franja sin imagen), se prueban los treinta siguientes. Ejemplo: multiproyección pedida de 14 × 4 m a 16 m, de 1 proyector con un 49 % de recorte (rojo) a 2 × EB-XQ2030B + ELPLM15H (ámbar).

## Cambios de la v11.11
- **Blending para llegar al brillo:** en una pantalla, si con una sola imagen el contraste no llega a 10:1 con la luz del sitio, AUTO propone varios proyectores con blending hasta llegar, y lo avisa. Solo si monta limpio y el veredicto mejora. Ejemplo: pantalla de 16 × 9 m con 140 lx, de 1 proyector con 56 nits (rojo) a 9 en mosaico 3 × 3 con 448 nits (ámbar).

## Cambios de la v11.10
Petición escrita de proyección:
- **Medida pegada a «pabellón», «sala», «nave»…:** si es la única medida, es la de la imagen («proyectar en el pabellón de 16 × 9 m»). Con dos medidas, la del sitio sigue siendo la sala y la otra la imagen.
- **Margen de instalación:** «proyectores en torre de 4 m a 25 m», «entre 8 y 30 m», «between 10 and 20 m» se leen como distancias posibles de los proyectores (AUTO elige dentro de ese margen).

## Cambios de la v11.9
- **Altura del proyector fijada a mano:** manda también con el montaje en AUTO. Por encima del centro de la imagen, el proyector va colgado a esa altura; por debajo, apoyado en ella. Antes, en AUTO, se ignoraba y el proyector se colocaba en el techo o a 0,8 m. La distancia y la medida de la pantalla dichas a mano ya mandaban; AUTO elige el proyector y la óptica que van con ellas.

## Cambios de la v11.8
- **Vivitek D89-UST01 en los DU7099Z, DU7199Z y DU7299Z:** imagen mínima de 124″ (unos 2,66 m de ancho), según los datos del fabricante. Antes se aceptaba una imagen de 2 m con el proyector a 0,75 m, más cerca de lo que permite la óptica.

## Cambios de la v11.7
Salas inmersivas:
- **EPSON EB-L695SE primero:** en una sala inmersiva, AUTO lo elige siempre que monte limpio y dé un contraste de 10:1 en todas las paredes, aunque lleve hasta dos equipos más que otra opción.
- **Salas pequeñas con ultracortas de óptica fija (EB-815E, EB-805F):** cuando cubrir la pared entera obliga a varias filas de proyectores que chocan, AUTO propone una sola fila que cubre todo el ancho y unos 2 m de alto, aunque sea fuera de especificación. El veredicto sale en ámbar y avisa de la franja sin imagen y del modo fuera de especificación. Antes estas salas salían en rojo.
- Esa franja solo se propone si no hay otra instalación limpia que cubra la pared entera (de cualquier marca).

## Cambios de la v11.6
Ópticas Epson, según la herramienta de cálculo del fabricante:
- **ELPLU03S, ELPLW05 y ELPLM08 en la serie PQ2000:** desplazamiento de la lente ±25 % vertical y ±8 % horizontal (antes ±18 / ±6, con lo que se daban por imposibles montajes que caben).
- **ELPLU03S:** ±8 % horizontal en la serie PU2000 e imagen mínima de 80″ también en la serie PU1000.
- **ELPLM08 en PQ2000:** tope de 9.600 lm.

## Cambios de la v11.5
- **Brillo que busca AUTO con luz ambiente:** contraste de 10:1 (antes 7:1). Con la luz de una sala de reuniones (140 lx) propone proyectores con alrededor de un 60 % más de lúmenes; a oscuras y en sala inmersiva no cambia.
- Si ningún equipo llega al brillo buscado, AUTO se queda con el que más se acerca (antes podía ganar uno más flojo por llevar menos lúmenes).
- Central y laterales: cada medida se queda con el proyector que mejor le va a ella sola.

## Cambios de la v11.4
- **Pantalla central de otra medida que las laterales (proyección):** en automático, cada medida lleva el proyector justo para su tamaño, de la misma marca (antes las laterales llevaban el que pedía la central y salían con muchos más lúmenes de los necesarios). El reparto solo se aplica si no empeora nada: ni equipos, ni choques, ni brillo. Con el proyector elegido a mano, ese en todas. En EQUIPO y en el PDF sale también la ficha del proyector de la central.

## Cambios de la v11.3
- **EPSON EB-L795SE:** 7.000 lm (antes 6.000), como en la ficha de producto de Epson.

## Cambios de la v11.2
Petición escrita de proyección:
- **Marca, proyector y óptica nombrados** («proyector Vivitek…», «EB-PU2216B con ELPLU04…»): se leen y el cálculo se hace con ellos. Una referencia que no está en el catálogo se avisa en «No he usado».
- **Número de proyectores** («2 proyectores para pantalla de 8 × 2,5»): en una pantalla activa la multiproyección; si el cálculo no sale con los pedidos, se avisa.
- **Distancia de proyección:** «a 8 m», «desde la cabina a 18 m», «distancia de proyección 11 m» y «throw distance 16 m» se leen como distancia del proyector (no cuando hablan del público, de la altura o de dónde cuelga).
- **«Con mucha luz»**, «sala muy luminosa», «bright room», «molta llum»: 300 lx.

## Cambios de la v11.1
Petición escrita de proyección («escribe lo que necesitas»):
- **Peticiones sin la palabra «pantalla»** («proyección de 6 × 3,4 a 8 m…»): se calculaban con la luz de una sala inmersiva a oscuras (15 lx) y daban por buenos proyectores cortos de luz. Ahora se calculan como una pantalla, con su luz normal.
- **Resolución de vídeo en un pliego** («WUXGA (1920 x 1200)», «resolución 3840 x 2160»): ya no se toma por la medida de la pantalla.
- **«Salón de actos»** ya no se lee como el salón de casa.
- **En inglés, «for a 4 m wide screen»** ya no fija la distancia de proyección en 4 m.
- **En catalán, «des de 25 m»** se lee como distancia, igual que «desde» y «from».
- **Medidas sueltas:** «300 cm de ancho», «3000 mm de ancho», «5 metros de base» y «pantalla de 4 metros» se entienden como el ancho de la pantalla.

## Cambios de la v11.0
- **Proyectores bajo el suelo o por encima del techo:** con las ultracortas plegadas, AUTO podía colocar el proyector fuera de la sala y dar el resultado por bueno. Ahora esa colocación cuenta como que no se puede montar: AUTO busca otra óptica y, si no la hay, el veredicto sale en rojo y lo explica.
- **EPSON EB-L695SE:** relación de tiro 0,515–0,725:1 (antes 0,50–0,70, con la que el proyector quedaba unos centímetros más cerca de lo posible y la imagen no llegaba a cubrir).

## Cambios de la v10.99
Proyección, estado que se quedaba de una configuración a otra:
- **La sala inmersiva arranca a oscuras (15 lx).** Antes solo cogía su luz al pulsar el tipo; con el navegador limpio, tras «Nuevo cálculo» o al restablecer arrancaba a 140 lx y proponía proyectores de 20.000 lm. Ahora la luz por defecto va siempre con el tipo (sala 15 lx, mapping 5 lx, pared 140 lx), salvo que se elija otra.
- **Lúmenes mínimos y tipo de óptica pedidos por escrito:** ya no se quedan de una petición a la siguiente y, mientras estén puestos, un aviso dice que AUTO está eligiendo solo entre eso y cómo quitarlo.
- **Altura de proyector fijada por encima del techo:** se suelta también en pared y en una pantalla (antes solo en la sala inmersiva).
- El aviso de «candado soltado» se enseña una vez, no se queda fijo.

## Cambios de la v10.98
Proyección en AUTO, cinco correcciones:
- **Al salir de MAPPING no se hereda nada.** Pasar por mapping dejaba la pantalla en 10,67 × 6 m y la distancia de proyección fijada a 6 m, y eso se arrastraba a PARED y a la sala inmersiva (de ahí salía el «tiro que no cabe»). Ahora vuelve la pantalla que había y la distancia en automático.
- **Con mucha luz AUTO ya no se queda en rojo si un equipo mayor lo evita.** Sube de cuerpo hasta llegar al contraste mínimo de 7:1 (antes paraba en 250 nits y el propio aviso pedía más lúmenes).
- **Mapping: el brillo que hace falta, no siempre el más potente.** Ya no sale el de 30.000 lm para una imagen de 3 m; el mínimo en fachada es de 80 nits.
- **COLGADO** sin altura fijada baja con su soporte hasta donde llega el desplazamiento de la lente, como AUTO (antes iba pegado al techo y salía rojo).
- **Varias pantallas en arco:** al separar los proyectores para que no se toquen, ya no suben por encima del techo indicado ni se salen del desplazamiento de la lente.

## Cambios de la v10.97
- **Proyección en AUTO: el brillo justo, no el máximo** (aviso de Josep, 24-11-2026: para una sala inmersiva de 8 × 6 m a oscuras proponía proyectores de 20.000 y 30.000 lm). AUTO buscaba siempre el máximo brillo (hasta 250 nits). Ahora busca el que hace falta para un **contraste de 15:1 con la luz del sitio** (como poco 45 nits y como mucho 250) y, entre los que llegan, **el de menos lúmenes**. Esa misma sala pasa de 170.400 lm a 60.000 lm, con proyectores de 6.000 lm. Con mucha luz (140 lx o más) el resultado no cambia: ahí sigue haciendo falta todo el brillo.
- Si entre las primeras combinaciones ninguna queda limpia (chasis que chocan o proyectores dentro de otro haz), AUTO mira más combinaciones antes de proponer una, en paredes y en suelo.

## Cambios de la v10.96
- **Sala inmersiva en AUTO: un candado antiguo ya no estropea el cálculo** (fallo grave avisado por Josep, 24-11-2026). Si quedaba fijada una distancia de proyección de otra sala o de otro modo (por ejemplo 6 m) y la sala nueva tenía 6 m de fondo, AUTO la respetaba y proponía un tiro que no cabe («El tiro no cabe en la sala»). Lo mismo con una altura de proyector fijada por encima del techo. Ahora, en una sala, la distancia fijada que no cabe hasta la pared de enfrente y la altura por encima del techo **se sueltan solas**, se calcula en automático con la óptica que sí cabe y un aviso lo dice. En español, inglés y catalán.

## Cambios de la v10.95
- **Petición escrita en UNA · LED: entiende el modelo, los cabinets y los píxeles** (fallo grave avisado por Josep, 24-11-2026). «UFIX-COB-1.2, 8 × 8 cabinets, 4800 × 2700 mm, 3840 × 2160 píxeles» daba otro modelo y una pantalla de 8 × 8 metros, porque «8 × 8 cabinets» se leía como metros y el nombre del modelo se ignoraba. Ahora:
  - **El modelo por su nombre** (con guiones, espacios o coma decimal) manda sobre el pitch, el brillo y el stock, y pone su entorno y su uso.
  - **«N × M cabinets»** (o columnas × filas) son columnas y filas; **«W × H píxeles»** es la resolución. Sin medida en metros, la pantalla sale de ahí.
  - **Pliegos:** «Medida: 4,20 m de ancho × 2,37 m de alto» manda sobre cualquier otro «a × b» del texto; «Dimensiones del cabinet: 600 × 337,5 mm» y «Resolución por cabinet: 480 × 270 píxeles» describen el cabinet y sirven para encontrar el modelo del catálogo que coincide.
  - **Avisos claros** si lo calculado no cuadra con lo pedido: cabinets, resolución, pitch, brillo en nits o un cabinet que no está en el catálogo. En español, inglés y catalán.
  - En VARIAS, «N × M cabinets» y «W × H píxeles» ya no se toman por metros, y las medidas en milímetros o centímetros («4800 × 2700 mm») se leen bien (antes se tomaban por metros).

## Cambios de la v10.94
- **Direcciones de carpeta sin la barra final (24-11-2026):** con la app ya visitada o instalada, abrir una dirección como `/configuradores` daba «No se puede acceder a este sitio web» (ERR_FAILED), porque el service worker entregaba tal cual la respuesta redirigida por el servidor. Ahora devuelve una redirección limpia; caché renovada (`screens-offline-v95`).
- **Planos técnicos de conexionado en SCREENS LED** (pedido por Josep, 24-11-2026), en el formato que usa el técnico para pasárselos al cliente y con los mismos cálculos de SCREENS:
  - **Plano de señal**: cada cabinet con «tarjeta-puerto-orden» y su X, Y, W, H en píxeles; una línea de color por puerto de datos con el sentido del cosido, **E** (entrada del puerto) y **S** (salida, fin de la cadena); con backup, la **redundancia R** de cada cadena, numerada después de los puertos principales (por ejemplo 5 puertos de señal y los otros 5 de redundancia). Cuadro «Información de la pantalla»: tamaño en píxeles, nombre, modelo, cabinets, píxeles por cabinet, procesador, puertos usados, máximo de cabinets por puerto, cosido y fecha.
  - **Plano de alimentación**: los circuitos de 16 A en cascada, en U entre columnas (o filas), con la flecha roja de entrada de corriente, el paso de cable entre verticales en discontinua (puede necesitar prolongarlo) y un cuadro con circuitos, máximo de cabinets en cascada, consumo por cabinet, consumo de pico, corriente total y la recomendación de protección (diferenciales superinmunizados de curva C, uno por circuito).
  - **En la portada**: el bloque CABLEADO tiene abajo el selector **PLANO · Reparto / Técnico** en las pestañas Señal y Eléctrico (también al verlo en grande); Reparto es el dibujo de siempre con la manguera.
  - **En el PDF**: una tercera hoja con los dos planos sobre fondo claro de plano. En la consola (varias pantallas LED), el PDF añade los dos planos de cada pantalla, con la numeración de puertos de todo el proyecto.
  - Datos opcionales del catálogo que ya se leen si el panel los trae: **cascada** (máximo de cabinets en cascada por circuito; si no está, los que caben en una línea de 16 A) y **wMed** (consumo medio por cabinet en W; si no está, el consumo medio no se muestra).

## Cambios de la v10.93
- **SIMULAR con más vida** (pedido por Josep, 24-11-2026):
  - **Tráfico** por todas las calles: coches de colores y taxis negros con las puertas amarillas, con faros y pilotos encendidos de noche; **personas** por las aceras.
  - Una **patrulla de policía** parada en un cruce con las luces azules y rojas, y una **ambulancia** circulando lejos con sus destellos.
  - **Aviones** a lo lejos con sus luces de navegación (roja, verde y destello blanco).
  - **En la cumbre de la montaña**: el templo del monte (dorado de noche) con su estatua, la noria y el parque de atracciones con sus luces, y a su izquierda la **torre de comunicaciones** con sus tirantes y balizas rojas.
  - De noche solo una cuarta parte de las ventanas encendidas, como en una ciudad de verdad.

## Cambios de la v10.92
- **SIMULAR con un día entero en bucle** (pedido por Josep, 24-11-2026): el vuelo de 64 s empieza a mediodía, pasa por la hora dorada y la puesta de sol, se hace de noche con estrellas, ventanas encendidas en toda la ciudad, farolas, el templo iluminado y haces de luz que barren el cielo, y amanece para volver al principio sin cortes.

## Cambios de la v10.91
- **SIMULAR en 360°**: un vuelo de dron de 48 s en bucle cerrado alrededor de un gran templo modernista de torres agujas (piedra perforada, remates de colores, cruz y estrella en las torres mayores), sobre una ciudad de manzanas con chaflán y patio, con calles arboladas, plazas, estanque, cordillera al fondo y mar. Se dibuja con una cámara cúbica y se convierte en un panorama cilíndrico de 360°: la vuelta completa casa en las esquinas de una sala de 4 paredes (y sirve para salas esféricas). El templo queda delante, en la pared frontal. Todo es geometría generada en la app: no hay que descargar ningún vídeo.

## Cambios de la v10.90 · para probar en beta
- **Una pantalla LED (portada): cada bloque con datos lleva su RESTABLECER** (entorno y uso, dimensiones, cabinet, cabinets, resolución, electrónica, mediaserver y señal), como manda la regla del proyecto; el RESTABLECER de la ventana Ajustes, que no hacía nada, ya funciona.
- **Varias LED en sala**: ya no sale al entrar el aviso «No hay LED protegido…» (en una sala se prefiere protegido por defecto); solo avisa si se ha pedido a mano.
- **Móvil**: las cifras del resultado en dos columnas (tres en horizontal) y bajas, para que el veredicto y las pestañas se vean en la primera pantalla.

## Cambios de la v10.89 · para probar en beta
- **Interfaz común en todas las modalidades de la consola** (una y varias pantallas, LED y proyección):
  - **Una sola columna de datos con 4 pasos numerados**, cada uno con su RESTABLECER: en proyección ① Sala y proyector (con el proyector y la óptica), ② Pantalla, ③ Distancia de proyección y ④ Avanzado (ajuste del equipo, luz, público, obstáculos, fuera de especificación y electrónica); en LED ① Sala y uso, ② Tamaño y distancias, ③ Equipo y ④ Electrónica de control. Al entrar, el paso ① está siempre abierto.
  - **Fuera los duplicados**: un solo CALCULAR (el de la cabecera), sin el pie «Elegido» ni el sumario técnico aparte; la etiqueta BETA ya no está junto a la petición.
  - **RESULTADO a la derecha**: las cifras clave, el veredicto en una línea con su semáforo (pulsándolo se ven todos) y pestañas **RESUMEN · TABLAS · EQUIPO · AVISOS**. Debajo de la simulación quedan las vistas técnicas (proyección) o el esquema de pantallas (LED).
  - **Móvil**: después de la petición sale primero el resultado, luego la simulación y al final los pasos.
- **Resultado de la simulación** numerado seguido: si la distancia de proyección y la de la pantalla al centro de la óptica coinciden, va en una sola línea; en las ultracortas, además, «pantalla al frente del proyector»; diagonal en pulgadas enteras y rótulos más claros.
- **Cálculo de proyección corregido con los datos oficiales**:
  - Ópticas Epson y Vivitek rehechas (lúmenes por serie y óptica, imagen mínima, desplazamiento asimétrico y con offset en Vivitek, ELPLM08 nueva). El brillo baja según la distancia en las ópticas que pierden luz.
  - **Desplazamiento de la lente** comparado con el rango real de la óptica según vaya colgada o sobremesa; si no llega, el aviso sale en rojo y dice cómo arreglarlo.
  - **Foco**: avisos de «no se puede enfocar a esa distancia» y de «en el límite mecánico (fuera de especificación)».
  - Un cuerpo con una óptica que no le va: se queda el cuerpo y la óptica vuelve a AUTO (antes cambiaba de proyector sin avisar).
  - **Luz por defecto según el tipo**: sala inmersiva a oscuras 15 lx y mapping de noche 5 lx (nuevos en «Uso de la sala»); pared, 140 lx.
- **La petición escrita o dictada entiende más**:
  - «Sala de A × B» es la sala (limita dónde va el proyector), no la pantalla; «N pulgadas», «A m de ancho por B de alto», lúmenes mínimos y tipo de óptica (ultracorta o periscópica, corta, larga).
  - La distancia del público va pegada a la palabra («público a 8 m») y «colgado / truss a N m» es solo la altura del proyector.
  - «Una central y dos laterales» son 3 pantallas aunque no diga «pantallas», y «verticales» solo gira las que lo llevan.
  - El techo nunca queda por debajo del montaje pedido; en pabellón, exterior o fachada no hay techo.
  - **Lo que no entiende lo dice** («No he usado: “25 m”») y el veredicto avisa de que parte de la petición no se ha aplicado. Exterior, alquiler y backup salen en el idioma de la interfaz.
- **SIMPLE más llano**: sin las filas de óptica y marcas salvo que se hayan cambiado; «Sin decir · te propongo el más habitual» y «sin límite de distancia».

## Cambios de la v10.88 · borrador para validar
- **SIMULAR, ahora un vuelo de dron en 3D** (pedido por Josep, 24-11-2026): llega de lejos sobre la jungla, baja hacia unas pirámides aztecas escalonadas con su escalinata y su templo, las rodea y aterriza en lo alto de la mayor; río, nubes bajas, niebla y un leve balanceo del dron. Es una escena aparte que se dibuja en una textura panorámica y recorre todas las paredes sin cortes.
- **INDICADORES · ON / OFF**: el botón dice su estado.
- **Campos con su nombre completo** (para no confundir la pantalla con la sala): alto del techo de la sala, ancho, fondo y alto de la sala, montaje y altura del proyector, proporción de la pantalla, diagonal, ancho y alto de la pantalla, suelo a la base de la pantalla, distancia de la pantalla a la óptica, distancia del público a la pantalla, uso y luz de la sala, ganancia de la pantalla. El bloque IMAGEN pasa a llamarse PANTALLA y «medir por» son tres botones (diagonal, ancho, alto).
- **Resultado de la simulación** numerado del (1) al (8), con el (4) «pantalla al centro de la óptica».

## Cambios de la v10.87 · borrador para validar
- **PROYECCIÓN en PRO con los datos de entrada en orden** (pedido por Josep, 24-11-2026): la columna A lleva los datos de entrada en su orden y la B el equipo.
  - **Sala y proyector**: tipo (mapping, pared o sala inmersiva), alto del techo o medidas de la sala, montaje (auto, colgado o sobremesa) y altura del proyector con su candado.
  - **Imagen**: proporción (libre, la del proyector, 16:9, 16:10, 4:3, 21:9 o 1:1) y la medida por diagonal, ancho o alto, con casilla y deslizador; el ancho y el alto salen de ahí. Debajo, del suelo a la base de la imagen.
  - **Distancia**: de la imagen a la óptica, con candado y el deslizador del rango del zoom.
  - **Avanzado** (en la columna B, junto al equipo): luz ambiente (uso, lux y ganancia), distancia del público, puertas y obstáculos y fuera de especificación.
- **Resultado de la simulación** en Resultados: posición del proyector numerada (suelo al pie del proyector, base de la imagen al pie, distancia de proyección, techo a la parte alta, suelo a la base, tamaño y diagonal), ajuste del proyector (desplazamiento de lente vertical y horizontal) y brillo y contraste (nits, lux y contraste real).
- Lo elegido, al pie de la columna B, en dos líneas.

## Cambios de la v10.86
- **Botones de la simulación, reducidos y ordenados** (pedido por Josep, 24-11-2026):
  - **Seis vistas en la caja**: EXTERIOR, DENTRO, PLANTA, LATERAL, FRONTAL y CENITAL se ven siempre en la propia simulación 3D, sin abrir ventana (las vistas técnicas en grande siguen en el ojo de cada vista de la fila de abajo). Lateral, de perfil; frontal, desde el público y algo por encima; cenital, desde arriba encuadrando solo la proyección.
  - **Contenido**: CARTA, **SIMULAR** y PROPIO. SIMULAR sustituye a PANORÁMICA y ASCENSOR: un paisaje inmersivo generado en la app y en movimiento (cielo que cambia de color, aurora, estrellas, sol, tres cordilleras en paralaje y un lago con reflejos), continuo en todas las paredes. APAGADO desaparece.
  - **INDICADORES** sustituye a RÓTULOS y SAFETY ZONE: un solo botón que enciende o apaga todo lo que no es la pantalla, el proyector o su haz (rótulos, cotas, avisos, figuras y safety zone).
  - Las seis vistas caben en una fila.

## Cambios de la v10.85
- **Mejor aprovechamiento del espacio en escritorio** (pedido por Josep, 24-11-2026), para que no queden huecos vacíos ni barras evitables:
  - **TAMAÑO Y DISTANCIAS**: TAMAÑO y ENTORNO pasan a ser un solo bloque (medidas, elevación, distancia del público, alto del techo y puertas y obstáculos), compacto para que quepa sin desplazarse; la ayuda del techo sale al pasar por encima.
  - **Columnas de mandos**: el sitio que sobra se reparte entre los bloques en vez de dejar un hueco dentro de uno; MATERIAL ya no se desplaza.
  - **Vistas técnicas más grandes**: el desplazamiento vertical sube a la cabecera, donde había un hueco, y cada vista (lateral, frontal y cenital) ocupa todo su recuadro con el nombre y el ojo encima.
  - **Fila de abajo en 12 columnas** (sumario 4 · vistas 5 · observaciones 3): el sumario técnico, más compacto, y las observaciones caben enteros sin barra; la fila es algo más baja y la simulación gana altura.

## Cambios de la v10.84
- **Proyectores con su cuerpo real en la simulación** (pedido por Josep, 24-11-2026): el bloque blanco igual para todos se cambia por un cuerpo 3D por familia, hecho sobre la foto oficial de cada equipo y revisado uno a uno por Josep: EB-815E (ultracorta, la luz sale por el cristal de arriba), EB-805F (periscopio con la lente esférica), L695SE / L795SE / L695SU, PU1000 / PQ2000, PU2200 / PQ2200, XQ2030B (con los huecos de apilado del mismo diámetro que sus patas), Vivitek DU7000Z, DU8000Z / DK8000Z, DU9057Z / DU9059Z y DU5000Z / DK5000Z. Los Christie llevan un cuerpo genérico.
- **Óptica ultracorta plegada de Epson** (ELPLX01S / ELPLX02S): el cuerpo PU / PQ / XQ lleva la columna que sube por delante y el cabezal con la esfera de la lente, que proyecta hacia atrás por encima del equipo; funciona sobre mesa o colgado.
- **A su medida y en gris medio**: cada cuerpo sale con el ancho, fondo y alto de su ficha y en un gris neutro que representa igual a los modelos blancos y negros; las rejillas, huecos y marcos van en gris oscuro y las lentes con su cristal. El haz de luz sale del punto real de la óptica de cada familia, y la marca del color del haz va encima del cuerpo.

## Cambios de la v10.83
- **VARIAS LED en escritorio, fila de abajo como la de PROYECCIÓN** (pedido por Josep, 23-11-2026): **sumario técnico** (cabinet, superficies, cabinets, lienzo, peso, consumo, líneas, procesador y mediaserver), **esquema de las pantallas** a escala con su retícula de cabinets y las líneas de datos por colores (reparto orientativo) y **observaciones y avisos** (veredicto, falta de peso en el catálogo, cabinets quitados).
- **Letra más grande en portátiles**: por debajo de 1920 × 1080 la consola se maqueta a 1600 × 900 (antes se encogía todo a 1920 × 1080).
- **Nada diminuto ni desbordado**: el sumario en columnas (etiqueta encima y dato debajo); los títulos y etiquetas largas pasan a dos líneas antes que encogerse; en columnas estrechas, los botones de opción sin icono; las etiquetas de las fichas más grandes; la fila de abajo algo más baja para dar sitio a los mandos.
- **Pantallas LED separadas**: una fila por pantalla (P1 · ancho × alto) con las cabeceras una sola vez.
- **SIMPLE (VARIAS LED)**: debajo de «Lo que pides», **«Lo que necesitas»** (cabinets, procesador, mediaserver, cableado de datos y electricidad) en lugar del hueco vacío; las etiquetas de las cifras nunca bajan de 10,5 px.

## Cambios de la v10.82
- **Vistas técnicas en grande (PROYECCIÓN)**: en la barra de la simulación, tres botones nuevos (Lateral, Frontal, Cenital) y, en cada vista pequeña de la fila de abajo, un ojo. Abren una ventana paginada con una página por pantalla y vista (Pantalla 1 · lateral, frontal, cenital; Pantalla 2 …) que ocupa todo el espacio para arrastrar bien el proyector, con «volver a la posición propuesta», deshacer y rehacer (también Ctrl+Z / Ctrl+Mayús+Z) y flechas para pasar de página.

## Cambios de la v10.81
- **PROYECCIÓN en escritorio, fila de abajo nueva** (pedido por Josep, 23-11-2026): a la izquierda el **sumario técnico** con letra legible (proyectores, lúmenes, lienzo, superficies, brillo, contraste, distancia óptica y TR, luz y ganancia); en el centro las **tres vistas técnicas** (lateral, frontal y cenital) una al lado de otra, con el selector de pantalla; a la derecha **observaciones y avisos** (el veredicto, el contraste y lo que se sale de cada superficie). En móvil siguen las cifras y las vistas en los resultados.
- **Consola (VARIAS y PROYECCIÓN) en móvil vertical**, igual que UNA: cabecera en una fila (isotipo, burbuja SIMPLE / PRO, iconos y AVHUB) y pie en una fila (triángulo de aviso que al tocarlo enseña el texto, «SCREENS vX», «Aviso legal» y candado); instalar y avisar de un fallo pasan a la ventana de información. Fila de modos sin la etiqueta BETA y sin letra encogida; iconos y CALCULAR a su tamaño en 320–390 px.
- **Duplicado corregido**: en la consola de escritorio salían a la vez la burbuja «PRO» y el interruptor SIMPLE / PRO; la burbuja queda solo para el móvil.
- Los títulos de bloque largos se vuelven a ajustar cuando cambia su ancho (ya no queda tapado «Electrónica de control»).

## Cambios de la v10.80
- **Stock interno nunca a la vista del público ni en el PDF** (pedido por Josep, 23-11-2026): la ficha del cabinet en Resultados (UNA, VARIAS y SIMPLE) ya no lleva el semáforo de unidades ni el aviso de lote de fabricación; solo queda «en stock» o «bajo pedido», que es público. El stock real (mayor batch, total, lo que necesita el proyecto + 1 de reserva y la próxima llegada) sale solo con la llave del admin y en su sitio: bloque CABINET en UNA y bloque MATERIAL en VARIAS. Nunca se imprime.
- **Candado del pie**: en VARIAS y PROYECCIÓN ya no queda tapado por el botón de fallos, se ve verde cuando el acceso interno está activo y, al tocarlo así, se cierra (borra la llave y la caché del catálogo con stock). Igual en UNA.
- La caché del catálogo se borra también cuando el servidor da la llave por caducada.

## Cambios de la v10.79
- La ficha de stock interno (solo admin) tiene botón de cerrar (✕) arriba a la derecha.

## Cambios de la v10.78
- Móvil vertical: en la ventana de información, los botones (guía rápida, instalar, avisar de un fallo y manual completo) pasan a dos filas y ya no se corta «Manual completo».

## Cambios de la v10.77
- Móvil vertical: con el tema claro ya no sale el logo «screens» junto al isotipo, y la versión pasa al pie («SCREENS v10.77» entre el triángulo de aviso y «Aviso legal») para dejar más sitio en la cabecera.

## Cambios de la v10.76
- **Móvil vertical más limpio** (pedido por Josep, 23-11-2026), en la portada (una pantalla LED):
  - **Cabecera en una sola fila**: el isotipo de SCREENS (sin el texto) con la versión en pequeño a su derecha, una burbuja SIMPLE / PRO que cambia de modo al tocarla, los iconos (información, PDF, nuevo cálculo, idioma y tema) y el logo de AVHUB, que lleva a todas las apps. Fuera los logos de las otras apps. En pantallas de menos de 360 px se quita el icono de nuevo cálculo (el isotipo hace lo mismo).
  - **Pie en una sola fila**: el triángulo de aviso (al tocarlo enseña el texto, que también sale en el PDF), «Aviso legal» y el candado. Los botones de instalar y de avisar de un fallo pasan a la ventana de información.
  - La primera vez se entra en SIMPLE; después, el modo que el usuario dejó elegido.

## Cambios de la v10.75
- **Ficha de stock en el icono** (pedido por Josep, 23-11-2026): fuera la «i». Con la llave interna, tocar el icono de stock / bajo pedido del bloque CABINET abre la ficha: mayor batch, total en SPM, lo repartido en otros batches, lo que pide la pantalla + 1 de reserva (y cuántos faltan), la próxima llegada y la fecha del dato. Debajo, hasta 4 alternativas del mismo entorno con stock suficiente en un solo batch para esa medida (las de pitch más parecido primero), que se eligen con un toque. El público sigue viendo solo el icono.

## Cambios de la v10.74
- **Stock interno sin cortes**: en la fila del bloque CABINET solo quedan las unidades del batch (con el color del semáforo) y ✓/✗ de si la pantalla + 1 de reserva cabe en un batch. Una «i» abre una ficha con el detalle: mayor batch, total en SPM, unidades que pide el proyecto y próxima llegada. Funciona con ratón, táctil y mando de tele.

## Cambios de la v10.73
- **Stock interno en una sola línea**: en el bloque CABINET va ahora en la misma fila que la familia (batch, SPM, «N+1 ✓/✗» de si cabe en un batch y la llegada), sin añadir líneas, para no obligar a desplazarse. El detalle completo sale al pasar el ratón.

## Cambios de la v10.72
- **Stock interno en el bloque CABINET** (pedido por Josep, 23-11-2026): con la llave interna (candado del pie en verde), el bloque CABINET de la vista PRO muestra, bajo la familia, el semáforo de 3 rayas junto al icono de stock, el mayor batch disponible, el total en SPM, la próxima llegada y si la pantalla más 1 cabinet de reserva cabe en un mismo batch. Si el modelo no tiene dato en el CRM, lo dice. El público no ve nada de esto.

## Cambios de la v10.71
- **Stock interno solo para el propietario** (pedido por Josep, 23-11-2026): el semáforo de 3 rayas y el aviso de lote ya no son públicos. El catálogo público del panel (v12.17) solo trae «en stock» o «bajo pedido» (icono verde o naranja, como antes). Con el candado del pie se entra al panel con el Gmail de Josep, que devuelve una llave de 180 días: con ella, en ese navegador, SCREENS enseña el stock real. El candado se enciende en verde cuando el acceso interno está activo; si la llave caduca, se apaga sola.

## Cambios de la v10.70
- **Semáforo de stock por batch** (pedido por Josep, 23-11-2026): junto al icono de stock de la ficha del cabinet salen 3 rayas (1 roja, 2 ámbar, 3 verdes) según lo disponible en el **batch más grande** del CRM (rojo < 30, ámbar 30-99, verde ≥ 100), sin escribir cifras. El dato llega del panel AVHUB ADMIN v12.15 (`batchDisp`, `stockUds`), que lo lee del CRM los días 1 y 15.
- **Un proyecto nunca mezcla batches**: si la pantalla (todas sus superficies) más 1 cabinet de reserva necesita más piezas de las que quedan en un mismo lote, la ficha y el resultado de SIMPLE avisan de consultar la disponibilidad antes de ofertar (en la portada, en la consola y en SIMPLE). «En stock» pasa a significar que el batch mayor da al menos para 5×5 + 1 (26); sin dato del CRM se usa la regla de siempre.

### v10.69
- **Solape de blending en dos tramos** (decidido por Josep, 21-11-2026): hasta el 45 % es el recomendable y no avisa; del 45 al 65 % sale como «posible», con un aviso ámbar (se pierde luz y resolución); por encima del 65 % sigue siendo «no recomendable». El cálculo no cambia: cambia lo que se avisa.
- **Rental como alternativa** (regla de Josep, 21-11-2026): si se pide instalación fija y hay un cabinet fijo que cumple, el fijo sigue siendo el propuesto; cuando ese fijo va bajo pedido y hay uno de alquiler en stock que da lo mismo (entorno, transparente, GOLD, brillo, pitch a ±0,2 mm y medida), se nombra como alternativa con su aviso. En una pantalla LED y en varias.

### v10.68
- **Sin caché** (pedido por Josep, 18-11-2026): todas las páginas llevan las etiquetas equivalentes a `Cache-Control: no-cache, no-store, must-revalidate`; los recursos que faltaban llevan la versión en su dirección; y el service worker pide siempre al servidor lo de la propia app, revalidando, sin pasar por la copia del navegador (GitHub Pages no admite cabeceras propias). Sin conexión sigue funcionando con la copia guardada.

### v10.67
- **Install que se puede resolver con rental** (regla de Josep, 18-11-2026): si se pide instalación fija y ningún cabinet fijo del entorno da lo pedido (transparente o GOLD) pero uno de alquiler sí, se propone el de alquiler con su aviso, porque muchas gamas de alquiler se dejan instaladas. Caso: LED transparente de exterior fijo → T-RENT-GLASS-O-100. Si hay un cabinet fijo que cumple, sale el fijo.
- En varias pantallas LED y sala LED, T·Rent Glass cuenta ya como LED transparente, igual que en una pantalla LED.

### v10.66
- **Una pantalla = un proyector** (regla de Josep, 18-11-2026): en pantallas y fachadas, cada superficie se resuelve con una sola imagen. Una pantalla de 4 × 2,25 m ya no sale con 2 × 2 proyectores: sale con uno, o con su «no se puede» y lo que sí puede hacerlo.
- **La multiproyección (blending) solo sale si se pide** (botón «Multiproyección» en AJUSTE DEL EQUIPO, o escribiendo «multiproyección» o «blending» en la petición) **o si, en automático, ningún proyector de las marcas activas llega con una imagen** y el blending lo resuelve limpio; entonces se avisa. Con el proyector elegido a mano que no llega, se ofrece como salida («Multiproyección (N proyectores)»), también en SIMPLE.
- **Fuera las rejillas absurdas**: un solape por encima del máximo de blending (65 %) pesa ya más que no cubrir, así que no se proponen proyectores casi uno encima de otro; y el blending automático no se propone si los chasis chocan.
- El solape mínimo solo se enseña cuando hay blending. La sala inmersiva no cambia.

### v10.65
- **Tableta en horizontal con letra legible** (aprobado por Josep, 16-11-2026): en pantallas táctiles de 901 a 1280 px de ancho en horizontal (iPad, tabletas Android de 10–12″), la página se maqueta a 900 px como la tableta en vertical, con los bloques uno debajo de otro y desplazamiento. Antes los bloques de PRO salían con letra de unos 6–7 px en 1024 × 768. En ordenador y TV no cambia nada.

### v10.64
- **CHRISTIE desactivado** (decidido por Josep, 16-11-2026): sus proyectores y ópticas dejan de salir en el cálculo y en los botones de marca hasta que pase la hoja de datos de Christie. Los datos siguen en `screens/proyeccion.js` (`CHRISTIE_ACTIVO = false`).
- **Margen extra al arrastrar el proyector en SIMPLE** (pedido por Josep): al llegar al límite del carril violeta, el proyector puede seguir por el tramo en ámbar y a trazos, el que solo vale con imágenes más grandes que las garantizadas. Al soltarlo ahí, el cálculo pasa solo a «fuera de especificación» y lo avisa; si vuelve al tramo violeta, el modo se quita solo.

### v10.63
- **Hoja de Google desconectada** (decidido por Josep, 16-11-2026): el catálogo LED sale solo del panel AVHUB ADMIN. Comparadas las 49 referencias en 463 peticiones, el modelo, la medida, los cabinets y la resolución salen iguales; las pequeñas diferencias de amperios y peso se dan por buenas. En especificaciones manda la web y los PDF en línea de traulux.net y charmex.net.
- **Nunca otra marca en las propuestas de proyección** (decidido por Josep, 16-11-2026): la de «basta una sola imagen» y la de «otro equipo que sí cabe» salen solo de la marca del proyecto; si la marca no tiene ninguno, no se propone nada.

### v10.62
- **Un solo veredicto en SIMPLE y en PRO**: SIMPLE usa las mismas reglas y avisos de cálculo que PRO (en rojo lo que no vale, en ámbar lo que conviene revisar).
- **Solape**: por encima del 65 % no es recomendable y se propone, si existe, un proyector más potente que lo haga con una sola imagen (siempre de la misma marca y con un contraste de al menos 7:1). Un poco de imagen sobrante, que se enmascara, vale.
- **Luz de la sala**: empieza en 140 lx y ganancia 1, con los usos Sala de reuniones 140, Aula 210, Sala de eventos 140, Salón 70 y Sala de cine 14, o a mano. 0 lx es 0 (contraste infinito).
- **Una sola marca por proyecto**, también el proyector del suelo.
- **Mapping sin límite de techo**: empieza con una fachada de 6 m de alto y el proyector a 6 m.
- **Varias LED**: hasta 4 pantallas a la vez, cada una con su medida y todas del mismo cabinet.
- **Elección del cabinet LED** (por orden): que encaje con la medida (±15 %), que esté en stock, el pitch pedido (a ±0,2 mm cuenta como el pedido; con varios, cualquiera), la resolución mínima pedida (HD, FHD, 4K), la distancia de visionado o, sin pitch ni distancia, el pitch más grande en stock; a igualdad, formato 16:9 si lo pedido está cerca.
- **La petición escrita**: las medidas se enseñan en la unidad del cliente (mm, cm o m); sin unidad, «3000 x 2000» son mm y «300 x 200», cm; se lee «4 m de ancho por 2,5 de alto», «4K», «FHD» y «HD»; «a 3 m de altura» ya no es una distancia de visionado; una petición nueva no hereda «transparente» ni el sol de la anterior; «proyecto» ya no manda a la consola de proyección.
- **T·Rent Glass** cuenta como LED transparente. En exterior se avisa si ningún cabinet llega al brillo mínimo.
- **El cuadro de resumen de PRO** (resolución, cabinets, pitch, medida y distancia de visionado) sale también en SIMPLE y se agranda en el móvil para que se lea.
- **Textos que no se cortan**: la línea del resultado en tableta y móvil horizontal, los botones de modo en el móvil estrecho y las tarjetas del resumen de proyección en tableta vertical.

### v10.61

**Los PDF intentan caber en dos hojas.**

- **EQUIPOS va justo después del resumen**, antes de las demás secciones: llena el hueco de la primera hoja.
- **Las tres vistas técnicas van en una fila** en la hoja (antes dos y una, con un hueco).
- Con eso, una pantalla o una sala (LED o proyección) cabe en dos hojas llenas; si el proyecto es más largo (varias superficies de proyección), sale en tres.

### v10.60

**SIMPLE y PRO dan las mismas cifras de proyección; los PDF salen con el texto en su sitio y con las fotos.**

- **Mismas cifras en las dos vistas:** SIMPLE da ahora los lúmenes totales con «N × L lm» debajo y el lienzo completo con «N × resolución nativa» debajo, igual que PRO. El color de la cifra de contraste depende solo del contraste.
- **«No se puede conseguir lo que pides» en PRO:** sale arriba de RESULTADOS, antes de la tabla, con sus botones. Antes estaba al final de la lista de sombras y no se veía sin desplazar.
- **PDF · textos:** los títulos de sección salían con las letras descolocadas («E LECTRÓNICAY M EDIASERVER») y las columnas de la lista de material se iban corriendo. La causa era la escala de la plantilla, que hacía que la librería midiera mal el texto. Corregido.
- **PDF · fotos de producto:** salen aunque la web del fabricante no deje copiarlas (se piden a través de wsrv.nl, que solo recibe la dirección pública de la foto). Si no se consiguen, queda el dibujo del equipo en vez de un marco vacío.
- **PDF · orden y limpieza:** lista de piezas de la electrónica en texto corrido con sangría, título sin líneas que empiecen por «·», captura 3D sin franjas vacías y el aviso de contraste separado de su nivel.

### v10.59

**La cabecera de los PDF, en una línea; el aviso de imagen lavada ya no manda bajar la luz.**

- **Cabecera de todos los PDF:** entre los dos logos va una sola línea pequeña con la web, la fecha y la hora (`avhub.mediaservi.com · 16/11/2026 · 08:04`), con la letra de la fecha, centrada a la altura de los logos y con su margen. Ocupa solo el hueco que queda entre ellos y, si no cabe, encoge la letra.
- **El PDF de una pantalla LED usa esa misma cabecera** (logo de SCREENS, la línea y el logo de AVHUB). El proyecto y el cliente, cuando se han escrito, van en una línea debajo.
- **Aviso de contraste:** «baja la luz» desaparece, porque la luz de una sala es la que es. En SIMPLE dice «Se verá algo (o muy) lavada: hacen falta más lúmenes o controlar la luz ambiente»; en PRO, «Se verá algo lavada: faltan lúmenes». En los tres idiomas.
- **MARCAS (SIMPLE):** la fila lleva el icono de una fábrica en lugar del proyector.

### v10.58

**Christie entra en el catálogo de proyección.**

- **20 proyectores de Christie** con sus ópticas compatibles (125 combinaciones de cuerpo y óptica):
  - Un chip: Captiva DWU500S (ultracorto), Inspire DWU760-iS, DWU860-iS, DWU960-iS, DWU960ST-iS y 4K860-iS (óptica incluida), DWU880-GS (8 ópticas), Jazz DWU1800-JS, DWU2400-JS, 4K1600-JS y 4K2100-JS (6 ópticas) y Korus 4K1000-KS y 4K1400-KS (8 ópticas).
  - Tres chips: M 4K15 RGB, M 4K+15 RGB, M 4K25 RGB y M 4K+25 RGB (11 ópticas ILS1), y Griffyn 4K35-RGB, Griffyn 4K50-RGB y Sapphire 4K40-RGBH (9 ópticas ILS4), de 15.750 a 50.000 lm.
- **Datos de cada combinación**, de los documentos técnicos de cada serie y de las hojas de cada modelo: relación de proyección, desplazamiento de la óptica, tamaño de imagen mínimo y máximo, chasis y el brillo que restan algunas ópticas ultracortas. Christie da el desplazamiento sobre media imagen: aquí va convertido al alto y al ancho enteros, como en las otras marcas.
- **Tamaño mínimo de imagen:** cuando el fabricante lo da, el cálculo lo respeta. Si la imagen es más pequeña que la mínima que enfoca la óptica, el automático no la elige; elegida a mano, se avisa («Imagen más pequeña que la mínima que enfoca esta óptica») y se ofrece una alternativa. En la ficha, el tamaño de imagen sale con su mínimo y su máximo. Las ópticas ILS4 solo publican el mínimo.
- **La prioridad de marca manda en automático:** EPSON > VIVITEK > CHRISTIE. El automático propone Epson siempre que con Epson haya una instalación limpia; si no la hay, Vivitek, y después Christie. Para calcular con otra marca se apagan las demás (botones de marca) o se elige el proyector. Con las tres marcas, el resultado automático es el mismo que antes de añadirlas.
- Tres botones de marca en MATERIAL (PRO) y en la pregunta «Marcas» (SIMPLE).
- Sin cargar todavía: el Crimson WU31 (no he encontrado publicado el desplazamiento de sus ópticas) y las ópticas de Christie que no están en la lista de venta.

### v10.57

**Vivitek entra en el catálogo de proyección.**

- **13 proyectores láser de Vivitek** con sus ópticas compatibles (129 combinaciones de cuerpo y óptica):
  - DU7099Z, DU7199Z y DU7299Z (8.000 a 10.000 lm, WUXGA), con 17 ópticas de 0,37:1 a 8,26:1.
  - DU8053Z, DU8055Z y DU8057Z (14.000 a 24.000 lm, WUXGA), con 13 ópticas.
  - DK8150Z y DK8155Z (12.000 y 15.000 lm, 4K UHD+ 3840 × 2400), con 12 ópticas.
  - DU9057Z y DU9059Z (27.000 y 30.000 lm, WUXGA), con 6 ópticas cada uno.
  - DU5051Z, DU5053Z y DK5153Z (6.200 a 7.700 lm), con su óptica de serie de 1,15–1,9:1.
- **Datos de cada combinación:** la relación de proyección según el chip del cuerpo, la imagen máxima de cada óptica, el desplazamiento de la óptica (con su tope cuando la óptica lo limita) y el tamaño del chasis, de la guía de ópticas y de las fichas del fabricante. Vivitek no publica imagen «fuera de especificación»: con sus proyectores ese modo no amplía nada, y la app lo dice.
- **Marcas a la vista:** con dos marcas en el catálogo aparecen los botones EPSON y VIVITEK en MATERIAL (PRO) y la línea «Marcas» en LO QUE PIDES (SIMPLE). La lista de proyectores va agrupada por marca.
- **En automático sigue mandando Epson** (desde la v10.58, la siguiente marca solo sale si con la anterior no hay una instalación limpia). Vivitek se calcula apagando Epson o eligiendo uno de sus proyectores.
- **Ficha del proyector:** los de Vivitek llevan el enlace a la herramienta del fabricante.
- **SIMPLE, sin nada cortado con más líneas y más ópticas:**
  - LO QUE PIDES admite hasta nueve líneas (proyección colgada, con óptica y marcas) más el aviso de ajustes de PRO sin desplazar la lista: las líneas se estrechan lo justo; con sitio de sobra siguen igual.
  - La ventana «¿Qué óptica lleva el proyector?» pasa a lista compacta de tres columnas cuando hay más de 12 ópticas. Antes, con las 16 de Epson, la ventana ya se desplazaba un poco en pantallas de 720 de alto y en la tableta.
- **PRO:** los botones de marca van sin rótulo encima para que MATERIAL quepa con el proyector y la óptica elegidos; y en un bloque abierto que no cabe, los rótulos ya no se aplastan (el bloque se recorre por dentro).
- Pendiente de datos: las ópticas cortas opcionales de DU5051Z y DU5053Z (lotes ST05 y ST08), que no tienen ficha publicada.

### v10.56

**En SIMPLE, el proyector y la persona se arrastran en el dibujo.**

- En la simulación a escala de una proyección (pared o fachada) se puede **coger el proyector** con el dedo o el ratón y llevarlo más cerca o más lejos de la imagen. Solo se mueve por donde es posible: lo que da el zoom de su óptica con esa imagen y, si lo has dicho, el margen donde lo puedes instalar. Ese tramo se ve como un **carril** violeta a la altura del proyector.
  - Con la **óptica elegida a mano**, el tope es el zoom de esa óptica. En **automático**, el tope es lo que alcanza el catálogo (de las marcas activadas): al moverlo, el cálculo cambia solo de óptica y lo dice en el resultado.
  - Al soltarlo, la distancia queda **fijada** («El proyector cabe: a X m»). Para dejar que vuelva a elegir el cálculo: esa misma línea → «No lo sé».
  - Si el proyector elegido no llega al margen que has dicho, no hay carril: sigue saliendo el aviso con QUÉ PUEDO HACER.
- También se arrastra **la persona** (desde dónde mira la gente), entre 1 y 100 m.
- Mientras se arrastra, **todo se recalcula en vivo**: la óptica, el brillo, el contraste y las líneas de LO QUE PIDES. La escala del dibujo no cambia hasta soltar; al llegar al borde con sitio por delante, el dibujo se va abriendo.
- Los movimientos van de 5 en 5 cm. Un toque sin mover no cambia nada. En el móvil, arrastrar en horizontal mueve el proyector y en vertical sigue desplazando la página.
- **Con el teclado:** las asas reciben el foco y se mueven con las flechas (10 cm; con mayúsculas, 50 cm).
- Una línea pequeña en el dibujo dice lo que se puede arrastrar, en los tres idiomas. La cota de abajo marca la distancia de lo que se está moviendo.
- En PRO, las vistas técnicas ya permitían arrastrar el proyector; no cambian.
- **Corrección en el móvil:** con varios proyectores, bajo los lúmenes pone solo «Cada uno» (la óptica ya está en la línea de arriba); antes ese rótulo se quedaba en letra de 8 px.

### v10.55

**SIMPLE calcula también varias pantallas LED y la sala LED entera.**

- Antes, en SIMPLE, varias pantallas LED o una sala LED respondían «solo se calculan en PRO». Ahora tienen su cuerpo SIMPLE en la consola, con el mismo cálculo de PRO:
  - **LO QUE PIDES:** qué se monta (varias pantallas o sala entera), las medidas (cuántas pantallas y su tamaño, o la sala con sus paredes), dónde van, el uso (fija o eventos) y desde dónde se miran. La sala LED es siempre de interior y no lleva suelo.
  - **Simulación a escala:** la sala en planta con las paredes de LED encendidas, o las pantallas de frente, una al lado de otra, junto a la silueta de 1,75 m.
  - **Resultado:** el cabinet elegido, cuántos hacen falta, el lienzo de contenido en píxeles, desde dónde se ve nítida, el consumo y el peso. Las pantallas salen con cabinets enteros: se da su medida real y, si no coincide con la pedida, se dice.
- **Asistente:** la rama LED empieza por «¿Qué vas a montar?» (una pantalla, varias o una sala entera) y lleva a la página que toca con el asistente abierto. Una sola pantalla LED se sigue calculando en la portada.
- Los avisos del catálogo (por ejemplo, que no hay LED protegido para ese entorno) salen en el semáforo del resultado.
- **Icono de simulación nuevo** (la sala con una persona dentro) en todas las cabeceras de «Simulación a escala»: portada, consola y SIMPLE, y en la ventana grande.

### v10.54

**El proyector elegido que no llega, el punto medio de la óptica y el filtro de marcas.**

- **«Con este proyector no se puede»:** si el proyector o la óptica están elegidos a mano y no dan esa imagen desde ahí (o la imagen pasa de su tamaño máximo), el resultado lo dice en rojo y ofrece qué hacer: usar la combinación más parecida que sí puede (primero, el mismo cuerpo con otra óptica; después, la misma clase de resolución y el brillo más cercano), activar el fuera de especificación cuando con él sí sale (con la explicación de lo que se pierde) o dejar que elija el cálculo. En SIMPLE, con el botón QUÉ PUEDO HACER; en PRO, en la lista de avisos, con sus botones. Cambiar el margen de instalación ya no cambia solo el proyector elegido.
- **Fuera de especificación a la vista en SIMPLE:** cuando está activado, el resultado lo avisa y lleva el botón QUITAR.
- **«No lo sé» en la distancia del público:** el proyector ya no se pone a 5 m por defecto, sino en el punto medio de lo que permite su óptica (dentro del margen de instalación, si lo hay). Sabiendo desde dónde mira la gente, se sigue acercando a esa distancia. En PRO se avisa bajo la distancia del proyector, con su botón para quitarlo.
- **Una sola pregunta para la distancia del proyector en SIMPLE:** «¿A qué distancia puedes instalar el proyector?» vale para un margen y para un sitio fijo (lo mismo en mínimo y máximo). Desaparece la línea «Proyector a la pared»; la distancia a la que queda sale en el resultado y en el dibujo.
- **Marcas de proyección:** el cálculo admite un filtro de marcas, con botones que se encienden y se apagan (siempre queda una) en MATERIAL de PRO y como línea «Marcas» en SIMPLE. A igualdad de resultado manda la prioridad EPSON > VIVITEK > CHRISTIE. Los botones aparecen cuando el catálogo tiene más de una marca.
- En PRO, el margen de instalación dado en SIMPLE se ve bajo la distancia del proyector y se puede quitar.

### v10.53

**SIMPLE pregunta dónde cabe el proyector.**

- **Pregunta nueva en proyección:** «¿A qué distancia puedes instalar el proyector?», con un mínimo y un máximo (o «No lo sé»). Con ese margen el cálculo elige la óptica que da la imagen desde ahí; si ninguna llega, lo avisa en rojo. Sale en el asistente y como línea «El proyector cabe» en LO QUE PIDES. Si se escriben al revés, se ordenan solos.
- El margen vale para pared y para mapping; una distancia exacta escrita a mano sigue mandando sobre el margen. En PRO, el margen aparece en la línea resumen del material.

### v10.52

**SIMPLE con la óptica y la distancia del proyector; silueta oficial en las vistas técnicas.**

- **Óptica en SIMPLE:** en los proyectores de óptica intercambiable, LO QUE PIDES enseña la óptica que lleva y su relación de proyección, y al tocarla se puede elegir cualquiera de las compatibles con ese cuerpo; cada una indica desde qué distancia da la imagen pedida. «Automática» vuelve a dejar que el cálculo elija.
- **Distancia del proyector en SIMPLE:** nueva línea «Proyector a la pared» (o a la fachada). Con una óptica elegida, solo admite las distancias que esa óptica permite para esa imagen y avisa del rango; con la óptica en automático, se pone la distancia que se tenga y se elige la óptica que da la imagen desde ahí.
- **Título del resultado con la óptica:** «TU PROYECCIÓN EPSON EB-PQ2008B + ELPLW06H · …».
- La óptica y la distancia dejan de contar como «ajustes de PRO», porque ya se tocan en SIMPLE.
- **Vistas técnicas:** el monigote de palotes de la vista lateral se sustituye por la silueta oficial de 1,75 m, a escala. La silueta queda como función común (`figuraSVG` en `screens/figura.js`) para todos los dibujos.

### v10.51

Correcciones en el móvil en vertical (412 × 839, 390 × 844 y 360 × 740):

- **Consola · vista previa del PDF:** en el móvil la cabecera va en una fila de iconos y las hojas a todo el ancho; al abrirse ya no se desplaza (antes las hojas quedaban fuera de la vista y la previa parecía vacía).
- **Portada PRO · SEÑAL y ELÉCTRICO:** las filas COSIDO y MANGUERA se reducen enteras si no caben en el dibujo (también en «Ver en grande»); ya no se cortan por los lados.
- **Datos del proyecto:** las opciones pasan a dos líneas en vez de encoger o cortarse («NO LO SÉ», «DON'T KNOW»); VER EL PDF va a lo ancho y LISTA DE MATERIAL y CERRAR debajo.
- **Lista de material en grande:** cantidad y referencia en una línea y la descripción debajo, a todo el ancho; el contador «6 / 7» no se parte.
- **Sala inmersiva:** la posición del obstáculo nuevo sale redondeada (antes «2.0999999999999996 m»).
- **Anchos muy grandes (300 m o más):** sin errores en la consola del navegador.
- **SIMPLE · sala entera:** «Izquierda» y «Derecha» van en vertical junto a su pared y se leen enteras.
- **Aviso legal:** se abre por el principio.

### v10.50

**SIMPLE con las cabeceras de PRO.** Las cabeceras y el pie son los de PRO en los dos modos, con todos sus iconos, las marcas de la familia AVHUB y sus enlaces. El interruptor solo cambia el cuerpo de la página.

- **Interruptor junto al logo**, en el mismo sitio en SIMPLE y en PRO, en la portada y en la consola. Se ve siempre para volver de PRO a SIMPLE. En la tableta vertical y en el móvil tumbado, los logos de la familia se juntan un poco para que quepan.
- **Cuerpo SIMPLE en la rejilla de PRO:**
  - **LO QUE PIDES** ocupa las dos primeras columnas;
  - la **simulación a escala** ocupa las otras cuatro y dos tercios del alto, sin los cuadros de datos encima;
  - el **RESULTADO** va en la fila de abajo.
- **RESULTADO:**
  - debajo del título, la línea resumen, por ejemplo «TU PANTALLA LED SLIM-FIX-2.6-50 · 550 × 300 cm · 247″ · 11×6 = 66 cabinets · 2112×1152 px»;
  - el semáforo;
  - unas pocas cifras muy visuales que no repiten la línea: calidad, distancia nítida, electricidad, peso y control (en proyección: lúmenes, contraste, distancia a la pared o brillo, e imagen);
  - VER PDF, COMPARTIR y VER TODO EN PRO van en la franja del título.
- **El stock es un dato interno:** ya no sale en texto en ningún sitio, ni en pantalla ni en los PDF (tampoco en la lista de modelos). Solo se ve su icono: una **caja verde** si hay stock, una **tarjeta con reloj naranja** si hay que pedirlo (`comun/ficha.js`, `comun/ficha.css`).
- **Sin ceros por falta de datos:** si la tabla maestra no tiene el peso o el consumo de un modelo, ese dato no sale («Pesa 0 kg», «0 kW»). Vale para los bloques, el resumen, el PDF, la lista de material y la tabla de la consola.
- **Carga más segura:** los módulos y estilos que cambian van con su versión, para que una copia vieja en caché no se mezcle con la nueva. Si el cálculo no llega a cargar, SIMPLE lo dice a los 15 segundos y ofrece VOLVER A CARGAR.

### v10.49

**Modo SIMPLE (beta)**, para quien llega por primera vez y se agobia con tantos botones. Usa el mismo cálculo y los mismos datos que la vista de siempre, que ahora se llama **PRO**:

- **Interruptor SIMPLE · PRO** en la cabecera de la portada y de la consola, como el de VJSHOW. Se recuerda en el navegador y se puede pasar en el enlace (`?vista=simple` o `?vista=pro`). Quien ya usaba SCREENS entra en PRO; quien llega por primera vez, en SIMPLE.
- **Asistente la primera vez:** una pregunta por pantalla, con botones grandes y siempre «No lo sé». Se puede saltar.
  - Primero, «¿Qué quieres poner?»: pantalla LED, proyector, o «No lo sé», que hace dos preguntas y recomienda.
  - **LED:** dónde va (dentro, en la calle o tras un cristal), sol, mar, fija o para eventos, medida del hueco («como una tele» si no se sabe el alto), distancia desde la que se mira, si se puede tocar y altura del suelo.
  - **Proyector:** pared, fachada o sala entera, tamaño (o la sala y sus paredes), luz del sitio, distancia del público, dónde va el proyector y altura del techo.
- **Pantalla SIMPLE:**
  - un resumen en el que cada línea abre solo su pregunta;
  - la simulación a escala (la misma de PRO en LED; corte lateral o planta de la sala en proyección);
  - el resultado con un semáforo, una frase clara y cuatro cifras;
  - VER PDF, COMPARTIR (copia el resumen) y VER TODO EN PRO.
- **Ajustes de PRO avisados:** si en PRO se ha tocado algo que SIMPLE no enseña (backup, un cabinet elegido a mano…), una pastilla lo avisa y RESTABLECER lo devuelve a lo automático.
- La guía de PRO sale la primera vez que se entra en PRO. Los textos de SIMPLE están en español, inglés y catalán (`vista/simple.js` y `vista/simple.css`).

### v10.48

Mejoras de uso (beta):

- **Distancia de visionado por defecto:** sin distancia, la portada elige el pitch para verse bien a 3 m en interior y a 8 m en exterior, y lo dice («A 3 m»). La distancia de visionado pasa al bloque Dimensiones, con el valor por defecto a la vista.
- **«Sala» ya no es siempre sala inmersiva:** «sala de reuniones», «de conferencias», «de formación», «salón» o «sala de estar» se entienden como una pantalla. Pedir un proyector en la portada lleva directamente a Proyección con la petición ya calculada.
- **Luz según el uso:** sala de reuniones u oficina 140 lx, salón o cine en casa 50 lx y sala inmersiva 10 lx, si la petición no dice otra.
- **Contraste con semáforo:** verde, ámbar o rojo con una frase clara («Se verá algo lavada: faltan lúmenes»).
- **Nuevo cálculo con DESHACER:** el botón «Nuevo cálculo» ya no borra sin vuelta atrás: un aviso con DESHACER recupera lo de antes.
- **Sin catálogo, con salida:** si el catálogo no carga, cada bloque lo dice con su título y un botón REINTENTAR.
- Etiqueta BETA junto a la casilla de petición, ejemplos que caben en cada pantalla, ayuda del 3D para pantallas táctiles, botones más grandes en táctil, resultados en una columna en el móvil y etiquetas de los campos enlazadas (accesibilidad).

### v10.47

- Logo nuevo de MSGAME en la barra de apps: «MS» en dos fichas moradas con la misma letra que GAME y sombra verde.

### v10.46

- Logo de MSGAME de la barra de apps con la calavera nueva: el ojo derecho es una cruceta de mando, como si guiñara.

### v10.45

- **Equipos en listas por marca, gestionables desde el panel admin.** La electrónica ya no depende de la hoja: cada marca (NOVASTAR, PIXELHUE…) tiene su lista con sus modelos, tipo (controladora, reproductor con controladora, chasis H, mediaserver o switcher) y sus datos de cálculo (puertos, capacidad, ancho y alto máximos, escalador, salidas…), además del resumen y los enlaces oficiales de su ficha. En el panel AVHUB ADMIN → EQUIPOS se activan o desactivan modelos, se editan, se ordenan y se añaden modelos o marcas; al guardar, la app lo aplica en la siguiente carga. Sin lista guardada, la app usa la de fábrica (`comun/equipos.js`).
- **Catálogo NovaStar completo, solo de las fuentes oficiales** (novastar.show y novastar.tech): MCTRL 300, 600, 660, 660 PRO, 700, 700 Pro, R5 y 4K; VX400, VX600, VX1000 y VX2000 Pro; NovaPro UHD Jr; COEX KU20, MX20, MX30, MX40 Pro, MX2000 Pro y MX6000 Pro; MBOX600 Pro; reproductores Taurus TB10 Plus, TB20 Plus, TB30, TB50, TB60 y TCC160 y TU15 Pro, TU20 Pro y TU4K Pro; H Series H2, H5, H9, H15 y H20; mediaservers ET1S-G a ET16S-G.
- **Reproductores multimedia con controladora (Taurus):** ya se ofrecen como electrónica cuando la pantalla cabe en su capacidad, ancho y alto (por ejemplo, un TB50 para una pantalla de 1024 × 512). Su ficha dice que llevan la controladora dentro y no hace falta otro procesador, y en la lista de material salen como «Reproductor multimedia … (controladora incluida)».
- **Escalador «Igual»** ya admite todos los equipos (antes dejaba fuera los que llevan escalador).
- Cada ficha de equipo enlaza la página del fabricante y su ficha técnica en PDF.
- **Portada en inglés y catalán:** los resúmenes de los equipos se traducen como en la consola (las reglas pasan a `comun/motor-i18n.js`, compartido). Un dato largo, como los puertos con backup, se reduce en vez de partirse en dos líneas.

## Cambios de la v10.44

- **Imagen de otra web en el PDF:** una imagen puesta en la pantalla (o en la pared) con un enlace de una web que no deja copiarla se pide a través de **wsrv.nl**, que la devuelve igual con permiso de copia; así sale en el PDF y en las capturas. wsrv.nl solo recibe la dirección pública de la imagen. Un vídeo de YouTube sale en el PDF con su miniatura. Si aun así no se puede, se avisa.
- **Foto del cabinet:** si en el catálogo la foto es un enlace para compartir (SharePoint / OneDrive de empresa, Google Drive o Dropbox) se usa su dirección directa de imagen; y si no carga, se ve «sin foto» en vez de una imagen rota.

## Cambios de la v10.43

- **Imagen propia de la pantalla en el PDF:** cada imagen de la simulación entra en el PDF ya reducida (una foto entera de cámara o de móvil podía no dibujarse) y la simulación se pinta dos veces para que Safari no la deje en negro. Si la imagen viene de un enlace de otra web que no deja copiarla, se avisa de que en el PDF la pantalla sale sin ella.
- **Líneas de los cabinets siempre visibles:** ahora también sobre un contenido propio (imagen o vídeo). En la simulación, con su intensidad normal y un filete oscuro debajo para que se vean sobre cualquier imagen; en el PDF, más suaves.

## Cambios de la v10.42

- **Candado del panel AVHUB ADMIN, otra vez a la vista:** en la esquina inferior izquierda quedaba demasiado apagado y las ventanas con esquinas redondeadas lo recortaban. Ahora va el último del grupo de la derecha del pie, detrás del botón rojo de fallos, pequeño, abajo y algo menos apagado; se ilumina al pasar el ratón. Igual en la portada y en Varias / Proyección.

## Cambios de la v10.41

- **Fuera de especificación, avisado en todas partes:** con el modo activo, la simulación 3D lleva una banda ámbar «⚠ Fuera de especificación» con el tamaño de imagen usado frente al garantizado (por ejemplo 201″ sobre 160″) y lo que se pierde (enfoque en los bordes, uniformidad y brillo); va también en la ventana grande. Los resultados empiezan con el aviso completo y la recomendación, y en el PDF la captura 3D lleva la banda debajo y los resultados el aviso completo. En castellano, inglés y catalán.

## Cambios de la v10.40

- **Datos de PIXELHUE revisados con las fichas oficiales** (pixelhue.com y sus fichas técnicas; Charmex para el P10):
  - **P10:** 6 entradas (4 DP 1.2/HDMI 2.0 + 2 12G-SDI) y **2 salidas HDMI 2.0 + 6 HDMI 1.3 (1080p)**; 1 salida 4K en modo switcher y hasta 8K×2K solo PGM. Antes constaba con 4 salidas 4K y 8 HDMI: ahora solo se propone hasta 2 salidas 4K.
  - **P20 / P20-DS:** 12 entradas (8 DP 1.2/HDMI 2.0 + 4 12G-SDI), 8 HDMI 2.0, 2 salidas 4K en modo switcher y hasta 8K×4K solo PGM; el P20-DS añade 4 salidas 12G-SDI y Dante 32×32.
  - **P80:** 12 entradas 4K, 8 HDMI 2.0 (4 × 4K o 8 DL) + 4 flex + 4 12G-SDI y **audio Dante 64×64** (antes constaba sin Dante).
  - **Q8:** hasta 48 entradas y 16 salidas 4K con sus tarjetas, 32 capas, Dante 64×64 y backup completo (sin cambios de cifras).
  - **P10, P20, P20-DS, P80 y Q8 son switchers de presentación, no mediaservers:** en LED se siguen ofreciendo en el mismo hueco, pero su ficha y la lista de material dicen «Switcher de presentación».
  - **Nuevo: PIXELHUE X400 (G1)**, el mediaserver de la marca (hasta 4 salidas 4K o 16 2K, corrección geométrica y edge blending). En proyección, «Mediaserver» ofrece NovaStar ET y X400; los switchers van en «Procesador».
  - Cada ficha enlaza la página del fabricante y su ficha técnica en PDF (y la de Charmex en el P10).

## Cambios de la v10.39

- **Proyección: electrónica para varios proyectores.** El bloque «Electrónica» (antes «Mediaserver») deja elegir qué reparte la imagen: **Procesador** de blending (PIXELHUE P10, P20, P20-DS, P80 y Q8, que hacen el edge blending de los proyectores por sí mismos, sin mediaserver; la imagen les llega por sus entradas desde un PC o un reproductor), **Mediaserver** (NovaStar ET, que reproduce el contenido y hace el warping y el blending) o **Ninguno**. Solo se proponen los equipos con salidas suficientes para los proyectores y su resolución (Full HD, WUXGA o 4K). El elegido sale en su ficha en los resultados y en el PDF.
- **Fuera de especificación, a la vista:** el activador pasa al bloque «Material», debajo del proyector (en «Ajuste del equipo» quedaba escondido bajo el desplazamiento del bloque). Ejemplo: una pared de 8 × 2,5 m con EB-815E pasa de 6 proyectores a 2, con el aviso de que la imagen supera los 160″ garantizados.

## Cambios de la v10.38

- **Pie del PDF igual que el de la pantalla**, en la portada y en Varias / Proyección: primera línea, el triángulo y «Cálculo automático que puede contener errores: revísalo antes de presupuestar o instalar.»; segunda, «SCREENS v10.38 2026 forma parte del proyecto AVHUB ideado por el fundador de mediaservi.com» (en castellano, inglés y catalán). Sin asterisco ni dirección añadida.
- **Pared de madera nueva:** las lamas finas se veían como palillos y con un efecto de rayas que no correspondía a su tamaño real; ahora es un friso de tablas de 15 cm con juntas escalonadas, a escala con la pantalla y la persona.
- **Dos fondos más en la simulación:** **sin fondo** (pared lisa, gris oscuro o gris claro según el tema) y **fondo propio**: sube una imagen o pega un enlace; la foto cubre toda la pared, se guarda en este navegador y sale en capturas y PDF (si la web del enlace no deja copiarla, se ve en pantalla y se avisa de que en capturas y PDF la pared saldrá vacía). Con un fondo propio ya puesto, un toque lo vuelve a elegir; otro toque abre la ventana para cambiarlo o quitarlo.

## Cambios de la v10.37

- **Datos del proyecto, junto a la petición:** el botón ya no está en la cabecera; va en la franja de la petición, delante de «Pegar», en la portada y en Varias / Proyección (es un dato de entrada, como la petición).

## Cambios de la v10.36

- **Sensor de luz también en escaparate:** la lista de material lleva el NS060 en las pantallas de exterior y de escaparate.
- **Lista de material en varias pantallas LED y salas inmersivas**, la misma que la de la portada: cabinets, fuentes de vídeo y cable HDMI PureLink (1 fuente y 3 m si no se dice otra cosa), mediaserver, electrónica (por piezas si es modular), fibra y Cat6 (con backup), distribución eléctrica (líneas de 16 A por superficie), PC de control, sensor de luz en exterior y escaparate, y variante tropicalizada con Marino / tropical. Sale en los resultados, en su propia página de la ventana grande y en el PDF.

## Cambios de la v10.35

- **Pantallas de exterior: sensor de luz siempre en la lista de material.** Con una pantalla LED de exterior, la lista de material (en pantalla y en el PDF) lleva siempre **1 × NS060 · sensor de luz 5 m para pantalla LED**, que ajusta solo el brillo a la luz ambiente y se conecta a la electrónica (con enlace a la búsqueda en Charmex).

## Cambios de la v10.34

- **Entorno y uso también en varias pantallas LED**, con los mismos botones e iconos que la portada: Interior, Exterior, Escaparate, Transparente, Fija, Alquiler, Sol directo / Sol indirecto (fuera de interior), Marino / tropical, Alcance público y Nits mín. (− / +). Sirve para varias pantallas sueltas (por ejemplo, el hall de un hotel) y para salas inmersivas.
- **Sala inmersiva: siempre LED al alcance del público.** El público llega a las paredes, así que «Alcance público» va siempre activo (fijo) y se proponen solo los LED protegidos contra golpes y contacto (UfixAvant HOB y UfixCOB). En pantallas sueltas se activa con su botón. Si en el entorno elegido no hay modelos que cumplan, se muestran los normales con un aviso.
- El resumen del bloque plegado dice el entorno y el uso con estos mismos nombres.

## Cambios de la v10.33

- **El ojo y la paginación también en Varias y Proyección:** como en la portada, el ojo abre una ventana grande (88 % de la pantalla) con la letra más grande, y con ← → (o las flechas del teclado) se pasa por todas las partes: simulación a escala (en 3D, se puede girar), superficies, vistas técnicas, posición del proyector, sombras y safety zone, electrónica y mediaserver, y equipo elegido. Llevan ojo la simulación, los resultados, el material (abre el equipo elegido) y la electrónica o el mediaserver. Si se cambia algo desde la ventana (por ejemplo, la vista técnica), la página se actualiza.
- **Guía rápida también en Varias y Proyección:** sale la primera vez y desde Información («Ver la guía rápida», junto a «Manual completo»), con los mismos tres pasos que la portada: dímelo, elige con los botones y revísalo.
- El aviso de fallos de la portada ya no lleva un nombre interno en el nombre de la app.

## Cambios de la v10.32

- **Icono del cubo en todas partes:** la página de configuradores aún llevaba el icono antiguo (las tres pantallas superpuestas). Ahora todas las páginas usan el cubo, y los archivos del icono antiguo (`assets/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`) pasan a tener también el cubo, por si algún enlace o app instalada los sigue pidiendo. Se añade `favicon.ico` en la raíz (lo piden algunos navegadores y las páginas sin icono propio).
- **El navegador lo renueva:** los iconos y el manifiesto llevan número de versión (`?v=`), porque los navegadores guardan el icono de cada web aparte de la página (los anticaché no lo borran) y no lo cambian mientras la dirección sea la misma. La app instalada toma el icono nuevo cuando el navegador revisa su manifiesto.

## Cambios de la v10.31

- **Página de configuradores** (`configuradores/`): la minicaptura de SCREENS es nueva: **varias pantallas LED en tema gris claro** (sala inmersiva de 8 × 6 × 3,5 m con el catálogo real de la hoja). El triangulito de aviso solo acompaña al aviso de cálculo automático de SCREENS.
- **Desplegables que no caben:** si el texto elegido es largo (por ejemplo «[2.5p] MODELO · STOCK»), la letra se reduce hasta que cabe entero.

## Cambios de la v10.30

- **Vuelve el aviso de beta** en la casilla de la petición de varias pantallas LED y de proyección (una y varias): «ESTA SECCIÓN ESTÁ EN PRUEBAS EN FASE BETA», en ámbar, porque esos cálculos aún no están verificados. La portada (una pantalla LED) no lo lleva.
- **Aviso del pie más legible:** «Cálculo automático que puede contener errores: revísalo antes de presupuestar o instalar.» va al mismo tamaño que los créditos, en una columna que se estira lo que haga falta (ya no se encoge), y lleva delante un triangulito de aviso discreto, monocromo y del color del texto. Igual en la portada, en la consola y en la página de configuradores (y en SYSTEMS v0.17).

## Cambios de la v10.29 · en beta

- **Se retira la versión clásica:** SCREENS es solo la portada (una pantalla LED) y la consola (varias pantallas, sala inmersiva y proyección), con el mismo formato. `led.html` y `clasica.html` quedan como simples enlaces a la portada para no romper los enlaces antiguos, y la portada quita los parámetros antiguos (`?led`, `?clasica`, datos); `?modo=…` lleva a la consola.
- Fuera los enlaces «Versión anterior» (Información de la portada) y «Abrir la versión clásica» (Información de la consola). Al elegir «Una + LED» en la consola se va directamente a la portada (ya no se carga la clásica dentro).
- Se quitan los recursos que solo usaba la clásica (`assets/tailwind.css` y `tools/`).
- **Tema gris claro: la simulación 3D también se aclara** (fondo gris claro en vez de negro) y cambia al momento al cambiar de tema. El PDF sigue con su fondo claro de siempre.
- README reescrito para la app actual.

## Cambios de la v10.28 · en beta

- **Varias pantallas, sala inmersiva y proyección con el formato de la portada** (`vista/consola.html?modo=varias-led | varias-proy | una-proy`). El cálculo y las funciones son los de siempre (`screens/app.js`); cambia cómo se presentan, igual que en la portada de una pantalla LED:
  - **cabecera** con el logo, la familia AVHUB y los mismos botones redondos en el mismo orden: información, datos del proyecto, PDF, nuevo cálculo, idioma y tema;
  - **franja de modo y petición**: Una / Varias · LED / Proyección con los iconos de la portada, pegar, casilla con su texto guía («Escríbela: …», siempre entero), copiar, dictar, audio y CALCULAR;
  - **bloques en burbuja** con su icono y su color, en las mismas posiciones: los mandos en las dos primeras columnas, la **simulación a escala** (3D, con el ojo para verla en grande) y los **resultados** en las dos vistas grandes, y una fila de **seis bloques** con las cifras clave. El RESTABLECER de cada bloque es el botón redondo de la portada. Si en una columna sobra sitio, el bloque plegado se abre y se recorre por dentro;
  - **pie** con el aviso de cálculo automático, los créditos y los botones de instalar y de avisar de un fallo.
- **Tema gris oscuro / gris claro compartido con la portada:** el que se elige en una se mantiene al pasar a la otra.
- **Datos del proyecto** (nombre, cliente y observaciones, los mismos de la portada) y **vista previa del PDF** antes de guardar o imprimir, como en la portada. Los datos del proyecto salen en la primera hoja.
- **PDF de la consola corregido:** con la plantilla escalada, las letras del PDF se montaban unas sobre otras; ahora la hoja se copia sin la escala y sale limpia.
- Móvil y tableta: las mismas piezas apiladas, con la cabecera, la petición y el pie fijos y los bloques recorriéndose por dentro.

## Cambios de la v10.27

- **Salida de la manguera, a elegir:** en el cableado de señal y en el eléctrico, debajo del cosido, unas flechas **← ↑ ↓ →** llevan la salida de la manguera a cualquiera de las **8 posiciones** donde se puede pasar: las **4 esquinas** y los **4 centros de lateral** (por defecto, abajo en el centro; el botón «Por defecto» vuelve a ella). El nombre de la posición se ve junto a las flechas.
- La manguera se dibuja como **un solo tubo** que rodea la pantalla por el tramo más corto que recoge todas las entradas de cable (principales y de backup) y llega a la salida elegida. La caja de destino («Al procesador», «Al conversor de fibra» o «Al cuadro eléctrico», con el número de cables) va por fuera, junto a la salida: arriba, abajo o en el lateral.
- La posición se guarda en este navegador, vale para los dos cableados y sale igual en el PDF.

## Cambios de la v10.26

- **Backup, pensado para el instalador:** en el bloque Señal, los botones dicen **«Con backup»** y **«Sin backup»**. Con backup, cada puerto lleva un segundo cable Cat6 que entra por el **último cabinet de su cadena**, y ahora se ve:
  - en el **cableado de señal**: el cable principal (círculo, línea continua) en el primer cabinet y el de backup (cuadrado «B», línea discontinua) en el último, cada uno hasta el borde de la pantalla por el que debe salir;
  - la **manguera** (el tubo o caño que reúne los cables) dibujada por los bordes que hace falta —abajo, arriba y por un lateral según el cosido— hasta el procesador o el conversor de fibra, con el número de cables que lleva («9 + 9 backup = 18 cables Cat6»);
  - en el **cableado eléctrico**, la misma manguera hasta el cuadro, con el número de líneas de 16 A;
  - en el **esquema de conexión**, el número de cables principales y de backup en cada tramo («Cat6 ×9 + 9 backup = 18 cables», «Fibra ×2 (1 + 1 backup)»).
- Todo sale igual en el PDF.

## Cambios de la v10.25

- **Aviso común de las apps de cálculo de AVHUB:** «Cálculo automático que puede contener errores: revísalo antes de presupuestar o instalar.» Sustituye a los avisos anteriores («Cálculo automático por IA…», «… por IA que puede cometer fallos…», «Los cálculos son orientativos…», «Herramienta experimental con cálculo asistido por IA…») en el pie de la portada, la ventana de Información, los PDF de la portada, de la consola y de la versión clásica, la nota de las propuestas de electrónica, la ventana «Acerca de» de la clásica y la página de configuradores. Ya no se dice «por IA»: el cálculo se hace con reglas fijas a partir del catálogo. En español, inglés y catalán (y en gallego, euskera y portugués en la versión clásica).

## Cambios de la v10.24

La lista de material y el esquema de conexión de la portada recuperan todo lo que tenía la consola clásica.

- **Lista de material**, fila a fila como en la clásica: cabinets (con enlace a la ficha), **fuentes de vídeo del cliente**, **cable HDMI PureLink FlexInstall** con su referencia según la distancia (FI-H100 pasivo hasta 3 m, FI-H150 AOC de 5 a 20 m; de 3 m si no se sabe; «consultar con Charmex» a más de 20 m; sin cable HDMI si la señal es DisplayPort o SDI), mediaserver (dos si hay backup y no lo trae de serie), electrónica con todas sus piezas (las de la H Series, sangradas debajo del equipo), latiguillos de fibra y Cat6 con el backup, distribución eléctrica, **PC de control** y la variante tropicalizada en entorno marino. Cada fila lleva una **viñeta del color de su tipo de cable**, igual que el esquema.
- **Esquema de conexión** como el de la clásica: **colores por tipo de cable** (vídeo azul, Ethernet verde, fibra naranja, alimentación rojo, control violeta), **backup en línea discontinua**, PC de control con su conexión USB / Ethernet, conversor de fibra, distribución eléctrica a la electrónica y a los cabinets, aviso de entorno marino y **leyenda**. En la pantalla y en el PDF.
- **Datos del proyecto:** además del número de fuentes, la **señal de entrada** (HDMI, DisplayPort, SDI o varias), su **resolución** y la **distancia de las fuentes**, como en la clásica. Se tienen en cuenta para elegir el cable, las tarjetas de entrada de la electrónica y el mediaserver.
- La tabla del PDF lleva también las viñetas de color y las piezas sangradas.

## Cambios de la v10.23

- **Vista previa del PDF:** en la portada, el botón PDF (y «Ver el PDF» de Datos del proyecto) ya no descarga directamente. Primero abre una ventana al 80 % de la pantalla con las dos hojas tal cual saldrán, y cuatro botones: **pantalla completa** (y salir de ella), **imprimir** (las mismas hojas, en A4 y sin márgenes), **guardar** (descarga el archivo .pdf) y **cerrar**. En el móvil los botones se quedan solo con su icono.
- `pdf.js`: opción nueva `previa` que devuelve el PDF y una imagen de cada hoja; sin ella todo funciona como antes (la consola clásica no cambia).

## Cambios de la v10.22

- **Elegir el cabinet a mano:** el desplegable del bloque Cabinet solo ofrecía los modelos del pitch elegido en ese momento (casi siempre uno, así que parecía que no se abría). Ahora ofrece **todos los modelos del entorno**, agrupados por pitch; al elegir uno se ponen su pitch y su resolución, y la etiqueta del pitch pasa a «A mano». Las flechas de pitch siguen funcionando como antes.

## Cambios de la v10.21

- **La portada (una pantalla LED) queda completa:**
  - **PDF propio** en dos hojas (botón PDF de la cabecera): la primera, con el resumen, la simulación a escala y todos los datos (dimensiones, cabinet, resolución, instalación, alimentación, señal y electrónica, observaciones); la segunda, con el esquema de conexión, el cableado de señal y el eléctrico, y la lista de material. En español, inglés y catalán.
  - **Esquema de conexión** (cuarta vista del bloque de cableado, y en grande con el ojo): fuentes de vídeo → mediaserver → procesador → conversores de fibra → pantalla, con el número de líneas, y la alimentación con sus líneas de 16 A.
  - **Lista de material** orientativa: cabinets, procesador y sus piezas, mediaserver, líneas de datos (con backup), líneas eléctricas y cables de vídeo.
  - **Datos del proyecto**: nombre, cliente, número de fuentes de vídeo y observaciones; se guardan y salen en el PDF.
  - **Información** renovada, con enlace al manual completo y a la versión anterior.
  - El pie es el común de AVHUB (`credito.js`): mismo texto que el resto de apps y **aviso legal en su ventana** (también con `…/#aviso`, que desde la v10.19 no abría nada en la portada).
- **Direcciones:** la portada se sirve en la raíz (`index.html`, con sus módulos en `vista/`); la consola de varias pantallas y proyección está en `vista/consola.html`; la consola clásica pasa a `clasica.html` y se sigue abriendo con `?clasica`, con `?led` y con cualquier enlace antiguo que traiga datos. Las direcciones de pruebas `blocks/…` redirigen a las nuevas.
- El nombre interno de la plantilla ya no aparece en ningún texto, título ni dirección de la aplicación.
- Incluye lo que estaba en beta como v10.20: varias pantallas, sala inmersiva y proyección en la misma plantilla (misma consola y mismas funciones, recolocada).

## Cambios de la v10.20

- **Varias pantallas, sala inmersiva y proyección en una pantalla (BLOCKS, beta 1), en `vista/consola.html`:** la consola es la de siempre (`screens/app.js`, sin tocar: mismas funciones, mismo cálculo, mismo PDF) colocada en la plantilla de bloques fijos. A la izquierda, los bloques del espacio y de la tecnología; en los dos bloques grandes, **dos vistas distintas**: la simulación 3D y el resultado (tablas, electrónica o vistas técnicas de proyección); abajo, las seis cifras, una por bloque. La plantilla se escala entera a la ventana, así que no hay desplazamiento ni cortes en escritorio y TV; en el móvil se queda la consola apilada de siempre. `?modo=varias-led`, `varias-proy` o `una-proy` abre cada modo.
- **BLOCKS beta 18:** los botones «Varias» y «Proyección» de la vista de una pantalla llevan a esa consola en bloques (antes, a la clásica). «Una + LED» desde la consola en bloques vuelve a la vista de una pantalla.
- Solo en `beta`. En `main` sigue la v10.19.

## Cambios de la versión anterior (v10.19)

- **La portada de SCREENS es ahora la vista en una pantalla (BLOCKS):** al abrir screens.mediaservi.com se entra directamente en ella. La consola clásica (varias pantallas, proyección, PDF y esquema de conexión) sigue disponible con el botón «PDF y versión clásica» de la cabecera y en la dirección `…/?clasica`; los enlaces `…/?led` siguen abriendo la clásica.
- BLOCKS beta 17: los enlaces a la clásica apuntan a `?clasica`.

## Cambios de la versión anterior (v10.18)

- **Pie nuevo en toda la app** (clásica, consola y BLOCKS): «SCREENS vX.Y AAAA forma parte del proyecto AVHUB ideado por el fundador de mediaservi.com · Aviso legal». Es el texto de fábrica de `credito.js`; si el navegador o el panel traen el texto anterior, se sustituye por este. La portada AVHUB llevará «AVHUB es una idea del fundador de mediaservi.com · Aviso legal».
- **La dirección `…/#aviso` abre el aviso legal** al cargar la página.
- **BLOCKS beta 16** (`blocks/`): en el móvil la línea de créditos puede ocupar dos renglones para que se lea. Decisiones confirmadas por Josep: Sol directo = 5000 nits o más y Sol indirecto = de 2500 a 5000; HOLO y T·Glass solo se proponen con Transparente activado.
- Esta versión pasa a `main` con todo lo acumulado desde la v10.3: PDF directo, petición con pitch «3.9p», orden por stock y prioridad, panel de administración v1.5, idioma del navegador, bocadillo del botón de instalar y BLOCKS en `blocks/`.

### v10.17 (beta)

- **BLOCKS beta 15** (`blocks/`):
  - **Entorno y uso** con botones más grandes y letra mayor: dos por fila, con el icono a la izquierda, y las filas se reparten todo el alto del bloque.
  - **TRANSPARENTE**, botón nuevo: filtra por las familias `HOLO` y `T·Glass` del catálogo. Sin él, esas familias no se proponen. La petición escrita también lo entiende («transparente», «holo», «t-glass»).
  - **HOLO con su cálculo y su dibujo propios, como en la clásica:** una fila o dos contrapuestas (la altura se elige entre los cabinets HOLO del mismo ancho), anchos que combinan el cabinet ancho y el estrecho dentro de un ±15 % de la medida, píxeles solo en la malla (alto menos 75 mm de caja de drivers) y, en la simulación, malla semitransparente, cajas de drivers, anillas de colgar y columnas con su ancho real. T·Glass se calcula como un cabinet normal.

### v10.16 (beta)

- **BLOCKS beta 14** (`blocks/`):
  - **Simulación como en la clásica**, todo dentro de la imagen para que salga en la captura: cuadro de resolución (nivel y píxeles), cuadro resumen (rejilla, pitch, ancho, alto y número de cabinets), recuadro de distancia de visionado debajo, «175 cm» junto a los pies y, sobre la carta de ajuste, el número de cada columna y fila y el rótulo «3840 × 2160 · 4K · 16:9». En el suelo queda el resumen corto.
  - **«Elevación desde el suelo»** (antes Altura) y **«Distancia de visionado»** (antes Público a).
  - **Campos primarios con botones** como en la clásica (rótulo, −, valor en casilla, +): columnas, filas, pitch y nits mínimos.
  - **Resolución escrita a mano** en píxeles: se ajustan las columnas y las filas; con cabinets enteros puede quedar en la inmediatamente superior y se avisa.
  - **Entorno y uso:** icono en cada botón y dos botones nuevos, **Sol directo** (5000 nits o más) y **Sol indirecto** (de 2500 a 5000 nits), en exterior y escaparate.
  - **INSTALACIÓN**, bloque nuevo en M3D: peso total, peso por cabinet, mantenimiento, receiving card y grosor. Sale de Cabinets, que queda con la rejilla, el total y las columnas y filas.
  - **Tema oscuro:** el fluorescente, atenuado como en el claro.
  - **Pie sin roturas:** cada texto en una línea, con la letra ajustada para que quepa; en el móvil, dos líneas enteras.
  - **Texto del pie:** «SCREENS vX.Y 2026 forma parte del proyecto AVHUB ideado por el fundador de mediaservi.com · Aviso legal» (el aviso enlaza a screens.mediaservi.com/#aviso).
  - **Cabecera de los logos** en una franja más oscura, con degradado de negro al tono del fondo; en el tema claro también es oscura, así los logos se ven con sus colores originales.
  - **Icono de la simulación:** el elegido por Josep (tabla con ojo).
  - La simulación se dibuja con la proporción del hueco donde va, para aprovecharlo entero.

### v10.15 (beta)

- **Botón de instalar** (`instalar.js`, común a la clásica y a BLOCKS): al pasar el cursor o enfocarlo enseña un bocadillo como el del botón de fallos, con la flecha de descarga y su ámbar, en lugar del rótulo del navegador.
- **BLOCKS beta 13** (`blocks/`):
  - **Colocación:** Cabinet en M1B, Cabinets en M2B, Electrónica en M3B, Mediaserver en M3C, Señal en M3E y Alimentación en M3F. M3D queda libre.
  - **MEDIASERVER**, bloque nuevo: añadir sí / no, marca (todas, NovaStar, PixelHue), audio Dante y elección del modelo entre los que valen, con sus salidas 4K.
  - **Cabecera de cada bloque** en una franja propia, con el icono y el título más grandes.
  - **Tema claro:** los logos conservan sus colores; solo las letras blancas pasan a oscuras para que se lean (`*-logo-claro.svg`).

### v10.14 (beta)

- **Idioma del navegador también en la página clásica de una pantalla LED** (`led.html`): la primera vez se abre en el idioma del navegador si está entre los suyos; después manda el último elegido.
- **BLOCKS beta 12** (`blocks/`):
  - **Resultado en la casilla de la petición**, destacado como un botón; al tocarlo vuelve a ser casilla de escribir. Botones de **pegar** y **copiar** (la petición o el resultado, para pasarlo por WhatsApp).
  - **Pie:** F1C queda para la línea de créditos; desaparece la franja suelta de abajo.
  - **Simulación:** en la franja del suelo, el resumen corto de la pantalla en negrita y, debajo, la distancia de visionado con un mini icono de ojo («Con 3.9p se ve bien desde 390 cm (óptimo desde 1170 cm).»). La etiqueta «1,75 m» sube junto a la figura.
  - **Tema claro:** la lima de lo seleccionado es más suave.
  - **Idiomas:** castellano, inglés y catalán (`blocks/idiomas.js`). La primera vez se usa el del navegador; el botón de idioma cambia entre los tres. La petición escrita también se entiende en inglés y catalán, y el dictado usa el idioma elegido.
  - **Guía rápida** la primera vez (y desde Información): cuatro pasos con la zona resaltada, flecha, «Siguiente» y «Cerrar guía».
  - **Versión para móvil** (primera prueba): cabecera, petición y pie fijos; los bloques se recorren por dentro en una columna (dos en tablet y con el móvil tumbado).

### v10.13 (beta)

- **BLOCKS beta 11** (`blocks/`), correcciones de Josep:
  - **DIMENSIONES** (M2A, icono de la regla) une Tamaño y Dimensiones: ancho y alto en una fila, unidades, formatos, ajuste a la medida, la medida real con cabinets enteros y diagonal, formato, superficie y fondo.
  - **RESOLUCIÓN** (M3A) une Pitch y Resolución: pitch con sus flechas y el origen de la elección, distancia del público, resolución resultante, resolución mínima (con ✓ en los niveles a los que llega) y píxeles, píxeles por cabinet y refresco.
  - **Colocación:** Entorno y uso en M1A, Dimensiones en M2A, Resolución en M3A; Cabinet sigue en M2B. M1B y M3B quedan libres.
  - **Cota de altura sobre el suelo** de la simulación con contraste: etiqueta blanca con borde violeta y línea con reborde blanco, legible sobre cualquier pared.

### v10.12 (beta)

- **BLOCKS beta 10** (`blocks/`): el botón de nuevo cálculo usa el icono de reinicio elegido por Josep, y pulsar el logo de SCREENS hace lo mismo (vuelve a la página de inicio por defecto), como en la clásica.

### v10.11 (beta)

- **BLOCKS beta 9** (`blocks/`). Objetivo: mismas funciones que la clásica, solo mejor ordenadas.
  - **Iconos originales** de SCREENS (los de la versión clásica) en bloques y botones (`blocks/iconos.css`).
  - **Sin ruedita de ajustes**: cada opción está en su bloque. Tamaño: unidades m / cm / mm y ajuste a la medida. Entorno: marino / tropical (GOLD), al alcance del público (LED protegido) y nits mínimos. Cabinet: giro de 90°. Simulación: altura sobre el suelo. Resolución: resolución mínima (HD, FHD, 4K). Cabinets: columnas y filas con − y +. Señal: backup y conexión. Electrónica: escalador, mediaserver y elección del procesador entre los que valen.
  - **Cableado eléctrico dibujado**: recorrido de cada línea de 16 A, con el mismo cosido (auto, vertical, horizontal) que la señal.
  - **Nuevo cálculo** con icono de reinicio en la cabecera (sustituye a la casa): lo deja todo como al empezar.
  - **Pie**: a la izquierda el aviso «Cálculo automático por IA: verifícalo antes de presupuestar.» (ya no se muestra «Catálogo en vivo»); a la derecha, instalar y avisar de un fallo, en ese orden.
  - Pendiente respecto a la clásica: PDF, esquema de conexiones y material, datos del proyecto (fuentes de vídeo, Dante, marca de mediaserver), idiomas, información con descarga para uso sin conexión.

### v10.10 (beta)

- **BLOCKS beta 8** (`blocks/`): el aviso del pie pasa a decir «Cálculo automático por IA: verifícalo antes de presupuestar.»

### v10.9 (beta)

- **BLOCKS beta 7** (`blocks/`): **simular contenido** completo, como en la versión clásica. El botón abre «Contenido de la pantalla» con las **fuentes multimedia de prueba** (la primera fija, mediaservi.com 24/7, y cinco editables que se guardan en el navegador y se comparten con la clásica), un campo para **pegar un enlace** (YouTube, Vimeo, imagen o vídeo), **subir imagen o vídeo**, y los botones **APLICAR**, **REINICIAR** y **CERRAR**. Los reproductores incrustados cubren la pantalla simulada sin deformarse.

### v10.8 (beta)

- **BLOCKS beta 6** (`blocks/`): **cosido de la señal**. La vista de señal dibuja el recorrido del cable de cada puerto (punto de entrada, serpentina y flecha de final) y permite elegir **Auto**, **Vertical** u **Horizontal**, con la misma regla que el configurador clásico (columnas o filas enteras por puerto; automático elige lo que menos líneas pide). El modo elegido cambia el número de líneas y, con él, la electrónica propuesta; si un modo no cabe en un puerto, se avisa y se usa el posible. También en la vista grande y en la captura.

### v10.7 (beta)

- **BLOCKS beta 5** (`blocks/`): la hoja de estilos y el código de BLOCKS se piden con el número de versión (`?v=10.7`) para que el navegador y el enlace de revisión no sirvan una copia antigua. Sin cambios de función respecto a la beta 4.

### v10.6 (beta)

- **BLOCKS beta 4** (`blocks/`): la pared de la simulación se dibuja **a escala real**. Cada textura tiene su medida (ladrillo de 24 cm, lamas de madera de 4 cm, losas de mármol de 120 × 60 cm, hormigón continuo) y se repite a la misma escala que la pantalla y la persona de 1,75 m, sea cual sea el tamaño de la pantalla LED o de la ventana; también en la vista grande y en la captura copiada.

### v10.5 (beta)

- **BLOCKS beta 3** (`blocks/`): cada bloque recupera su relieve de burbuja (fondo propio, esquinas redondas y sombra, sin línea de marco); las franjas de cabecera y de pie siguen sin rectángulos marcados.

### v10.4 (beta)

- **BLOCKS beta 2 · una pantalla LED** (`blocks/`; la versión clásica no cambia):
  - Los bloques ya no dibujan su marco: la plantilla ordena la pantalla pero no se ve. Cada bloque conserva su icono distintivo y su título.
  - Temas más grises: el oscuro ya no es negro y el claro ya no es casi blanco.
  - Simulación: el suelo es una franja de color pastel que contrasta con la pared elegida (ya no la imita); el selector de pared sube arriba.
  - **Simular contenido**: botón en la simulación para poner una imagen o un vídeo propios en la pantalla (se quedan en el navegador, no se suben a ningún sitio) y otro para volver a la carta de ajuste.
  - **Copiar captura**: en las dos mini pantallas (S1A y S1B), junto al ojo, un botón copia al portapapeles una imagen de lo que hay en su marco y lo avisa en pantalla; si el navegador no deja copiar imágenes, la descarga.
  - Cabeceras con sus funciones: información, PDF y versión clásica, AVHUB, instalar, avisar de un fallo, idioma, tema y ajustes; modos Una/Varias y LED/Proyección con icono; dictado por micrófono y nota de voz a texto junto a la petición.
  - Color de marca: lo seleccionado y los acentos usan la lima oficial del cubo de SCREENS (#d4ff00); el verde flúor queda solo para resaltar (paso del ratón, foco, piloto de estado y avisos).
  - Sigue solo en castellano, solo para ordenador y sin PDF propio.

### v10.3 (beta)

- **BLOCKS beta 1 · una pantalla LED** (`blocks/`, página aparte; la versión clásica no cambia). Primera adaptación a la interfaz de bloques fijos de AVHUB, según la plantilla de Josep:
  - Pantalla fija, sin desplazamiento de página, que se readapta sola al tamaño de la ventana: dos franjas de cabecera (H1L·H1C·H1R y HM1·HM2·HM3), rejilla central de 6 × 3 con dos «mini pantallas» (S1A y S1B) y franja de pie (F1L·F1C·F1R).
  - Entrada de datos a la izquierda (tamaño con formatos rápidos, entorno y uso, pitch con el origen de la elección siempre a la vista, cabinet) o escribiendo la petición arriba; resultados en la fila de abajo (dimensiones, resolución, cabinets, alimentación, señal y electrónica).
  - Mini pantallas: simulación a escala con persona de 1,75 m y fondos de pared, y una segunda con cableado de señal, cableado eléctrico y distancia de visionado. El ojo de cada bloque lo abre en grande (88 % de la pantalla) con anterior, siguiente y cerrar; también las fichas de los equipos.
  - Ruedita de ajustes con lo menos habitual (backup, escalador, conexión, mediaserver, ajuste a la medida, elevación, tema) y RESTABLECER. Tema oscuro y tema gris claro.
  - Mismo catálogo en vivo y mismo motor de cálculo que la consola. De momento solo en castellano, solo para ordenador y sin PDF (el PDF sigue en la versión clásica).

### v10.2

- **PDF sin fondos oscuros**: en el PDF ya no queda ningún fondo negro ni gris oscuro (iconos de dimensiones y de distancia de visionado, rótulo de resolución junto a la simulación, etiquetas…). Se aclaran y sus textos y líneas pasan a un color de contraste. La pantalla de la simulación, las fotos y la vista 3D se dejan como están.
- **Panel de administrador v1.5 · catálogo**: cabeceras para filtrar por familia, subgama, pitch, tipo y clase (además del buscador); casilla para seleccionar todo lo filtrado o modelo a modelo; y acciones en grupo: aplicar una prioridad (en cada pitch, los seleccionados pasan a ese puesto), mandar al final, usar en los cálculos u ocultar. *El panel vive en Apps Script: hay que pegar allí el `anuncios.html` nuevo y publicar una versión.*

### v10.1

- **Qué modelo se propone primero** (entre modelos del mismo pitch): 1.º los que están en stock, 2.º la prioridad manual del catálogo (1 = primero), 3.º la familia preferente. Antes la prioridad manual iba por delante del stock. Vale para el calculador de una pantalla y para la consola.

### v10.0

- **Petición por texto · pitch con la cifra delante**: ahora se entiende «3.9p», «exterior3.9p» o «2,6 p» (como lo rotula la propia simulación), además de «P3.9», «pitch 3.9» y «3.9 mm de pitch». Antes no se reconocía y, al no ver ningún pitch, la app aplicaba el más fino del catálogo para ese tipo de pantalla. Vale para una pantalla y para varias superficies. «24p», «25p», «30p», «50p» y «60p» se siguen leyendo como fotogramas, no como pitch.

### v9.9

- **El botón PDF vuelve a dar un PDF**: descarga el archivo directamente (`SCREENS_fecha_hora.pdf`) en lugar de abrir el diálogo de impresión del navegador, que en muchos aparatos solo ofrecía impresoras. Vale para una pantalla LED (dos hojas), varias superficies y proyección, en ordenador, tableta y móvil.
- La hoja es la misma de siempre (cabecera, simulación, resultados, equipos, electrónica, cableado, pie y número de hoja); los bloques no se parten entre hojas.
- Si la descarga directa fallara en algún navegador, se abre el diálogo de impresión como hasta ahora.
- Librerías nuevas alojadas en el repositorio (solo se cargan al pulsar PDF): html2canvas-pro y jsPDF, las dos con licencia MIT.

### v9.8

- **Logo de MSGAME**: se sirve con una dirección nueva para que nadie siga viendo el antiguo desde la copia guardada en su dispositivo, y se renueva la caché sin conexión.

### v9.7

Correcciones de la revisión técnica de fórmulas (11-11-2026). Sin cambios de diseño.

- **MCTRL660 PRO** con su capacidad real: 2,3 Mpx (1920 × 1200 a 60 Hz) y 2 salidas ópticas. Entre 2,3 y 3,9 Mpx pasa a proponerse el MCTRL 4K.
- **Líneas de datos de la consola** con el mismo cosido que el configurador: columnas o filas enteras por puerto. Da igual o una línea más que antes, nunca menos, y coincide con el esquema que se entrega. Junto al número se indica que vale para 8 bit y 60 Hz.
- **Salidas 4K del mediaserver** con un solo criterio en la consola y en el configurador: rejilla de 3840 × 2160 sobre el ancho y el alto del lienzo (una tira muy ancha ya no cabe «por píxeles» en una sola salida).
- **Reparto eléctrico**: si una sola columna (o fila) pasa de 16 A, se parte en tramos seguidos de 16 A como máximo, en lugar de asignarle un magnetotérmico mayor.
- Catálogo: cerrada la nota del H15 (30 entradas, confirmado en la ficha).

### v9.6

- **Botón «Instalar»** en la barra de la consola, junto a la seta: instala SCREENS como una app en el móvil, la tableta o el ordenador. Es el botón común a las apps de AVHUB (`instalar.js`). La copia para usarla sin conexión la sigue llevando el service worker que ya tenía (`sw.js`): con internet, siempre lo último; sin internet, la última copia guardada.
- **La copia sin conexión se completa ya en la primera visita:** antes hacía falta abrir la app una segunda vez para que quedara guardada entera.
- Sin cambios de diseño ni de cálculos.

## Cambios de la versión v9.5

**Todo en casa.** SCREENS deja de pedir piezas a redes de distribución externas:

- **Tailwind** ya no se carga ni se compila en el navegador: `assets/tailwind.css` es su hoja ya generada, solo con las clases que usa la ventana «una pantalla LED». Carga más rápido y funciona sin conexión a ese servicio. Si se añaden clases nuevas, se regenera con `sh tools/tailwind.sh`.
- **three.js** y sus módulos se sirven desde `assets/lib/three/`.
- **Inter** se sirve desde `assets/fonts/` también en la página de configuradores.
- Solo queda fuera, y solo si se usa, el dictado por voz. Los datos del catálogo siguen llegando en vivo de la hoja de cálculo, como siempre.
- No cambia ningún cálculo ni el diseño. Licencias en `assets/lib/LICENCIAS.md`.

Sigue de la v9.4:


**Fuera el motor de anuncios.** Desde la v9.1 la app ya no mostraba anuncios, pero el código seguía dentro, dormido. Ahora se ha retirado del todo: el motor, su modo editor, sus estilos, las tres zonas y el archivo `ads.json`. El enlace a los configuradores sigue en su sitio, como enlace informativo. No cambia ningún cálculo ni el aspecto de la app.

Sigue de la v9.3:

**Aviso legal:** se añade que es un proyecto personal del autor, ajeno a su empleador, que no lo encarga, financia ni respalda.

Sigue de la v9.2:

**Panel de administrador sin anuncios, firmas ni boletín.** El panel abre directamente en CATÁLOGO; las pestañas de anuncios, firmas con contador de clics y boletín quedan retiradas, y el servicio del panel ya no cuenta clics ni envía correos a listas.

Sigue de la v9.1:

**Sin publicidad ni afiliación.** La app pública ya no pide ni muestra anuncios (las zonas AD1, AD2 y AD3 quedan vacías) y desaparece la declaración de afiliado. El enlace al configurador oficial de Traulux se mantiene solo como información.

**Documentación legal completa:** `LEGAL.md`, `DISCLAIMER.md`, `PRIVACY.md` y `COOKIES.md` en el repositorio, enlazados desde el «Aviso legal» de la app, que añade que esto no es un proyecto técnico ni asesoramiento profesional y un apartado de privacidad y contacto.

Sigue de la v9.0:

**Aviso legal.** Detrás de la línea de crédito hay un enlace «Aviso legal» que explica, en lenguaje llano y en es/en/ca, que esto es software gratuito hecho por afición, sin garantías, con resultados orientativos que hay que comprobar siempre y de uso bajo la responsabilidad de cada cual.

Sigue de la v8.9:

**Línea de crédito común.** El pie («SCREENS v8.9 2026 es un proyecto hecho con ⚙ by mediaservi.com») es ahora el mismo en todas las apps de AVHUB y su texto se cambia desde el panel de administración; vale para el pie de la consola, el de «una pantalla LED» y el de las hojas impresas.

**ADPOSTER sustituye a NEWS** en los logos de la familia (cabecera y pie).

**Seta roja de aviso de fallos** en la barra de botones, del mismo tamaño que el resto: al pasar el cursor explica para qué es; al pulsarla se abre una ventana para contar el fallo y adjuntar hasta tres capturas.

Sigue de la v8.8:


**Las otras apps de AVHUB, a mano.** En la cabecera de la consola, a los dos lados del logo de AVHUB y centrados en el hueco libre, aparecen en pequeño los logos de SYSTEMS, NEWS, VJSHOW y MSGAME, cada uno enlazado a su web. Van en tinta mate, como grabados en el frontal, y recuperan su color al pasar el cursor. En móvil y tablet pasan a una línea encima del pie.

## Cambios de la versión v8.6

**Logo nuevo de SCREENS.** El isotipo es ahora, en todas partes, el cubo de trazo grueso que ya se usaba en el icono de la pestaña, y el nombre va en la letra común de la familia AVHUB (minúsculas gruesas). Cambia en la cabecera, en la página de configuradores y en los impresos (versión a una tinta). Los archivos están en `assets/`: `screens-logo.svg`, `screens-logo-lema.svg` (con el lema) y `screens-logo-negro.svg`.

## Cambios de la versión anterior (v8.5)

**Consola de 3 zonas** en varias pantallas LED, salas inmersivas y proyección (una o varias), igual que el cálculo de una pantalla LED:

- **Dos columnas de menú que no se mueven nunca** y se ajustan a la altura de la pantalla, y **el centro, que se desplaza** con la vista, las cifras y el detalle.
- **Columna A · La pantalla:** Tipo, Tamaño, Luz y superficie (en proyección) y Entorno, siempre en ese orden. Al pie, **CALCULAR** (lleva a las cifras) y **RESTABLECER** de toda la columna.
- **Columna B · El equipo:** Material (cabinet o proyector y óptica), Ajuste del equipo y Electrónica o Mediaserver. Al pie, **lo elegido** con su botón **FICHA**.
- **Mismo sitio en todos los modos:** al pasar de LED a proyección o de una a varias pantallas, CALCULAR, el material y el tamaño siguen donde estaban; solo cambia lo que hay dentro de cada bloque.
- **Si la altura no da para todo** (portátil, tablet apaisada), los bloques se pliegan solos enseñando su resumen en una línea; quedan abiertos los últimos que se han tocado y un toque abre cualquiera.
- **Cada bloque tiene su RESTABLECER**, que solo devuelve los valores de ese bloque.
- **En el móvil y en vertical** las zonas se apilan: la pantalla, el equipo y el resultado, con todo abierto.
- La ficha del equipo elegido y la lista de superficies pasan al centro, con el resto del detalle.
- Los rótulos largos pasan a dos líneas antes que reducirse hasta no leerse.

El cálculo de una pantalla LED no cambia en esta versión.

## Cambios de la versión v8.4

- **Datos principales de proyección.** En el módulo Espacio van, por este orden:
  - el **tipo de proyección** (mapping, pared o sala inmersiva), que sustituye a «sala / pantallas»;
  - la superficie (ancho, alto y elevación);
  - la **posición del proyector**, que se puede fijar antes de nada: primero la distancia a la fachada o a la pared, con su candado y el rango del zoom, y después el montaje y la altura, también con su candado;
  - el público;
  - el techo (no se pide en mapping).
  - El módulo Proyección queda para el equipo: proyector, óptica, orientación, solape, luz y avanzado.
  - En «varias», mapping y pared son varias superficies sueltas; la sala inmersiva, la sala.
- **Casillas numéricas:** al teclear despacio (sobre todo en el móvil), las cifras ya no se desordenan («35» salía «53»). Era lo que impedía escribir la distancia a la fachada.
- **Petición:** en un mapping, «a 40 m» o «a 40 m de distancia» es la distancia de los proyectores, salvo que hable del público.
- **Escena 3D:**
  - flechas del teclado para desplazarse (con Mayús, girar);
  - + y − para acercar;
  - Inicio o 0 para volver a la vista;
  - botón derecho, Mayús + arrastrar o dos dedos para desplazar;
  - EXTERIOR, DENTRO y PLANTA siempre vuelven a la vista inicial.
- **Fuera de especificación:** el botón activo se resalta en ámbar.
- **Aviso de fase beta:** en varias pantallas, salas inmersivas y proyección, el campo de la petición muestra en letras de LCD ámbar «ESTA SECCIÓN ESTÁ EN PRUEBAS EN FASE BETA» (también en inglés y catalán). Una pantalla LED no lo lleva porque ya está probada. Se quitará cuando esas secciones estén terminadas.

## Cambios de la versión v8.3

- **Vistas técnicas de proyección** en los resultados de mapping, pared, varias pantallas y sala inmersiva.
  - **Lateral:**
    - la pared con la imagen;
    - el proyector a su distancia y altura (con la torre o la base si va apoyado);
    - el haz, el techo, el público y las cotas.
  - **Frontal:**
    - cada imagen de la rejilla con sus solapes;
    - la superficie y los proyectores;
    - el rango del desplazamiento de la óptica (girado si el proyector va en vertical).
  - **Cenital:**
    - los proyectores de cada columna con sus haces;
    - la distancia y el ancho.
  - **Rango posible** (en azul): dónde puede ir la lente con el zoom y el desplazamiento de la óptica.
  - **Fuera de la superficie** (en rosa): la imagen que sobresale y se enmascara.
  - **Arrastrar el proyector:**
    - en la lateral, cambia la distancia y la altura;
    - en la frontal, la altura;
    - en la cenital, la distancia.
    - Al soltar, los valores quedan fijos con su candado.
  - **Desplazamiento vertical de la óptica** con deslizador y botón de centrar. El horizontal se indica con su rango.
  - **Distribución:** las tres vistas juntas, o una sola en grande. Con varias superficies, se elige cuál se ve.

## Cambios de la versión v8.2

El módulo de proyección se ordena por pasos y AUTO decide según el tipo de proyecto.

- **Tipo de proyección:** mapping, pared o sala inmersiva. AUTO decide según el tipo.
  - **Mapping** (fachada o edificio):
    - los proyectores van lejos (torres, la otra acera, un balcón);
    - AUTO elige los equipos más luminosos y ópticas que llegan a esa distancia;
    - sin distancia, nunca una óptica corta: el proyector queda a unas 2 veces el ancho de la imagen;
    - la luz ambiente pasa a la de exterior de noche (5 lx).
  - **Pared** (auditorio o pared normal): uno o más proyectores en blending, con la óptica que deja el proyector a la distancia del público.
  - **Sala inmersiva:** cubrir las paredes (y el suelo) desde dentro, como hasta ahora.
- **Campos en orden lógico, todos juntos arriba**, y las fichas de los equipos debajo:
  - tipo;
  - proyector y óptica;
  - posición (orientación, montaje y altura, distancia);
  - solape;
  - luz;
  - avanzado.
- **Candados 🔒 en la distancia y en la altura del proyector:**
  - abiertos, la casilla enseña lo que calcula AUTO;
  - cerrados, el valor queda fijo y AUTO lo respeta (por ejemplo, «solo puedo colgarlo a 5 m»);
  - escribir un valor cierra el candado.
- **Deslizador de la distancia** dentro del rango del zoom de la óptica para esa imagen.
- **Uso del espacio** para la luz de la sala: mapping de noche, sala oscura o cine, auditorio, sala de reuniones, aula u oficina, feria o exposición (valores típicos en lx).
- **Modo fuera de especificación** (avanzado) para imágenes algo más grandes que las garantizadas:
  - avisa de lo que el fabricante no garantiza;
  - calcula hasta dónde llega cada proyector: en los Epson de alta luminosidad, de 1000" a 1100";
  - avisa si la instalación pasa del máximo garantizado y da una recomendación de uso.
- **La petición entiende** «mapping», «fachada», «edificio» y «auditorio».

## Cambios de la versión v8.1

- **Nuevo editor de anuncios en AVHUB ADMIN (v1.4)**, pensado como un programa de diseño. Es una página fija, sin desplazar la página entera.
  - **Herramientas** a la izquierda, con atajos de teclado:
    - mover (V) y mano (H o barra espaciadora);
    - anuncio nuevo (N), fotos (I) y texto (T);
    - duplicar (Ctrl+D) y eliminar (Supr);
    - zoom (+, −, 0).
  - **En el lienzo, la web real** de SCREENS, en escritorio o en móvil, con las zonas de anuncio marcadas: AD1 pie del menú, AD2 y AD3 en resultados y el minibanner de TRAULUX.
    - Los anuncios se ven en directo mientras se editan.
    - Las zonas vacías salen marcadas.
    - Las zonas que quedan fuera de la vista se avisan en el borde, con un botón para ir a ellas.
  - **Arrastrar y soltar:**
    - un anuncio, de una zona a otra, en el lienzo o en Capas;
    - una foto de la Biblioteca o del ordenador a una zona, para crear un anuncio, o a un anuncio, para añadirla.
  - **Capas:** las zonas con sus anuncios, el orden, el encendido y apagado, la rotación y los borradores.
  - **Propiedades** del anuncio elegido:
    - contenido;
    - fotos y vídeos, con su ajuste, encuadre, oscurecido y cambio de foto;
    - formato y posición del texto;
    - tipografía: fuente, tamaño, grosor, alineación y color;
    - caja y botón: fondo, borde, esquinas, sombra, colores y forma del botón;
    - programación.
  - **Biblioteca** en una tira bajo el lienzo.
  - En pantallas estrechas: herramientas arriba y un panel cada vez, con pestañas.
- **La página guarda y muestra el estilo de cada anuncio** (también en el tema oscuro). Los anuncios sin estilo se ven como siempre.
- **Modo editor** (`?anuncios=editor`): solo lo usa el editor para enseñar la web real con los anuncios que se están editando, sin abrir los enlaces.

## Cambios de la versión v8.0

- **Proyección para mapping y fachadas** (por ejemplo, una fachada de 12 × 19 m con los proyectores en torres al otro lado de la calle):
  - **proyector en vertical (retrato)**, para todos los proyectores salvo las ópticas ultracortas de desplazamiento fijo. En AUTO se usa cuando hace falta menos equipos: la fachada de 12 × 19 m se cubre con un solo proyector;
  - **distancia fija hasta 200 m**: el motor elige la óptica y el zoom que dan la imagen necesaria a esa distancia y, si no llega, añade equipos;
  - **montaje colgado** (techo o truss) **o apoyado** (sobremesa, suelo o torre), con su altura. En AUTO, sin techo, el proyector va en una base o torre a la altura más baja que permite el desplazamiento de la óptica;
  - **rejilla automática de columnas × filas con blending en los dos sentidos**, con la que necesita menos equipos;
  - la imagen puede sobresalir hasta un 20 % de la superficie, que se enmascara.
- **Catálogo de Epson dentro de la app, también sin conexión:** los 13 proyectores de alta luminosidad (series PU1000, PU2000, PQ2000 y XQ2030B) con sus 17 ópticas compatibles, según la guía de ópticas de Epson (08/2026).
  - Cada óptica lleva su relación de proyección y su desplazamiento para cada serie.
  - Los topes de luminosidad: 12.000 lm con la ELPLW05 y 20.000 lm con algunas ópticas en el EB-XQ2030B.
  - Se elige primero el proyector y después la óptica; en AUTO, el motor lo elige todo.
- **Desplazamiento de la lente:** la tabla de posición avisa en rojo cuando se necesita más desplazamiento del que da la óptica, con el máximo de la óptica al lado. En vertical cuenta el desplazamiento horizontal de la óptica, que es mucho menor.
- **Resultados, PDF y simulación 3D:**
  - la rejilla («1×3 = 3»), la orientación, la distancia y el montaje salen en la tabla y en la línea de cabecera del PDF;
  - la escena 3D dibuja cada imagen de la rejilla con sus solapes, los proyectores en vertical girados, y las torres;
  - la vista encuadra también los proyectores aunque estén lejos.
- **Petición en lenguaje natural:** entiende «mapping de una fachada de 12 x 19 con proyectores en torres a 25 m», «en vertical», «torre de 6 m», «colgados de un truss a 8 m» o «sobremesa».

## Cambios de la versión v7.9

- **Varias pantallas de medidas distintas** (por ejemplo, un auditorio con una pantalla central grande y dos laterales más pequeñas):
  - en VARIAS → PANTALLAS, desde 3 pantallas, el botón CENTRAL DISTINTA da medidas propias a la central (con un número par, a las dos del medio) y a las laterales;
  - funciona en línea y en arco, con LED y con proyección, y todas apoyan a la misma elevación;
  - la tabla marca la central y la línea de cabecera del PDF dice «1 central de A × B m + 2 laterales de C × D m».
- **La petición lo entiende:** «3 pantallas, una central de 6,6 x 3,712 y dos laterales de 4,2 x 2,362, P1.5 COB, con backup y fibra».
  - Reconoce la central y las laterales (también «verticales»), en cualquier orden o sin nombrarlas («una de… y dos de…»).
  - El pitch pedido (P1.5, «pitch 1,5») elige el modelo de ese pitch; con «COB», uno COB.
  - En inglés entiende «3 LED screens».
- **Una sola electrónica para varias pantallas, con fibra:** cada pantalla lleva sus propios conversores detrás (en el auditorio, 1 + 2 + 1), con todos los procesadores (COEX MX, VX Pro, H Series…). La ficha del procesador indica el reparto.
- **Medidas de una oferta en milímetros:** los cabinets se encajan con 5 mm de tolerancia, así que «3712 mm» da 11 filas de 337,5 mm y no 10.
- **Panel:** «Distancia del público» ya no sale cortada (en arco va en su propia fila).
- **Sin datos de muestra:** sin conexión y sin copia guardada, el cálculo de una pantalla LED avisa de que no se ha podido cargar el catálogo, en los 6 idiomas.

## Cambios de la versión v7.8

- **Fotos reales de los equipos en todas partes**, en pantalla y en el PDF:
  - la electrónica, el mediaserver, el cabinet y el proyector muestran la foto real de su frontal en lugar de un dibujo; el dibujo queda solo para un equipo que aún no tenga foto;
  - las fotos las busca el propio motor de SCREENS en la sincronización de cada noche (a las 4:00) y llegan con el catálogo, sin pasos a mano; la app guarda la última copia en el navegador;
  - el cabinet lleva además la galería de su ficha web;
  - en las burbujas de electrónica y mediaserver, la foto va a la izquierda con el nombre y las primeras líneas a su lado, también en el PDF (en el móvil en vertical, la foto arriba y el texto debajo).
- **Visor de fotos:** al pulsar una foto se abre un popup con la trasera, las otras vistas y el frontal en grande.
  - Paginación con las flechas ‹ ›, los puntos, el teclado (← →) o deslizando el dedo.
  - Se cierra con su botón, con Esc o tocando fuera.
  - En la electrónica y el mediaserver, pulsar la foto no elige el equipo.
- **PDF del cálculo de una pantalla LED:**
  - el resumen (cabinets, pitch, ancho y alto) y la resolución ya no se salen de su caja ni tocan el borde, tampoco al imprimir desde el móvil;
  - las cotas de ancho y alto salen a 12 px, en una línea y con margen, en todos los idiomas (en euskera crecían y se salían);
  - los textos de la simulación ya no se encogen de más al escalarla a la hoja;
  - la electrónica y el mediaserver elegidos salen con su foto.
- **Configuradores:** la tarjeta de SCREENS dice «Una o varias pantallas LED o de proyección, hasta salas inmersivas o mapping».
- **Catálogo (servidor del panel):** el brillo de cada ficha web se lee de su tabla de especificaciones y admite rangos («de 1.000 a 3.500 nits»). Se acaban los falsos avisos de brillo del informe para marketing.

## Cambios de la versión v7.7

- **Todos los PDF siguen la misma línea de diseño.** El PDF del cálculo de una pantalla LED pasa a tener lo mismo que el de la consola:
  - cabecera en una fila: logo de SCREENS, avhub.mediaservi.com con la fecha debajo y logo de AVHUB, del mismo alto;
  - línea de cabecera en violeta suave con la descripción de la pantalla (tipo, modelo y medidas en negrita);
  - en todas las hojas, el aviso y el eslogan abajo al centro y el número de hoja (1/2) abajo a la derecha;
  - los mismos márgenes de hoja (12 mm; abajo, 18 mm para el pie).
- **Gráficos con menos densidad de tinta** en todos los PDF, para que no queden oscuros: el render 3D de la consola y, en el de una pantalla LED, la simulación, la figura, los displays de las tarjetas, el esquema de conexiones y los cableados. Los textos y las tablas siguen al 100 %. Cada hoja gasta alrededor de un 20 % menos de tinta.
- El navegador ya no añade su fecha, su título ni la dirección a las hojas del PDF de una pantalla LED.

## Cambios de la versión v7.6

- **Dictado sin cortes con cualquier número de pausas** (en la v7.5 aguantaba la primera pausa y se cortaba en la segunda), en la consola y en el cálculo de una pantalla LED:
  - en Android cada frase abre una escucha nueva, porque su modo continuo no aguanta bien las pausas;
  - los fallos pasajeros (micrófono aún ocupado, red) se reintentan en vez de parar el dictado;
  - se sigue parando al pulsar otra vez el micrófono, o solo tras 10 s sin oír nada.

## Cambios de la versión v7.5

- **Dictado sin cortes**, en la consola y en el cálculo de una pantalla LED: las pausas a media frase ya no lo cortan.
  - Si el navegador cierra la escucha al acabar una frase o tras un silencio corto, se vuelve a abrir sola y lo dictado se va sumando.
  - Se para al pulsar otra vez el micrófono, o sola tras 10 s sin oír nada.
  - En Android ya no se repiten palabras.
  - El aviso de la consola recuerda que hay que pulsar el micrófono para terminar.

## Cambios de la versión v7.4

- **PDF de la consola rediseñado** (una pantalla de proyección, varias pantallas y salas inmersivas):
  - **cabecera en una fila** con las tres piezas del mismo alto: logo de SCREENS a la izquierda, avhub.mediaservi.com al centro con la fecha debajo (centrada y espaciada) y logo de AVHUB a la derecha, alineados con el ancho útil de la hoja;
  - **línea de cabecera** en violeta suave con el tipo de proyecto y sus datos: medidas, tecnología, superficies o disposición, equipos (cabinets o proyectores), resolución y consumo o brillo;
  - **pie en todas las hojas:** el aviso y el eslogan abajo al centro, y el número de hoja (1/2, 2/2) abajo a la derecha;
  - el navegador ya no añade su fecha, su título ni la dirección en los márgenes, aunque tenga activados los encabezados y pies de página;
  - en los navegadores que aún no dibujan esos márgenes (Safari y Firefox), el pie sale al final del documento, como antes.
- El PDF del cálculo de una pantalla LED no cambia.

## Cambios de la versión v7.3

- **Cada casilla actúa sola**, sin esperar a otro dato. Si un valor choca con otro, se ajusta el que depende de él y se avisa en el propio módulo:
  - un alto de imagen mayor que la pared sube el alto de la sala para que quepa;
  - con la elevación pasa lo mismo cuando hay alto de imagen;
  - si se baja el alto de la sala, baja la imagen o la elevación;
  - una puerta se queda dentro de su pared y un obstáculo dentro de la sala.

## Cambios de la versión v7.2

- **El nombre anterior de la app desaparece de todas partes:** textos, este README (el que abre ⓘ), comentarios del código, nombres internos y el service worker.
- **Preferencias guardadas:** el idioma, el tema, la pared y las fuentes de prueba pasan solas, una sola vez, a las claves nuevas (`screens_*`).
- **Uso sin conexión:** la copia guardada del service worker cambia de nombre y se borran las de versiones anteriores.
- **AVHUB ADMIN v1.3:** solo cambian textos.

## Cambios de la versión v7.1

- **Casillas numéricas con flechas ▲▼** en la consola de SCREENS, como en el cálculo de una pantalla LED. Se aplican a todas:
  - medidas de la sala y de las pantallas;
  - separación, ángulo y distancia del público;
  - alto del techo, puertas y obstáculos;
  - luz de la sala, ganancia y distancia óptica–pared.
- **Cómo funcionan:**
  - cada valor se sigue escribiendo directamente en su casilla;
  - un toque en una flecha sube o baja un paso;
  - si se mantiene pulsada, repite y acelera, y el cálculo se rehace al soltar;
  - con la distancia óptica en AUTO, ▲ parte de la distancia que AUTO estaba usando.
- **Siempre a mano:** la petición en lenguaje natural (texto, voz o audio) sigue en la barra de la consola.
- **AVHUB ADMIN · FIRMAS:** Teams lleva su logo oficial en el tema «Colores originales».

## Cambios de la versión v7.0

- **Consola fija de SCREENS:** se entra directamente al cuadro de mandos, sin página de selector ni redirecciones: la consola es la propia página de inicio (`index.html`) y el cálculo de una pantalla LED pasa a `led.html`.
  - **Barra de la consola**, debajo de la cabecera y siempre a la vista:
    - modo: **UNA / VARIAS** y **LED / PROYECCIÓN**, con un toque;
    - **petición en lenguaje natural** para todas las combinaciones: se escribe, se **dicta** con el micrófono o se **sube un audio** (wav, mp3, m4a, ogg…; se transcribe en el propio navegador y no sale del dispositivo), y CALCULAR;
    - lo dictado o transcrito se añade a lo ya escrito;
    - el texto guía elige la versión que cabe entera en la caja.
  - **Qué entiende la petición** (castellano, inglés y catalán): sala inmersiva o N pantallas, medidas «8 × 6 × 3,5», paredes (número o nombres) y suelo, en línea o en arco, distancia del público, luz de la sala en lx («a oscuras» = 10 lx), ganancia, alto del techo, LED o proyección, interior o exterior, alquiler, backup y fibra. Debajo se resume lo entendido, en el idioma de la app.
  - **Una pantalla LED dentro de la consola:** su cálculo completo se carga en la zona de trabajo, sin cabecera, caja de petición ni pie duplicados.
    - La consola le pasa la petición, que abre su popup «Datos del proyecto».
    - También le pasa el PDF de 2 páginas, el idioma, el nuevo cálculo y la información (ⓘ).
  - **Cabecera común:** información (con una pantalla LED), PDF, nuevo cálculo e idioma. El pie lleva el acceso de administración en todas las combinaciones.
  - **Zona de trabajo adaptable:** con una pantalla de proyección, varias pantallas o una sala, el panel de rack, la simulación 3D y los resultados de siempre.
  - **Móvil apaisado:** cabecera y consola compactas; con una pantalla LED, su cálculo ocupa toda la altura.
- **Escena 3D sin fugas:** al cambiar de modo se libera la simulación anterior, sin bucles ni contextos WebGL colgando.
- **Página de configuradores:** las dos cartas tienen el mismo tamaño, con los puntos agrupados en dos columnas. El botón siempre está a la vista en pantallas de escritorio, y junto a cada logo hay una minicaptura de la pantalla inicial de su herramienta.
- **PDF de SCREENS:** nada se sale de la hoja por la derecha (las tablas anchas parten líneas).
- **AVHUB ADMIN v1.2 · FIRMAS:**
  - nueva plantilla **Charmex oficial**, la de cada firma nueva: nombre, cargo en verde, logo de Charmex, email, móvil y teléfono, dirección y web, y los iconos de LinkedIn, WhatsApp, Teams y AVHUB (que lleva a la página de configuradores);
  - el icono de WhatsApp es el original;
  - nuevo tema de iconos **Colores originales** (el de la firma de Charmex): LinkedIn y WhatsApp con sus logos originales y AVHUB a color;
  - icono de móvil nuevo: smartphone con auricular;
  - todas las imágenes van enlazadas como PNG en screens.mediaservi.com, nunca adjuntas.
- **Textos con variables repetidas:** la ayuda de la posición del proyector ya muestra los lx de la sala en los dos sitios donde aparecen.

## Cambios de la versión v6.9

- **Proyección con los datos de los fabricantes**, con doble verificación:
  - **luz de la sala** en lx (140 por defecto) y **ganancia de pantalla** (1,0 por defecto);
  - **brillo:** iluminancia (lúmenes / superficie), luminancia (iluminancia × ganancia / π) y **contraste real** ((iluminancia + luz de la sala) / luz de la sala), con el nivel ANSI/AVIXA que alcanza: 7:1 visión pasiva, 15:1 decisiones básicas, 50:1 analíticas, 80:1 vídeo;
  - **distancia óptica–pared:** AUTO (la mínima del zoom) o fijada a mano, siempre dentro del rango del zoom de la óptica, que se indica;
  - **posición del proyector** por superficie: distancia óptica–pared, rango de zoom, altura suelo–óptica, suelo y techo a la imagen (o cuánto desborda), lens shift vertical, diagonal y medidas de la imagen;
  - **alto del techo** en pantallas sueltas, para colgar el proyector;
  - en la ficha de cada proyector Epson: **manual y especificaciones** en setupnavi, en el idioma de la app, y enlace a la herramienta oficial del fabricante.

## Cambios de la versión v6.8

- **Todo es SCREENS:** desaparecen el nombre y el logo anteriores.
  - SCREENS es la calculadora de pantallas: una pantalla o varias / sala inmersiva, LED o proyección.
  - El logo SCREENS con el isotipo del cubo va en las dos opciones: cabecera, título, pie, PDF (en negro), textos de ayuda, configuradores y app instalable.
  - El repositorio pasa a llamarse **SCREENS**.
- **Icono de la pestaña:** el cubo es más grande, con trazo grueso y menos detalles, para que se lea a 16 y 32 px.
- **Proyección · ningún chasis dentro de otro haz:**
  - si un proyector queda dentro del haz de otra superficie, o mete otro chasis en el suyo, se busca otra ubicación que cumpla lo demás: alejarlo de su pared con el zoom de la óptica, colgarlo más bajo o más alto (sin pasar del techo ni bajar de 2,3 m) o desplazarlo por su pared con el lens shift;
  - los proyectores ya no se cuelgan por encima del techo;
  - **AUTO** elige el modelo que deja la instalación limpia, con menos equipos y más brillo: el mismo modelo para todas las paredes, y el suelo con el mismo u otro;
  - con un modelo elegido a mano que no tiene ubicación limpia, se avisa y se propone el de AUTO.

## Cambios de la versión v6.7

- **PDF de SCREENS con márgenes blancos:** la hoja ya no sale a sangre. Antes, el esquema oscuro de la pantalla pintaba los márgenes de negro; ahora el margen es blanco y de 12 mm.
- **Logo SCREENS en negro en el PDF** (`assets/screens-logo-negro.svg`): el verde lima sobre blanco no se leía.

## Cambios de la versión v6.6

- **SCREENS · puertas y obstáculos** (bloque en ESPACIO, con ＋ PUERTA y ＋ OBSTÁCULO):
  - **Puerta:** pared, posición desde la izquierda, ancho y alto.
    - En LED quita los cabinets del hueco, ajustado a la rejilla, y recalcula cabinets, peso, consumo y líneas.
    - En proyección avisa de que hay que enmascararla en el contenido.
  - **Obstáculo** (columna, caja…): posición, ancho, fondo y alto. Si corta el haz de algún proyector, sale en rojo y con aviso de sombra.
- **SCREENS · contenido propio:**
  - **PROPIO:** se sube un vídeo o una imagen del cliente. Se abre solo en el navegador, no se sube a ningún servidor.
  - **Modos de ajuste:**
    - **continuo**: un ultrapanorámico recorre todas las paredes sin cortes;
    - **estirar** a cada superficie;
    - **rellenar**, que recorta;
    - **encajar**, con bandas;
    - **repetir**;
    - **espejo**.
  - **ASCENSOR:** demostración en movimiento, continua en todas las paredes.
- **Panorama sin cortes:** recorre la sala en orden izquierda → frontal → derecha → trasera, y las esquinas casan.
- **PDF de SCREENS** (icono de la cabecera), en claro para imprimir en blanco:
  - cabecera con los logos de SCREENS y AVHUB, el espacio y la fecha;
  - captura 3D encuadrada;
  - resultados y tabla por superficie;
  - sombras y safety zone;
  - electrónica y mediaserver;
  - fichas de los equipos y aviso de cálculo automático.

## Cambios de la versión v6.5

- **Ficha de equipo común** para todas las pantallas de cálculo (`comun/ficha.js` y `comun/ficha.css`):
  - foto del fabricante, marca y modelo, especificaciones en rejilla, piezas de los equipos montados por módulos, stock y enlace a la ficha;
  - en el cálculo de una pantalla LED sustituye al resumen del cabinet;
  - en SCREENS se usa para el cabinet, el proyector, la electrónica y el mediaserver;
  - si no hay foto, sale un dibujo del tipo de equipo.
- **Motor de electrónica común** (`comun/electronica.js`): el mismo cálculo para una pantalla LED y para varias. Las líneas salen en plural («24 líneas»).
- **SCREENS · electrónica de control LED** para todas las superficies a la vez:
  - con o sin backup, con o sin escalador, RJ45 directo o rack con fibra;
  - propuestas del catálogo, con H Series montada por piezas;
  - reparto de las líneas por superficie (L1–Ln) en la tabla.
- **SCREENS · mediaserver** (LED y proyección): filtro por marca y Dante, salidas 4K necesarias (en proyección, una por proyector).
- **SCREENS · proyección: sombras del público y safety zone**:
  - franja de sombra de cada pared o pantalla (donde una persona de pie corta el haz), rayada en rojo en el suelo;
  - zona segura marcada con una cinta discontinua amarilla y negra y su medida;
  - proyectores que quedan dentro del haz de otra superficie, en rojo y con aviso;
  - cruces de haces entre superficies;
  - en el suelo proyectado, aviso de que el público siempre hace sombra.
- **SCREENS · chasis de proyector que no se tocan:**
  - medidas reales de cada modelo (fichas de Epson);
  - holgura de ventilación de 40 cm en horizontal y 20 cm en vertical;
  - si dos chasis chocan, uno se cuelga más alto o más bajo, o se desplaza a lo largo de su pared, y se indica cuánto;
  - aviso de la recomendación de Epson de 150 cm lado a lado sin mampara.
- **SCREENS · paredes con solape excesivo:** como en las pantallas sueltas, se usa un proyector menos con un pequeño recorte vertical (por ejemplo, 1 proyector con un 7 % de recorte en vez de 2 con un 93 % de solape).

## Cambios de la versión v6.4

- **SCREENS es la página de inicio.** La web principal pasa a **screens.mediaservi.com**; las direcciones anteriores dejan de usarse.
  - Al entrar se elige una o varias superficies y LED o proyección. «Una + LED» abre el cálculo de una pantalla LED; el resto, el módulo de varias pantallas.
  - Enlace directo al cálculo de una pantalla LED: `?led`.
- **Cabecera del cálculo de una pantalla LED:** el botón que llevaba a SCREENS pasa a ser **INICIO** (casa) y vuelve al selector.
- **Logo SCREENS:** isotipo CUBO (un cubo montado con paneles LED) y el rótulo con las dos S grandes.
  - Va en la cabecera de SCREENS, que al pulsarlo vuelve al inicio.
  - Icono propio de la página y de la app instalable (SCREENS).
- **Navegación:** el botón Atrás del navegador alterna entre el selector y el cálculo, y al recargar se queda donde estabas. SCREENS también funciona sin conexión con el mismo service worker.
- **Idioma común:** el idioma elegido se comparte entre el cálculo de una pantalla y el de varias.
- **Textos y enlaces:** sin referencias a SCREENBOX en la interfaz, y todos los enlaces, el pie y el PDF apuntan a screens.mediaservi.com.

## Cambios de la versión v6.3

- **Fusión de las calculadoras de pantallas: nuevo módulo SCREENS** (`screens/`, desde un icono de la cabecera). Primer paso para unir el cálculo de LED y el de proyección en una sola interfaz.
  - **Selector inicial:** una o varias superficies, y LED o proyección. Con «una pantalla LED» se abre su cálculo.
  - **Espacio:** sala inmersiva de hasta 4 paredes y suelo (ancho, fondo, alto, alto de imagen y elevación), o varias pantallas en línea o en arco (número, medidas, separación, ángulo y distancia del público).
  - **LED:**
    - catálogo en vivo, el mismo que el cálculo de una pantalla LED, y el mismo cabinet en todas las superficies;
    - pitch automático según la distancia del público y ajuste dentro de la pared o al tamaño más cercano;
    - en las esquinas, las paredes laterales descuentan el fondo del cabinet;
    - resultados por superficie y totales: cabinets, lienzo de contenido en píxeles, peso, consumo, líneas Ethernet y salidas 4K.
  - **Proyección:**
    - motor de SCREENBOX revisado, con blending de solape mínimo elegible (15, 20 o 25 %), tiro con el zoom más corto y aviso si no cabe en la sala;
    - resolución resultante del conjunto y brillo estimado en nits;
    - suelo con rejilla de proyectores cenitales;
    - en pantallas sueltas, si cubrir el alto obliga a un solape excesivo, se usa un proyector menos con recorte vertical.
  - **Simulación 3D renderizada:** vista exterior seccionada, dentro (a la altura de los ojos) y planta; contenido de carta de ajuste, panorámica o apagado; las pantallas LED iluminan la sala; haces de luz de los proyectores; figura de 1,75 m y cotas.
  - Estética AVHUB y textos en español, inglés y catalán.
- **Pendiente:** el catálogo de proyectores es el heredado de SCREENBOX. Hay que pasarlo a la hoja o al panel para que salga en vivo, como el de LED.

## Cambios de la versión v6.2

- **Electrónica H Series (equipo modular):** en el listado de material el equipo sale como titular sin cantidad y, debajo, sus piezas, cada una con su cantidad y alineadas. La burbuja de electrónica las muestra en columnas (cantidad · referencia · descripción).
- **Piezas:**
  - el chasis lleva su referencia comercial (H2-MAINFRAME, H5-MAINFRAME…);
  - se añade siempre la tarjeta base de previo H-OUT2RJ45-1HDMI-MVR (recomendada);
  - si no se indican entradas (o es una sola) o son 4K, la entrada es la tarjeta H-INPC-1XHDMI2.0.
- **Chasis:** se elige según las posiciones de salida y de entrada / previo de las fichas de NovaStar (H2: 2 salidas y 4 entradas; H5: 3 y 10; H9: 5 y 15; H20: 20 y 40; H15: 10 salidas y 30 entradas, pendiente de confirmar en su ficha).
- **Referencias comerciales de Charmex en las tarjetas H Series:**
  - salida H-OUTC-20XRJ45 en conexión directa;
  - salida H-OUTC-16RJ45-2OPT en rack con fibra (2 fibras por tarjeta y 8 puertos por fibra);
  - entradas H-INPC-4XHDMI, H-INPC-2XHDMI2.0 (para 4K), H-INPC-1XDP1.2 y H-INPC-4X3GSDI.
- El enlace de búsqueda de cada pieza ya la encuentra en Charmex.

## Cambios de la versión v6.1

- **Nueva versión pública con la estética AVHUB**, que sustituye a la estética clara anterior en pantalla y en el PDF. Reúne las propuestas v5.0 a v5.3, revisadas y aprobadas:
  - un solo sistema visual de rack digital, con tipografía Inter y Share Tech Mono;
  - simulación realista con paredes a escala real, cotas técnicas y carta de ajuste con la resolución real;
  - panel de tamaño y resolución renovado, con Resolución antes que Cosido de cable;
  - popup «Datos del proyecto» en 3 columnas;
  - PDF en claro con los mismos bloques que la pantalla.
- La estética anterior se puede seguir abriendo con `?tema=clasico`.

## Cambios de la versión v5.3 · propuesta

- **PDF con la estética AVHUB sobre papel blanco:** cabecera en una sola línea (logo, web y fecha, logo AVHUB grande al margen derecho); las características de la pantalla salen en las mismas tarjetas que en pantalla (filete de color, icono y título) con los datos en Share Tech Mono y los textos en Inter, más grandes; cabeceras de bloque en tinte violeta claro con texto violeta oscuro, legibles y sin gastar tinta.
- **Cabinet en fichas de dato:** cada característica con su etiqueta encima del valor, sin huecos entre ambos.
- **Simulación a medida de la hoja:** se escala para ocupar exactamente el hueco que queda en la página 1, sin recortes; cotas recuadradas en azul como en pantalla.
- **Página 2:** electrónica y mediaserver elegidos, esquema, material y cableado con la misma tipografía y bloques; el aviso «Desliza…» ya no se imprime; pie en dos líneas (aviso y lema).
- **Magnetotérmicos sin amontonarse:** el rótulo va una vez y cada línea muestra solo su número, calibre y consumo real (en pantalla y en el PDF).
- **Simulación en pantalla:** mármol en losas de 120 × 60 cm a escala real; en móvil y tablet la franja del suelo coincide con la línea de suelo.
- **Panel manual:** Resolución va antes que Cosido de cable, en el orden lógico de los pasos.
- El PDF clásico se mantiene con `?tema=clasico`.

## Cambios de la versión v5.2 · propuesta

- **Simulación más real:** la pared lleva textura a escala real (hormigón, madera, ladrillo claro, rojo u oscuro y mármol); el suelo es siempre el gris oscuro uniforme y la pared empieza a ras de suelo. La pared se elige en «Simular contenido» o con los minibotones de muestra de la franja del suelo.
- **Figura y cotas:** la figura es gris claro sobre paredes oscuras; su altura aparece como texto horizontal junto a sus pies; las cotas de ancho y alto se apoyan por fuera de su línea y quedan pegadas a la pantalla; el control de elevación queda siempre bajo la línea de suelo.
- **Carta de ajuste:** muestra la resolución, la clase (HD, FHD, 4K…) y el formato reales de la pantalla configurada; en pantallas estrechas pasa a varias líneas.
- **Numeración de cabinets legible:** si las celdas son demasiado pequeñas se numera cada 2, 3… para que los números no se pisen.
- **Total de cabinets:** en grande en el resumen de la simulación (en móvil, junto a la resolución) y entre columnas y filas en «Tamaño de pantalla», donde las casillas muestran ya las medidas reales.
- **Resolución:** botones AUTO / HD / FHD / UHD y casillas H × V para una resolución a medida. Con solo el ancho o solo el alto, el otro se calcula por la proporción de la resolución; sin medidas, se propone la pantalla más pequeña que la alcanza.
- **Rigor visual:** tipografía coherente por tipo de campo (datos y medidas en Share Tech Mono); ningún texto llega al filo de su botón o caja: si no cabe, se reduce con margen de seguridad.

## Cambios de la versión v5.1 · propuesta

- **Petición más fiable:** «externa», «le da el sol directo», «terraza», «azotea»… se entienden como exterior; «cerca de un río», lago, embalse, piscina, puerto… como entorno húmedo (marino / tropical). «Sol directo» ya no se confunde con «conexión directa»: la electrónica y la conexión solo se marcan como «de tu petición» si se piden.
- **Popup «Datos del proyecto» compacto:** 3 columnas en PC (sin desplazamiento a partir de 1000 × 600 px), 2 en tablet y móvil horizontal, 1 en móvil vertical; cada grupo (pantalla y sitio · electrónica · mediaserver y fuentes) queda en su columna.
- **Modo manual con resolución mínima y sin medidas:** CALCULAR propone la pantalla más pequeña que alcanza HD / FHD / 4K con el cabinet elegido; después se amplía con + / −.
- **Tipografía corporativa:** solo dos familias y cuatro variantes: Inter Regular, Bold y ExtraBold, y Share Tech Mono para datos técnicos y displays.

## Cambios de la versión v5.0 · propuesta

- **Estética AVHUB en toda la app:** un solo sistema visual en lugar de estilos sueltos. Chasis gris neutrón, verde eléctrico para lo que está activado, violeta de marca para la acción principal (PROPONER PANTALLA, CALCULAR), tipografía Inter y displays en Share Tech Mono, incluidas en la propia app (sin servicios externos).
- **Cabecera:** botones metálicos redondos con iluminación verde al pasar el ratón.
- **Panel de control:** módulos de rack oscuros; interruptores con estado inequívoco (apagado en metal, encendido en verde con brillo); pitch y nits en display LED; regla de unidades con marcas verdes; desplegable de modelos oscuro con los de stock en azul.
- **Resultados:** simulación sobre rejilla técnica; tarjetas de características oscuras con filete de color por sección; cabeceras de bloque en violeta; burbujas de electrónica y mediaserver con la elegida en verde; esquema de conexiones y material en plano oscuro con los colores de señal intactos; gráfico de distancia de visionado adaptado.
- **Popups** (Información, Idioma, README, Descargar, Contenido, Datos del proyecto) con cabecera violeta y botones del mismo sistema.
- **PDF sin cambios:** la impresión conserva su diseño claro.
- **Móvil y tablet:** el margen inferior del panel va dentro de la zona desplazable (ya no queda una franja vacía abajo).
- **Tablet horizontal y portátiles pequeños (1024–1279 px):** el panel va en una columna con desplazamiento y los resultados quedan siempre a la vista (antes, a 1024 px, el panel tapaba los resultados).
- **Móvil:** el esquema de conexiones se desplaza en horizontal para leerse a tamaño real; los botones táctiles no se quedan iluminados tras pulsarlos; el idioma se elige en dos columnas en horizontal.
- **Petición en inglés:** «2 HDMI inputs» se entiende como 2 fuentes.
- **Comparar:** `?tema=clasico` muestra la estética anterior (se recuerda en el navegador) y `?tema=avhub` vuelve a la nueva.

## Cambios de la versión v4.15

- **Módulo de petición:** sin título ni etiqueta «Entrada principal» (el texto guía ya lo explica) y con más alto para el texto. Los avisos del dictado y del audio aparecen como una capa flotante sobre el texto, destellan y se desvanecen solos (o al tocarlos). El bocadillo de ayuda del micrófono sale debajo y ya no tapa PROPONER PANTALLA.
- **Popup «Datos del proyecto»:** cada dato en una tarjeta con fondo pastel según su sección (pantalla, sitio, electrónica, mediaserver, fuentes de vídeo), icono propio junto al título y botones más claros con el color de la sección.

## Cambios de la versión v4.14

- **Entorno:** el popup «Datos del proyecto» tiene siempre la fila ENTORNO (Estándar · Marino / tropical · Al alcance del público); cada opción lleva a otros tipos de cabinet (GOLD tropicalizado / LED protegido) y se activa o desactiva por separado. También están como botones en el panel manual (TIPO DE PANTALLA) y como etiquetas en el resumen.
- **✎ EDITAR:** en «Solicitud aplicada» reabre el popup con lo elegido, para corregir cualquier dato que se haya interpretado mal y volver a calcular.

## Cambios de la versión v4.13

- **Petición:** entiende frases dictadas como «se vea bien a una distancia de unos 6 metros» o «la pared de ancho son 12 metros»; «público» ya no se toma como LED protegido salvo si se dice espacio o lugar público.
- **Popup «Datos del proyecto»:** nueva fila «Resolución mínima» (Full HD, 4K…) editable; la distancia del público también aparece cuando se pide una resolución; valores por defecto: interior, instalación fija, sin LED protegido, electrónica con backup, escalador y conexión RJ45, sin mediaserver, 1 fuente HDMI; en pantallas anchas se muestra a dos columnas.
- **Dictado:** el micrófono se apaga solo tras 3 s de silencio y el botón PROPONER PANTALLA se ilumina con un halo para pulsarlo (también al terminar de transcribir un audio).

## Cambios de la versión v4.12

- **Petición en lenguaje natural:** un solo popup «Datos del proyecto» sustituye a la cadena de preguntas. Todas las opciones a la vista con botones; lo detectado en la petición va marcado (✓ de tu petición / ✓ deducido), lo que falta lleva un valor por defecto y se cambia con un toque; las opciones de electrónica y de fuentes solo aparecen si se activa la electrónica o el mediaserver.
- **Dictado:** entiende números en palabras («3 metros de alto por seis de ancho», «tres metros y medio», «sis metres d'amplada»), y si se pide cerca del mar propone exterior.

## Cambios de la versión v4.11

- **Minibanner de TRAULUX:** ahora dice «PRUEBA EL NUEVO CONFIGURADOR DE PANTALLAS LED DE TRAULUX» (traducido en cada idioma).

## Cambios de la versión v4.10

- **Distancia de visionado:** una sola figura, en la distancia del pitch elegido, con cota desde la pantalla y etiqueta de pitch y distancia; las zonas CERCA / ACEPTABLE / ÓPTIMA van rotuladas dentro del suelo; los demás pitch disponibles aparecen en una regla técnica con etiquetas inclinadas que no se solapan.
- **Anuncios de resultados:** cada zona se limita a su ancho de 600 px y se centra, así se ve igual que en la vista previa del panel aunque la otra zona esté vacía.
- **Configuradores:** la tarjeta de TRAULUX se etiqueta «CALCULADORA DE PANTALLA LED».

## Cambios de la versión v4.9

- **Prioridad y uso de cada modelo:** en la pestaña CATÁLOGO del panel, la casilla «Cálculos» decide qué modelos usa la app, y ▲▼ fija el orden entre modelos del mismo pitch (por ejemplo, que para P1.8 salga antes el modelo B que el C en la configuración recomendada).
- **Informe para marketing más completo:** la sincronización del catálogo compara también cada ficha web con su ficha técnica PDF (brillo, refresco, peso, fondo, consumos, tamaño y resolución del cabinet) y detecta la tabla que corta la primera cifra del refresco.

## Cambios de la v4.8

- **Une las dos líneas de trabajo:** la v4.7 publicada (minibanner y X de TRAULUX, Información breve, configuradores con logos reales) con el motor de anuncios y el catálogo maestro que estaban en pruebas.
- **Catálogo maestro:** la app lee los modelos del catálogo que se gestiona en el panel (pestaña CATÁLOGO): se importa una vez, se completa y contrasta automáticamente con las fichas de la web de producto, y se edita a mano lo que falte. Solo se envían los datos técnicos, nunca precios.
- Si el panel no responde, la app usa el último catálogo guardado en el dispositivo o la consulta anterior como respaldo.

- **Nuevo motor de anuncios AVHUB ADS**, el mismo que usará toda AVHUB: 9 formatos estándar, posición del texto (al lado, debajo, encima con contraste automático o sin texto), botón opcional, carrusel de fotos y vídeos, varios anuncios por zona (siempre el primero, rotar en orden, uno al azar por visita o rotar al azar), programación por fechas, solo móvil o solo escritorio y contador de clics.
- **Gestor visual de anuncios:** arrastrar y soltar anuncios y fotos, biblioteca de media con subida de fotos, deshacer, y previo real de cada anuncio en escritorio y en móvil.
- **Compatible** con la configuración de anuncios anterior: se convierte sola al nuevo formato.

## Cambios de la v4.7

- **Información:** la ventana de la app muestra solo un resumen breve de para qué sirve la web; el detalle técnico y los cambios quedan en este README.
- **Cabecera:** la X de TRAULUX va sin fondo negro y pasa a ser el último icono, a la derecha.

## Cambios de la v4.6

- **Minibanner del configurador oficial de TRAULUX:** fijo en la posición del AD1 (pie del menú), siempre arriba; si hay otro AD1 activo, va debajo. Fondo negro, logo de la X de TRAULUX y el texto «PRUEBA EL NUEVO CONFIGURADOR OFICIAL DE TRAULUX», sin indicador de publicidad. Se activa o desactiva desde el panel de administrador (tarjeta «TRAULUX · configurador oficial»). Como el AD1, no aparece en móvil.
- **Cabecera:** la X de TRAULUX sustituye al icono de descarga y abre la página de configuradores. «Descargar app» sigue en Información.
- **Información:** empieza con la nota de que la app se basa en las especificaciones de los productos LED de TRAULUX, el enlace a su configurador oficial y que la app es una alternativa que calcula el proyecto completo.
- **Página de configuradores:** logos reales de AVHUB, de la app y de TRAULUX, y textos nuevos.

## Cambios de la v4.5

- **Eslogan de AVHUB:** pasa a ser «TOOLS FOR AV PEOPLE» en el pie de los configuradores (todos los idiomas).

## Cambios de la v4.4

- **Numeración:** las versiones usan 2 cifras (v4.4, v4.5 … hasta v99.99).
- **PDF en 2 páginas** con el orden fijo: página 1 (características pantalla, observaciones, características del cabinet, simulación) y página 2 (electrónica y mediaserver elegidos en una fila, esquema, cableado de señal, cableado eléctrico y aviso IA). El esquema se encoge lo necesario para no pasar de 2 páginas. Logo de AVHUB enlazado arriba a la derecha de la página 1.
- **Anuncios auto-expandibles:** la altura la marca la foto o el vídeo, así caben fotos verticales más grandes. Admiten vídeos de YouTube (normales y Shorts en vertical), en silencio y en bucle; tocar el vídeo también abre el enlace del anuncio.
- **Móvil:** solo se muestran AD2 y AD3, uno debajo del otro al final. AD1 (pie del menú) solo en pantallas grandes.
- **PDF sin anuncios.**

## Cambios de la v4.3.2

- **Anuncios en 3 formatos:**
  - **AD1 · pie del menú** (punto `panel`): foto o vídeo a la izquierda y texto a la derecha.
  - **AD2 · pie de resultados, hero** (punto `hero`, nuevo): foto o vídeo a sangre de fondo con el texto encima. El color del texto se elige solo según el fondo: oscuro sobre fondo claro, blanco sobre fondo oscuro, y blanco con filete negro cuando no se puede medir (vídeos o imágenes de otros dominios). Si hay varias fotos, pasan cada 4 s.
  - **AD3 · pie de resultados, final** (punto `resultados`): foto izquierda, foto derecha y texto.
  - AD2 y AD3 van lado a lado en pantalla ancha y uno debajo del otro en móvil. Todo el anuncio abre su enlace en una pestaña nueva.

## Cambios de la v4.3.1

- **Banner de anuncio:** admite varias fotos o vídeos (una URL por línea o separadas por comas) y un texto amplio con viñetas (una viñeta por línea). Todo el banner es un único enlace: tocar el texto, una foto o un vídeo abre la página en una pestaña nueva.

## Cambios de la v4.3

- **PDF único:** un solo botón PDF, en forma de icono en la cabecera. Genera un PDF con resultados, simulación, cosidos, cabinet/electrónica y esquema de conexiones en páginas continuas, sin bloques cortados ni grandes espacios en blanco. Se eliminan los botones inferiores PDF PANTALLA y PDF CABLEADO.
- **DOCS:** el botón deja de ser público; el enlace pasa al panel de administrador.
- **AVHUB:** logo de AVHUB en la cabecera, entre el logo y los iconos, con el aviso «Nueva app en preparación» al pasar el ratón. Se elimina del pie el anuncio de VJSHOW (y su texto).
- **Versión:** se redondea la numeración a v4.3 e integra en `main` todo lo de las betas 1-4 (v4.25-v4.28).

## Cambios de la v4.28

- **Carta de ajuste:** nueva carta 4K (3840×2160) con el logo AVHUB sobre la luna, marcos de relación de aspecto (2.39:1, 1.85:1, 4:3, 1:1, 9:16), retícula, barras de color y grises; sustituye a la anterior como fondo de la pantalla simulada y del PDF.

## Cambios de la v4.27

- **Administrador:** el botón del pie y la lectura de anuncios apuntan al nuevo panel de administrador.

## Cambios de la v4.26

- **Administrador:** el panel de administrador ya está publicado; el botón del pie lo abre (acceso solo para el propietario con su cuenta de Google) y los anuncios se configuran desde él, con `ads.json` como respaldo.

## Cambios de la v4.25

- **Cabecera:** el logo deja de llevar enlace y, al pulsarlo, reinicia la app para el siguiente cálculo (como RESET). Nuevo acceso a SCREENBOX con su isotipo.
- **Información (ⓘ):** 2 opciones: INFORMACIÓN (README en ventana al 80 %, con scroll y cierre) y DESCARGAR APP.
- **Tamaño pantalla:** resumen destacado en 3 líneas justo bajo el título (medidas, cabinets y píxeles); ANCHO y ALTO arriba con la unidad completa (p. ej. «Ancho (centímetros)»), COLUMNAS y FILAS abajo, y campos más bajos.
- **Bloque cabinet:** se elimina el teclado de código de precios; stock en verde fluo y bajo pedido en naranja en el propio icono, sobre botón claro con sombra; el folleto se abre desde la web del fabricante.
- **Electrónica COEX MX2000 Pro / MX6000 Pro:** como solo son chasis, se añade el despiece: tarjetas de entrada, tarjetas de salida MX 4×OPT multimodo, módulos SFP+ 10G multimodo para sus puertos y conversores CVT10-M (que ya traen sus módulos SFP+).
- **Petición con varios pixel pitch:** se reconocen todos los pitch del texto; se usa el primero y se avisa para poder elegir otro.
- **Anuncios y administrador:** puntos de inserción activables y acceso de administrador en el pie.
- **Avisos:** el aviso «APP experimental…» pasa del pie de la pantalla a este README (en el PDF se mantiene).
- **URL principal:** la web propia de la app, con copias en GitHub Pages y Netlify.

## Cambios de la v4.24

- **PDF:** logotipo más grande y legible en la cabecera.
- **Cabecera:** logotipo en verde lima corporativo (`#ccff00`) sobre el verde oscuro.
- **Petición del cliente:** los botones de micrófono y audio pasan junto al botón PROPONER PANTALLA (más corto) y ya no tapan el texto.

## Cambios de la v4.23

- **Nueva identidad:** logotipo en SVG (`assets/logo.svg`, versión blanca para la cabecera y `assets/logo-verde.svg` para el PDF) e isotipo como favicon e icono de la app (`assets/favicon.svg` y PNG de instalación). Se eliminan el logo y el título anteriores.

## Cambios de la v4.22

- **Idiomas nativos:** toda la interfaz (menús, preguntas del asistente, resultados, esquema de conexiones, avisos y PDF) se muestra en castellano, inglés, català, galego, euskara y português según el idioma elegido, que se recuerda.
- **Petición en cualquier idioma:** el texto escrito o dictado se entiende en los seis idiomas (tipo de pantalla, medidas, pitch, alquiler/instalación, electrónica, mediaserver, etc.); el micrófono y la transcripción de audio usan el idioma elegido.
- Nota: las descripciones técnicas que vienen del catálogo (notas de producto) se traducen en las frases habituales; textos nuevos del catálogo pueden aparecer en castellano.

## Cambios de la v4.21

- **«Figura ref. 175 cm»** sobre la línea de suelo, pegada a la izquierda del monigote.
- **Distancia de visionado** en 3 líneas (título, mínima, óptima) bajo SIMULAR CONTENIDO.
- **Tarjeta de cabinet más compacta:** en una sola fila, giro 90°, icono de stock (verde) o bajo pedido (naranja) y brochure.
- **Popup de descarga:** texto simplificado.

## Cambios de la v4.20

- **Elevación desde el suelo:** el slider del panel lateral se sustituye por botones ▼ / ▲ (10 cm) junto al texto «Elevación desde el suelo» en la simulación; evita cambios accidentales con el dedo en móvil.
- **Catálogo protegido:** solo se usa el catálogo de modelos; se guarda cifrado en el dispositivo y no se muestra ni exporta.

- **Iconos nuevos** en cabecera (info, descarga, idioma), secciones (tipo de pantalla, pitch, nits, cabinet, tamaño, cosido, resolución), micro y audio, contenido, tarjetas de características y pie. Icono de la app en `assets/` (favicon, icono de instalación).
- **Cabecera** más baja y con tres botones: información, descarga y idioma.
- **Descarga para uso sin conexión:** botón con popup (DESCARGAR APP / CANCELAR). Guarda la app, sus recursos y una copia cifrada del catálogo; funciona sin internet y se actualiza sola al volver a tener conexión. Instalable como aplicación (`manifest.json` y `sw.js`).
- **Idiomas:** popup con banderas (castellano por defecto, inglés, català, galego, euskera y portugués) con la selección guardada. 
- **Paleta de 4 verdes** en toda la app y cabeceras de sección unificadas en VERDE OSCURO; los parpadeos usan VERDE FLUO.
- **Petición del cliente:** se elimina el texto de ayuda; en pantalla grande, bocadillos al pasar el ratón sobre el micro («Díctame lo que necesitas») y el audio («Envíame archivo de audio»).
- **Solo una resolución** («pantalla 4K de interior»): calcula la pantalla más pequeña que la alcanza, sin pedir medidas.
- **Prioridad de modelos:** 1.º en stock; INSTALL/INDOOR SMD UfixAvant (o LED protegido: HOB UfixAvant / COB UfixCOB, con pregunta si es espacio público); ESCAPARATE Slimfix; OUTDOOR Jfix (JFIXII y después JFIX-K).
- **Simulación:** vídeos sin subtítulos, cotas más ceñidas, botón SIMULAR CONTENIDO bajo el resumen y menos fondo gris.
- **Características de la pantalla:** el resumen pasa a la cabecera, tarjetas en rejilla 2×3 con iconos nuevos y gráfico de distancia a escala (pantalla, figura de 1,75 m y cuatro pitch con semáforo; el pitch elegido, destacado).
- Licencia GPL-3.0 sin cambios.

## Historial de versiones

- **v4.24.1:** el anuncio del pie pasa de VJSHOW a AVHUB (sustituido en v4.3 por el logo en la cabecera).
- **v4.19:** columna derecha del panel en bloques (Tamaño, Cosido, Resolución) con iconos y regla en las unidades.
- **v4.18:** corrección de filtros INDOOR / OUTDOOR / GOLD en el filtro de resolución, revisión del catálogo y aviso de modelos sin consumo.
- **v4.17:** panel profesional, dictado y audio a texto, botones 3D, líneas por columnas/filas completas con botones de cosido, una medida + formato, «solo sending» y silueta SVG.
- **v4.16:** figura humana más realista, campos que parpadean al pedir datos y menú lateral compacto.
- **v4.15:** enlaces a la ficha de Charmex en el listado de material.
- **v4.14:** cabinets GOLD en entorno marino, botón REINICIAR en el popup de contenido y fuente de prueba 5 eliminada.
- **v4.13:** el vídeo se estira (deformándose) para rellenar toda la pantalla.
- **v4.12:** popup de contenido con fuentes multimedia de prueba (la primera, la lista del canal, fija), vídeo sin controles y pie siempre al final.
- **v4.11:** icono de información (ⓘ) que abre el README y README completo.
- **v4.10:** elegir electrónica y mediaserver con clic en la burbuja y generar el esquema con ese equipo.
- **v4.9:** cable HDMI PureLink FlexInstall en el material según la distancia de las fuentes.
- **v4.8:** características en rejilla de hasta 3 columnas con iconos, sombras y fondos pastel (solo en pantalla).
- **v4.7:** cuestionario llave en mano (entradas, humedad), esquema de conexiones y material (también página 2 del PDF), tarjetas de características, simulación dinámica y enlaces de búsqueda Charmex.
- **v4.6:** preguntas de electrónica (backup, escalador, conexión) y mediaserver en el cuestionario de texto.
- **v4.5:** selector de unidades m / cm / mm, cuadro 📝 a todo el ancho, columnas y filas, botón ⚙ PANEL en móvil, imágenes y enlaces de electrónica con visor, vídeo del canal y enlaces a GitHub Pages.
- **v4.4:** rutas de `assets/` relativas para funcionar en GitHub Pages.
- **v4.3:** panel de entrada rediseñado con petición en lenguaje natural, modo resumen/manual, pitch y nits con flechas, botones simétricos, y enlace a VJSHOW en el pie.
- **v4.2:** nuevo motor de electrónica basado en especificaciones del fabricante, bloque de mediaserver con filtros, enlaces a producto y PDF compacto.
- **v4.1:** migración a Netlify, filtros INDOOR / OUTDOOR / ESCAPARATE, logo y fondo en `assets/`.

## Licencia

Distribuido bajo la licencia **GNU General Public License v3.0** (GPL-3.0). Consulta el archivo [LICENSE](LICENSE).

Tipografías incluidas en `assets/fonts/`: Inter y Share Tech Mono, bajo la SIL Open Font License 1.1 (textos de licencia en la misma carpeta).

## Autoría

Proyecto de [mediaservi.com](https://mediaservi.com). Si te gusta, prueba también [AVHUB](https://avhub.mediaservi.com/).

## Aviso

Software gratuito y de código abierto, hecho con pasión por un aficionado en su tiempo libre. No es un producto profesional. Se ofrece «tal cual», sin garantías de ningún tipo; los resultados son orientativos y hay que comprobarlos siempre; se usa bajo la responsabilidad de cada cual, hasta donde lo permita la ley aplicable. El aviso completo (es/en/ca) está en la propia app, en el enlace «Aviso legal» que acompaña a la línea de crédito. Licencia GPL-3.0.

Documentos legales del repositorio: [`LEGAL.md`](LEGAL.md) (aviso legal), [`DISCLAIMER.md`](DISCLAIMER.md) (garantías y responsabilidad), [`PRIVACY.md`](PRIVACY.md) (privacidad), [`COOKIES.md`](COOKIES.md) (cookies y almacenamiento local) y [`LICENSE`](LICENSE) (GPL-3.0). Sin publicidad, afiliación ni ingresos de ningún tipo.
