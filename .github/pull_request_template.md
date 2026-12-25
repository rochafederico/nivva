## Qué hace este PR

<!-- Una sola cosa. Si hay que explicar dos, son dos PRs. -->

## Spec y tarea

- Spec: `specs/NNN-description/spec.md`
- Tarea: T?? de `specs/NNN-description/tareas.md`
- Tipo: propuesta · ux · spec · plan y tareas · implementación · prueba · retro · flujo

## Cómo validarlo

<!-- Pasos concretos para que un humano compruebe el comportamiento. -->

## Definition of Done

- [ ] Cumple los criterios de aceptación de la spec que cubre esta tarea
- [ ] `npm run lint` y `npm test` en verde
- [ ] Tests nuevos o actualizados para el comportamiento cambiado
- [ ] Probado en mobile si toca UI
- [ ] Si toca UI: teclado, lector de pantalla, zoom 200 % y contraste (WCAG 2.2 AA)
- [ ] Textos según voz y tono y glosario
- [ ] Spec actualizada si algo cambió durante la implementación
- [ ] Dentro de los límites (`node scripts/check-pr-size.mjs`)
- [ ] Un solo commit, rebaseado sobre su base

## Validación humana

Revisado por un humano → etiqueta `validado` → merge manual.
