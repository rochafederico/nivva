---
id: 005-empeza-por-aca
estado: borrador   # borrador | aprobada | implementada | baseline
issue: "#326"
---

# 005 — Empezá por acá: aprender a usar Nivva haciéndolo

## Historia

Como **persona que entra a Nivva por primera vez**, quiero **que la ayuda
me acompañe mientras cargo mis datos en las pantallas de siempre** para
**aprender a usar la app sola, sin depender de atajos**.

## Contexto

Las barreras que más se repiten en las encuestas son "no sé por dónde empezar"
y "me abruma el detalle" (`docs/investigacion/2026-11-14-benchmark-problema-real.md`).
Hoy la guía rápida solo muestra la pantalla: no enseña a cargar. Una ventana
que cargue por la persona la dejaría sin saber usar el formulario real, así
que la ayuda pasa a ser una lista de misiones que la persona hace ella misma.

## Alcance

- Incluye: la lista "Empezá por acá" que reemplaza a la guía rápida del ❓;
  que se abra sola al entrar con la app vacía; cinco misiones (cargar un
  ingreso, un gasto con vencimiento y un gasto, gestionar tus datos y
  conocer el Inicio); señalar en cada paso qué tocar y avanzar cuando la
  persona lo hace; marcar como hechas las misiones que ya se ven en los datos;
  cerrar la ayuda en cualquier momento.
- No incluye: cambiar los formularios, sus campos ni sus validaciones; una
  misión de "Mis monedas" (se suma cuando la 007 esté implementada); guardar
  el avance de la ayuda.

## Criterios de aceptación

"App vacía" es que no hay ningún egreso ni ingreso cargado. Una misión está
**hecha** cuando los datos muestran que ya se hizo: hay al menos un ingreso,
un gasto con vencimiento o un gasto, según la misión. No se guarda nada sobre
la ayuda: lo hecho se calcula cada vez.

### Abrir y cerrar

1. **Dado** la app vacía, **cuando** se abre Nivva o se recarga la página,
   **entonces** se abre la lista "Empezá por acá" con el foco en su título.
   Aparece cada vez que se entra con la app vacía.
2. **Dado** al menos un egreso o un ingreso cargado, **cuando** se abre Nivva,
   **entonces** la lista no se abre sola.
3. **Dado** cualquier pantalla, **cuando** se toca ❓ en el header,
   **entonces** se abre la lista "Empezá por acá", con o sin datos.
4. **Dado** la lista o cualquier paso de una misión, **cuando** se toca
   `Cerrar ayuda`, **entonces** la ayuda se cierra sin deshacer nada de lo
   que se guardó y el foco vuelve a ❓. `Escape` hace lo mismo en la lista y
   en los pasos fuera de una ventana.

### La lista

5. **Dado** la lista abierta, **cuando** se ve, **entonces** muestra
   `Empezá por acá`, debajo `Elegí qué querés aprender. Lo hacés vos y te
   vamos guiando.` y las misiones `Cargar un ingreso`, `Cargar un gasto con
   vencimiento`, `Cargar un gasto`, `Gestionar tus datos` y `Conocer el
   Inicio`, en ese orden, con `Cerrar ayuda` abajo.
6. **Dado** una misión de carga hecha, **cuando** se ve la lista, **entonces**
   muestra un tilde y `Hecho` junto a su nombre, y se puede elegir igual para
   volver a practicarla. `Gestionar tus datos` y `Conocer el Inicio` nunca
   llevan tilde.
7. **Dado** las tres misiones de carga hechas, **cuando** se ve la lista,
   **entonces** muestra arriba `Ya sabés lo básico. Podés volver acá desde ❓.`

### Hacer una misión

8. **Dado** la lista, **cuando** se elige una misión con el dedo, el mouse o
   el teclado, **entonces** la lista se cierra, el control del primer paso
   queda resaltado con una burbuja que dice qué hacer y `Paso 1 de N`, el
   resto de la pantalla queda atenuado y el foco va al control resaltado.
   Se anuncia la instrucción.
9. **Dado** un paso fuera de una ventana, **cuando** la persona toca el
   control resaltado, **entonces** pasa lo de siempre (se abre el menú o la
   ventana) y la ayuda muestra el paso siguiente. Mientras tanto solo
   responden el control resaltado y `Cerrar ayuda`.
