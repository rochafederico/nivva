---
id: 005-empeza-por-aca
estado: borrador   # borrador | aprobada | implementada | baseline
issue: "#326"
---

# 005 — Empezá por acá: cargar solo lo que más preocupa

## Historia

Como **persona que entra a Nivva sin nada cargado y se siente abrumada**,
quiero **cargar solo lo que más me preocupa este mes** para **empezar en un
minuto, sin tener que ordenar todo de entrada**.

## Contexto

Las barreras que más se repiten en las encuestas son "no sé por dónde empezar",
"me abruma el detalle" y "me falta tiempo". Hoy la primera visita abre un tour y
después la app vacía, y cargar un gasto con vencimiento pide acreedor, tipo de
deuda y montos. Es la propuesta 1 de
`docs/investigacion/2026-11-14-benchmark-problema-real.md`. Usa las monedas de
la spec 007 (Mis monedas): su primer paso es elegirlas.

## Alcance

- Incluye: una ventana que aparece al entrar con la app vacía; un primer paso
  para elegir con qué monedas se carga, entre Pesos, Dólares, Euros y Reales;
  una pregunta con opciones rápidas; tres campos (acreedor, monto con moneda y
  vencimiento); guardar un gasto con vencimiento con un solo monto; saltearla
  siempre con `Ahora no` y dejar de abrir el tour solo.
- No incluye: agregar monedas propias, cambiar el nombre o el signo de una
  moneda ni elegir la moneda principal (eso se hace en "Mis monedas"); cargar
  ingresos o gastos sin vencimiento desde esta ventana, más de un monto,
  cuotas, priorizar qué pagar primero, cambiar el tour ni el botón ❓, ni
  cambiar el formulario de siempre.

## Criterios de aceptación

"App vacía" es que no hay ningún egreso ni ingreso cargado. Monto y fecha
visibles y hablados son como en la spec 001, con el signo y el nombre de cada
moneda como en la spec 007.

### Cuándo aparece

1. **Dado** la app vacía, **cuando** se abre Nivva o se recarga la página,
   **entonces** se abre la ventana "Empezá por acá". Si nunca se guardaron las
   monedas, empieza por el paso de monedas, con el foco en su pregunta. Si ya
   se guardaron, aquí o en "Mis monedas", empieza por la pregunta
   `¿Qué te preocupa más este mes?`, con el foco en ella. Aparece cada vez que
   se entra con la app vacía.
2. **Dado** al menos un egreso o un ingreso cargado, **cuando** se abre Nivva,
   **entonces** la ventana no aparece.
3. **Dado** cualquier persona, nueva o no, **cuando** se abre Nivva, **entonces**
   el tour ya no arranca solo. Sigue arrancando al tocar ❓ en el header.

### Las monedas

4. **Dado** el paso de monedas, **cuando** se ve, **entonces** muestra
   `¿Con qué monedas cargás tus montos?`, debajo `Marcá las que uses. Las
   podés cambiar después en Mis monedas.` y la lista `Pesos ($)`,
   `Dólares (US$)`, `Euros (€)` y `Reales (R$)`, cada una con su casilla.
   Viene marcada solo `Pesos`, que no se puede desmarcar. Abajo están
   `Continuar` y `Ahora no`.
5. **Dado** la lista, **cuando** se marca o desmarca una casilla con el dedo,
   el mouse o `Espacio`, **entonces** cambia y no se guarda hasta tocar
   `Continuar`.
6. **Dado** el paso de monedas, **cuando** se toca `Continuar`, **entonces**
   se guardan las monedas marcadas, con `Pesos` como principal, igual que si
   se hubieran guardado en "Mis monedas". La ventana pasa a la pregunta y el
   foco va a ella.

### La pregunta

7. **Dado** la pregunta, **cuando** se ve, **entonces** muestra
   `¿Qué te preocupa más este mes?`, debajo `Cargá solo eso. El resto puede
   esperar.` y seis opciones: `Tarjeta de crédito`, `Préstamo`, `Alquiler`,
   `Servicio`, `Familia o conocidos` y `Otro`. Ninguna viene elegida y abajo está
   `Ahora no`.
8. **Dado** las opciones, **cuando** se elige una con el dedo, el mouse o el
   teclado, **entonces** queda marcada, aparecen los campos `Acreedor`, `Monto`,
   `Moneda` y `Vencimiento`, aparece `Guardar` junto a `Ahora no` y el foco va a
   `Acreedor`. Se puede cambiar de opción sin perder lo escrito.
