---
description: "F6 – Genera la matriz de trazabilidad R-xx → QA-xx → ADR → componente y el banco de preguntas de defensa."
agent: arquitecto-soluciones-azure
tools: [read, edit, search, web, azure-mcp/*]
argument-hint: "Opcional: 'matriz' o 'preguntas' para generar solo una pieza."
---

# F6 – Trazabilidad y preguntas de defensa

Entregables en `arquitectura-ccs/`.

## Entradas

- [Assessment-Evaluación-arquitectura-soluciones.md](../../Assessment-Evaluación-arquitectura-soluciones.md) y [supuestos-y-sizing.md](../../arquitectura-ccs/anexos/supuestos-y-sizing.md): R-xx, S-xx, C-xx.
- [atributos-calidad.md](../../arquitectura-ccs/anexos/atributos-calidad.md): QA-01..QA-14.
- [adr/](../../arquitectura-ccs/adr/README.md): ADR-0xx.
- [c4-l2-contenedores.md](../../arquitectura-ccs/diagramas/c4-l2-contenedores.md) y [02-arc42.md](../../arquitectura-ccs/02-arc42.md) (si existe): componentes.

## Entregable A – `06-matriz-trazabilidad.md`

1. **Matriz principal** (una fila por R-xx):

   | R-xx | Requerimiento | QA-xx | ADR-0xx | Componente(s) C4 L2 | Evidencia/sección | Cobertura |

   Cobertura: ✅ cubierto · ⚠️ parcial (explica) · ❌ brecha.
2. **Matrices inversas:** QA → ADR/componentes, y ADR → R/QA (para detectar ADRs sin requerimiento y requerimientos sin ADR).
3. **Brechas y acciones:** lista de huecos con propuesta (nuevo ADR, ajuste de componente, supuesto a validar).
4. **Resumen de cobertura:** conteos (R totales, cubiertos, parciales, brechas).

Los IDs y nombres deben existir realmente en las fuentes; verifica cada referencia. No inventes IDs.

## Entregable B – `07-preguntas-defensa.md`

Banco de **30–40 preguntas** que un jurado haría, agrupadas por tema (negocio, arquitectura,
disponibilidad/DR, seguridad y datos personales, costo, datos/analítica, operación, evolución,
riesgos). Para cada una:

- **Pregunta** (incluye al menos 8 "difíciles" o hostiles, p. ej. "¿por qué no AKS?", "¿qué pasa si falla la región primaria durante un pánico?", "¿cómo garantizan 3 s p99?").
- **Respuesta modelo** (30–60 s hablados, conclusión primero).
- **Evidencia:** R-xx / QA-xx / ADR-0xx / diapositiva.
- **Trampa o seguimiento probable** y cómo responderlo.
- Si la respuesta depende de algo `[Validar]`, dilo y propone cómo admitirlo con honestidad.

Cierra con una sección "Debilidades conocidas de la propuesta" para responderlas con franqueza.

## Reglas

- Coherencia total con ADRs, arc42 y anexos; reporta inconsistencias encontradas al cruzar.
- Tono profesional y conciso.

## Al terminar

Actualiza la fila F6 de la tabla de estado de [README.md](../../arquitectura-ccs/README.md) y reporta brechas críticas encontradas.
