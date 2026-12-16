---
description: "F4 – Genera los diagramas de secuencia de flujos críticos y el diagrama de despliegue en Azure (regiones, zonas de disponibilidad y DR)."
agent: arquitecto-soluciones-azure
tools: [read, edit, search, web, azure-mcp/*]
argument-hint: "Opcional: 'secuencia', 'despliegue' o un flujo concreto (ej. botón de pánico)."
---

# F4 – Diagramas de secuencia y de despliegue

Produce los diagramas en `arquitectura-ccs/diagramas/` en Mermaid, con una breve narrativa
por diagrama.

## Entradas

- [c4-l2-contenedores.md](../../arquitectura-ccs/diagramas/c4-l2-contenedores.md): participantes y nombres de componentes (úsalos tal cual).
- [adr/README.md](../../arquitectura-ccs/adr/README.md): decisiones (IoT Hub, Service Bus Premium, Durable Functions, Container Apps, ADX, DR warm…).
- [atributos-calidad.md](../../arquitectura-ccs/anexos/atributos-calidad.md) y [supuestos-y-sizing.md](../../arquitectura-ccs/anexos/supuestos-y-sizing.md): objetivos y cifras.

## Entregable A – Secuencia: `diagramas/secuencia-flujos-criticos.md`

Un `sequenceDiagram` por flujo, cada uno con: objetivo, QA/R que cubre, el diagrama, y
notas de latencia/fallo.

1. **Botón de pánico → playbook** (QA-01: p99 ≤ 3 s): dispositivo → IoT Hub → carril prioritario → Durable Functions → notificación (push/SMS fallback) → central de monitoreo. Incluye camino alterno de falla (reintentos, DLQ, fallback SMS).
2. **Ingesta de telemetría y alerta de geocerca** (flujo de alto volumen, 5.000 msg/s pico).
3. **Contratación y activación de suscripción** (pasarela de pago, facturación DIAN, alta de tenant/identidad).
4. **Solicitud de video bajo demanda / clip por evento** (híbrido edge + nube).
5. **Failover regional** (detección, promoción de la región secundaria, redirección con Front Door/Traffic Manager; RTO 15 min, RPO ≤ 1 min).

Reglas: máx. ~8 participantes por diagrama; marca con `alt/opt/par` los caminos de error; anota los tiempos presupuestados por salto cuando el QA lo exija y suma el total contra el objetivo.

## Entregable B – Despliegue: `diagramas/despliegue-azure.md`

`flowchart` con subgraphs anidados (suscripción/landing zone → región → zona de disponibilidad → servicio):

- Región primaria y secundaria (elige pares de regiones Azure válidos y justifica; verifica disponibilidad de los servicios, p. ej. IoT Hub S3, Service Bus Premium, ADX; `[Validar]` si no puedes confirmarlo).
- Zonas de disponibilidad por servicio crítico (zone-redundant donde aplique).
- Entrada global (Front Door/WAF), red (VNet, Private Endpoints), identidad (Entra External ID), secretos (Key Vault), observabilidad (Monitor/App Insights/Log Analytics).
- Estrategia de DR activo-pasivo warm: qué se replica (geo-DR de Service Bus, réplica de datos, IaC para el resto) y qué se levanta en failover.
- Tabla complementaria: servicio · SKU/tier · redundancia (ZRS/GRS/AZ) · estrategia DR · ADR asociado.

Si el diagrama supera ~12 nodos, divide en "vista global" y "vista por región".

## Reglas generales

- Valida la sintaxis Mermaid; no uses características no soportadas por Mermaid 11.
- Coherencia: nombres idénticos a C4 L2. Si detectas que un componente falta o difiere, repórtalo.
- No inventes cifras: usa las de los anexos o marca `[Validar]`.

## Al terminar

Actualiza la tabla de estado de [README.md](../../arquitectura-ccs/README.md) (F4) y, si existe `02-arc42.md`, enlaza los diagramas en las secciones 6 y 7.
