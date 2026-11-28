# Plan — Servicios: propuesta creativa (2026-11-27)

**Pedido de Raúl:** "Mejorar de una manera impresionante la parte de nuestros servicios. Siento que está súper X, bien poquita información. Haz una propuesta sumamente creativa, salte de la caja, pero mantén obviamente la línea gráfica."

## Idea central: "Cuatro círculos, cuatro servicios"

El isotipo (rojo, verde, azul y amarillo) se vuelve el mapa de servicios. Cada círculo es un servicio, y al pasarle el cursor se transforma en su figura, igual que los puntos de la portada.

| Círculo | Servicio | Figura |
|---|---|---|
| Rojo | Estrategia de marketing (la principal) | Rombo (brújula) |
| Verde | Producción audiovisual y fotografía | Cuadro (encuadre) |
| Azul | Documental | Triángulo ▶ (play) |
| Amarillo | Contenido para redes | Hexágono |

## Estructura de la página

1. **Portada:** el isotipo en grande (2×2) con el nombre de cada servicio en letra chica. Cada círculo lleva a su sección.
2. **Cuatro secciones**, una por servicio:
   - pregunta-problema del cliente, con sus signos ¿?
   - respuesta corta
   - "Qué incluye"
   - trabajo real grande (fotos y video de Maja y de Diego)
   - liga al caso
3. **"Cómo trabajamos":** 4 pasos de color (Escuchamos, Pensamos, Filmamos, Pulimos y publicamos), tomados de las fases de la propuesta de Dirección Creativa Integral (Elabs).
4. **Cierre "¿Cuál es tu círculo?":** cada círculo lleva a /contacto con ese servicio ya marcado en la encuesta (`?servicio=`).

## Reglas

- Fondo blanco, letras chicas y lo grande es el trabajo.
- Sin precios, sin condiciones comerciales y sin métricas inventadas.
- Se publica primero como vista previa en `/servicios-propuesta`: `noindex`, fuera del sitemap y del menú. Si Raúl la aprueba, reemplaza a `/servicios`.

## Ajuste (28/11): círculos flotando
Pedido de Raúl: "4 círculos flotando en el espacio de la página… que cuando le piques ya te abra lo que es el servicio".

- Los círculos flotan despacio: rebotan en las orillas y entre ellos, y se detienen bajo el cursor (`floatingCircles`).
- Al tocar uno, su servicio se abre encima, creciendo desde el círculo con `clip-path: circle()` (`servicePanels`).
- Se cierra con "Cerrar", Esc o el botón de atrás del celular (pushState). `/servicios#documental` abre ese servicio directo.
- Cada panel trae "Cotiza este servicio", que abre la encuesta con el servicio ya marcado.
- Sin JS, todo se ve en la misma página con anclas.
