---
id: 008-lista-con-vista-aparte
estado: borrador   # borrador | aprobada | implementada | baseline
issue: "#377"
---

# 008 — Una lista dentro de una ventana: crear y editar en una vista aparte

## Historia

Como **persona que carga montos o monedas**, quiero **que toda ventana con una
lista funcione igual: lo que toco en la lista se guarda en el momento, y para
crear o editar se abre una vista aparte con su `Guardar`** para **saber siempre
qué quedó guardado y no perder lo que escribí**.

## Contexto

En "Agregar egreso" y "Editar egreso" hay un formulario dentro de otro: el monto
se abre en su fila con `Listo` y nada se guarda hasta el `Guardar` del pie. Mis
monedas tenía el mismo problema y la 007 lo resolvió con este patrón. Esta spec
lo hace la regla común y lo lleva al gasto con vencimiento, que además deja de
tener dos ventanas (detalle y edición) para lo mismo.

## Alcance

- Incluye: el patrón común; una sola ventana del egreso con vencimiento, que
  reemplaza "Detalle del egreso" y "Editar egreso"; crear el egreso con su primer
  monto; agregar, editar, duplicar, eliminar y marcar montos guardando en el
  momento; migas de pan en lugar de `← Volver`, también en Mis monedas.
- No incluye: Refinanciar (spec 004) y Mis datos, que siguen abriendo su propia
  ventana (van en otra spec); otros cambios en Mis monedas, que ya cumple el
  patrón (spec 007, criterios 4 y 7 a 11); cifra con coma decimal y fecha `dd/mm/aaaa` (#282);
  gastos e ingresos, que no tienen lista.
- Reemplaza los criterios 5 y 10 de la spec 001 en lo que dicen de abrir y del
  foco al cancelar, el criterio 4 de la 001 en "queda así cuando se guarda el
  egreso" y toda la spec 002. En la spec 007, criterios 7 y 11, las migas de
  pan reemplazan a `← Volver`.

## Criterios de aceptación

Monto y fecha visibles y hablados, fila de monto y menú ⋮ como en las specs 001
y 007. "Vista" es el contenido de la ventana: la ventana es siempre la misma y
lo que cambia es lo que muestra.

### El patrón común

1. **Dado** una ventana con una lista, **cuando** se activa un interruptor de una
   fila o se elige `Duplicar` o `Eliminar` en su ⋮, **entonces** se guarda en ese
   momento. La ventana no tiene `Guardar` ni `Cancelar` en el pie: se cierra con
   `✕` o `Escape` y el foco vuelve a lo que la abrió.
2. **Dado** la lista, **cuando** se toca `+ Agregar …` o `Editar`, **entonces**
   la lista se reemplaza por una vista con migas de pan arriba, los campos y
   abajo `Cancelar` y `Guardar`, y el foco va al primer campo. Las migas dicen
   el título de la ventana y el de la vista (`Banco Galicia › Editar monto`,
   `Mis monedas › Nueva moneda`). El primero es un enlace que vuelve a la lista;
   el último no es enlace y el lector lo anuncia como la página actual.
3. **Dado** la vista con los campos completos, **cuando** se toca `Guardar` o se
   presiona `Enter`, **entonces** se guarda, vuelve la lista con lo nuevo, el foco
   va al control de ese elemento que dice cada caso y se anuncia sin mover el foco.
4. **Dado** la vista, **cuando** se toca `Cancelar` o el enlace de las migas, o se presiona
   `Escape`, **entonces** vuelve la lista sin guardar y el foco va al botón que
   abrió la vista. Si se cambió algo, antes aparece `Tenés cambios sin guardar.`
   con `Seguir editando` y `Descartar`, como en la spec 007, criterio 11.
5. **Dado** un campo vacío o inválido, **cuando** se intenta guardar, **entonces**
   no se guarda, el campo dice qué le falta y el foco va al primero con error.
6. **Dado** un teléfono, **cuando** se abre la ventana, **entonces** ocupa toda
   la pantalla.

### Crear un gasto con vencimiento

7. **Dado** "¿Qué tipo de egreso?" (spec 003), **cuando** se elige
   `Gasto con vencimiento`, **entonces** se ve la vista `Nuevo egreso`, sin migas, con
   `Acreedor`, `Tipo de deuda`, `Notas` y, debajo de `Primer monto`, `Monto`,
   `Moneda` y `Vencimiento`, con `Cancelar` y `Guardar`. El foco va a `Acreedor`.
8. **Dado** `Nuevo egreso` completo, **cuando** se guarda, **entonces** el
   egreso queda guardado con ese monto, la ventana pasa a la vista del egreso
   (criterio 9), el foco va a `+ Agregar monto` y se anuncia
   `Agregamos el egreso de <acreedor>.`

### La vista del egreso

9. **Dado** un gasto con vencimiento, **cuando** se toca uno de sus montos en el
   Inicio, o se toca o se elige `Editar` en Acreedores, **entonces** se abre su
   ventana, con el acreedor como título (`Banco Galicia`) y: el total pendiente, `Acreedor`, `Tipo de deuda`, `Notas` y
   `Editar datos`; la lista "Montos" de la spec 001 con `+ Agregar monto` debajo;
   `Refinanciar` si corresponde (spec 004) y el historial de refinanciación.
   Ya no hay ventana "Editar egreso" ni botones `Editar` y `Cerrar` en el pie.
10. **Dado** un monto, **cuando** se cambia su interruptor de pagado, **entonces**
    se guarda en ese momento, el total pendiente se actualiza y el foco queda en
    el interruptor. Al cerrar la ventana, el Inicio ya muestra el cambio.

### Montos

11. **Dado** la lista, **cuando** se toca `+ Agregar monto`, o `Editar` en el ⋮
    de un monto, **entonces** se ve la vista `Nuevo monto` o `Editar monto` con
    `Monto`, `Moneda` y `Vencimiento`, vacíos o con lo que tenía. `Moneda` es
    como en la spec 007, criterio 12.
12. **Dado** `Nuevo monto` o `Editar monto` guardado, **cuando** vuelve la lista,
    **entonces** el monto está en su lugar por vencimiento, sin marcar como pagado
    si es nuevo y como estaba si se editó, el foco va a su ⋮ y se anuncia
    `Monto agregado. Vence el <fecha hablada>.` o `Monto actualizado.`
13. **Dado** un monto, **cuando** se duplica o se elimina, **entonces** pasa lo
    de los criterios 6 a 11 de la spec 001 y el cambio ya queda guardado.

### Datos del egreso

14. **Dado** la vista del egreso, **cuando** se toca `Editar datos`, **entonces**
    se ve la vista `Editar egreso` con `Acreedor`, `Tipo de deuda` y `Notas`. Al
    guardar, el foco va a `Editar datos` y se anuncia `Guardamos los cambios.`

## Escenarios

- Error: si algo no se puede guardar, el interruptor vuelve a como estaba, o la
  vista sigue abierta con lo escrito, y dice
  `No pudimos guardar el egreso. Intentá de nuevo.`
- Vacío: se puede eliminar el último monto desde la lista; el egreso queda sin
  montos y la lista dice `Todavía no agregaste montos. Agregá el primero.`
- Mobile: a 320 px los campos van uno debajo del otro, sin scroll horizontal, y
  con el teclado abierto el campo con foco queda visible.
- Lo ya guardado: los egresos existentes se abren igual; no cambia la copia de
  seguridad.

## Accesibilidad (WCAG 2.2 AA)

Ver `docs/sdd/accesibilidad.md`.

| Criterio | Qué tiene que poder hacer la persona | Cómo se comprueba usando la app |
|---|---|---|
| 1.3.1 Info y relaciones | Escuchar las migas de pan, cuál es la vista actual, los datos del egreso y los campos con su nombre | Recorrer con lector de pantalla |
| 1.4.10 Reflow | Usar la ventana y sus vistas a 320 px sin scroll horizontal | Achicar la ventana a 320 px |
| 2.1.1 Teclado | Crear, editar, marcar, duplicar, eliminar, volver y cerrar sin mouse | Hacer el recorrido con teclado |
| 2.4.3 Orden del foco | Saber dónde queda el foco en cada paso (criterios 1 a 4, 8, 10, 12 y 14) | Recorrer los criterios con teclado |
| 2.4.7 y 2.4.11 Foco visible y no tapado | Ver siempre el foco, sin que lo tape el encabezado | Recorrer con `Tab` una lista larga |
| 2.5.8 Tamaño del objetivo | Tocar el enlace de las migas, `Editar datos`, el interruptor y el ⋮ sin errar | Usarlo con el dedo en un teléfono |
| 3.3.1 y 3.3.3 Errores | Saber qué campo falló y cómo corregirlo (criterio 5) | Guardar con campos vacíos |
| 4.1.3 Mensajes de estado | Enterarse de que se guardó sin perder el foco (criterios 8, 12 y 14) | Guardar con lector de pantalla |

## Textos de UI

| Lugar | Texto |
|---|---|
| Título de la ventana del egreso | `<acreedor>` |
| Títulos de las vistas | `Nuevo egreso` · `Nuevo monto` · `Editar monto` · `Editar egreso` |
| Migas de pan | `<acreedor> › <vista>` · `Mis monedas › Nueva moneda` · `Mis monedas › Editar moneda` |
| Sección del primer monto | `Primer monto` |
| Botones | `+ Agregar monto` · `Editar datos` · `Cancelar` · `Guardar` |
| Campos | `Acreedor` · `Tipo de deuda` · `Notas` · `Monto` · `Moneda` · `Vencimiento` (como hoy) |
| Errores de los campos del monto | `Ingresá un monto válido.` · `Seleccioná una moneda.` · `Ingresá una fecha válida.` |
| Mensajes | `Agregamos el egreso de <acreedor>.` · `Monto agregado. Vence el <fecha hablada>.` · `Monto actualizado.` · `Guardamos los cambios.` |
| Aviso al salir de una vista | `Tenés cambios sin guardar.` · `Seguir editando` · `Descartar` |
| Error al guardar | `No pudimos guardar el egreso. Intentá de nuevo.` |
| Se elimina | `Listo` · `Agregá al menos un monto para guardar el egreso.` · `Detalle del egreso` · `Cerrar` · `← Volver` · el pie `Cancelar` y `Guardar` del egreso |

## Aclaraciones

- **Pregunta:** ¿qué es el patrón? → **Respuesta:** una lista dentro de una
  ventana que abre otro formulario; Mis monedas y el gasto con vencimiento son
  dos casos y se unifican.
- **Pregunta:** ¿cómo se ve en el egreso? → **Respuesta:** una sola ventana del
  egreso; la lista se guarda en el momento y el monto se crea o edita aparte.
- **Pregunta:** ¿cómo se crea un egreso? → **Respuesta:** en una vista con sus
  datos y el primer monto; el resto se agrega desde la lista.
- **Pregunta:** ¿la fila de monto cambia? → **Respuesta:** no: interruptor, que
  ahora guarda al tocarlo, y ⋮ con `Editar`, `Duplicar` y `Eliminar`.
- **Pregunta:** ¿entran Refinanciar y Mis datos? → **Respuesta:** no, van en
  otra spec. Las reglas del sistema de diseño van en un PR de documentación.
- **Pregunta:** ¿cómo se vuelve de una vista y qué título lleva la ventana del
  egreso? → **Respuesta:** migas de pan, con el acreedor como título.
- **Pregunta:** ¿se puede eliminar el último monto? → **Respuesta:** sí, desde
  la lista.

## Preguntas abiertas

Deben quedar vacías antes de aprobar.

## Definition of Ready

- [x] Los criterios se pueden testear sin interpretar
- [ ] El alcance entra en una iteración (8 tareas o menos): lo confirma el plan
- [x] No hay preguntas abiertas
- [x] Textos revisados contra voz y tono y glosario
- [x] Criterios de accesibilidad identificados
- [x] Sin referencias a código, componentes, HTML, ARIA, funciones ni datos internos
- [x] Se leyó `docs/sdd/learnings.md`
