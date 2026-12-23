---
id: 007-mis-monedas
estado: aprobada   # borrador | aprobada | implementada | baseline
issue: "#339"
---

# 007 — Mis monedas: elegir con qué monedas cargo

## Historia

Como **persona que maneja plata en más de una moneda**, quiero **elegir con
qué monedas cargo mis montos e ingresos** para **ver solo las que uso, con su
nombre y su signo**.

## Contexto

Hoy Nivva solo ofrece `ARS` y `USD`, con el código y no con el nombre. Es la
primera spec del refactor hacia un solo movimiento: la moneda pasa a ser algo
que la persona configura. La 005 va a usar esta configuración como su primer
paso cuando se rehaga.

## Alcance

- Incluye: la opción `Mis monedas` en el menú de usuario, al lado de
  `Configuración`, que pasa a llamarse `Mis datos`; elegir entre
  Pesos, Dólares, Euros y Reales; agregar monedas propias con nombre y signo;
  editar el nombre y el signo de una moneda propia; dejar de usar una moneda
  sin montos ni ingresos; elegir la moneda principal, la que se ve en el Inicio; ver el
  nombre en el campo `Moneda` y el signo en cada cifra.
- No incluye: cambiar "Empezá por acá" (lo hace la 005), cambiar qué
  muestra la Deuda total (sigue separada por moneda), tipos de cambio ni
  convertir entre monedas, ni borrar una moneda propia de la lista.

## Criterios de aceptación

Monto visible y hablado como en la spec 001, con el signo y el nombre de cada
moneda: `$` y peso, `US$` y dólar, `€` y euro, `R$` y real. Una moneda propia
se ve con su signo y se dice con su nombre tal como se escribió, sin cambiarlo
a singular. "Ya usaba Nivva" es tener al menos un egreso o un ingreso cargado
la primera vez que se abre esta versión. Cada cambio se guarda en el momento:
la ventana no tiene `Guardar`.

### Abrir

1. **Dado** el menú de usuario, **cuando** se abre, **entonces** tiene
   `Mis monedas` y `Mis datos`, en ese orden. `Mis datos` abre la ventana que
   antes se llamaba `Configuración`, con el título `Mis datos`. Al tocar
   `Mis monedas` se abre la ventana "Mis monedas" con el foco en su título.
2. **Dado** la ventana abierta, **cuando** se ve, **entonces** muestra
   `Elegí con qué monedas cargás tus montos e ingresos.`, el campo
   `Moneda principal` y la lista `Pesos ($)`, `Dólares (US$)`, `Euros (€)` y
   `Reales (R$)`, después las monedas propias en el orden en que se
   agregaron, cada una con su interruptor, y abajo `+ Agregar moneda`. Se
   cierra con `✕` o `Escape`, sin pie de botones. En el teléfono ocupa toda
   la pantalla.
3. **Dado** que nunca se cambió "Mis monedas", **cuando** se abre,
   **entonces** viene activada solo `Pesos`, o `Pesos` y `Dólares` si ya
   usaba Nivva.

### Elegir

4. **Dado** la lista, **cuando** se activa o desactiva un interruptor con el
   dedo, el mouse o `Espacio`, **entonces** se guarda en ese momento y el foco
   queda en él.
5. **Dado** la ventana, **cuando** se ve, **entonces** `Moneda principal`,
   con la ayuda `Es la que ves en el Inicio.`, ofrece las monedas activadas
   por su nombre y en el orden de la lista, y viene con la principal, que
   arranca en `Pesos`. Al elegir otra se guarda en ese momento y el foco queda
   en el campo. Una moneda desactivada deja de estar en el campo. La
   principal no se puede desactivar y dice `No la podés quitar: es la principal.`
6. **Dado** una moneda con al menos un monto o un ingreso cargado, **cuando**
   se ve, **entonces** está activada, no se puede desactivar y dice
   `No la podés quitar: la usás en lo que ya cargaste.` Si además es la
   principal, dice solo esto. Un interruptor que no se puede desactivar se ve
   con el mismo contraste que los demás y sin otra marca.

### Agregar y editar

7. **Dado** la lista, **cuando** se toca `+ Agregar moneda`, **entonces** la
   lista se reemplaza por la vista `Nueva moneda`, con `← Volver`, los campos
   `Nombre` y `Signo`, la vista previa `Así se ve: <signo> 1.500,00` y abajo
   `Cancelar` y `Guardar`, y el foco va a `Nombre`. `Nombre` tiene la ayuda
   `Por ejemplo: Pesos chilenos` y `Signo` la ayuda `Por ejemplo: CLP$`.
