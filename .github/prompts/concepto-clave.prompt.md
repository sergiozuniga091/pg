---
description: "Agrega uno o varios términos al glosario vivo de sitio/conceptos-clave.html."
agent: arquitecto-soluciones-azure
tools: [read, edit, search]
argument-hint: "Términos separados por coma, p. ej. 'idempotencia, backpressure, store and forward'"
---

# Conceptos clave — agregar términos al glosario

Recibes una lista de **términos separados por coma** en `${input}`. Por cada término, agrega una
entrada nueva en [conceptos-clave.html](../../sitio/conceptos-clave.html), dentro de `<div class="adr-list" id="glosario">`.

## Formato de cada entrada

Reutiliza el patrón `<details class="adr-item">` que ya usa [adrs.html](../../sitio/adrs.html), pero
con cuerpo simplificado (sin Opciones/Criterios/Consecuencias):

```html
<details class="adr-item" id="concepto-<slug>">
  <summary><span class="adr-num">Concepto</span><span class="adr-title"><Término></span></summary>
  <div class="adr-body">
    <p><strong>Definición:</strong> explicación clara y breve (2–4 líneas), en español, sin jerga innecesaria.</p>
    <p><strong>En el contexto de CCS:</strong> cómo aplica el concepto a este proyecto, citando R-xx, S-xx, QA-xx
    o ADR-0xx concretos cuando exista una relación real (no inventar referencias).</p>
  </div>
</details>
```

`<slug>` es el término en minúsculas, sin tildes ni espacios (usa guiones), p. ej. `store-and-forward`.

## Reglas

- Un término por `<details>`; si el término ya existe (mismo `id` o título), **actualiza** esa entrada
  en vez de duplicarla.
- Inserta las entradas en **orden alfabético** por título dentro del `<div id="glosario">`.
- La definición debe ser correcta y general (no específica de CCS); la sección "En el contexto de CCS"
  es la que ancla el término al proyecto. Si el término no tiene relación real con el proyecto, dilo
  explícitamente en esa sección en vez de forzar una conexión falsa.
- Si es la primera entrada que se agrega, elimina el `<p class="section-lead">Aún no hay términos definidos...</p>`.
- No toques el resto del sitio (nav, footer, otras páginas) salvo que un término requiera enlazar a un
  ADR o anexo ya existente.

## Al terminar

Confirma en el chat la lista de términos agregados/actualizados, con el `id` usado para cada uno.
