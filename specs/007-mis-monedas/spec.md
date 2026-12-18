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
  cambiar el nombre y el signo; dejar de usar una moneda sin montos ni
  ingresos; elegir la moneda principal, la que muestran los indicadores del
  Inicio; el aviso de que queda en pesos si no se configura; ver el nombre
  en el campo `Moneda` y el signo en cada cifra.
- No incluye: cambiar "Empezá por acá" (lo hace la 005), cambiar qué
  muestra la Deuda total (sigue separada por moneda), tipos de cambio ni
  convertir entre monedas, ni borrar una moneda propia de la lista.

## Criterios de aceptación

Monto visible y hablado como en la spec 001, con el signo y el nombre de cada
moneda: `$` y peso, `US$` y dólar, `€` y euro, `R$` y real. Una moneda propia
se ve con su signo y se dice con su nombre tal como se escribió, sin cambiarlo
a singular. "Ya usaba Nivva" es tener al menos un egreso o un ingreso cargado
la primera vez que se abre esta versión.

### Abrir

1. **Dado** el menú de usuario, **cuando** se abre, **entonces** tiene
   `Mis monedas` y `Mis datos`, en ese orden. `Mis datos` abre la ventana que
   antes se llamaba `Configuración`, con el título `Mis datos`. Al tocar
   `Mis monedas` se abre la ventana "Mis monedas" con el foco en su título.
2. **Dado** la ventana abierta, **cuando** se ve, **entonces** muestra
   `Elegí con qué monedas cargás tus montos.` y la lista `Pesos ($)`,
   `Dólares (US$)`, `Euros (€)` y `Reales (R$)`, después las monedas propias
   en el orden en que se agregaron, cada una con su casilla, y abajo
   `Agregar moneda`, `Guardar` y `Cancelar`.
3. **Dado** que nunca se guardó "Mis monedas", **cuando** se abre,
   **entonces** viene marcada solo `Pesos`, o `Pesos` y `Dólares` si ya usaba
   Nivva. Si ya se guardó, vienen marcadas las que se eligieron.

### Elegir

4. **Dado** la lista, **cuando** se marca o desmarca una casilla con el dedo,
   el mouse o `Espacio`, **entonces** cambia y no se guarda hasta tocar
   `Guardar`.
5. **Dado** la lista, **cuando** se ve, **entonces** una sola moneda marcada
   dice `Principal` junto a su nombre y no se puede desmarcar. Arranca en
   `Pesos`. Cada otra moneda marcada tiene `Hacer principal`: al tocarlo pasa
   a ser la principal, la anterior deja de serlo y el foco queda en la nueva.
   Si se desmarca una moneda, su `Hacer principal` desaparece.
6. **Dado** una moneda con al menos un monto o un ingreso cargado, **cuando**
   se ve, **entonces** está marcada, no se puede desmarcar y dice
   `La usás en lo que ya cargaste.`

### Agregar y cambiar

7. **Dado** la ventana, **cuando** se toca `Agregar moneda`, **entonces**
   aparecen los campos `Nombre` y `Signo` con `Descartar` y `Agregar`, y el
   foco va a `Nombre`. `Descartar` cierra los campos sin agregar y el foco
   vuelve a `Agregar moneda`. `Nombre` tiene la ayuda `Por ejemplo: Pesos chilenos`
   y `Signo` la ayuda `Por ejemplo: CLP`.
8. **Dado** los dos campos completos, **cuando** se toca `Agregar` o se
   presiona `Enter`, **entonces** la moneda aparece al final de la lista,
   marcada, y el foco va a su casilla.
9. **Dado** cualquier moneda de la lista, **cuando** se toca `Cambiar` en
   ella, **entonces** aparecen `Nombre` y `Signo` con lo que tiene, con
   `Descartar` y `Cambiar`, y al tocar `Cambiar` o presionar `Enter` la lista
   muestra lo nuevo. Si tiene
   montos o ingresos, se ven con el nombre y el signo nuevos.
10. **Dado** `Nombre` o `Signo` vacíos, o un nombre que ya está en la lista
    sin importar mayúsculas, **cuando** se intenta agregar, **entonces** no se
    agrega, el campo dice qué le falta y el foco va al primero con error.
    `Nombre` no deja escribir más de 20 caracteres ni `Signo` más de 4.

### Guardar y salir

11. **Dado** cambios en la lista, **cuando** se toca `Guardar`, **entonces**
    la ventana se cierra, se anuncia sin mover el foco `Listo, guardamos tus
    monedas.` y el foco vuelve al botón del menú de usuario.
12. **Dado** monedas guardadas, **cuando** se abre cualquier formulario con
    el campo `Moneda`, **entonces** ofrece solo las monedas marcadas, por su
    nombre y en el orden de la lista, y viene sin elegir. Al editar algo
    ya cargado, viene con su moneda.
13. **Dado** que nunca se guardó "Mis monedas", no usaba Nivva y no hay
    cambios sin guardar, **cuando** se toca `Cancelar` o `✕`, o se presiona
    `Escape`, **entonces** aparece el aviso
    `La moneda va a quedar en pesos. La podés cambiar después.` con `Seguir` y
    `Volver`, y el foco va al aviso. `Seguir` cierra sin guardar y deja el
    foco en el botón del menú de usuario; `Volver` o `Escape` cierran el aviso y el foco
    vuelve a `Cancelar`, con lo marcado sin cambios.