9. **Dado** los campos, **cuando** se ven, **entonces** `Acreedor` tiene la ayuda
   `Por ejemplo: Banco Galicia, el almacén, mi hermana`, `Moneda` viene sin
   elegir y ofrece solo las monedas guardadas, por su nombre y en el orden de
   la lista de "Mis monedas", y `Vencimiento` viene vacío.

### Guardar

10. **Dado** los campos completos, **cuando** se toca `Guardar` o se presiona
    `Enter`, **entonces** se guarda un gasto con vencimiento con ese acreedor, el
    tipo de deuda igual a la opción elegida y un solo monto sin pagar, con la
    moneda elegida, su vencimiento y el período del mes del vencimiento. Se
    acepta una fecha pasada.
11. **Dado** que se guardó, **cuando** se cierra la ventana, **entonces** Inicio
    muestra el mes del vencimiento con el egreso nuevo y su monto con el signo
    de su moneda, la Deuda total acumulada lo incluye y se anuncia, sin mover el
    foco, `Listo, ya lo cargaste. Vence el 10 de diciembre de 2026.` El foco
    queda en el botón +.
12. **Dado** un egreso cargado desde esta ventana, **cuando** se usa después,
    **entonces** se ve, se edita, se marca como pagado, se refinancia y se elimina
    como cualquier otro gasto con vencimiento.

### Saltear y errores

13. **Dado** el paso de monedas, **cuando** se toca `Ahora no` o se presiona
    `Escape`, **entonces** aparece el aviso `La moneda va a quedar en pesos. La
    podés cambiar después.` con `Seguir` y `Volver`, y el foco va al aviso.
14. **Dado** el aviso, **cuando** se toca `Seguir`, **entonces** la ventana se
    cierra sin guardar nada, Inicio queda vacío como hoy y el foco va al botón +.
    No vuelve a aparecer hasta la próxima vez que se entre con la app vacía, y
    vuelve a empezar por el paso de monedas. **Cuando** se toca `Volver` o se
    presiona `Escape`, **entonces** el aviso se cierra, el paso de monedas sigue
    con lo marcado y el foco vuelve a `Ahora no`.
15. **Dado** la pregunta, con o sin opción elegida, **cuando** se toca
    `Ahora no` o se presiona `Escape`, **entonces** la ventana se cierra sin
    aviso y sin guardar el egreso, Inicio queda vacío y el foco va al botón +.
    Las monedas que ya se guardaron quedan guardadas.
16. **Dado** un campo vacío o inválido, **cuando** se intenta guardar,
    **entonces** no se guarda nada, cada campo dice qué le falta, el foco va al
    primero con error y lo escrito se conserva.

## Escenarios

- Error: si no se pueden guardar las monedas, la ventana sigue en ese paso con
  lo marcado y dice `No pudimos guardar tus monedas. Intentá de nuevo.` Si no se
  puede guardar el egreso, la ventana sigue abierta con lo escrito y dice
  `No pudimos guardarlo. Intentá de nuevo.`
- Vacío: es justamente cuando aparece (criterio 1). Si después se elimina todo
  lo cargado, la ventana vuelve a aparecer la próxima vez que se entre, desde la
  pregunta si las monedas siguen guardadas.
- Mobile: a 320 px la lista de monedas, las opciones y los campos van uno debajo
  del otro, sin scroll horizontal, y con el teclado del teléfono abierto el
  campo con foco queda visible.

## Accesibilidad (WCAG 2.2 AA)

Ver `docs/sdd/accesibilidad.md`.

