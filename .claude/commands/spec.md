---
description: Paso 1 — escribir la spec de una iteración nueva
argument-hint: <issue o descripción>
---

Escribí la spec de una iteración para: $ARGUMENTS

**Confirmación (ver `AGENTS.md`):** antes de crear o modificar archivos,
mostrá qué vas a cambiar y esperá un "sí". Antes de commitear, pushear,
abrir el PR o crear issues o comentarios, mostrá el resumen y esperá el OK.

1. `git fetch origin` y partí de `origin/main` actualizado.
2. Leé `docs/sdd/learnings.md`, `docs/sdd/constitucion.md`,
   `docs/sdd/accesibilidad.md` y las specs relacionadas en `specs/`
   (incluida la baseline del área). Podés leer el código para entender
   cómo funciona hoy, pero lo describís en palabras de la persona.
3. Si es una idea nueva, verificá que su propuesta esté en `origin/main` con
   `decision: seguir`. Si no, pará y proponé `/propuesta`. Si está, tomá de
   ahí la historia, el contexto y el alcance, y enlazala en el contexto.
   Si hay un issue, leelo con `gh issue view`. Si no hay, lo creás en
   el paso 10: toda spec nueva tiene su issue.
   Si cambia lo que ve o hace la persona, `flujo.md` tiene que estar en
   `origin/main`. Si no está, pará y proponé `/ux`. Los criterios salen de
   ese recorrido; si al escribirlos algo no cierra, corregilo en su propio PR.
4. Usá el número y la carpeta que ya creó `/ux`. Si no hay, elegí el próximo
   número libre `NNN`. Creá la rama `it/NNN-description`, con la descripción
   en inglés (ver "Ramas" en `AGENTS.md`).
5. Antes de escribir, hacé un barrido de ambigüedades. Para cada categoría
   que toque la spec, revisá si los criterios la resuelven; si no, preguntá.
   No inventes comportamiento: si no sabés, preguntá.
   1. Bordes de fechas: fin de mes, días 29, 30 y 31, cambio de año y
      zona horaria.
   2. Bordes de números: cero, mínimo, máximo, decimales y coma decimal.
   3. Vacío, error y cancelación: sin datos, guardar con errores, cerrar
      o `Escape` en medio de una acción.
   4. Foco y teclado después de cada acción, incluido borrar lo que tiene
      el foco.
   5. Datos reales: varios elementos iguales, el mismo día, textos largos,
      a 320 px y en PC.
   6. Lo ya guardado: datos existentes, importar copias anteriores y
      eliminar todos los datos.
   7. Nombres y textos de UI que la spec todavía no define.
   Hacé como máximo 5 preguntas por ronda, las de más impacto primero,
   cada una con una opción recomendada. Anotá cada respuesta en
   "Aclaraciones" de la spec.
6. Copiá `docs/sdd/plantillas/spec.md` a `specs/NNN-description/spec.md`
   y completala con `estado: borrador`.
   - **La spec es 100 % funcional.** Describe lo que la persona ve, escucha
     con lector de pantalla y puede hacer con mouse, dedo o teclado.
   - Nunca escribas nombres de archivos, componentes, funciones, etiquetas
     HTML, atributos ARIA, campos de datos ni formatos internos. Eso lo
     decide el plan.
   - Sí van: textos exactos, formatos visibles (`$ 15.000,00`), qué se
     anuncia, qué teclas hacen qué y dónde queda el foco.
   - Antes de abrir el PR, releé la spec buscando referencias técnicas y
     reescribilas como comportamiento.
7. Si los criterios no entran en 8 tareas, proponé partir la spec.
8. Solo ese archivo cambia en este PR. Corré `node scripts/check-pr-size.mjs`.
9. Abrí el PR hacia `main` con la plantilla. No lo mergees.
10. Si la spec no salió de un issue, creá uno con `gh issue create`:
    título igual al de la spec y cuerpo **solo con el link** a
    `specs/NNN-description/spec.md` en `main`. No copies la spec al
    issue: el detalle vive en el repo. Enlazá el issue en la descripción
    del PR.

Terminá diciendo qué tiene que validar el humano y que, cuando mergee,
el siguiente paso es `/plan NNN`.
