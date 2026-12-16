<p align="center"><img src="assets/screens-logo.svg" alt="SCREENS" height="56"></p>

# SCREENS

Calculadora de pantallas LED y de proyección, de una sola pantalla a salas inmersivas de cuatro paredes y suelo.

**Web:** https://screens.mediaservi.com · **Versión actual:** v12.21 · **Licencia:** [GPL-3.0](LICENSE)

## Funciones
- Petición en lenguaje natural (escrita, pegada o dictada) que se convierte en una propuesta técnica.
- Una pantalla LED: cabinets, resolución, peso, consumo máximo y medio, electrónica, señal, alimentación y planos técnicos.
- Varias pantallas, salas inmersivas y proyección: simulación 3D a escala, ópticas, solapes, sombras y equipos.
- Lista de material y PDF con vista previa.
- Funciona sin conexión e instalable (PWA) · español, inglés y catalán.

## Cambios de la versión actual (v12.21)
- Las palabras con que el texto libre reconoce pitch, cantidad, marco, electrónica mínima y fuente (BrightSign) se editan en BRIAN › SCREENS (claves `led.pal.pitch`, `led.pal.cantidad`, `led.pal.marco`, `led.pal.minima`, `led.pal.fuente`: listas separadas por comas, sin acentos). Si BRIAN no responde o el valor no sirve, se usan las de fábrica.

_v12.20:_
- Los avisos nuevos de la petición (cantidad de pantallas, marco, electrónica mínima, BrightSign) están traducidos a catalán e inglés.

_v12.19:_
- Revisión de la v12.18: «sin marco» ya no activa el aviso de marco; «BrightSign» no anula un mediaserver pedido; «solución 2 pantallas» no se lee como pitch; la petición nueva ya no hereda la electrónica mínima, el backup ni el mediaserver; el arranque limpio no borra al saltar entre páginas de la app.

_v12.18:_
- El texto libre entiende «solució/solución/solution 1.2» como pitch (antes solo «pitch»/«paso»/«P1.2»), la cantidad («tres monitors», «3 pantallas»: aviso de que el cálculo es de una y se multiplica), «con marco / amb marc» (aviso: hay que consultarlo), «electrónica mínima» (sin backup ni escalador, conexión directa), «BrightSign» (sin mediaserver) y una entrada HDMI. Caso en español, catalán e inglés añadido a `verificar/casos.json`.
- Arranque limpio: al abrir la app en una pestaña nueva se olvida el proyecto de la visita anterior (medidas, petición escrita, puente entre modalidades, pasos abiertos); se conservan idioma, tema, imagen de fondo subida y guía. Recargar en la misma pestaña no borra nada.

_v12.17:_
- Cabinets GOLD (soldadura de oro) bajo pedido de fábrica: con un cabinet GOLD en estado «bajo pedido» sale el aviso «Bajo pedido de fábrica, consultar plazo» (pantalla, Avisos, y línea del material/PDF), sin plazo en días. Una petición nueva con medidas ya no hereda «soldadura de oro» de la anterior.

_v12.16:_
- Combinar cabinets de distinto tamaño (vuelve la función del configurador clásico): cuando la serie tiene cabinet de 50 × 100 además del de 50 × 50 (JFIX-K 2.9 y 3.9, entre otros), la pantalla se monta con los grandes y se completa con los pequeños (400 × 250 cm: 16 de 50 × 100 + 8 de 50 × 50 = 24 piezas en lugar de 40). Botón «100+50» junto al giro para quitarlo; la lista de material y el aviso lo reflejan. «Soldadura de oro» en el texto marca la opción tropicalizada (GOLD) del catálogo; si la familia no la tiene, se avisa.
- El texto libre de la pantalla LED ya entiende la familia nombrada sin pitch («LED exterior TRAULUX JFIX-K de alto brillo»): solo se proponen modelos de esa familia y, si no existe en ese entorno o uso, se dice en un aviso en lugar de cambiarla por otra.
- Si la petición da dos medidas con «o» («3,50 × 2,50 m o 4,00 × 2,50 m»), se calcula la primera y la otra sale como aviso «Otra medida pedida» con su botón «Aplicar» (con cuántos cabinets y qué resolución da).
- Un modelo nombrado que no es del entorno pedido (SLIM-FIX en «exterior») ya no se impone: se avisa y se muestran los del entorno pedido. Un modelo que no está en el catálogo también se avisa («Modelo pedido no disponible»).
- Al pegar una petición se calcula sola (también con el botón de pegar), y una petición escrita antes de que llegue el catálogo se vuelve a leer cuando llega.

_v12.15:_
- Portada con service worker: se guarda una copia sin conexión de toda la app (portada y las cuatro modalidades, con sus módulos) desde la primera visita; sin red, `?modo=…` y `?lang=…` abren la copia de la misma página.
- La consola conserva el modo al recargar: la dirección sigue al modo elegido (`?modo=…`) en lugar de volver al de la dirección con la que se abrió.
- «Aplicar» en el aviso de tamaño: un toque cambia el ajuste a «Lo más cercano», la alternativa que el aviso ya calculaba.
- Sin hacer todavía: historial de los últimos 10 cálculos (pendiente de decidir).

Versiones anteriores: [`CHANGELOG.md`](CHANGELOG.md).

## Aviso legal
Software gratuito, hecho por afición y ofrecido «tal cual», sin garantías; los resultados son orientativos y hay que revisarlos antes de presupuestar o instalar.
[Aviso legal](LEGAL.md) · [Garantías](DISCLAIMER.md) · [Privacidad](PRIVACY.md) · [Cookies](COOKIES.md) · [Licencia GPL-3.0](LICENSE)

Tipografías Inter y Share Tech Mono en `assets/fonts/` (SIL Open Font License 1.1).

Proyecto de [mediaservi.com](https://mediaservi.com) · parte de [AVHUB](https://avhub.mediaservi.com).
