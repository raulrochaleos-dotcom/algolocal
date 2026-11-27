# Referencia — Revisión de diseño con ui-ux-pro-max (2026-11-27)

- **Skill:** https://github.com/nextlevelbuilder/ui-ux-pro-max-skill (v2.15.0, MIT). Está instalada a nivel proyecto en `.claude/settings.json`.
- **Consulta:** `search.py "video production agency portfolio minimal" --design-system --variance 2 --motion 3 --density 2`.

## Qué recomendó y qué se hizo

| Recomendación de la skill | Decisión | Motivo |
|---|---|---|
| Estilo **Minimalism & Swiss Style** | ✅ Coincide con el sitio | Ya es la dirección aprobada |
| Paleta rosa/cian y fuentes Archivo/Space Grotesk | ❌ Descartado | La marca manda: 4 colores oficiales y Poppins (AGENTS.md §2) |
| Hover sutil de 150 a 300 ms | ✅ Aplicado | Transición de color de 200 ms en los links (`--dur-hover`) |
| Aparición sutil al hacer scroll (300 a 400 ms, desplazamiento pequeño) | ✅ Aplicado | `.reveal` con IntersectionObserver, sin GSAP ni otras librerías; 400 ms y 12 px |
| Respetar `prefers-reduced-motion` | ✅ Aplicado | Si el usuario pide menos movimiento, todo aparece de inmediato |
| Área táctil mínima (en web, WCAG: 24 px) | ✅ Aplicado | Los links de contacto miden 32 px de alto (`--target-min`) |
| Reservar espacio para contenido embebido (evitar CLS) | ✅ Aplicado | `.reel` con `min-height: 640px` mientras carga Instagram |
| Cursor de mano en todo lo que se puede clicar | ✅ Aplicado | `cursor: pointer` en los links |
| Probar en 375, 768, 1024 y 1440 px | ✅ Verificado | Sin scroll horizontal; todas las secciones aparecen |
| Contraste mínimo de 4.5:1 | ✅ Ya cumplía | `#6B6B6B` sobre blanco da 5.3:1 |

## Propuestas que chocan con la identidad (requieren el sí de Raúl)

1. **Texto base de 16 px en celular.** La skill marca como problema grave el texto principal pequeño en móvil. Hoy el texto es de 14 px y las etiquetas de 11 px. Propuesta: subir solo en celular, el texto a 16 px y las etiquetas a 12 px.
2. **Escala tipográfica consistente.** La skill sugiere 12 · 14 · 16 · 18 · 24 · 32. Hoy hay 11 px y 35 px fuera de esa escala. Propuesta: etiquetas a 12 px. ALGOLOCAL se queda en 35 px como excepción de marca.
3. **"Portafolio escondido".** La skill advierte contra el minimalismo corporativo que esconde el trabajo. Hoy el primer video aparece después de unos 1,500 px de scroll (portada a pantalla completa más el bloque del logotipo). Propuesta: reducir la altura del bloque del logotipo o agregar una señal sutil de scroll.