8. **Dado** los dos campos completos, **cuando** se toca `Guardar` o se
   presiona `Enter`, **entonces** la moneda se guarda, vuelve la lista con
   ella al final y activada, el foco va a su interruptor y se anuncia sin
   mover el foco `Agregamos <nombre>.`
9. **Dado** una moneda propia, **cuando** se toca `Editar` en ella,
   **entonces** se ve la vista `Editar moneda`, como la del criterio 7, con
   lo que tiene. Si tiene montos o ingresos, dice `Lo que ya cargaste se va
   a ver con el nombre y el signo nuevos.` Al guardar vuelve la lista con lo
   nuevo, el foco va a su `Editar` y se anuncia `Guardamos <nombre>.`
   `Pesos`, `Dólares`, `Euros` y `Reales` no tienen `Editar`.
10. **Dado** `Nombre` o `Signo` vacíos, o un nombre o un signo que ya están
    en la lista sin importar mayúsculas, **cuando** se intenta guardar,
    **entonces** no se guarda, el campo dice qué le falta y el foco va al
    primero con error. `Nombre` no deja escribir más de 20 caracteres ni
    `Signo` más de 4.
11. **Dado** la vista `Nueva moneda` o `Editar moneda`, **cuando** se toca
    `Cancelar` o `← Volver`, o se presiona `Escape`, **entonces** vuelve la
    lista sin guardar y el foco va al botón que abrió la vista. Si se escribió
    algo, antes aparece `Tenés cambios sin guardar.` con `Seguir editando` y
    `Descartar`, y el foco va al aviso; `Seguir editando` o `Escape` lo
    cierran y el foco vuelve al campo donde estaba.

### Usar y salir

12. **Dado** monedas guardadas, **cuando** se abre cualquier formulario con
    el campo `Moneda`, **entonces** ofrece solo las monedas activadas, por su
    nombre y en el orden de la lista, y viene sin elegir. Al editar algo
    ya cargado, viene con su moneda.
13. **Dado** la lista, **cuando** se toca `✕` o se presiona `Escape`,
    **entonces** la ventana se cierra y el foco vuelve al botón del menú de
    usuario.
14. **Dado** una copia de seguridad, **cuando** se hace, **entonces** incluye
    las monedas y cuál es la principal. **Cuando** se restaura una hecha antes de esta versión,
    **entonces** quedan `Pesos` y `Dólares` y las que usen sus datos, con
    `Pesos` como principal.
    **Cuando** se elige la copia para importarla, **entonces** la vista previa
    muestra `Monedas:` con sus nombres y marca la principal, por ejemplo
    `Monedas: Pesos (principal), Dólares`. Si la copia es de antes de esta
    versión, esa línea no aparece.
    Arriba cuenta lo que trae la copia, con las mismas palabras que el
    aviso al terminar de importar, aunque alguno sea 0:
    `3 egresos · 2 ingresos · 2 monedas`. Las monedas son las de la línea
    `Monedas:`; con una copia de antes de esta versión no se cuentan. Si
    todo se importa bien, el aviso da los mismos números:
    `Importación exitosa: 3 egresos, 2 ingresos, 2 monedas.` Ya no cuenta
    montos, y la línea `Ingresos:` aparece siempre, con `Ninguno` si no hay.

### Moneda principal en el Inicio

15. **Dado** una moneda principal guardada, **cuando** se ve el Inicio,
    **entonces** los indicadores muestran las cifras con el signo de esa
    moneda y suman solo lo cargado en ella, sin convertir las otras. Si no
    hay nada cargado en ella, muestran cero con su signo.
16. **Dado** montos o ingresos cargados en otras monedas, **cuando** se ve el
    Inicio, **entonces** debajo de los indicadores dice
    `Solo se suma lo cargado en <nombre de la principal>.`

### Eliminar todo

17. **Dado** datos o monedas guardadas, **cuando** se confirma `Eliminar todo`
    en `Mis datos`, **entonces** se vacía toda la base, también las monedas, y
    al volver al Inicio quedan como al abrir Nivva por primera vez: `Pesos`
    elegida y como principal. Si había monedas guardadas, el mensaje de lo
    eliminado nombra `Monedas`. La confirmación no cambia.

## Escenarios

- Error: si un cambio no se puede guardar, el interruptor o el campo vuelve a
  como estaba, o la vista sigue abierta con lo escrito, y dice `No pudimos
  guardar tus monedas. Intentá de nuevo.`
- Vacío: con la app vacía y sin tocar "Mis monedas", el campo `Moneda` ofrece
  `Pesos`.
- Mobile: a 320 px la lista y los campos van uno debajo del otro, sin scroll
  horizontal, y con el teclado abierto el campo con foco queda visible.