10. **Dado** que se abrió una ventana de la misión, **cuando** se ve,
    **entonces** queda resaltada la ventana entera y todo lo de adentro
    funciona como siempre. Dentro de la ventana, una burbuja señala el
    elemento del paso actual con su instrucción, `Paso X de N` y `Cerrar
    ayuda`, sin tapar ese elemento.
11. **Dado** un formulario de la misión, **cuando** se ve, **entonces** el
    paso actual es el primer campo obligatorio que falta completar, en el
    orden del formulario. Cuando se completa y se sale del campo, la ayuda
    pasa al siguiente que falte. Si se completan en otro orden, salta los ya
    completos. Con todos completos, el paso es el botón que guarda. Los
    campos opcionales no son pasos. El formulario valida y avisa los errores
    como siempre.
12. **Dado** el formulario completo, **cuando** se guarda, **entonces** se
    guarda como siempre, se anuncia `¡Listo! Ya sabés cargar <misión>.` y
    se abre la lista con esa misión hecha. Arriba de las misiones, en lugar
    de la bajada, pregunta `¿Te ayudo con algo más?`. El foco va a la primera
    misión sin hacer, o a `Cerrar ayuda` si están todas. Lo mismo pasa al
    terminar cualquier misión.
13. **Dado** un paso con opciones, **cuando** se toca una que no es la
    resaltada, **entonces** la ayuda sigue con los pasos de esa opción. Si
    en `Elegí Ingreso.` se toca Egreso, el paso siguiente es `Elegí el tipo
    de egreso.` con las dos opciones resaltadas, y la misión pasa a ser la
    del tipo que se elija.
14. **Dado** una misión empezada, **cuando** se cierra la ventana de la
    misión (su `Cancelar`, `Escape` o la cruz), **entonces** la ayuda no se
    cierra: vuelve al paso 1 de la misión, con el foco en su control
    resaltado. Lo que tiene su propio `Cancelar` dentro de la ventana, como
    la fila de un monto, no reinicia la misión.

### Las misiones

Cada campo es un paso con la instrucción `Completá <campo>.`

15. `Cargar un ingreso` (7 pasos): `Tocá + para agregar.`, `Elegí
    Ingreso.`, Descripción, Monto, Moneda, Fecha y `Tocá Agregar ingreso.`
16. `Cargar un gasto con vencimiento` (11 pasos): `Tocá + para agregar.`,
    `Elegí Egreso.`, `Elegí Gasto con vencimiento.`, Acreedor, Tipo de deuda,
    `Tocá Agregar monto.`, Monto, Moneda, Vencimiento, `Tocá Listo.` y `Tocá
    Guardar. Si tenés más vencimientos, agregá otro monto o duplicá este.`
    Con al menos un monto listo, la ayuda acompaña lo que se toque:
    - Otro `Agregar monto` o `Editar`: Monto, Moneda, Vencimiento y `Tocá
      Listo.`, y vuelve al paso de guardar.
    - `Duplicar`: `Elegí la nueva fecha de vencimiento y tocá Duplicar.`, y
      vuelve al paso de guardar. Cerrar esa ventana con `Cancelar` o
      `Escape` también vuelve al paso de guardar, sin reiniciar la misión.
    - `Eliminar` o cancelar la fila: si no queda ningún monto, el paso
      vuelve a `Tocá Agregar monto.`
    - El interruptor de pagado funciona como siempre, sin paso propio.
17. `Cargar un gasto` (8 pasos): `Tocá + para agregar.`, `Elegí Egreso.`,
    `Elegí Gasto.`, Descripción, Monto, Moneda, Fecha y `Tocá Agregar gasto.`
18. `Gestionar tus datos`: `Abrí tu menú de usuario.`, `Elegí Mis
    datos.` y `Elegí qué querés hacer con tus datos.`, con `Exportar
    datos`, `Importar datos` y `Eliminar todo` resaltados. Sigue según la
    opción:
    - Exportar (3 pasos): termina al tocarla. Se anuncia `¡Listo! Guardá ese
      archivo en un lugar seguro.` y se abre la lista. Si la descarga falla,
      se ve el aviso de siempre.
    - Importar (5 pasos): `Tocá Seleccionar archivo.` y `Revisá lo que vas a
      importar y tocá Importar datos.` Termina al importar: se anuncia
      `¡Listo! Ya sabés importar una copia.` y se abre la lista con las
      misiones hechas según lo importado. Si el archivo no sirve, se ve el
      error de siempre y el paso vuelve a `Tocá Seleccionar archivo.`
    - Eliminar todo (3 pasos): la burbuja sobre `Eliminar todo` dice `Esto
      borra todos tus egresos e ingresos y no se puede deshacer.` Al tocarlo,
      la ayuda se cierra y aparece la confirmación de siempre. Si se
      confirma, la app queda vacía y vale el criterio 1.
