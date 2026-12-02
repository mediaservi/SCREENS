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

## Historial de cambios
Las versiones anteriores, con todos sus cambios, están en [`CHANGELOG.md`](CHANGELOG.md).

## Licencia

Distribuido bajo la licencia **GNU General Public License v3.0** (GPL-3.0). Consulta el archivo [LICENSE](LICENSE).

Tipografías incluidas en `assets/fonts/`: Inter y Share Tech Mono, bajo la SIL Open Font License 1.1 (textos de licencia en la misma carpeta).

## Autoría

Proyecto de [mediaservi.com](https://mediaservi.com). Si te gusta, prueba también [AVHUB](https://avhub.mediaservi.com/).

## Aviso

Software gratuito y de código abierto, hecho con pasión por un aficionado en su tiempo libre. No es un producto profesional. Se ofrece «tal cual», sin garantías de ningún tipo; los resultados son orientativos y hay que comprobarlos siempre; se usa bajo la responsabilidad de cada cual, hasta donde lo permita la ley aplicable. El aviso completo (es/en/ca) está en la propia app, en el enlace «Aviso legal» que acompaña a la línea de crédito. Licencia GPL-3.0.

Documentos legales del repositorio: [`LEGAL.md`](LEGAL.md) (aviso legal), [`DISCLAIMER.md`](DISCLAIMER.md) (garantías y responsabilidad), [`PRIVACY.md`](PRIVACY.md) (privacidad), [`COOKIES.md`](COOKIES.md) (cookies y almacenamiento local) y [`LICENSE`](LICENSE) (GPL-3.0). Sin publicidad, afiliación ni ingresos de ningún tipo.