## Accesibilidad (WCAG 2.2 AA)

Ver `docs/sdd/accesibilidad.md`.

| Criterio | Qué tiene que poder hacer la persona | Cómo se comprueba usando la app |
|---|---|---|
| 1.3.1 Info y relaciones | Escuchar que las monedas son un grupo de interruptores y cada una con su nombre, su signo y su ayuda | Recorrer con lector de pantalla |
| 1.4.3 y 1.4.11 Contraste | Leer los textos y distinguir interruptores activados, desactivados y el foco | Revisar el contraste a mano |
| 1.4.10 Reflow | Usar la ventana a 320 px sin scroll horizontal | Achicar la ventana a 320 px |
| 2.1.1 Teclado | Activar, elegir la moneda principal, agregar, editar y salir sin mouse (criterios 4, 5, 7 a 11 y 13) | Hacer el recorrido con teclado |
| 2.4.3 Orden del foco | Saber dónde queda el foco en cada paso (criterios 1, 4, 5, 7 a 11 y 13) | Recorrer los criterios con teclado |
| 2.4.7 y 2.4.11 Foco visible y no tapado | Ver siempre dónde está el foco | Recorrer con `Tab` |
| 2.5.8 Tamaño del objetivo | Tocar cada interruptor, `Editar` y `← Volver` sin errar | Usarlo con el dedo en un teléfono |
| 3.3.1 y 3.3.3 Errores | Saber qué campo falló y cómo corregirlo (criterio 10) | Guardar con campos vacíos, o un nombre o un signo repetidos |
| 4.1.2 Nombre, función, valor | Escuchar si cada moneda está activada, si se puede desactivar y por qué, y cuál es la principal | Recorrer la lista con lector de pantalla |
| 4.1.3 Mensajes de estado | Enterarse de que se agregó o se guardó sin perder el foco (criterios 8 y 9) | Agregar con lector de pantalla |

## Textos de UI

| Lugar | Texto |
|---|---|
| Opciones del menú de usuario | `Mis monedas` · `Mis datos` |
| Título de la ventana de datos | `Mis datos` |
| Títulos | `Mis monedas` · `Nueva moneda` · `Editar moneda` |
| Bajada | `Elegí con qué monedas cargás tus montos e ingresos.` |
| Monedas sugeridas | `Pesos ($)` · `Dólares (US$)` · `Euros (€)` · `Reales (R$)` |
| Campo de la principal y su ayuda | `Moneda principal` · `Es la que ves en el Inicio.` |
| Ayudas de interruptor que no se desactiva | `No la podés quitar: es la principal.` · `No la podés quitar: la usás en lo que ya cargaste.` |
| Botones | `+ Agregar moneda` · `Editar` · `← Volver` · `Cancelar` · `Guardar` |
| Campos | `Nombre` · `Signo` |
| Ayudas | `Por ejemplo: Pesos chilenos` · `Por ejemplo: CLP$` |
| Vista previa | `Así se ve: <signo> 1.500,00` |
| Aviso al editar una moneda usada | `Lo que ya cargaste se va a ver con el nombre y el signo nuevos.` |
| Errores por campo | `Escribí el nombre.` · `Escribí el signo.` · `Ya tenés una moneda con ese nombre.` · `Ya tenés una moneda con ese signo.` |
| Mensajes | `Agregamos <nombre>.` · `Guardamos <nombre>.` |
| Aviso al salir de la vista | `Tenés cambios sin guardar.` · `Seguir editando` · `Descartar` |
| Vista previa de importar | `<N> egresos · <N> ingresos · <N> monedas` · `Monedas: <nombre> (principal), <nombre>` |
| Aviso al terminar de importar | `Importación exitosa: <N> egresos, <N> ingresos, <N> monedas.` |
| Aclaración en el Inicio | `Solo se suma lo cargado en <nombre de la principal>.` |
| Error al guardar | `No pudimos guardar tus monedas. Intentá de nuevo.` |

`Mis datos` reemplaza a `Configuración` en el menú y en el título de su ventana. El glosario
dice Ajustes para ese lugar: se actualiza en la retro.

## Preguntas abiertas

Deben quedar vacías antes de aprobar.

## Definition of Ready

- [x] Los criterios se pueden testear sin interpretar
- [ ] El alcance entra en una iteración (8 tareas o menos): son 11, ver `tareas.md`
- [x] No hay preguntas abiertas
- [x] Textos revisados contra voz y tono y glosario
- [x] Criterios de accesibilidad identificados
- [x] Sin referencias a código, componentes, HTML, ARIA, funciones ni datos internos
- [x] Se leyó `docs/sdd/learnings.md`