19. `Conocer el Inicio`: recorre los pasos de la guía rápida de hoy, con sus
    mismos textos, avanzando con `Siguiente` y volviendo con `Anterior`. En el
    último, `Volver a la lista` abre la lista.

## Escenarios

- Error: si un formulario no puede guardar, muestra su error de siempre y la
  ayuda sigue en el paso del botón que guarda.
- Vacío: si se elimina todo, ninguna misión queda hecha y la lista se abre
  sola la próxima vez que se entre.
- Datos importados: al restaurar una copia, las misiones se marcan según lo
  que trae.
- Mobile: a 320 px la burbuja no tapa el control resaltado ni sale de la
  pantalla, y en el formulario la burbuja no tapa los campos con el
  teclado abierto.
- PC: la burbuja aparece junto al control, del lado donde entra.

## Accesibilidad (WCAG 2.2 AA)

Ver `docs/sdd/accesibilidad.md`.

| Criterio | Qué tiene que poder hacer la persona | Cómo se comprueba usando la app |
|---|---|---|
| 1.3.1 Info y relaciones | Escuchar la lista como un grupo de misiones y cuáles están hechas | Recorrer con lector de pantalla |
| 1.4.3 y 1.4.11 Contraste | Leer la burbuja y distinguir el control resaltado sobre lo atenuado | Revisar el contraste a mano |
| 1.4.10 Reflow | Hacer cada misión a 320 px sin scroll horizontal | Achicar la ventana a 320 px |
| 2.1.1 Teclado | Elegir, hacer y cerrar cada misión sin mouse (criterios 4, 8 a 11, 13 y 14) | Hacer cada misión con teclado |
| 2.4.3 Orden del foco | Saber dónde queda el foco en cada paso (criterios 1, 4, 8, 11, 12 y 14) | Recorrer los criterios con teclado |
| 2.4.7 y 2.4.11 Foco visible y no tapado | Que la burbuja nunca tape el foco | Recorrer con `Tab` |
| 2.5.8 Tamaño del objetivo | Tocar cada misión y `Cerrar ayuda` sin errar | Usarlo con el dedo en un teléfono |
| 4.1.2 Nombre, función, valor | Escuchar si una misión está hecha | Recorrer la lista con lector de pantalla |
| 4.1.3 Mensajes de estado | Escuchar la instrucción de cada paso y el aviso al terminar | Hacer una misión con lector de pantalla |

## Textos de UI

| Lugar | Texto |
|---|---|
| Título de la lista | `Empezá por acá` |
| Bajada | `Elegí qué querés aprender. Lo hacés vos y te vamos guiando.` |
| Misiones | `Cargar un ingreso` · `Cargar un gasto con vencimiento` · `Cargar un gasto` · `Gestionar tus datos` · `Conocer el Inicio` |
| Marca de hecha | `Hecho` |
| Al terminar una misión | `¿Te ayudo con algo más?` |
| Todo hecho | `Ya sabés lo básico. Podés volver acá desde ❓.` |
| Contador | `Paso 3 de 7` |
| Pasos | `Tocá + para agregar.` · `Elegí Ingreso.` · `Elegí Egreso.` · `Elegí Gasto con vencimiento.` · `Elegí Gasto.` · `Abrí tu menú de usuario.` · `Elegí Mis datos.` · `Elegí qué querés hacer con tus datos.` · `Tocá Seleccionar archivo.` · `Revisá lo que vas a importar y tocá Importar datos.` · `Elegí el tipo de egreso.` · `Completá <campo>.` · `Tocá Agregar monto.` · `Tocá Listo.` · `Tocá Agregar ingreso.` · `Tocá Agregar gasto.` · `Tocá Guardar. Si tenés más vencimientos, agregá otro monto o duplicá este.` · `Elegí la nueva fecha de vencimiento y tocá Duplicar.` |
| Al terminar una carga | `¡Listo! Ya sabés cargar un ingreso.` · `… un gasto con vencimiento.` · `… un gasto.` |
| Al terminar con tus datos | `¡Listo! Guardá ese archivo en un lugar seguro.` · `¡Listo! Ya sabés importar una copia.` |
| Aviso antes de eliminar todo | `Esto borra todos tus egresos e ingresos y no se puede deshacer.` |
| Botones | `Cerrar ayuda` · `Siguiente` · `Anterior` · `Volver a la lista` |
| Botón ❓ (nombre hablado) | `Abrir ayuda` |

