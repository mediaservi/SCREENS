<p align="center"><img src="assets/screens-logo.svg" alt="SCREENS" height="56"></p>

# SCREENS

Calculadora de pantallas LED y de proyección, de una sola pantalla a salas inmersivas de cuatro paredes y suelo.

**Web:** https://screens.mediaservi.com · **Versión actual:** v12.15 · **Licencia:** [GPL-3.0](LICENSE)

## Funciones
- Petición en lenguaje natural (escrita, pegada o dictada) que se convierte en una propuesta técnica.
- Una pantalla LED: cabinets, resolución, peso, consumo máximo y medio, electrónica, señal, alimentación y planos técnicos.
- Varias pantallas, salas inmersivas y proyección: simulación 3D a escala, ópticas, solapes, sombras y equipos.
- Lista de material y PDF con vista previa.
- Funciona sin conexión e instalable (PWA) · español, inglés y catalán.

## Cambios de la versión actual (v12.15)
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
