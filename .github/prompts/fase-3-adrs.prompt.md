---
description: "F3 – Redacta los 13 ADR individuales (ADR-0xx-*.md) a partir del índice de decisiones de CCS."
agent: arquitecto-soluciones-azure
tools: [read, edit, search, web, azure-mcp/*]
argument-hint: "Opcional: número(s) de ADR a redactar (ej. 003 o 003,008). Vacío = los 13."
---

# F3 – Architecture Decision Records

Redacta los ADRs individuales de CCS en `arquitectura-ccs/adr/`, uno por archivo, con el
nombre `ADR-0xx-<slug-en-kebab-case>.md` (usa los números y títulos del índice).

## Entradas (léelas primero)

- [adr/README.md](../../arquitectura-ccs/adr/README.md): índice, opciones y decisión recomendada.
- [atributos-calidad.md](../../arquitectura-ccs/anexos/atributos-calidad.md): criterios (QA-xx).
- [supuestos-y-sizing.md](../../arquitectura-ccs/anexos/supuestos-y-sizing.md): R-xx, S-xx, C-xx y cifras.
- [c4-l2-contenedores.md](../../arquitectura-ccs/diagramas/c4-l2-contenedores.md): componentes afectados.
- [01-vision-negocio.md](../../arquitectura-ccs/01-vision-negocio.md): principios P1–P10.

## Alcance

Si el usuario indica ADRs concretos (`${input:adrs}`), redacta solo esos; si no, los 13.

## Plantilla obligatoria de cada ADR

```markdown
# ADR-0xx: <título>

- **Estado:** Propuesto
- **Fecha:** <AAAA-MM-DD>
- **Decisores:** Arquitectura de soluciones (Pragma)
- **Requerimientos / QA relacionados:** R-xx, QA-xx
- **Supuestos / restricciones:** S-xx, C-xx

## Contexto
Problema, fuerzas en juego y cifras relevantes (con referencia a S-xx).

## Opciones consideradas
Mínimo 3 (incluye "comprar" cuando aplique). Cada una con descripción breve y servicios Azure concretos.

## Criterios de decisión
Tabla opciones × criterios (atributos de calidad QA-xx, costo, riesgo, time-to-market), con puntaje o ●/◐/○ y una línea de justificación.

## Decisión
Opción elegida, en una frase, y cómo se implementa (SKU/tier, configuración clave, topología).

## Consecuencias
**Positivas:** … **Negativas / deuda aceptada:** … **Riesgos y mitigaciones:** … **Ruta de evolución:** …

## Validación
Cómo se comprobará (prueba de carga, PoC, métrica/umbral ligado a un QA-xx).

## Referencias
Enlaces a documentación oficial de Azure y a artefactos del repo.
```

## Reglas

- Estado **"Propuesto"** en todos (pasan a "Aceptado" solo tras la aprobación del checkpoint C4 L1/L2).
- Los ADRs deben ser consistentes entre sí (p. ej. ADR-003 mensajería ↔ ADR-004 streaming ↔ ADR-012 DR). Incluye una sección o línea "Relacionados" cuando haya dependencias.
- Verifica límites/SKUs/SLA de Azure críticos (IoT Hub S3, Service Bus Premium, Event Hubs, Container Apps, ADX) con la documentación oficial; cita la fuente o marca `[Validar]`.
- Cifras solo las de los anexos; si necesitas otra, regístrala como supuesto nuevo.
- Extensión orientativa: 1–2 páginas por ADR. Sin relleno.

## Al terminar

1. Actualiza el índice [adr/README.md](../../arquitectura-ccs/adr/README.md) con enlaces a cada archivo creado (estado sigue "Propuesto").
2. Actualiza la fila de ADRs en la tabla de estado de [README.md](../../arquitectura-ccs/README.md).
3. Reporta supuestos nuevos, `[Validar]` e inconsistencias detectadas.
