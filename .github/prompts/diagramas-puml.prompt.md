---
description: "Convierte diagramas Mermaid del sitio a PlantUML con flechas rectangulares, genera el PNG y lo inserta en el HTML sin zoom, abriéndose en otra pestaña."
agent: arquitecto-soluciones-azure
tools: [read, edit, search, execute]
argument-hint: "Opcional: código Mermaid, o archivo y diagrama, p. ej. 'sitio/despliegue.html D2'. Vacío = todos los diagramas Mermaid pendientes del sitio"
---

# Diagramas PlantUML — de Mermaid a PNG

Recibes en `${input}` (opcional):
- código **Mermaid** pegado, o
- la **ubicación** del diagrama (archivo HTML y, si aplica, el título del diagrama, p. ej. `sitio/despliegue.html D2`).

Si `${input}` viene vacío, busca en `sitio/*.html` los bloques `<div class="mermaid">` que aún no se hayan convertido y pregunta
cuáles convertir antes de modificar nada.

## Regla principal: no perder información

Antes de escribir el `.puml`, haz un inventario del Mermaid original y confirma al final que todo quedó en el PNG:
- cada **nodo** con su texto completo (incluidas las líneas en cursiva `<i>…</i>` y los saltos `<br/>`);
- cada **subgraph/agrupación** con su título y los nodos que contiene;
- cada **flecha** con su etiqueta, dirección y estilo (`-->` continua, `-.->` punteada, `==>` gruesa);
- notas, leyendas y la frase de contexto que acompaña al diagrama en el HTML.

Si algo del Mermaid no tiene equivalente directo en PlantUML, reprodúcelo con la construcción más cercana y avísalo en el resumen. Nunca lo omitas.

## 1. Crear el `.puml`

Ruta: `diagramas/<pagina>-<id>-<slug>.puml`, p. ej. `diagramas/despliegue-d2-plano-critico.puml`. Mismo patrón de nombre que `despliegue-d1-vista-global.puml`, que es la referencia de estilo.

Plantilla base:

```plantuml
@startuml <Id_Diagrama>

skinparam shadowing false
skinparam defaultFontName Segoe UI
skinparam nodeBackgroundColor #F5F9FF
skinparam ArrowColor #333333
skinparam linetype ortho
skinparam nodesep 70
skinparam ranksep 90
skinparam rectangleBackgroundColor #FFFFFF
skinparam rectangleBorderColor #888888
skinparam rectangleBorderStyle dashed
```

Reglas de traducción:
- `subgraph` → `node "Título" as ID { … }` para regiones o infraestructura, o `rectangle` con borde punteado para agrupaciones lógicas. **No uses `cloud`.**
- Nodo Mermaid → `component`, `node`, `database`, `queue` o `actor` según lo que represente; el texto lleva `\n` por salto y `//texto//` para cursiva.
- `-->` → `-->`, `-.->` → `..>`, `==>` → `==>`. Las etiquetas van tras `:`.
- **Flechas rectas (ortogonales):** siempre `skinparam linetype ortho`. Esto exige **Graphviz**; no uses `!pragma layout smetana`, porque ignora `ortho`.
- Evita que las etiquetas se pisen: si dos flechas conectan los mismos nodos, alarga una con más guiones (`===>`, `....>`) o junta etiquetas de flechas de igual estilo en una sola con `\n`. Revisa el PNG y repite hasta que todo se lea.
- Una nota aclaratoria (p. ej. un asterisco) va en `legend bottom left` con `<size:10>`.
- No pongas `title`: la página ya tiene el encabezado del diagrama.
- No menciones tecnologías que no estén en el Mermaid original (p. ej. Bicep).

## 2. Generar el PNG

Requisitos: Java y Graphviz (`winget install --id Graphviz.Graphviz -e`; el `dot.exe` queda en `C:\Program Files\Graphviz\bin`). El `plantuml.jar` está en la extensión de VS Code (`%USERPROFILE%\.vscode\extensions\jebbs.plantuml-*\plantuml.jar`).

```powershell
$env:GRAPHVIZ_DOT = "C:\Program Files\Graphviz\bin\dot.exe"
$j = (Get-ChildItem "$env:USERPROFILE\.vscode\extensions\jebbs.plantuml-*\plantuml.jar" | Select-Object -Last 1).FullName
New-Item -ItemType Directory -Force sitio\img | Out-Null
java "-Dfile.encoding=UTF-8" -jar $j -charset UTF-8 -tpng "-Sdpi=150" -o ..\sitio\img diagramas\<archivo>.puml
Move-Item -Force sitio\img\<Id_Diagrama>.png sitio\img\<archivo>.png
```

El PNG se llama igual que el `.puml`. Abre el PNG, comprueba que no falta nada del inventario y que ninguna etiqueta se pisa.

## 3. Insertar en el HTML

Reemplaza el `<figure class="diagram-card">` completo del diagrama (toolbar, viewport y bloque `mermaid`) por:

```html
<figure class="diagram-card diagram-static">
  <a href="img/<archivo>.png" target="_blank" rel="noopener" title="Abrir en otra pestaña">
    <img src="img/<archivo>.png" alt="<Id y título del diagrama>">
  </a>
  <figcaption>Clic en la imagen para abrirla en otra pestaña y ampliarla con el zoom del navegador.</figcaption>
</figure>
```

- Sin botones de zoom ni arrastre. El zoom lo da el navegador en la pestaña nueva.
- Conserva el `<h3>` y los párrafos que rodean al diagrama, incluidas las notas posteriores (p. ej. «Línea punteada = camino que solo se activa tras la conmutación»).
- Los estilos `.diagram-static` ya existen en `sitio/styles.css`; `sitio/script.js` ya ignora las figuras sin `.diagram-viewport`. No los modifiques.
- No borres nada de `.github/`.

## 4. Verificar y resumir

1. Recarga la página en el navegador y confirma que el diagrama aparece y el enlace abre el PNG.
2. Si la página ya no tiene ningún `<div class="mermaid">`, avisa de que Mermaid ya no se usa en ella (no quites `vendor/mermaid.min.js` si otras páginas lo usan).
3. Entrega un resumen corto: archivos creados o cambiados, y la lista de nodos y flechas del inventario con la confirmación de que están todos en el PNG, más cualquier adaptación que hayas tenido que hacer.
