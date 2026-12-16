---
marp: true
theme: default
paginate: true
size: 16:9
footer: "Pragma · Arquitectura de soluciones CCS"
style: |
  section {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 25px;
    color: #1f2430;
    background: #ffffff;
    padding: 44px 60px 56px 60px;
  }
  h1 { color: #0b1f3a; font-size: 1.32em; line-height: 1.2; border-bottom: 4px solid #ff3b5c; padding-bottom: 8px; margin-bottom: 18px; }
  h2 { color: #0b1f3a; font-size: 1.05em; }
  strong { color: #0b1f3a; }
  em { color: #5a6472; }
  a { color: #1b4f72; }
  footer { color: #8a94a6; font-size: 14px; }
  section::after { color: #8a94a6; font-size: 16px; }
  table { font-size: 0.66em; border-collapse: collapse; width: 100%; }
  th { background: #0b1f3a; color: #ffffff; padding: 6px 8px; }
  td { padding: 5px 8px; border-bottom: 1px solid #e2e6ec; }
  code { background: #eef3fb; color: #0b1f3a; padding: 1px 5px; border-radius: 4px; }
  section.lead { background: #0b1f3a; color: #ffffff; justify-content: center; }
  section.lead h1 { color: #ffffff; border-bottom: 4px solid #ff3b5c; font-size: 1.7em; }
  section.lead strong { color: #ff3b5c; }
  section.lead em, section.lead p { color: #cfd8e3; }
  section.lead footer, section.lead::after { color: #93a0b4; }
  section.divider { background: #0b1f3a; color: #ffffff; justify-content: center; }
  section.divider h1 { color: #ffffff; border: 0; font-size: 2em; }
  section.small table { font-size: 0.58em; }
  section.small { font-size: 22px; }
  .cols { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 22px; }
  .cols2 { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }
  .box { border: 1px solid #e2e6ec; border-top: 5px solid #ff3b5c; border-radius: 8px; padding: 10px 16px; background: #f8fafc; }
  .big { font-size: 2.1em; font-weight: 800; color: #ff3b5c; line-height: 1; }
  .note { font-size: 0.72em; color: #5a6472; }
  img { display: block; margin: 0 auto; }
  .tl { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px 18px; margin-top: 6px; }
  .tl .st { border-top: 4px solid #0b1f3a; padding-top: 6px; font-size: 0.7em; line-height: 1.25; }
  .tl .st.hi { border-top-color: #ff3b5c; }
  .tl .n { display: inline-block; width: 1.5em; height: 1.5em; line-height: 1.5em; text-align: center; border-radius: 50%; background: #ff3b5c; color: #ffffff; font-weight: 700; margin-right: 6px; }
  .tl b { color: #0b1f3a; }
  .tl .out { display: block; margin-top: 4px; color: #5a6472; }
---

<!-- _class: lead -->
<!-- _paginate: false -->
<!-- _footer: "" -->

# Plataforma CCS: emergencias en segundos, venta 100 % online y Plan Plus

**Evaluación de arquitectura de soluciones**
Arquitecto de soluciones · Pragma

*Audiencia: CEO y arquitecto de soluciones · Duración: 50 minutos*

<!--
Min 0-1. Saludo y marco. Mensaje a plantar desde el inicio: "Una emergencia nunca compite con nada".
Aclaro que es un ejercicio de evaluación: los ADRs están en estado Propuesto y nada está implementado.
-->

---

# En 40 minutos de exposición se decide qué se construye primero y por qué

| Min | Bloque | Lo que debe quedar |
|---|---|---|
| 0-4 | Contexto y problema | CCS tiene la señal y hoy solo alerta |
| 4-8 | Visión y capacidades | Tres frentes, un mismo núcleo |
| 8-18 | Arquitectura C4 | El carril de emergencia va separado |
| 18-28 | Decisiones y trade-offs | 14 ADRs; comprar lo commodity |
| 28-35 | Calidad y resiliencia | SLO por recorrido y DR warm standby |
| 35-38 | Roadmap | Emergencias primero, 3 años a 20.000 camiones |
| 38-40 | Cierre | Qué pedimos hoy |
| 40-50 | Preguntas | |

<!--
Min 1. Recorro la agenda en 20 segundos. Pido al jurado que interrumpa si algo no queda claro.
Plan B: si el tiempo aprieta, se omiten las diapositivas 14, 17 y 18 (ver guion).
-->

---

# Construimos la solución en ocho etapas, y cada una se valida contra la anterior

<div class="tl">
<div class="st"><span class="n">1</span><b>Brief y supuestos</b><span class="out">13 requerimientos (R-xx), restricciones (C-xx), supuestos (S-xx) y sizing</span></div>
<div class="st"><span class="n">2</span><b>Calidad</b><span class="out">Atributos QA-xx y árbol de utilidad (ATAM-lite): 14 escenarios priorizados</span></div>
<div class="st"><span class="n">3</span><b>Visión de negocio</b><span class="out">TOGAF fases A y B: drivers, capacidades, contextos de dominio y principios P1-P10</span></div>
<div class="st"><span class="n">4</span><b>Arquitectura C4</b><span class="out">Nivel 1 (contexto) y nivel 2 (contenedores): el checkpoint de aprobación</span></div>
<div class="st hi"><span class="n">5</span><b>Decisiones (ADR)</b><span class="out">14 ADRs con alternativas, trade-offs y consecuencias; todos Propuestos</span></div>
<div class="st"><span class="n">6</span><b>Vistas dinámicas</b><span class="out">arc42, 8 diagramas de secuencia con presupuesto de latencia y 3 planos de despliegue</span></div>
<div class="st"><span class="n">7</span><b>Entrega</b><span class="out">Roadmap en tres olas, guion de 50 minutos y esta presentación</span></div>
<div class="st hi"><span class="n">8</span><b>Trazabilidad</b><span class="out">Matriz R-xx → QA-xx → ADR → componente y banco de preguntas de defensa</span></div>
</div>

<br>

**Cómo trabajé:** cinco marcos complementarios (TOGAF, C4, arc42, ATAM-lite y ADRs), **sin inventar datos**: lo que el brief no dice es un supuesto declarado y lo que no pude verificar queda como `[Validar]`. En cada etapa corregí incoherencias entre cifras, componentes y decisiones.

<!--
Min 1-2. Metodología, antes del contenido. Mensaje: el diseño no salió de una sola pasada; cada etapa parte de la anterior y se contrasta con ella. Las etapas 5 y 8 (rosa) son las que más pesan para defender el diseño: las decisiones y la trazabilidad hacia el brief.
Tres ejemplos de la validación cruzada: se rehízo el dimensionamiento al separar señal de mensaje (S-01, S-03, S-15), se alineó el brief con requisitos y sitio (cinco errores de fondo corregidos) y se retiraron referencias a documentos intermedios.
Cuidado con el nombre: aquí «etapas» son las del ejercicio de diseño; las «fases F0-F5» del roadmap son las de implementación.
-->

---

# CCS ya recibe las señales de los camiones, pero hoy solo las usa para alertar

- **Qué existe:** sensores de localización, velocidad, carga y temperatura, **2 cámaras** y **botón de pánico** en cada camión
- **Qué hace la central:** consolida señales, analiza estados e informa a autoridades, socorro y propietario
- **Cómo vende:** de forma **presencial**, con revisión de identidad e ingresos y firma del Manager si son **más de 50 vehículos**
- **Qué piden los clientes:** estadísticas diarias, mensuales y anuales; alertas configurables; facturas y pagos; usuarios y roles

<br>

**Consecuencia:** el tiempo de respuesta depende de las personas, la venta depende de una oficina y el dato no genera ingresos recurrentes.

<!--
Min 2-3. Fuente: brief §2. Uso solo lo que dice el enunciado. Lo que no dice (tamaño de flota, hardware, frecuencia) lo declaro en la siguiente diapositiva como supuestos.
-->

---

# El reto tiene tres frentes y una cifra de carga que dimensiona el diseño

<div class="cols">
<div class="box">

**1 · Emergencias**
Ejecutar todas las acciones programadas del tipo de emergencia, **lo más rápido posible**

</div>
<div class="box">

**2 · Venta digital**
Solicitud online con identidad, ingresos y reglas; **Manager firma si > 50 vehículos**

</div>
<div class="box">

**3 · Plan Plus**
Estadísticas, alertas, facturas, pagos, usuarios y roles

</div>
</div>

<br>

**Carga:** hasta **5.000 señales/s durante 5 minutos**. Lo dimensionamos como 5.000 mensajes/s (S-15).

**Supuestos que declaramos:** flota de **20.000 camiones** a 3 años (S-01) · Azure por capacidad del equipo, no por requisito (C-01) · el hardware del gateway lo definimos en S-02.

<!--
Min 3-4. Dejo claro qué es del brief y qué es supuesto. El jurado de arquitectura valora que los supuestos estén visibles y se puedan cambiar sin rediseñar.
-->

---

# Pasamos de una central de alertas a una plataforma que atiende en segundos y vende online

| Dimensión | Hoy (AS-IS) | Objetivo (TO-BE) |
|---|---|---|
| Emergencias | La central analiza; el tiempo depende del operador | **Playbooks automáticos** por tipo, en paralelo; el operador supervisa |
| Capacidad | Sin garantía ante picos | 5.000 señales/s × 5 min, **diseño a 10.000 msg/s** |
| Venta | Presencial, firma del Manager | **Autoservicio online** con las mismas reglas automatizadas |
| Valor al cliente | Solo alertas | **Plan Plus**: estadísticas, alertas, finanzas, usuarios |
| Datos | Se usan para alertar | Activo: **13 meses** analíticos y **5 años** en data lake |

<!--
Min 4-5. Fuente: visión AS-IS → TO-BE. El mensaje para el CEO: el hardware ya está instalado; se reutiliza. Lo que cambia es cómo se usa la señal.
-->

---

# Cinco drivers de negocio, cada uno con un KPI que podemos medir

| Driver | KPI propuesto |
|---|---|
| D1 · Proteger vidas y carga | Señal → primeras notificaciones automáticas **≤ 10 s** (inicio del playbook p99 ≤ 3 s) |
| D2 · Crecer sin oficinas | % de contratos firmados online · tiempo de solicitud a contrato |
| D3 · Nuevos ingresos recurrentes | % de clientes en Plus · ARPU |
| D4 · Eficiencia operativa | Incidentes atendidos por operador y turno |
| D5 · Confianza y cumplimiento | 0 incidentes de privacidad · 100 % de facturas validadas por la DIAN |

*Los KPI son supuestos a acordar con CCS.*

<!--
Min 5-6. Esta es la diapositiva para el CEO: cada decisión técnica posterior vuelve a uno de estos cinco drivers.
-->

---

# Diez contextos de dominio; cinco son el núcleo diferenciador que construimos

<div class="cols2">
<div class="box">

**Núcleo (se construye)**
- Telemetría y estado de flota
- Detección de eventos
- **Central de emergencias**
- Evidencias y video
- Analítica de flota

</div>
<div class="box">

**Soporte (se compra o se integra)**
- Notificaciones y preferencias
- Ventas y originación
- Dispositivos e instalaciones
- Cuentas, usuarios y roles
- Suscripciones, facturación y pagos

</div>
</div>

<br>

Los contextos se integran con **eventos de dominio**; el pánico (`PanicButtonPressed`) tiene un carril prioritario propio.

<!--
Min 6-7. Mapa de capacidades de la visión. Justifica el principio P4: construir lo diferenciador, comprar lo commodity.
-->

---

# Diez principios guían el diseño; tres gobiernan las decisiones críticas

| Principio | Qué impone |
|---|---|
| **P1 · La emergencia primero** | Ninguna carga de trabajo puede degradar el camino de una emergencia |
| **P4 · Comprar lo commodity, construir lo diferenciador** | KYC, firma, pagos y facturación se compran; playbooks, detección y analítica se construyen |
| **P8 · Diseñar para fallar** | Zonas, DR regional, circuit breakers y store & forward |

*Otros: eventos (P2), PaaS primero (P3), API-first (P5), Zero Trust (P6), el dato es un producto (P7), observabilidad y FinOps (P9), escalabilidad elástica con holgura 2x (P10).*

<!--
Min 7-8. Transición hacia C4: "con estos principios, así queda la arquitectura".
-->

---

# Una plataforma, seis tipos de usuario y proveedores contratados para lo commodity

![h:500](img/deck-c4-l1-contexto.svg)

<!--
Min 8-10. C4 nivel 1. El gateway del camión (TCU) es la frontera entre vehículo y nube. Pánico entra por el TCU; los usuarios usan app, portal y consola; KYC, riesgo, firma, pagos, DIAN y SMS son proveedores.
Fuente: c4.html, L1 simplificado para la presentación.
-->

---

# El carril de emergencia está separado de la telemetría y corre en zonas distintas

![h:520](img/deck-c4-l2-emergencias.svg)

<!--
Min 10-13. C4 nivel 2 simplificado. Línea gruesa = camino crítico del pánico. Mensaje: la Intake API recibe el pánico directo por mTLS, sin pasar por IoT Hub; la cola Service Bus Premium es solo de emergencias; el despachador y el orquestador corren con al menos 2 réplicas en zonas distintas.
Diagrama completo en C4 L2 (sitio/c4.html). Fuente del diagrama: diagramas/deck-c4-l2-emergencias.puml.
-->

---

# El pánico viaja por tres canales y ninguno depende de IoT Hub como único camino

| Canal | Ruta | Cuándo actúa |
|---|---|---|
| **Primario** | HTTPS mTLS directo a la Emergency Intake API | Siempre; el TCU persiste el evento hasta recibir el ACK |
| **Secundario** | IoT Hub con ruta `priority=critical` hacia Service Bus | En paralelo, como segundo camino |
| **Respaldo** | SMS por agregador, con webhook firmado a la Intake API | Si no hay ACK en ≈ 5 s |

- Entrega **at-least-once** con deduplicación por `eventId`
- IoT Hub no garantiza latencia máxima y aplica *traffic shaping* sobre el umbral (RS-02)
- Sin cobertura alguna, el evento se entrega al recuperar señal y se marca como tardío

<!--
Min 13-15. ADR-003, QA-05. Pregunta probable: "¿por qué no solo IoT Hub?". Respuesta: IoT Hub no ofrece latencia máxima y encola sobre el umbral; la emergencia no puede esperar en esa cola.
-->

---

# El camino normal inicia el playbook en ≈ 1,5 s frente al objetivo de 3 s

![h:500](img/secuencia-f1a-panico-normal.svg)

<!--
Min 15-17. Flujo 1A. El reloj de QA-01 arranca cuando la Intake API acepta el evento. El presupuesto de ≈ 1,5 s es de diseño, no una medición: se valida en la prueba de carga de F1.
-->

---

# Sin ACK, el respaldo por IoT Hub y SMS evita perder el pánico sin duplicar el incidente

![h:500](img/secuencia-f1b-panico-degradado.svg)

<!--
Min 17-18. Flujo 1B (diapositiva opcional si falta tiempo, ver plan B). Mostrar que el mismo eventId llega por varios canales y el Incident Service deduplica.
-->

---

# Dimensionamos la ingesta a 10.000 msg/s, el doble del pico que pide el brief

| Concepto | Cálculo | Resultado |
|---|---|---|
| Promedio | 20.000 camiones × 1 msg / 10 s | ≈ **2.000 msg/s** |
| Pico del brief | 5.000 señales/s como 5.000 mensajes | **5.000 msg/s** × 5 min |
| Pico de diseño | 5.000 × 2 de holgura | **10.000 msg/s** |

- **IoT Hub S3 × 2 unidades** = 12.000 envíos/s (con S2 harían falta ~84 unidades)
- **Event Hubs** con 32 particiones por `vehicleId`: ≈ 312 eventos/s por partición, con orden por camión
- Reconexión masiva: jitter y backoff en el firmware (RS-01)

<!--
Min 18-20. Fuente: sizing.html. Cifras de IoT Hub verificadas contra la documentación de Microsoft en dic-2026 según el anexo; las marcadas [Validar] se confirman en la prueba de carga (RS-04).
-->

---

# Tres niveles de datos evitan un almacén único caro y lento

| Nivel | Servicio | Qué guarda | Por qué |
|---|---|---|---|
| **Caliente** | Azure Managed Redis | Último estado de 20.000 camiones | Lectura en tiempo real |
| **Tibio** | Azure Data Explorer | 13 meses de telemetría, vistas diarias, mensuales y anuales | Consultas analíticas |
| **Frío** | ADLS Gen2 vía Event Hubs Capture | 5 años | Costo bajo |
| **Plan Plus** | Azure SQL | Agregados por cliente | Absorbe ~1.500 usuarios concurrentes con p95 ≤ 3 s |

*Los dashboards no consultan ADX directamente: ADX limita las consultas concurrentes por clúster.*

<!--
Min 20-21,5. ADR-007, QA-10. Trade-off aceptado: más complejidad a cambio de costo y latencia adecuados a cada patrón de acceso.
-->

---

# «Graba todo» no significa «transmite todo»: el video se queda a bordo y suben clips

<div class="cols">
<div class="box">

<span class="big">≈ 40 Gbps</span>
Streaming continuo de 20.000 camiones con 2 cámaras. Inviable por red celular.

</div>
<div class="box">

<span class="big">648 GB</span>
Al mes por camión si se transmitiera en continuo.

</div>
<div class="box">

<span class="big">≈ 15 MB</span>
Clip por evento: 30 s antes y 30 s después, 2 cámaras.

</div>
</div>

<br>

- **DVR a bordo** en bucle; al abrirse un incidente se sube el clip a Blob inmutable con **hash SHA-256** para la cadena de custodia
- **Video en vivo** solo durante incidentes activos, por WebRTC con servidor TURN
- Acceso auditado y conforme a la Ley 1581 de 2012 (QA-07)

<!--
Min 21,5-22,5. ADR-008. Si falta tiempo, esta diapositiva se resume en una frase (plan B).
-->

---

# La venta y el Plan Plus reutilizan la misma plataforma y compran lo que no diferencia

<div class="cols2">
<div class="box">

**Contratación digital (QA-09: ≤ 15 min)**
1. Cotizar N vehículos y plan
2. KYC y biometría
3. Ingresos y riesgo
4. Reglas de negocio parametrizables
5. **> 50 vehículos: aprobación y firma del Manager**
6. Firma electrónica, pago inicial, instalación

</div>
<div class="box">

**Plan Plus**
- Estadísticas diarias, mensuales y anuales
- Alertas por tipo, correo y dispositivo
- Facturas y pagos mensuales
- Tres roles: administración, visualización, compra y aprobación
- Aislamiento entre clientes (QA-14)

</div>
</div>

<!--
Min 22,5-24. Flujos 3A y 3B. El mismo patrón Durable de las emergencias orquesta la aprobación de contratos de más de 50 vehículos (ADR-005, ADR-014).
-->

---

# Son 14 decisiones de arquitectura y todas siguen como Propuestas

<div class="small">

| ADR | Decisión | ADR | Decisión |
|---|---|---|---|
| 001 | Azure como plataforma | 008 | Video híbrido: edge, clip y vivo bajo demanda |
| 002 | IoT Hub S3 + DPS | 009 | Entra External ID + RBAC por tenant |
| 003 | Intake API dedicada + Service Bus Premium | 010 | PWA primero, app multiplataforma después |
| 004 | Stream Analytics + contenedores | 011 | Comprar DIAN y pasarela; construir suscripción |
| 005 | Durable sobre Container Apps + Durable Task Scheduler | 012 | DR activo-pasivo, warm standby |
| 006 | Azure Container Apps | 013 | Dashboards propios + Power BI Embedded |
| 007 | Redis + ADX + ADLS (+ Azure SQL) | 014 | Comprar KYC, riesgo y firma; construir reglas y aprobación |

</div>

<!--
Min 24-25,5. Sirve de mapa. Paso a Aceptado solo cuando se apruebe el checkpoint C4 L1/L2. Detalle por ADR en la página adrs.html.
-->

---

# Durable en Container Apps da playbooks como datos; AKS queda como evolución

| Opción | A favor | En contra |
|---|---|---|
| **Durable + Container Apps** (recomendada) | Un solo hosting; playbooks versionados como datos (QA-11); entrega por *push* | DR nativo del Durable Task Scheduler en preview |
| Durable con Azure Storage | Más simple | *Polling* de hasta 30 s: incompatible con QA-01 |
| AKS | Control de red y de escala | Más operación; no se justifica en el diseño inicial |

- Mínimo **2 réplicas en zonas distintas**, sin *cold start*
- Se mitiga el riesgo de DR con un scheduler propio en la región secundaria y reinicio desde el Incident Service

<!--
Min 25,5-27. ADR-005 y ADR-006. Pregunta probable: "¿por qué no AKS?". Respuesta: Container Apps cubre KEDA y la escala necesaria; AKS se adopta si la escala o el control de red lo exigen.
-->

---

# Comprar lo commodity y construir lo diferenciador acelera la salida y limita el riesgo

| Capacidad | Decisión | Qué se construye |
|---|---|---|
| Identidad y biometría (KYC), riesgo, firma electrónica | **Comprar** (ADR-014) | Reglas parametrizables y aprobación |
| Facturación DIAN y pasarela de pagos | **Comprar** (ADR-011) | Suscripción y ciclo de cobro |
| Analítica del Plan Plus | **Mixto** (ADR-013) | Dashboards propios; Power BI Embedded para reportes |
| Playbooks, detección, evidencias | **Construir** | Todo el núcleo de emergencias |

**Costo:** los proveedores se pagan por transacción y no están incluidos en el estimado de nube. **Riesgo:** dependencia mitigada con adaptadores desacoplados.

<!--
Min 27-28. Principio P4. Este es el mensaje de negocio de las decisiones: foco del equipo en lo que diferencia a CCS.
-->

---

# El árbol de utilidad prioriza 14 escenarios; cuatro dominan el diseño

![h:480](img/calidad-01-arbol-utilidad.svg)

<!--
Min 28-29,5. ATAM-lite. Los cuatro de máxima importancia y dificultad: QA-01 (3 s), QA-02 (5.000 msg/s), QA-03 (disponibilidad y DR) y QA-05 (cero pánicos perdidos).
-->

---

# Dos regiones con warm standby: East US 2 es la primaria y Central US la secundaria

![h:480](img/despliegue-d1-vista-global.svg)

<!--
Min 29,5-31. Vista de despliegue D1. Carril de emergencia con RPO 0; el resto se restaura por backups e IaC. Disponibilidad comercial de los servicios en ambas regiones verificada el 15-dic-2026 contra el catálogo de precios; cuota y acceso en la suscripción de CCS siguen como [Validar].
-->

---

# El objetivo de disponibilidad es por recorrido, no un número global

| Recorrido | Objetivo |
|---|---|
| **Emergencias** | 99,95 %, RTO 5-15 min `[Validar en simulacro]`, **RPO 0** para pánicos en cola e incidentes |
| Venta y Plan Plus | RTO 4 h, RPO 15 min `[Validar]` |
| Telemetría | Se acepta perder minutos |

- Cadena crítica en **una** región: Container Apps 99,95 % × Service Bus 99,95 % × Cosmos DB 99,99 % ≈ **99,89 %**
- Los **99,95 %** se alcanzan con la segunda región y los canales redundantes (ADR-012) `[Validar SLA vigentes]`
- Riesgo abierto: el geo-restore de Azure SQL no garantiza RPO de 15 min; hace falta failover group `[Validar]`

<!--
Min 31-33. QA-03 y ADR-012. Sinceridad ante el jurado: el 99,89 % de una región es una cuenta de SLA publicados, no una medición. Detalle del failover en el apéndice (flujo 5).
-->

---

# Seguridad y privacidad van en el diseño, no se agregan al final

<div class="cols2">
<div class="box">

**Identidad y acceso**
- Dispositivos: solo con **identidad X.509 válida** (QA-06)
- Pánico por **mTLS** a la Intake API
- Clientes: **Entra External ID** y RBAC por tenant (QA-14)

</div>
<div class="box">

**Datos personales**
- **Ley 1581 de 2012**: el video de cabina y la ubicación son datos personales
- Acceso a video **auditado**, con cadena de custodia (QA-07)
- Transferencia de datos a EE. UU.: trámite ante la SIC `[Validar]`

</div>
</div>

<!--
Min 33-34. Zero Trust y privacidad por diseño (P6). Si preguntan por residencia de datos: S-12 y la alternativa de una región distinta si el trámite no procede.
-->

---

# A escala plena la nube cuesta ≈ 1-1,5 USD por camión al mes

<div class="small">

| Componente | USD/mes (lista, aprox.) |
|---|---|
| Azure Data Explorer | 4.000-7.000 |
| IoT Hub (2 unidades S3) + DPS | ≈ 5.000 |
| Container Apps + Durable Task Scheduler | 2.500-4.500 |
| Event Hubs + Capture | 1.000-1.500 |
| Service Bus Premium | ≈ 1.400 |
| Cosmos DB · Azure SQL · Redis · ADLS | 800-1.500 · 800-1.500 · 300-600 · 600-1.200 |
| Borde y seguridad · Observabilidad · Stream Analytics | 1.000-1.500 · 1.000-3.000 · 500-1.000 |
| **Total (20.000 camiones, 2 regiones)** | **≈ 19.000-30.000** |

</div>

*Precios de lista en pago por uso, sin reservas. No incluye datos celulares, hardware, SMS, proveedores por transacción ni equipo. `[Validar]` con Azure Pricing Calculator.*

<!--
Min 34-35. Mensaje: viabilidad económica, no cotización. Las reservas de 1 a 3 años reducen el costo fijo pero solo después de la prueba de carga (RS-04).
-->

---

# El roadmap lleva a CCS a 20.000 camiones en tres años, con emergencias primero

![h:380](img/deck-roadmap-gantt.svg)

**Ola 1** núcleo diferenciador (F0-F2) · **Ola 2** capacidades digitales (F3-F4) · **Ola 3** escala y optimización (F5)

<!--
Min 35-36,5. Fechas ilustrativas con arranque en enero de 2027 (S-18). Versión interactiva y detalle en roadmap.html.
-->

---

# Cada fase termina con criterios medibles ligados a un atributo de calidad

<div class="small">

| Fase | Salida |
|---|---|
| **F0** Fundamentos | IaC en 2 regiones · simulador de 10.000 msg/s · `[Validar]` bloqueantes cerrados |
| **F1** Pánico y telemetría | QA-01 p99 ≤ 3 s · QA-05 cero pánicos perdidos · QA-02 5.000 msg/s × 5 min · piloto en modo sombra |
| **F2** Detección, evidencias y DR | QA-04 ≤ 15 s · QA-07 · simulacro de failover (QA-03) · QA-11 |
| **F3** Venta digital | QA-09 ≤ 15 min auto-aprobado · flujo > 50 vehículos con firma del Manager |
| **F4** Plan Plus | QA-10 p95 ≤ 3 s con ~1.500 concurrentes · QA-14 |
| **F5** Escala | 20.000 camiones · QA-08 · QA-13 costo por camión visible |

</div>

<!--
Min 36,5-37,5. Equipo de orden de magnitud: 5 a 17 personas según la fase (S-19, [Validar]). Condiciones que disparan la evolución a Fabric RTI, AKS o app nativa están en roadmap.html.
-->

---

# Los riesgos principales tienen mitigación y los pendientes tienen dueño de validación

| Riesgo o pendiente | Mitigación o siguiente paso |
|---|---|
| Firmware del gateway debe soportar mTLS, store & forward y SMS (S-02) | Iniciar en F0; simulador de TCU; modo sombra |
| Reconexión masiva sobre 10.000 msg/s (RS-01) | Jitter, backoff y replay de baja prioridad |
| RU y compresión estimadas (RS-04) | Prueba de carga antes de comprar reservas |
| Agregador SMS en Colombia y voz (S-09) | Elegir proveedor en F0 |
| Transferencia de datos personales a EE. UU. (S-12) | Trámite ante la SIC en F0 |
| RPO de Azure SQL y DR de Durable Task Scheduler | Failover group; scheduler propio en la secundaria |

<!--
Min 37,5-38. Mostrar madurez: los riesgos no son sorpresas, ya tienen mitigación en el roadmap.
-->

---

# Lo que debe quedar y lo que pedimos hoy

<div class="cols">
<div class="box">

**1**
La emergencia **nunca compite** con otra carga: canal, cola y réplicas propias

</div>
<div class="box">

**2**
**Compramos lo commodity** y construimos lo que diferencia a CCS

</div>
<div class="box">

**3**
**Crecemos por unidades**, no por rediseño: 5.000 msg/s hoy, 10.000 de diseño

</div>
</div>

<br>

**Pedimos:** (1) aprobar C4 L1/L2 para pasar los ADRs a Aceptado · (2) validar supuestos de flota y región (S-01, S-12) · (3) arrancar F0 y F1 con piloto en modo sombra.

<!--
Min 38-40. Cierre. Repetir las tres ideas y las tres solicitudes. No abrir temas nuevos.
-->

---

<!-- _class: lead -->

# Preguntas

**Apéndice disponible:** ADRs en detalle · trazabilidad · sizing · despliegue · failover · originación · respuestas preparadas

<!--
Min 40-50. Las respuestas preparadas están en las diapositivas de respaldo A13 y A14.
-->

---

<!-- _class: divider -->
<!-- _footer: "" -->

# Apéndice

Diapositivas de respaldo para preguntas

---

# A1 · ADR-003, ADR-004, ADR-007 y ADR-008 en detalle

<div class="small">

| ADR | Decisión | Riesgo o trade-off aceptado |
|---|---|---|
| 003 | Intake API dedicada (mTLS) + Service Bus Premium, con IoT Hub y SMS como canales redundantes | Más componentes que un solo canal; dedup obligatoria por `eventId` |
| 004 | Stream Analytics para reglas declarativas + contenedores para correlación y escritura en Redis; Event Hubs Standard, 32 particiones, auto-inflate 10-20 TU | Ambigüedad sobre qué regla va en cada motor: criterio por alcance (vehículo/ventana frente a estado compartido) |
| 007 | Redis (caliente), ADX (13 meses), ADLS (5 años) y Azure SQL para el Plan Plus | Complejidad adicional aceptada: ningún almacén único cubre los accesos sin comprometer costo o latencia |
| 008 | DVR local, clip por evento con hash SHA-256 y video en vivo por WebRTC con TURN; streaming continuo descartado | Evidencia con camión sin conexión se difiere hasta reconectar (S-17) |

</div>

<!--
Respaldo. Para ADR-005, 006, 011, 012, 013 y 014 ver la página adrs.html.
-->

---

# A2 · Trazabilidad preliminar: cada requerimiento del brief llega a un ADR y a un atributo de calidad

<div class="small">

| Req. | Componente principal | ADR | QA |
|---|---|---|---|
| R-01 · R-13 Emergencia y pánico | Intake API, Service Bus, Dispatcher, Orquestador | 003, 005, 006 | 01, 05 |
| R-02 Notificar | Response Adapters, Notificaciones | 005 | 01 |
| R-03 5.000 señales/s | IoT Hub S3, Event Hubs | 002, 004 | 02, 08 |
| R-04 Consolidar y analizar | Stream Analytics, Redis, ADX | 004, 007 | 04 |
| R-05 Video de 2 cámaras | DVR, Evidence Service, Blob inmutable | 008 | 07 |
| R-06 · R-07 Venta y firma > 50 | Sales/Origination, adaptadores, Orquestador | 005, 014 | 09 |
| R-08 Canal online | PWA, Front Door, API Management | 009, 010 | 09 |
| R-09 Estadísticas | ADX → Azure SQL, Analytics Service | 007, 013 | 10 |
| R-10 Alertas · R-11 Finanzas | Notificaciones y preferencias · Billing y Payment Adapter | 011 | — |
| R-12 Usuarios y roles | Entra External ID, RBAC por tenant | 009 | 14 |

</div>

*Preliminar: la matriz completa y verificada es la fase F6.*

<!--
Respaldo. Construida con los enlaces ya existentes en el sitio; la formaliza F6.
-->

---

<!-- _class: small -->

# A3 · Requerimientos del brief, R-01 a R-07 (1 de 2)

| ID | Requerimiento | Tipo | Frente del reto |
|---|---|---|---|
| R-01 | Ante una señal de emergencia, ejecutar **todas las acciones programadas para ese tipo de emergencia** en el menor tiempo posible | Funcional + latencia | Central de emergencias |
| R-02 | Informar a **autoridades, organismos de socorro e interesados (propietario)** ante una anomalía o emergencia | Funcional | Central de emergencias |
| R-03 | Procesar hasta **5.000 señales por segundo, por periodos de hasta 5 minutos** | Rendimiento | Central de emergencias |
| R-04 | Consolidar y analizar por camión: localización, velocidad, dirección, estado y temperatura de la carga, detenciones planeadas y no planeadas, y accidentes | Funcional | Central de emergencias |
| R-05 | Gestionar el video de **2 cámaras por camión** (cabina y recorrido) | Funcional | Central de emergencias |
| R-06 | Digitalizar la venta: solicitud online, **verificación de identidad**, **verificación de ingresos** y **reglas de negocio** de autorización | Funcional | Venta digital |
| R-07 | Contratos de **más de 50 vehículos** requieren la **firma del Manager** | Regla de negocio | Venta digital |

<!--
Respaldo. Fuente: requisitos.html §Requerimientos del brief, sin la columna "Fuente" (remite al brief, no aporta a la exposición).
-->

---

<!-- _class: small -->

# A4 · Requerimientos del brief, R-08 a R-13 (2 de 2)

| ID | Requerimiento | Tipo | Frente del reto |
|---|---|---|---|
| R-08 | Canal online: por ejemplo, **app móvil o portal responsive** | Canal | Venta digital |
| R-09 | Plan Plus: visualizar **estadísticas** de localización, distancia de los recorridos y tiempo de movimiento de cada camión, **diario, mensual y anual** | Funcional | Plan Plus |
| R-10 | Plan Plus: **módulo de administración** donde el cliente modifica el tipo de alertas que desea recibir y en qué correos o dispositivos | Funcional | Plan Plus |
| R-11 | Plan Plus: **módulo financiero** donde el cliente recibe todas las facturas y hace los pagos mensuales | Funcional | Plan Plus |
| R-12 | Plan Plus: crear y modificar los **usuarios** con acceso al sistema, con diferentes **roles** (administración, visualización, compra y aprobación de nuevos productos o planes) | Funcional | Plan Plus |
| R-13 | Cada camión cuenta con un **botón de pánico** para señalar una emergencia | Funcional | Central de emergencias |

<!--
Respaldo. R-13 conserva su número original; se lista junto a los demás requerimientos de la central.
-->

---

<!-- _class: small -->

# A5 · Restricciones del proyecto (C-xx)

| ID | Restricción | Origen |
|---|---|---|
| C-01 | Plataforma cloud **Microsoft Azure**: decisión propia por las capacidades del equipo (S-14), no un requisito del brief (ADR-001) | Supuesto |
| C-02 | **Ley 1581 de 2012**: el video de cabina y la ubicación son datos personales | Inferido |
| C-03 | **Facturación electrónica** validada por la DIAN | Inferido |
| C-04 | Validez jurídica de la **firma electrónica** (Ley 527 de 1999) | Inferido |
| C-05 | Conectividad celular **intermitente** en las carreteras | Supuesto |

<!--
Respaldo. Fuente: requisitos.html §Restricciones, sin la columna de la frase del brief que origina cada una.
-->

---

<!-- _class: small -->

# A6 · Supuestos explícitos, S-01 a S-10 (1 de 2)

| ID | Supuesto | Si cambia… |
|---|---|---|
| S-01 | Flota objetivo a 3 años: **20.000 camiones** activos; crecimiento ~30 %/año | Se escalan unidades; no cambia el diseño |
| S-02 | Cada camión tiene un **gateway telemático (TCU)** con 4G/LTE, GPS, sensores, buffer + DVR y botón de pánico cableado | Sin almacenamiento local se reabre el ADR-008 |
| S-03 | Telemetría: 1 mensaje cada 10 s en movimiento y cada 60 s detenido; payload ~1 KB → promedio ≈ 2.000 msg/s | Se recalcula el sizing |
| S-04 | Señales de emergencia (pánico, accidente): pocas por hora pero de **criticidad máxima**; se envían de inmediato, sin batching | Justifica el carril prioritario (ADR-003) |
| S-05 | Conectividad celular intermitente en corredores viales: *store & forward* en el gateway y respaldo SMS/satelital para el pánico | — |
| S-06 | El video se graba completo en el DVR a bordo, pero **no se transmite en continuo**: clips por evento y video en vivo solo en incidentes | Ver costo en Sizing · video |
| S-07 | Clientes: ~3.000 cuentas; ~15.000 usuarios del portal; ~1.500 concurrentes en hora pico | Se escalan instancias del portal |
| S-08 | Central: ~50 operadores por turno, 24x7 | Se ajusta la consola y el *push* en tiempo real |
| S-09 | Autoridades y socorro no exponen una API única: API donde exista; si no, voz automatizada + SMS + escalamiento a operador `[Validar proveedor y voz]` | Si hay API nacional, se agrega un adaptador sin cambiar el orquestador |
| S-10 | KYC/biometría, centrales de riesgo, firma electrónica, pasarela de pagos y facturación DIAN se **contratan a proveedores** | — |

<!--
Respaldo. Fuente: requisitos.html §Supuestos explícitos, sin la columna del vacío del brief que cubre cada uno.
-->

---

<!-- _class: small -->

# A7 · Supuestos explícitos, S-11 a S-19 (2 de 2)

| ID | Supuesto | Si cambia… |
|---|---|---|
| S-11 | Las **reglas de aprobación** (ingresos mínimos, score, número de vehículos, umbral de 50) son documentables y parametrizables | — |
| S-12 | **Región Azure**: primaria East US 2 + DR Central US `[Validar latencia real desde Colombia y transferencia internacional de datos ante la SIC]` | Latencia de ingesta, residencia de datos y DR (ADR-012) |
| S-13 | Retención: telemetría detallada **13 meses**; **5 años** en el data lake; clips de video **90 días**, salvo cadena de custodia | Costo de almacenamiento |
| S-14 | El equipo domina Azure y un stack backend (.NET o Java) con contenedores | Reduce el riesgo de adopción |
| S-15 | **Señal ≠ mensaje.** La telemetría periódica viaja agrupada por ciclo; las emergencias viajan solas; el video va aparte | Si son lecturas sueltas, el pico en mensajes es menor |
| S-16 | El primer cobro y la primera factura se generan al firmar el contrato, no al instalar el dispositivo `[Validar con negocio]` | Si el cobro empieza al instalar, se pospone la factura |
| S-17 | La solicitud de un clip a un TCU sin conexión se difiere hasta que se reconecte `[Validar]` | El DVR local es la única fuente; su retención de 7 días pasa a ser crítica |
| S-18 | El programa se ejecuta en **36 meses y 6 fases** (F0 a F5), arranque ilustrativo enero 2027 `[Validar con CCS]` | Se desplazan las fechas; el orden de las fases no cambia |
| S-19 | El equipo de construcción es de **5 a 17 personas** según la fase (S-14) `[Validar]` | Con un equipo menor las fases se alargan; con uno mayor se adelantan F3 y F4 |

<!--
Respaldo. Última fila de requisitos.html §Supuestos explícitos.
-->

---

# A8 · Sizing: cifras base de la telemetría y el video

<div class="small">

| Concepto | Resultado |
|---|---|
| Ancho de banda en el pico | 5.000 × 1 KB ≈ 5 MB/s (≈ 40 Mbps) |
| Mensajes por ventana pico | 1,5 M ≈ 1,5 GB (5.000 × 300 s) |
| Mensajes por día | ≈ 173 M ≈ 173 GB/día |
| Telemetría en 13 meses | ≈ 68 TB sin comprimir (≈ 7 TB comprimido `[Validar]`) |
| Clips | 1 evento/camión/día × 15 MB y 90 días ≈ 27 TB |
| Portal | ~3.000 cuentas, ~15.000 usuarios, ~1.500 concurrentes (S-07) |
| Central | ~50 operadores por turno, 24x7 (S-08) |

</div>

<!--
Respaldo. Fuente: sizing.html y requisitos.html.
-->

---

# A9 · Plano crítico por región: el carril de emergencia está en ambas regiones

![h:500](img/despliegue-d2-plano-critico.svg)

<!--
Respaldo. Despliegue D2. En la secundaria, Dispatcher e Intake API activos; Service Bus queda inaccesible hasta promover. Cola de contingencia en Storage Queue retiene el pánico mientras se promueve.
-->

---

# A10 · Plano de datos, streaming y negocio: en la secundaria solo lo mínimo

![h:500](img/despliegue-d3-plano-datos.svg)

<!--
Respaldo. Despliegue D3. El resto se despliega por IaC al conmutar, con RTO de 4 h para venta y Plan Plus.
-->

---

# A11 · Failover regional: promoción por runbook con RPO 0 en el carril de emergencia

![h:500](img/secuencia-f5-failover-regional.svg)

<!--
Respaldo. Flujo 5. RTO 5-15 min [Validar en simulacro].
-->

---

# A12 · Originación: del KYC a la firma, con aprobación del Manager sobre 50 vehículos

![h:500](img/secuencia-f3a-originacion.svg)

<!--
Respaldo. Flujo 3A. Reglas parametrizables (S-11): el umbral de 50 es una fila de la tabla de decisión.
-->

---

<!-- _class: small -->

# A13 · Preguntas probables y respuestas preparadas (1 de 2)

| Pregunta | Respuesta |
|---|---|
| ¿Por qué no usar solo IoT Hub para el pánico? | No garantiza latencia máxima y encola sobre el umbral (RS-02). El pánico va directo a la Intake API por mTLS; IoT Hub y SMS son respaldo. |
| ¿Por qué Azure? | Es una decisión por capacidad del equipo (S-14, C-01), no un requisito del brief. Las capacidades se verificaron contra la documentación. |
| ¿Qué pasa si cae una región? | Failover por runbook: Service Bus promovido, Intake y Dispatcher ya activos. Emergencias RTO 5-15 min y RPO 0 `[Validar en simulacro]`. |
| ¿Por qué no AKS? | Container Apps cubre la escala y KEDA con menos operación. AKS es la evolución si la escala o la red lo exigen (ADR-006). |
| ¿Cómo se agrega un nuevo tipo de emergencia? | Se publica un playbook versionado como dato, sin despliegue de código, en ≤ 1 día (QA-11). |

---

<!-- _class: small -->

# A14 · Preguntas probables y respuestas preparadas (2 de 2)

| Pregunta | Respuesta |
|---|---|
| ¿Y si la flota crece más de lo previsto? | Se escalan unidades; el pipeline no se rediseña (QA-08). Con 30 %/año, el pico del brief se alcanzaría con ~50.000 camiones, cerca del año 6,5 (nota de S-01). |
| ¿Cuánto cuesta? | ≈ 19.000-30.000 USD/mes a 20.000 camiones, ≈ 1-1,5 USD por camión; sin proveedores por transacción ni equipo `[Validar]`. |
| ¿Qué pasa con el video de cabina? | Se graba a bordo; sube solo por evento, con acceso auditado y cadena de custodia. Ley 1581 (C-02, QA-07). |
| ¿Cómo se prueba el objetivo de 3 s? | Prueba de carga con simulador de dispositivos en F0-F1; los tiempos del diseño son presupuesto, no medición. |
| ¿Qué supuesto es más sensible? | El tamaño de la flota (S-01) y la región (S-12): cambian costo y regulación, no el diseño. |

---

<!-- _class: small -->

# A15 · Supuestos nuevos de esta fase y pendientes abiertos

| Ítem | Detalle |
|---|---|
| S-18 | Programa de 36 meses en 6 fases, arranque ilustrativo en enero de 2027 `[Validar con CCS]` |
| S-19 | Equipo de 5 a 17 personas según la fase `[Validar]` |
| `[Validar]` | Costos por fase con la Azure Pricing Calculator, conocida la flota por fase |
| `[Validar]` | Cuota y acceso a los servicios en la suscripción de CCS; emparejamiento de regiones para Service Bus Geo-Replication |
| `[Validar]` | RPO de Azure SQL: failover group o geo-replicación activa |
| `[Validar]` | Agregador SMS con cobertura en Colombia y trámite ante la SIC |
