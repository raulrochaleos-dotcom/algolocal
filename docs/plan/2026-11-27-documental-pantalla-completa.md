# Plan — Documental de Maja a pantalla completa

- **Propuesto por:** Raúl Rocha Leos
- **Fecha:** 2026-11-27
- **Estado:** ✅ Ejecutado (falta verlo en vivo; en el entorno de pruebas YouTube no carga por la red).

## Lo que se pidió

El documental (YouTube: https://youtu.be/v532ZYiGLCs) se ve en grande, a pantalla completa, cuando la gente entra. No como un ícono ni una miniatura.

## Cómo

- Sección de ancho y alto completos (100 % del ancho × 100 % del alto de la pantalla), sin márgenes.
- Se reproduce sola, sin sonido, en loop y sin controles, recortada para cubrir toda la pantalla (como un video de fondo).
- Botón discreto "Ver con sonido": recarga el video con sonido y controles, completo y sin recorte.
- Parámetros de la doc oficial de YouTube: `autoplay`, `mute`, `loop` + `playlist=ID`, `controls=0`, `playsinline`, `rel=0`. Se usa el dominio `youtube-nocookie.com`.

## Pendiente

- Las fotos no llegaron en el mensaje.
- `VideoObject` en JSON-LD requiere la fecha de publicación; no se inventa.
