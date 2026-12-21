# 006 — Flujo de interacción

Spec: `specs/006-filas-iguales/spec.md`

Lienzo: no disponible en este entorno. Lo que vale es este archivo.

## Recorrido

```mermaid
flowchart TD
  L[Todo, Ingresos o Egresos] -->|⋮ de un ingreso · 15| MI[Editar · Eliminar]
  MI -->|Editar · 16| E[Editar ingreso]
  E -->|Guardar cambios o Enter · 17| L
  E -->|campo vacío o inválido · 18| X[Errores por campo]
  X -->|corrige| E
  E -->|no se pudo guardar| ES[Ventana abierta con error]
  E -->|Cancelar o Escape · 19| L
  MI -->|Eliminar · 20| C[Confirmación del navegador]
  C -->|cancela · 20| L
  C -->|acepta · 21| L
  L -->|⋮ de un monto · 9| MM[Marcar como pagado o pendiente · Ver detalle]
  MM -->|Marcar · 10, 11| L
  MM -->|falla · 13| L
  MM -->|Ver detalle · 14| D[Detalle del egreso]
  L -->|toca la fila de un monto · 8| D
  D -->|cierra · 14| L
  L -->|⋮ de un gasto| MG[Editar · Eliminar, como en la spec 003]
```

## Componentes de Bootstrap

| Paso del recorrido | Componente de Bootstrap | ¿Cubre lo que pide la spec? |
|---|---|---|
| Fila | [Tabla](https://getbootstrap.com/docs/5.3/content/tables/) con `createListRow`, ya en uso | Sí. Nivva fija el ancho de la columna del ⋮ para que montos y botones queden alineados (criterio 3) |
| Menú ⋮ | `menu-button` de la spec 001 ([dropdown](https://getbootstrap.com/docs/5.3/components/dropdowns/)) | Sí |
| Editar ingreso | [Modal](https://getbootstrap.com/docs/5.3/components/modal/), [campo](https://getbootstrap.com/docs/5.3/forms/form-control/) y [select](https://getbootstrap.com/docs/5.3/forms/select/), ya en uso en "Agregar ingreso" | Sí |
| Errores | [Validación](https://getbootstrap.com/docs/5.3/forms/validation/), la misma de "Agregar ingreso" | Sí: mismos textos que al agregar |
| Error al guardar | [Alert](https://getbootstrap.com/docs/5.3/components/alerts/), como en "Editar gasto" | Sí |
| Estado de un monto | [Badge](https://getbootstrap.com/docs/5.3/components/badge/) con texto | Sí |
| Eliminar | `confirm()` del navegador | Sí |
| Mensajes | [Toast](https://getbootstrap.com/docs/5.3/components/toasts/) con la región de anuncios de la spec 003 | Sí |

## Wireframe

```
Notación: [Botón]  [__] campo  [▾] desplegable  ⋮ menú  «texto» de la spec

┌──────────────────────────────────┐  320 px · "Todo", varios del mismo día
│ «Sueldo oct…»   «+ $ 752.500,00» ⋮│  Tabla; ingreso en verde
│ «Ingreso · 01 nov»               │  Texto, no solo color
│ «Laura»          «$ 437.532,00» ⋮│  Monto con vencimiento
│ «Vence · 01 nov»      «Pendiente» │  Badge con texto
│ «Café»             «$ 26.300,00» ⋮│  Gasto
│ «Gasto · 01 nov»                 │
│ «Préstamo del b…» «US$ 4.124,00» ⋮│  Título largo: se corta
│ «Vence · 05 nov»        «Vencido» │
├──────────────────────────────────┤  ⋮ abierto
│        «Editar» · «Eliminar»     │  Ingreso o gasto
│ «Marcar como pagado» · «Ver det…»│  Monto pendiente
├──────────────────────────────────┤
│ «Editar ingreso»              ✕  │  Modal
│ «Descripción» [Sueldo octubre]   │  Campo, con foco
│ «Monto» [752500] «Moneda» [Pes▾] │  Campo y select, en fila
│ «Fecha» [01/11/2026]             │  Campo
│ «No pudimos guardar el ingreso…» │  Alert, si falla
│ [«Cancelar»] [«Guardar cambios»] │  Botones
└──────────────────────────────────┘
```

Vacío: los mensajes no cambian. Un solo ingreso: al eliminarlo el foco va
al botón +. Guardado dos veces, la fila muestra lo último. En PC, igual.

## Heurísticas de Nielsen

1. Sí: cada acción se anuncia y la fila y los totales cambian sin recargar.
2. Sí: `Ingreso`, `Vence`, `Gasto` y `Monto`, del glosario.
3. Sí: `Cancelar` y `Escape` no guardan; eliminar pide confirmación.
4. Sí: la fila, el menú y la ventana son los de "Editar gasto".
5. Cambiar la fecha a otro mes hace "desaparecer" el ingreso: el mensaje dice a qué mes fue (criterio 17).
6. Sí: la ventana trae todo lo cargado.
7. Sí: dos toques hasta editar.
8. **Hallazgo:** el interruptor sale de la fila; marcar pagado pasa a dos toques. Lo decide la spec; se valida en el teléfono en T05.
9. Sí: cada campo dice qué falta y el error al guardar dice cómo seguir.
10. No hace falta.
