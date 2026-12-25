# Flujo de trabajo guiado por specs

Cada cambio de comportamiento de Nivva pasa por una **iteración**: una spec
chica que se aprueba, se planifica, se implementa de a una tarea y se cierra
con una prueba y una retro. Cada paso es un PR que un humano valida y mergea.

```
propuesta → UX → spec → plan y tareas → tarea 1 … tarea N → prueba → retro → learnings
   PR       PR    PR         PR            PR        PR       PR       PR
```

## Por dónde empieza cada cambio

| Cambio | Empieza en |
|---|---|
| Idea nueva: un área que Nivva no tiene, o algo que choca con la marca o la constitución | `/propuesta` |
| Mejora de una pantalla que ya existe | `/ux` |
| Mejora que no cambia lo que la persona ve o hace en la pantalla | `/spec` |

## Antes de la spec: la propuesta

`/propuesta` escribe `proposals/<idea-name>/propuesta.md`: qué necesita la
persona, qué busca Nivva, la evidencia a favor y en contra, y qué contenido
entra. Termina en una decisión del humano:

- **seguir**: pasa a `/ux`, o a `/spec` si no toca la pantalla.
- **falta-informacion**: se resuelve la duda anotada y se actualiza.
- **descartada**: queda en el repo con el motivo.

Mergear una propuesta registra la decisión. No aprueba una spec ni habilita
a escribir código.

Los artefactos (encuesta, boceto, captura, lista) los puede traer la persona
o sugerir el agente. Se exige la investigación, no un artefacto en particular, y
se anota de dónde salió cada dato y si es un hecho o un supuesto.

## Investigación

Siempre se empieza por **cómo lo resuelve hoy la gente**. Se elige el método
según la duda, combinando lo que la gente dice (entrevista, encuesta,
comentarios) con lo que hace (observación, datos de uso, prueba de uso).

| Cambio | Mínimo |
|---|---|
| Idea nueva | Dos métodos distintos. Uno, entrevista u observación, empezando con cinco personas. Algún paso se hace con la gente: mapa del recorrido, tarjetas, codiseño o prueba cooperativa |
| Mejora de una pantalla | Una fuente que no sea el equipo: datos de uso, comentarios, prueba de uso o investigación previa sobre ese mismo problema |
| Corrección de una falla | Ninguna nueva: alcanza con mostrar la falla |

- La opinión de quien hace Nivva sirve para saber qué preguntar. Es un supuesto.
- En una idea nueva, quienes participan votan qué problema va primero, un voto
  por persona, y reciben un resumen de lo aprendido y lo decidido. Si Nivva
  elige otra cosa, explica por qué. El merge sigue siendo del humano.
- Participar es voluntario. Lo aprendido va a `docs/investigacion/`, sin
  nombres ni montos: qué se preguntó, cómo, a cuántas personas y qué no se sabe.

## Antes de la spec: UX

`/ux` escribe `specs/NNN-description/flujo.md` en su propio PR. Avanza de lo
abstracto a lo concreto, y se puede volver atrás si falta algo:

| Paso | Qué tiene que quedar respondido | Dónde queda |
|---|---|---|
| Investigar | Cómo lo resuelve hoy la gente, qué necesita y qué busca Nivva | propuesta; en una mejora, `flujo.md` |
| Definir el contenido | Qué información y acciones entran, y qué va primero | `flujo.md` |
| Ordenar | Cómo se agrupa, dónde vive y cómo se llega | `flujo.md` |
| Armar la pantalla | Qué se ve a 320 px con datos reales | `flujo.md` |
| Terminar la pantalla | Textos exactos, componentes y contraste | spec y plan |

Las iteraciones 005 a 008 empezaron antes de este paso y siguen como estaban.

## Pasos de una iteración

Carpeta: `specs/NNN-description/`. Rama base de cada PR: `it/NNN-description`
(o una rama apilada sobre la anterior).

