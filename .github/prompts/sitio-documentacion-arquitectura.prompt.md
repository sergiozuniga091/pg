---
description: "Genera/actualiza un sitio web estático local (HTML/CSS/JS plano, sin build tools) que presenta la arquitectura de solución CCS con un estilo visual corporativo inspirado en pragma.co/es-co/capacidades/cloud."
agent: agent
tools: [read, edit, search]
argument-hint: "Opcional: carpeta de salida (default arquitectura-ccs/sitio) o sección a priorizar"
---

Genera (o actualiza si ya existe) un sitio web estático **local** que documenta la
arquitectura de solución de CCS, usando como contenido fuente los documentos de
[arquitectura-ccs](../../arquitectura-ccs/README.md).

## Restricciones duras

- **Sin backend, sin build tools, sin npm/node.** Solo HTML + CSS + JS vanilla que se
  abre directamente con doble clic en el navegador (`file://`). No generadores de
  sitios estáticos, no bundlers.
- Para los diagramas C4 (Mermaid), **no intentes renderizarlos a imagen con
  herramientas de línea de comandos** (ya se probó que `@mermaid-js/mermaid-cli` se
  cuelga instalando dependencias en esta máquina). En su lugar, incrusta Mermaid.js
  vía `<script>` desde un CDN (ej. `https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.esm.min.mjs`)
  y renderiza el diagrama en el cliente (el navegador), copiando el bloque ```mermaid```
  tal cual desde el `.md` fuente.
- Carpeta de salida por defecto: `arquitectura-ccs/sitio/` (crear `index.html`,
  `styles.css`, `script.js`, y subcarpetas si se divide en varias páginas).
- Antes de generar muchos archivos, **muestra primero un esquema/diagrama del plan de
  secciones y navegación** (puede ser una lista o un pequeño Mermaid) y espera
  confirmación si el usuario no lo ha aprobado aún en esta conversación.

## Estilo visual (inspirado en la página de Pragma)

Referencia: https://www.pragma.co/es-co/capacidades/cloud

Replicar el *patrón* de la página, no copiar textos/imágenes de Pragma literalmente:

- **Header fijo** con logo/título a la izquierda y navegación por anclas a la derecha
  (ej. Visión · Metodología · Arquitectura (C4) · Atributos de calidad · ADRs · Roadmap).
- **Hero** de ancho completo: título grande en negrita + bajada de una línea + botón
  CTA tipo píldora (ej. "Ver diagramas C4" con scroll a la sección).
- Secciones en **grid de tarjetas** (3 columnas en desktop, 1 en mobile): cada tarjeta
  con icono/emoji, título corto en negrita y 1-2 líneas de descripción — úsalo para
  "Metodología" (TOGAF, arc42, C4, ATAM-lite, ADRs) y para "Atributos de calidad".
  Alterna el color de fondo entre secciones consecutivas (blanco / gris muy claro).
- Tipografía sans-serif, títulos en negrita grande, texto de cuerpo gris oscuro sobre
  fondo claro. Paleta sugerida (ajustable si el usuario da la paleta real de marca
  Pragma): azul marino oscuro para header/footer y acentos, blanco/gris muy claro para
  el contenido, un color de acento (naranja o verde) solo para botones/CTA y estados
  activos del nav.
- **Footer** simple con el estado del documento (fecha de entrega, versión) y enlace al
  enunciado original.
- Responsive con CSS puro (flexbox/grid, sin frameworks).

## Contenido a volcar (una sección por documento fuente)

| Sección del sitio | Fuente |
|---|---|
| Visión y arquitectura de negocio | [01-vision-negocio.md](../../arquitectura-ccs/01-vision-negocio.md) |
| Metodología (tabla de marcos) | [README.md](../../arquitectura-ccs/README.md) |
| C4 — Contexto (L1) | [c4-l1-contexto.md](../../arquitectura-ccs/diagramas/c4-l1-contexto.md) |
| C4 — Contenedores (L2) | [c4-l2-contenedores.md](../../arquitectura-ccs/diagramas/c4-l2-contenedores.md) |
| Atributos de calidad | [atributos-calidad.md](../../arquitectura-ccs/anexos/atributos-calidad.md) |
| Supuestos y sizing | [supuestos-y-sizing.md](../../arquitectura-ccs/anexos/supuestos-y-sizing.md) |
| ADRs | [adr/README.md](../../arquitectura-ccs/adr/README.md) |
| Estado del proyecto / roadmap | tabla "Índice y estado" de [README.md](../../arquitectura-ccs/README.md) |

Para cada sección: convierte el Markdown fuente a HTML semántico (títulos, listas,
tablas), conservando bloques ```mermaid``` intactos para que el script de Mermaid los
renderice. No inventes contenido que no esté en los `.md`; si una sección fuente está
"Pendiente" (ver tabla de estado), muestra un aviso visible en el sitio ("Sección en
construcción") en lugar de redactar contenido nuevo.

## Pasos

1. Lee todos los documentos fuente listados arriba.
2. Propón y muestra el mapa de secciones/navegación (lista o Mermaid) para aprobación.
3. Crea `arquitectura-ccs/sitio/index.html`, `styles.css`, `script.js` con el layout y
   estilo descritos.
4. Incrusta el contenido de cada sección, con anclas (`id`) que coincidan con el nav.
5. Indica cómo abrir el sitio localmente (doble clic en `index.html`, o
   `Start-Process index.html` en PowerShell) — no se requiere servidor.