## Aclaraciones

- **Pregunta:** ¿la ayuda carga por la persona o la acompaña? → **Respuesta:**
  la acompaña en las pantallas reales, como en los juegos: dice qué tocar y
  avanza cuando la persona lo hace. Siempre se puede cerrar.
- **Pregunta:** ¿qué misiones? → **Respuesta:** cargar un ingreso, un gasto
  con vencimiento y un gasto, gestionar tus datos y conocer el Inicio.
  La persona elige por cuál empezar.
- **Pregunta:** ¿cómo acompaña dentro de una ventana? → **Respuesta:**
  resalta la ventana entera y señala un paso por vez: cada campo obligatorio
  y al final el botón que guarda. El formulario valida como siempre.
- **Pregunta:** ¿qué pasa con la guía rápida del ❓? → **Respuesta:** pasa a
  ser "Empezá por acá". Su recorrido actual queda como la misión `Conocer el
  Inicio`, sin tilde.
- **Pregunta:** ¿se guarda el avance? → **Respuesta:** no, se calcula con los
  datos. Si hay ingresos, esa misión está hecha. Igual se puede repetir.
- **Pregunta:** ¿se abre sola? → **Respuesta:** sí, cada vez que se entra con
  la app vacía. Después, solo desde ❓.
- **Pregunta:** ¿cómo se marca la copia de seguridad, que no deja rastro en
  los datos? → **Respuesta:** `Gestionar tus datos` no lleva tilde y queda
  siempre disponible.
- **Pregunta:** ¿qué pasa si se toca una opción que no es la resaltada? →
  **Respuesta:** la ayuda cambia a ese flujo. Por eso exportar, importar y
  eliminar todo son una sola misión con tres caminos.
- **Pregunta:** ¿qué pasa al terminar una tarea? → **Respuesta:** la ayuda
  ofrece más opciones: vuelve a la lista con `¿Te ayudo con algo más?`.
- **Pregunta:** ¿la ayuda acompaña los caminos internos del gasto con
  vencimiento? → **Respuesta:** sí: otro monto, editar, duplicar y eliminar.
  Además sugiere agregar o duplicar si hay más vencimientos. Cerrar la
  ventana de Duplicar no reinicia la misión.
- **Pregunta:** ¿la ayuda acompaña eliminar todo? → **Respuesta:** sí, hasta
  la confirmación de siempre, avisando que no se puede deshacer.
- **Pregunta:** ¿incluye "Mis monedas"? → **Respuesta:** no por ahora. Se suma
  cuando la 007 esté implementada, como misión propia: en el menú de usuario
  `Mis monedas` y `Mis datos` (antes Configuración) son opciones hermanas.
- **Pregunta:** ¿qué pasa si la persona cancela a mitad de una misión? →
  **Respuesta:** si se cierra la ventana, la ayuda vuelve al paso 1 de esa
  misión. El `Cancelar` de la fila de un monto tiene su propia interacción y
  no reinicia nada.
- **Pregunta:** ¿qué hace `Escape` en un paso fuera de una ventana? →
  **Respuesta:** cierra la ayuda.
- **Pregunta:** ¿qué pasa si falla la descarga de la copia? → **Respuesta:**
  se ve el aviso de error de siempre; no cambia nada en la ayuda.
- **Pregunta:** ¿"guía", "tour" o "ayuda"? → **Respuesta:** "ayuda", como el
  ❓. Las guías del repo prefieren no usar anglicismos y piden CTAs con verbo
  en infinitivo: `Abrir ayuda` y `Cerrar ayuda`.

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
