# Plan — Portada que se recorre con el scroll (no desaparece)

- **Propuesto por:** Raúl Rocha Leos
- **Fecha:** 2026-11-27
- **Estado:** ✅ Ejecutado. Reemplaza al [loader](2026-11-27-loader-portada.md). En la prueba local, los puntos dejaron de latir a los ~0.95 s y la portada sube con la rueda del mouse.

## Lo que se pidió

No le gustó que el loader se desvaneciera. Quiere que, al bajar con el mouse, la página se recorra de forma natural y la portada suba con el scroll.

## Cómo

- La portada vuelve a ser una sección normal, a pantalla completa, con los 4 puntos.
- Mientras el sitio carga, los puntos laten. Al terminar (mínimo 0.6 s, máximo 2.5 s) se quedan quietos.
- Sin capa encima, sin desvanecido y sin bloquear el scroll.

## Ajuste posterior (2026-11-27)

- Raúl pidió un latido mucho más lento: ciclo de 2.4 s y desfase de 0.3 s. Se detiene al cerrar el ciclo, unos 3.5 a 4 s en total.