14. **Dado** cualquier otro caso, **cuando** se toca `Cancelar` o `✕`, o se
    presiona `Escape`, **entonces** la ventana se cierra sin guardar y el foco vuelve al
    botón del menú de usuario.
15. **Dado** una copia de seguridad, **cuando** se hace, **entonces** incluye
    las monedas y cuál es la principal. **Cuando** se restaura una hecha antes de esta versión,
    **entonces** quedan `Pesos` y `Dólares` y las que usen sus datos, con
    `Pesos` como principal.

### Moneda principal en el Inicio

16. **Dado** una moneda principal guardada, **cuando** se ve el Inicio,
    **entonces** los indicadores muestran las cifras con el signo de esa
    moneda y suman solo lo cargado en ella, sin convertir las otras. Si no
    hay nada cargado en ella, muestran cero con su signo.
17. **Dado** montos o ingresos cargados en otras monedas que no son la
    principal, **cuando** se ve el Inicio, **entonces** debajo de los
    indicadores dice `Solo se suma lo cargado en <nombre de la principal>.`

### Cambios sin guardar

18. **Dado** cambios sin guardar (una casilla, la principal, o una moneda
    agregada o cambiada), **cuando** se toca `Cancelar` o `✕`, o se presiona
    `Escape`, **entonces** aparece el aviso `Tenés cambios sin guardar.` con
    `Salir sin guardar` y `Guardar`, y el foco va al aviso. `Guardar` hace lo
    del criterio 11; `Salir sin guardar` cierra sin guardar y el foco vuelve
    al botón del menú de usuario; `Escape` cierra el aviso y el foco vuelve a
    `Cancelar`. Este caso va antes que los criterios 13 y 14.

## Escenarios

- Error: si no se puede guardar, la ventana sigue abierta con lo marcado y
  dice `No pudimos guardar tus monedas. Intentá de nuevo.`
- Vacío: con la app vacía y sin configurar, el campo `Moneda` ofrece `Pesos`.
- Mobile: a 320 px la lista y los campos van uno debajo del otro, sin scroll
  horizontal, y con el teclado abierto el campo con foco queda visible.

## Accesibilidad (WCAG 2.2 AA)

Ver `docs/sdd/accesibilidad.md`.

| Criterio | Qué tiene que poder hacer la persona | Cómo se comprueba usando la app |
|---|---|---|
| 1.3.1 Info y relaciones | Escuchar que las monedas son un grupo de casillas y cada una con su nombre, su signo y su ayuda | Recorrer con lector de pantalla |
| 1.4.3 y 1.4.11 Contraste | Leer los textos y distinguir casillas marcadas, bloqueadas y el foco | Revisar el contraste a mano |
| 1.4.10 Reflow | Usar la ventana a 320 px sin scroll horizontal | Achicar la ventana a 320 px |
| 2.1.1 Teclado | Marcar, elegir la principal, agregar, cambiar, guardar y salir sin mouse (criterios 4, 5, 7 a 11, 13 y 14) | Hacer el recorrido con teclado |
| 2.4.3 Orden del foco | Saber dónde queda el foco en cada paso (criterios 1, 5, 7, 8, 10, 11, 13 y 14) | Recorrer los criterios con teclado |
| 2.4.7 y 2.4.11 Foco visible y no tapado | Ver siempre dónde está el foco | Recorrer con `Tab` |
| 2.5.8 Tamaño del objetivo | Tocar cada casilla, `Hacer principal` y `Cambiar` sin errar | Usarlo con el dedo en un teléfono |
| 3.3.1 y 3.3.3 Errores | Saber qué campo falló y cómo corregirlo (criterio 10) | Agregar con campos vacíos o un nombre repetido |
| 4.1.2 Nombre, función, valor | Escuchar si cada moneda está marcada, si se puede desmarcar y cuál es la principal | Recorrer la lista con lector de pantalla |
| 4.1.3 Mensajes de estado | Enterarse de que se guardó sin perder el foco (criterio 11) | Guardar con lector de pantalla |

## Textos de UI

| Lugar | Texto |
|---|---|
| Opciones del menú de usuario | `Mis monedas` · `Mis datos` |
| Título de la ventana de datos | `Mis datos` |
| Título de la ventana | `Mis monedas` |
| Bajada | `Elegí con qué monedas cargás tus montos.` |
| Monedas sugeridas | `Pesos ($)` · `Dólares (US$)` · `Euros (€)` · `Reales (R$)` |
| Marca de la principal | `Principal` |
| Ayuda de moneda usada | `La usás en lo que ya cargaste.` |
| Botones | `Agregar moneda` · `Hacer principal` · `Cambiar` · `Agregar` · `Guardar` · `Cancelar` |
| Campos | `Nombre` · `Signo` |
| Ayudas | `Por ejemplo: Pesos chilenos` · `Por ejemplo: CLP` |
| Errores por campo | `Escribí el nombre.` · `Escribí el signo.` · `Ya tenés una moneda con ese nombre.` |
| Mensaje al guardar | `Listo, guardamos tus monedas.` |
| Aviso al salir sin configurar | `La moneda va a quedar en pesos. La podés cambiar después.` |
| Botones del aviso | `Seguir` · `Volver` |
| Error al guardar | `No pudimos guardar tus monedas. Intentá de nuevo.` |

`Mis datos` reemplaza a `Configuración` en el menú y en el título de su ventana. El glosario
dice Ajustes para ese lugar: se actualiza en la retro.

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