| Criterio | Qué tiene que poder hacer la persona | Cómo se comprueba usando la app |
|---|---|---|
| 1.3.1 Info y relaciones | Escuchar que las monedas son un grupo de casillas y las seis opciones un grupo del que se elige una; escuchar cada campo con su nombre y su ayuda | Recorrer con lector de pantalla |
| 1.4.3 y 1.4.11 Contraste | Leer los textos y distinguir casillas marcadas, la bloqueada, la opción elegida, campos, botones y foco | Revisar el contraste a mano |
| 1.4.10 Reflow | Usar la ventana a 320 px sin scroll horizontal | Achicar la ventana a 320 px |
| 2.1.1 Teclado | Marcar monedas, elegir una opción, completar, guardar y saltear sin mouse (criterios 5, 6, 8, 10 y 13 a 15) | Hacer el recorrido con teclado |
| 2.4.3 Orden del foco | Saber dónde queda el foco en cada paso (criterios 1, 6, 8, 11, 13 a 16) | Recorrer los criterios con teclado |
| 2.4.7 y 2.4.11 Foco visible y no tapado | Ver siempre dónde está el foco | Recorrer con `Tab` |
| 2.5.8 Tamaño del objetivo | Tocar cada casilla, cada opción y `Ahora no` sin errar | Usarlo con el dedo en un teléfono |
| 3.3.1 y 3.3.3 Errores | Saber qué campo falló y cómo corregirlo (criterio 16) | Guardar con campos vacíos |
| 4.1.2 Nombre, función, valor | Escuchar qué monedas están marcadas, que `Pesos` no se puede desmarcar y qué opción está elegida | Recorrer con lector de pantalla |
| 4.1.3 Mensajes de estado | Enterarse de que se guardó sin perder el foco (criterio 11) | Guardar con lector de pantalla |

## Textos de UI

| Lugar | Texto |
|---|---|
| Título de la ventana | `Empezá por acá` |
| Pregunta de monedas | `¿Con qué monedas cargás tus montos?` |
| Bajada de monedas | `Marcá las que uses. Las podés cambiar después en Mis monedas.` |
| Monedas | `Pesos ($)` · `Dólares (US$)` · `Euros (€)` · `Reales (R$)` |
| Botones del paso de monedas | `Continuar` · `Ahora no` |
| Pregunta | `¿Qué te preocupa más este mes?` |
| Bajada | `Cargá solo eso. El resto puede esperar.` |
| Opciones | `Tarjeta de crédito` · `Préstamo` · `Alquiler` · `Servicio` · `Familia o conocidos` · `Otro` |
| Campos | `Acreedor` · `Monto` · `Moneda` · `Vencimiento` |
| Ayuda de Acreedor | `Por ejemplo: Banco Galicia, el almacén, mi hermana` |
| Botones | `Guardar` · `Ahora no` |
| Aviso al saltear las monedas | `La moneda va a quedar en pesos. La podés cambiar después.` |
| Botones del aviso | `Seguir` · `Volver` |
| Errores por campo | `Escribí el acreedor.` · `Ingresá un monto válido.` · `Elegí la moneda.` · `Ingresá una fecha válida.` |
| Mensaje al guardar | `Listo, ya lo cargaste. Vence el 10 de diciembre de 2026.` |
| Error al guardar las monedas | `No pudimos guardar tus monedas. Intentá de nuevo.` |
| Error al guardar | `No pudimos guardarlo. Intentá de nuevo.` |

`Ahora no` no es un infinitivo como piden los CTAs: es una excepción pedida para
que saltear se sienta sin culpa. El paso de monedas usa `Continuar` y no
`Seguir` para no repetir el botón del aviso.

## Aclaraciones

- **Pregunta:** ¿cómo es el paso de monedas? → **Respuesta:** en la misma
  ventana, una lista corta y después la pregunta.
- **Pregunta:** si ya se guardaron las monedas y la app está vacía, ¿se repite
  el paso? → **Respuesta:** no, empieza por la pregunta.
- **Pregunta:** ¿se elige la moneda principal en este paso? → **Respuesta:**
  no, queda `Pesos`; se cambia en "Mis monedas".
- **Pregunta:** ¿se pueden agregar monedas propias? → **Respuesta:** no, solo
  desde "Mis monedas".
- **Pregunta:** ¿`Ahora no` en la pregunta avisa que queda en pesos?
  → **Respuesta:** no; el aviso es solo al saltear el paso de monedas.

## Preguntas abiertas

Deben quedar vacías antes de aprobar.

## Definition of Ready

- [x] Los criterios se pueden testear sin interpretar
- [x] El alcance entra en una iteración (8 tareas o menos)
- [x] No hay preguntas abiertas
- [x] Textos revisados contra voz y tono y glosario
- [x] Criterios de accesibilidad identificados
- [x] Sin referencias a código, componentes, HTML, ARIA, funciones ni datos internos
- [x] Se leyó `docs/sdd/learnings.md`
