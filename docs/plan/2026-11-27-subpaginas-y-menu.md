# Plan · Subpáginas y menú (2026-11-27)

Decisión de Raúl: **menú B** (a pantalla completa), en todas las páginas y en todos los tamaños.

## Menú
- Botón pequeño "Menú" arriba a la derecha, fijo.
- Al abrirlo: pantalla 100 % blanca con 4 palabras grandes, cada una con el punto de su color: Proyectos (rojo), Servicios (verde), Nosotros (azul) y Contacto (amarillo). Abajo, el correo y el Instagram.
- Se cierra con "Cerrar", con Esc o al elegir una opción.
- El marcado vive en `partials/menu.html` y `scripts/sync-partials.py` lo copia a todas las páginas, entre `<!-- partial:menu -->` y `<!-- /partial:menu -->`.

## Páginas nuevas
- `/proyectos`: índice de casos (Maja y México en el Mundial).
- `/servicios`: tipos de trabajo, cada uno con su caso real de ejemplo. Sin precios.
- `/nosotros`: quiénes somos con datos confirmados; la foto y la presentación de Raúl quedan PENDIENTE.
- `/contacto`: correo e Instagram. El WhatsApp queda pendiente.

## Sin decidir (no se toca)
- Pasar `/clientes/…` a `/proyectos/…`: se queda `/clientes/` hasta que Raúl diga.