| Paso | Comando | Archivo | Equivale a | Se aprueba cuando |
|---|---|---|---|---|
| 1. Spec | `/spec` | `spec.md` | Historia + escenarios + DoR | se mergea el PR |
| 2. Plan y tareas | `/plan` | `plan.md`, `tareas.md` y componentes en `flujo.md` | Tareas | se mergea el PR |
| 3. Implementación | `/implementar` | código y tests | — | se mergea cada PR |
| 4. Prueba | `/probar` | `prueba.md` y capturas | Aceptación | se mergea el PR sin fallas abiertas |
| 5. Cierre | `/retro` | `retro.md`, `docs/sdd/learnings.md` | DoD + aprendizaje | se mergea el PR |

Reglas:

- No se empieza un paso si el anterior no está mergeado en `main`.
- Una spec cubre algo que se termina en uno o dos días. Si `tareas.md`
  tiene más de 8 tareas, la spec se parte en dos iteraciones.
- Cada tarea entra en un PR dentro de los límites de `.sdd/limits.json`.
- Para mergear, cada PR tiene un solo commit rebaseado sobre su base. Si
  está apilado y se mergea la base, se rebasea sobre `main` antes de
  mergearlo.
  Si una tarea no entra, se divide en `tareas.md` antes de implementarla.
- Si cambia la UI, `flujo.md` se mergea antes de la spec: contenido, orden,
  recorrido en Mermaid, wireframe a 320 px y heurísticas de Nielsen. El PR
  del plan le suma el componente de Bootstrap de cada paso.
- Si el entorno tiene lienzos de diseño, el PR de UX suma el link a un lienzo
  recorrible del flujo. Si no tiene, no bloquea: el PR lo avisa. `flujo.md`
  manda: lo que cambie al validar el lienzo se corrige ahí en el mismo PR.
- Si durante la implementación la spec resulta incompleta o equivocada,
  se frena y se abre un PR que corrige la spec.
- La prueba recorre la app de `main` en local, con Playwright, cada
  escenario de la spec, a 320 px y en PC, con teclado, zoom al 200 % y
  axe. Lo que no se automatiza (teléfono real y lector de pantalla) queda
  marcado para el humano. Si algo falla, vuelve al paso 3 como tarea nueva
  o como ajuste a la spec, y la retro espera.

## Estados de una spec

- **borrador**: está en un PR abierto.
- **aprobada**: mergeada en `main`, con tareas pendientes.
- **implementada**: todas sus tareas mergeadas, la prueba sin fallas y la
  retro hecha.
- **baseline**: describe comportamiento que ya existía antes de este flujo.

El estado vive en el encabezado de `spec.md`, pero la aprobación real es
el merge: un agente no puede aprobar nada cambiando un campo.

## Línea base (lo que ya estaba construido)

Lo existente no se reescribe. Con `/baseline` se documenta un área de la
app tal como funciona hoy, a partir del código y los tests, en
`specs/000-baseline/<area>.md`. El humano valida que eso sea lo que quiere.
Lo que no le guste se anota como **divergencia** y se convierte en una
iteración nueva; la spec baseline no se corrige.

## Backlog

Los issues de GitHub siguen siendo el backlog (épicas e historias). Toda
spec nueva tiene un issue: si no salió de uno, `/spec` lo crea. El cuerpo
del issue es solo el link a la spec; el detalle vive en `specs/` y nunca
se copia al issue. El refinamiento (DoR, escenarios, DoD)
que antes vivía en los prompts de la wiki ahora está en las plantillas
de `docs/sdd/plantillas/`.

## Aprendizaje

Cada iteración termina con `/retro`, que responde preguntas fijas y suma
lo aprendido a `docs/sdd/learnings.md` con un contador. Cuando un
aprendizaje aparece **dos veces**, se promueve a regla: en la constitución,
en una plantilla, en `AGENTS.md` o en un hook. Esa promoción es su propio PR
chico y, una vez hecha, el aprendizaje se borra de `learnings.md`.

Hay dos tipos de hallazgo, y se tratan distinto:

- **Defecto del flujo:** una plantilla, un comando o una regla produce un
  error con causa clara. Se corrige enseguida en un PR `sdd/`, sin esperar
  la retro, y se registra en `learnings.md` para evaluarlo en la retro.
- **Patrón a observar:** un comportamiento que todavía no se sabe si se
  repite. Va a `learnings.md` con contador y se promueve al llegar a 2.

Los límites también se ajustan así: con evidencia de las retros, por PR.
