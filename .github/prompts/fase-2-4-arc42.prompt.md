---
description: "F2–F4 – Compila el documento técnico arc42 (02-arc42.md) de la arquitectura CCS."
agent: arquitecto-soluciones-azure
tools: [read, edit, search, web, azure-mcp/*]
argument-hint: "Opcional: secciones arc42 a priorizar o actualizar (ej. 5,8,10)."
---

# F2–F4 – Documento arc42

Genera (o actualiza) `arquitectura-ccs/02-arc42.md`: un único documento técnico que consolida
visión, diagramas, decisiones y atributos de calidad siguiendo la plantilla **arc42**.

## Entradas

- [01-vision-negocio.md](../../arquitectura-ccs/01-vision-negocio.md)
- [supuestos-y-sizing.md](../../arquitectura-ccs/anexos/supuestos-y-sizing.md)
- [atributos-calidad.md](../../arquitectura-ccs/anexos/atributos-calidad.md)
- [c4-l1-contexto.md](../../arquitectura-ccs/diagramas/c4-l1-contexto.md), [c4-l2-contenedores.md](../../arquitectura-ccs/diagramas/c4-l2-contenedores.md)
- [adr/](../../arquitectura-ccs/adr/README.md) (ADRs ya redactados o, si faltan, el índice)
- Diagramas de secuencia/despliegue de F4 si existen en `arquitectura-ccs/diagramas/`

## Estructura (12 secciones arc42)

1. Introducción y objetivos (requerimientos clave, objetivos de calidad top-5, stakeholders)
2. Restricciones (C-xx técnicas, organizativas, regulatorias)
3. Contexto y alcance (negocio y técnico; incrusta C4 L1)
4. Estrategia de solución (decisiones clave resumidas con enlace a cada ADR)
5. Vista de bloques de construcción (C4 L2 y descomposición por bounded context)
6. Vista de tiempo de ejecución (flujos críticos; enlaza/incrusta los diagramas de secuencia)
7. Vista de despliegue (topología Azure: regiones, zonas, DR; enlaza/incrusta el diagrama)
8. Conceptos transversales (seguridad e identidad, multi-tenencia, observabilidad, datos personales Ley 1581, resiliencia, manejo de errores)
9. Decisiones de arquitectura (tabla ADR-0xx · decisión · estado · QA que cubre)
10. Requisitos de calidad (árbol de utilidad, escenarios QA-01..QA-14 con métrica objetivo)
11. Riesgos y deuda técnica (con probabilidad/impacto y mitigación)
12. Glosario

## Reglas

- **Compila, no reescribas:** reutiliza el contenido de las fuentes con enlaces relativos; añade solo lo necesario para dar cohesión. Los diagramas Mermaid se copian tal cual y deben seguir siendo válidos.
- Si una sección depende de un artefacto aún no producido (p. ej. secuencia/despliegue), incluye un aviso `> Pendiente: <artefacto> (fase Fx)` en lugar de inventar contenido.
- Cada decisión y cada cifra debe trazarse a R-xx / QA-xx / S-xx / ADR-0xx.
- Detecta y lista en una sección final "Inconsistencias abiertas" cualquier contradicción entre fuentes.
- Tono profesional, párrafos breves, tablas para comparar. Longitud objetivo: legible en ~20–25 minutos.

## Al terminar

Actualiza la fila de arc42 en la tabla de estado de [README.md](../../arquitectura-ccs/README.md) y reporta supuestos, `[Validar]` e inconsistencias.
