---
description: "F5 – Genera el roadmap de implementación, el guion de exposición de 50 minutos y la presentación Marp."
agent: arquitecto-soluciones-azure
tools: [read, edit, search, web, azure-mcp/*]
argument-hint: "Opcional: 'roadmap', 'guion' o 'marp' para generar solo una pieza."
---

# F5 – Roadmap, guion de 50 min y presentación Marp

Material de exposición del assessment. Todo en `arquitectura-ccs/presentacion/`.

## Entradas

Todo lo existente en `arquitectura-ccs/` (visión, anexos, C4, ADRs, arc42, diagramas F4) y el
enunciado [Assessment-Evaluación-arquitectura-soluciones.md](../../Assessment-Evaluación-arquitectura-soluciones.md)
(respeta el formato/tiempos que pida).

## Entregable A – `03-roadmap.md`

- Fases de implementación en 3 años (alineadas a la meta de 20.000 camiones): hitos, alcance, dependencias, criterios de salida.
- Priorización: MVP (capacidades core diferenciadoras: pánico/emergencia, telemetría) → capacidades digitales nuevas → commodity.
- Estrategia build vs buy por fase; evolución de plataforma (p. ej. Fabric RTI, AKS) y condiciones que la disparan.
- Riesgos principales, equipo/roles necesarios (orden de magnitud) y costo estimado por fase solo con cifras de los anexos o `[Validar]`; usa la herramienta Azure `pricing` si aplica y cita fuentes.
- Diagrama Mermaid `gantt` o `timeline`.

## Entregable B – `04-guion-50min.md`

Tabla minuto a minuto (total **50 min**, incluye ~10 min de preguntas):

| Min | Bloque | Mensaje clave | Diapositiva(s) | Notas del orador |

Bloques sugeridos: contexto y problema (5) · visión y capacidades (5) · arquitectura C4 (10) · decisiones clave/ADRs y trade-offs (10) · calidad y resiliencia/DR (7) · roadmap (3) · cierre (2) · Q&A. Cada bloque con 1 mensaje que el jurado debe recordar, transiciones y un "plan B" si falta tiempo.

## Entregable C – `05-presentacion.marp.md`

Deck **Marp** (`marp: true`, `theme: default`, paginación activa, `size: 16:9`):

- ~25–30 diapositivas; una idea por diapositiva; títulos que afirman conclusiones.
- Diagramas Mermaid simplificados o referenciados (si el render Mermaid no está disponible en Marp, indica la ruta a la imagen exportada y deja el diagrama fuente en un comentario).
- Notas del orador en comentarios HTML `<!-- ... -->` alineadas al guion.
- Apéndice con ADRs, matriz de trazabilidad y diapositivas de respaldo para preguntas.
- Estilo corporativo sobrio: azul marino + un color de acento.

## Reglas

- Coherencia total con arc42/ADRs/anexos: mismos nombres y cifras. Reporta inconsistencias.
- No inventes datos; usa `[Validar]`.
- Tono profesional, orientado a decisión y negocio, no solo técnico.

## Al terminar

Actualiza la fila F5 de la tabla de estado de [README.md](../../arquitectura-ccs/README.md) y reporta supuestos, `[Validar]` y siguiente fase (F6).
