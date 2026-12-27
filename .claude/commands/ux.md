---
description: Paso previo — definir y ordenar el contenido de una pantalla antes de la spec
argument-hint: <propuesta, issue, NNN o descripción>
---

Definí el contenido y el recorrido de: $ARGUMENTS

**Confirmación (ver `AGENTS.md`):** antes de crear o modificar archivos,
mostrá qué vas a cambiar y esperá un "sí". Antes de commitear, pushear,
abrir el PR o crear issues o comentarios, mostrá el resumen y esperá el OK.

1. `git fetch origin` y partí de `origin/main` actualizado. Si es una idea
   nueva, su propuesta tiene que estar mergeada con `decision: seguir`.
   Si no, pará y proponé `/propuesta`.
2. Leé `docs/sdd/learnings.md`, `docs/sdd/constitucion.md`, la propuesta o el
   issue, `docs/wiki/09-Personas.md`, `docs/wiki/05-Glosario.md` y los
   `flujo.md` de specs que tocan la misma pantalla.
3. Preguntá qué material ya hay: boceto en papel, captura, lista, lienzo.
   Si falta algo para responder un paso, sugerí hasta dos artefactos y qué
   duda resuelve cada uno. Priorizá los que se hacen con la gente: ordenar
   tarjetas, codiseño o prueba cooperativa. La persona elige o trae otro.
   En una mejora tiene que haber una fuente que no sea el equipo (ver
   "Investigación" en `docs/sdd/flujo.md`). Si no hay, pará y sugerí el método
   más corto. Corregir una falla no lo necesita: mostrá la falla.
4. Si te pasaron un `NNN` que ya tiene carpeta en `specs/`, usá esa carpeta;
   si no, elegí el próximo número libre y nombrala en inglés (ver "Ramas" en
   `AGENTS.md`). Rama `it/NNN-description-ux`.
   Si la carpeta ya tiene `flujo.md`, actualizalo. Si no,
   copiá `docs/sdd/plantillas/flujo.md` a `specs/NNN-description/flujo.md` y
   completalo en orden. Si un paso muestra que falta algo del anterior, volvé.
   1. **Objetivo y necesidad:** de la propuesta. Si es una mejora, cómo lo
      resuelve hoy la gente, qué no funciona y qué fuente lo muestra. La
      opinión de quien hace Nivva es un supuesto.
   2. **Contenido:** qué entra, para qué le sirve a la persona y qué va primero.
   3. **Orden:** cómo se agrupa, dónde vive en la app y el recorrido.
   4. **Pantalla:** wireframe a 320 px con datos reales y heurísticas. Si el
      contenido se ubica distinto en PC, también en PC.
5. Anotá en "Artefactos" de dónde salió cada uno. Lo que deducís es un
   supuesto y va a "Qué falta probar con personas".
6. Si el entorno tiene lienzos de diseño, armá uno recorrible con una
   pantalla por estado a 320 px y anotá el link. Si no tiene, seguí con el
   wireframe en texto y avisalo en el PR. `flujo.md` manda.
7. No completes componentes de Bootstrap ni números de criterio: los suma
   `/plan`, cuando la spec ya existe.
8. Solo ese archivo cambia en este PR. Corré `node scripts/check-pr-size.mjs`
   y abrí el PR hacia `main`. No lo mergees.

Terminá diciendo qué tiene que validar el humano y que, cuando mergee,
el siguiente paso es `/spec NNN`.
