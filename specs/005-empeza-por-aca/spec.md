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
    guarda como siempre, se anuncia `¡Listo! Ya sabés cargar <misión>.`, se
    abre la lista con esa misión hecha y el foco va a la primera misión sin
    hacer, o a `Cerrar ayuda` si están todas.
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
    Guardar.` Si se cancela la fila del monto, el paso vuelve a `Tocá Agregar
    monto.`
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

- Error: si no se puede guardar, la ventana sigue abierta con lo escrito y dice
  `No pudimos guardarlo. Intentá de nuevo.`
- Vacío: es justamente cuando aparece (criterio 1). Si después se elimina todo, la
  ventana vuelve a aparecer la próxima vez que se entre.
- Mobile: a 320 px las opciones y los campos van uno debajo del otro, sin scroll
  horizontal, y con el teclado del teléfono abierto el campo con foco queda visible.

## Accesibilidad (WCAG 2.2 AA)

Ver `docs/sdd/accesibilidad.md`.

| Criterio | Qué tiene que poder hacer la persona | Cómo se comprueba usando la app |
|---|---|---|
| 1.3.1 Info y relaciones | Escuchar la pregunta y que las seis opciones son un grupo del que se elige una; escuchar cada campo con su nombre y su ayuda | Recorrer con lector de pantalla |
| 1.4.3 y 1.4.11 Contraste | Leer los textos y distinguir la opción elegida, campos, botones y foco | Revisar el contraste a mano |
| 1.4.10 Reflow | Usar la ventana a 320 px sin scroll horizontal | Achicar la ventana a 320 px |
| 2.1.1 Teclado | Elegir una opción, completar, guardar y saltear sin mouse (criterios 5, 7, 10 y 11) | Hacer el recorrido con teclado |
| 2.4.3 Orden del foco | Saber dónde queda el foco en cada paso (criterios 1, 5, 8, 10, 11 y 12) | Recorrer los criterios con teclado |
| 2.4.7 y 2.4.11 Foco visible y no tapado | Ver siempre dónde está el foco | Recorrer con `Tab` |
| 2.5.8 Tamaño del objetivo | Tocar cada opción y `Ahora no` sin errar | Usarlo con el dedo en un teléfono |
| 3.3.1 y 3.3.3 Errores | Saber qué campo falló y cómo corregirlo (criterio 12) | Guardar con campos vacíos |
| 4.1.2 Nombre, función, valor | Escuchar qué opción está elegida | Elegir una opción con lector de pantalla |
| 4.1.3 Mensajes de estado | Enterarse de que se guardó sin perder el foco (criterio 8) | Guardar con lector de pantalla |

## Textos de UI

| Lugar | Texto |
|---|---|
| Título de la ventana | `Empezá por acá` |
| Pregunta | `¿Qué te preocupa más este mes?` |
| Bajada | `Cargá solo eso. El resto puede esperar.` |
| Opciones | `Tarjeta de crédito` · `Préstamo` · `Alquiler` · `Servicio` · `Familia o conocidos` · `Otro` |
| Campos | `Acreedor` · `Monto` · `Moneda` · `Vencimiento` |
| Ayuda de Acreedor | `Por ejemplo: Banco Galicia, el almacén, mi hermana` |
| Opciones de moneda | `Pesos` · `Dólares` |
| Botones | `Guardar` · `Ahora no` |
| Aviso al saltear | `La moneda va a quedar en pesos. La podés cambiar después.` |
| Botones del aviso | `Seguir` · `Volver` |
| Errores por campo | `Escribí el acreedor.` · `Ingresá un monto válido.` · `Elegí la moneda.` · `Ingresá una fecha válida.` |
| Mensaje al guardar | `Listo, ya lo cargaste. Vence el 10 de diciembre de 2026.` |
| Error al guardar | `No pudimos guardarlo. Intentá de nuevo.` |

`Ahora no` no es un infinitivo como piden los CTAs: es una excepción pedida para
que saltear se sienta sin culpa.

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
