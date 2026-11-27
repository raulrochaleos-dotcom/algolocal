# Plan — Convertir la portada en loader

- **Propuesto por:** Raúl Rocha Leos
- **Fecha:** 2026-11-27
- **Estado:** ↩️ Reemplazado por [portada con scroll natural](2026-11-27-portada-scroll-natural.md) (a Raúl no le gustó el desvanecido). Ejecutado antes: En la prueba local cerró en ~0.9 s; sin JS se oculta a los 3 s; con movimiento reducido no late.

## Lo que se pidió

La primera sección (los 4 puntos) se convierte en un loader que espera a que el sitio cargue, pero que no dure mucho.

## Criterios

- Mínimo ~0.6 s visible, para que no parpadee.
- Máximo ~2.5 s pase lo que pase (JS). Respaldo solo con CSS a los 3 s, por si el JS falla.
- Espera a `window.load` y a que carguen las fuentes (`document.fonts.ready`). Instagram no lo retrasa porque carga diferido.
- Respeta `prefers-reduced-motion`.
- Al salir, el primer bloque visible es ALGOLOCAL a pantalla completa.
