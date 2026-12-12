<p align="center"><img src="assets/screens-logo.svg" alt="SCREENS" height="56"></p>

# SCREENS

Calculadora de pantallas LED y de proyección, de una sola pantalla a salas inmersivas de cuatro paredes y suelo.

**Web:** https://screens.mediaservi.com · **Versión actual:** v12.13 · **Licencia:** [GPL-3.0](LICENSE)

## Funciones
- Petición en lenguaje natural (escrita, pegada o dictada) que se convierte en una propuesta técnica.
- Una pantalla LED: cabinets, resolución, peso, consumo máximo y medio, electrónica, señal, alimentación y planos técnicos.
- Varias pantallas, salas inmersivas y proyección: simulación 3D a escala, ópticas, solapes, sombras y equipos.
- Lista de material y PDF con vista previa.
- Funciona sin conexión e instalable (PWA) · español, inglés y catalán.

## Cambios de la versión actual (v12.13)
- Si el pitch pedido no existe en el entorno por defecto (P8, P6,67 y P10 solo hay en exterior) y el texto no dice el entorno, se deduce el entorno que lo tiene y se avisa (antes elegía en silencio el pitch más cercano). Portada y consola.
- La casilla de la petición solo muestra «Pega aquí tu petición» (español, inglés y catalán); el resultado ya no la tapa.
- Nueva página [`/verificar/`](https://screens.mediaservi.com/verificar/): reglas, catálogo (JSON) y casos de prueba con el resultado de SCREENS, para contrastar cálculos con un asistente que no puede abrir la aplicación.

Versiones anteriores: [`CHANGELOG.md`](CHANGELOG.md).

## Aviso legal
Software gratuito, hecho por afición y ofrecido «tal cual», sin garantías; los resultados son orientativos y hay que revisarlos antes de presupuestar o instalar.
[Aviso legal](LEGAL.md) · [Garantías](DISCLAIMER.md) · [Privacidad](PRIVACY.md) · [Cookies](COOKIES.md) · [Licencia GPL-3.0](LICENSE)

Tipografías Inter y Share Tech Mono en `assets/fonts/` (SIL Open Font License 1.1).

Proyecto de [mediaservi.com](https://mediaservi.com) · parte de [AVHUB](https://avhub.mediaservi.com).
