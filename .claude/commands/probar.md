---
description: Paso 4 — probar la iteración en la app antes de la retro
argument-hint: <NNN>
---

Probá la iteración $ARGUMENTS en la app, de punta a punta.

**Confirmación (ver `AGENTS.md`):** antes de crear o modificar archivos,
mostrá qué vas a cambiar y esperá un "sí". Antes de commitear, pushear,
abrir el PR o crear issues o comentarios, mostrá el resumen y esperá el OK.

1. `git fetch origin`. Verificá que todas las tareas de `tareas.md` estén
   mergeadas en `origin/main`. Si falta alguna, listala y pará.
2. Rama `it/NNN-descripcion-prueba` sobre `origin/main`. Armá
   `specs/NNN-descripcion/prueba.md` desde la plantilla: un caso por
   escenario y por criterio de la spec, más la revisión fija.
3. Levantá la app en local: `npm ci`, `npm run build` y `npx vite preview`.
   Arrancá siempre con los datos del navegador vacíos y cargá los datos
   que pide cada escenario desde la UI, como lo haría la persona.
4. Automatizá todo lo que se pueda con Playwright, en un script fuera del
   repo (por ejemplo en `/tmp`): este paso no suma código ni dependencias.
   - Cada caso a 320 px y en PC (1280 px).
   - Recorrido solo con teclado: se llega a todo y el foco se ve.
   - Zoom al 200 %: no se corta ni se superpone nada.
   - axe-core (`npm i --no-save axe-core`) en cada pantalla del flujo:
     cero violaciones de WCAG 2.2 AA.
5. Anotá cada caso como `ok`, `falla` o `a mano`, con evidencia corta: qué
   hiciste y qué se vio. Las capturas, solo de las fallas.
6. `a mano` queda solo para lo que no se puede automatizar: el teléfono
   real y el lector de pantalla. Escribí los pasos para que el humano los
   haga y complete el resultado en el mismo PR.
7. Si algo falla, no lo arregles acá. Proponé en la respuesta si es una
   tarea nueva en `tareas.md` (la spec ya lo pide) o un PR de ajuste a la
   spec (la spec no lo cubre o está mal). Después de arreglarlo, se vuelve
   a correr `/probar`.
8. Corré `node scripts/check-pr-size.mjs` y abrí el PR con tipo `prueba`.
   No lo mergees: se mergea cuando no queda ningún caso en `falla` ni en
   `a mano` sin completar.
