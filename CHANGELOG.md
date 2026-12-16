# SCREENS · historial de cambios

## v12.21
- Las palabras con que el texto libre reconoce pitch, cantidad, marco, electrónica mínima y fuente (BrightSign) se editan en BRIAN › SCREENS (claves `led.pal.pitch`, `led.pal.cantidad`, `led.pal.marco`, `led.pal.minima`, `led.pal.fuente`: listas separadas por comas, sin acentos). Si BRIAN no responde o el valor no sirve, se usan las de fábrica.

## v12.20
- Los avisos nuevos de la petición (cantidad de pantallas, marco, electrónica mínima, BrightSign) están traducidos a catalán e inglés.

## v12.19
- Revisión de la v12.18: «sin marco» ya no activa el aviso de marco; «BrightSign» no anula un mediaserver pedido; «solución 2 pantallas» no se lee como pitch; la petición nueva ya no hereda la electrónica mínima, el backup ni el mediaserver; el arranque limpio no borra al saltar entre páginas de la app.

## v12.18
- El texto libre entiende «solució/solución/solution 1.2» como pitch (antes solo «pitch»/«paso»/«P1.2»), la cantidad («tres monitors», «3 pantallas»: aviso de que el cálculo es de una y se multiplica), «con marco / amb marc» (aviso: hay que consultarlo), «electrónica mínima» (sin backup ni escalador, conexión directa), «BrightSign» (sin mediaserver) y una entrada HDMI. Caso en español, catalán e inglés añadido a `verificar/casos.json`.
- Arranque limpio: al abrir la app en una pestaña nueva se olvida el proyecto de la visita anterior (medidas, petición escrita, puente entre modalidades, pasos abiertos); se conservan idioma, tema, imagen de fondo subida y guía. Recargar en la misma pestaña no borra nada.

## v12.17
- Cabinets GOLD (soldadura de oro) bajo pedido de fábrica: con un cabinet GOLD en estado «bajo pedido» sale el aviso «Bajo pedido de fábrica, consultar plazo» (pantalla, Avisos, y línea del material/PDF), sin plazo en días. Una petición nueva con medidas ya no hereda «soldadura de oro» de la anterior.

## v12.16
- Combinar cabinets de distinto tamaño (vuelve la función del configurador clásico): cuando la serie tiene cabinet de 50 × 100 además del de 50 × 50 (JFIX-K 2.9 y 3.9, entre otros), la pantalla se monta con los grandes y se completa con los pequeños (400 × 250 cm: 16 de 50 × 100 + 8 de 50 × 50 = 24 piezas en lugar de 40). Botón «100+50» junto al giro para quitarlo; la lista de material y el aviso lo reflejan. Peso, consumo y corriente salen con los cabinets reales de cada tamaño (el de 100 no pesa lo doble exacto), y el plano y el cuadro de cabinets dibujan los de 50 × 100. Solo en exterior (en interior el stock se cuenta por cabinet de 50). «Soldadura de oro» en el texto marca la opción tropicalizada (GOLD) del catálogo; si la familia no la tiene, se avisa.
- El texto libre de la pantalla LED ya entiende la familia nombrada sin pitch («LED exterior TRAULUX JFIX-K de alto brillo»): solo se proponen modelos de esa familia y, si no existe en ese entorno o uso, se dice en un aviso en lugar de cambiarla por otra.
- Si la petición da dos medidas con «o» («3,50 × 2,50 m o 4,00 × 2,50 m»), se calcula la primera y la otra sale como aviso «Otra medida pedida» con su botón «Aplicar» (con cuántos cabinets y qué resolución da).
- Un modelo nombrado que no es del entorno pedido (SLIM-FIX en «exterior») ya no se impone: se avisa y se muestran los del entorno pedido. Un modelo que no está en el catálogo también se avisa («Modelo pedido no disponible»).
- Al pegar una petición se calcula sola (también con el botón de pegar), y una petición escrita antes de que llegue el catálogo se vuelve a leer cuando llega.

## v12.15
- Portada con service worker: se guarda una copia sin conexión de toda la app (portada y las cuatro modalidades, con sus módulos) desde la primera visita; sin red, `?modo=…` y `?lang=…` abren la copia de la misma página.
- La consola conserva el modo al recargar: la dirección sigue al modo elegido (`?modo=…`) en lugar de volver al de la dirección con la que se abrió.
- «Aplicar» en el aviso de tamaño: un toque cambia el ajuste a «Lo más cercano», la alternativa que el aviso ya calculaba.
- Sin hacer todavía: historial de los últimos 10 cálculos (pendiente de decidir).

## v12.14
- Página `/que-es.html` con el texto de la herramienta para buscadores, enlazada desde la ventana de información; título de la pestaña descriptivo; `sitemap.xml` y `robots.txt` nuevos.

## v12.13
- Con un pitch pedido que solo existe en otro entorno (P8 en exterior), se deduce el entorno y se avisa, en portada y consola.
- Casilla de petición: solo «Pega aquí tu petición»; el resultado ya no la tapa.
- Página `/verificar/` con reglas, catálogo en JSON y casos de prueba.

## v12.12
- Fallos y contador con número de un solo uso para los topes contra abusos.

## v12.11
- Vuelve la página de configuradores (`/configuradores/`), destino del QR impreso.

## v12.10
- Retiradas imágenes sin uso.

## v12.9
- Textos del repositorio y comentarios más breves; retirados archivos de trabajo.

## v12.8
- Datos del catálogo escapados antes de mostrarse y política de referencia más estricta.

## v12.7
- Consumo medio junto al consumo máximo en pantalla, consola y PDF.

## v12.6
- Líneas de señal y circuitos eléctricos con el mismo criterio en todas las vistas.
- Portada legible en tabletas y portátiles de hasta 1199 px; la consola obedece `?lang=`.

## v12.5
- Pie en el idioma de la interfaz (español, inglés o catalán).

## v12.4
- La consola ya no consume procesador en reposo; vistas técnicas traducidas.

## v12.0 – v12.3
- Filtro por entradas de vídeo en varias pantallas y salas; vistas técnicas más legibles.

## v11.0 – v11.99
- Vista única con ajustes avanzados plegables, asistente «Ayúdame a elegir» y botón Compartir.
- Proyección: cuerpos 3D por familia, ópticas compatibles, blending, sombras y soportes.
- LED: reparto en varias controladoras, alternativas comparables y planos técnicos.

## v1.0 – v10.99
- Primeras versiones: cálculo de pantallas LED y de proyección, simulación, PDF y uso sin conexión.
