# 006 — Tareas

Spec: `specs/006-filas-iguales/spec.md` · Plan: `plan.md`

Cada tarea es un PR dentro de los límites (10 archivos, 200 líneas). Contá `tareas.md` entre los archivos.
Máximo 8 tareas; si hacen falta más, la spec se parte.

| ID | Tarea | Criterios que cubre | Cómo se prueba en la app | Archivos | Líneas estimadas | Estado |
|---|---|---|---|---|---|---|
| T01 | Base sin UI: guardar, actualizar y borrar un ingreso; la ventana abre en modo editar | 16, 17, 18, 19 y escenario de error al editar | Sin UI nueva: agregar un ingreso funciona como antes; los tests abren "Editar ingreso" | `ingresoRepository.js`, `IngresoForm.js`, `IngresoModal.js`, `test/ingreso-modal.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 180 | pendiente |
| T02 | ⋮ del ingreso con `Editar` en "Todo" e "Ingresos" | 15 (`Editar`), 16, 17, 19, 23 (ingreso) | Editar un ingreso, cambiarle la fecha a otro mes y ver el mensaje; validar en el teléfono | `IngresoRow.js`, `ingresoAcciones.js`, `IngresoList.js`, `DebtList.js`, `StatsIndicators.js`, `test/ingreso-acciones.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 190 | pendiente |
| T03 | `Eliminar` en el ⋮ del ingreso, con confirmación, foco y error | 15, 20, 21 y escenario de error al eliminar | Eliminar el único ingreso del mes y ver el foco en el botón + | `IngresoRow.js`, `ingresoAcciones.js`, `StatsIndicators.js`, `test/ingreso-eliminar.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 150 | pendiente |
| T04 | Fila común: `tipo · fecha`, montos y ⋮ alineados | 1, 2, 3, 4, 6, 22 | Ver "Todo" con un ingreso, un monto y un gasto; los montos terminan en la misma línea | `ListRow.js`, `listRowPartes.js`, `textoDoble.js`, `GastoRow.js`, `IngresoRow.js`, `DebtRowItem.js`, `main.scss`, `test/fila-comun.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 200 | pendiente |
| T05 | ⋮ del monto: marcar pagado o pendiente, ver detalle, sin interruptor | 5, 7, 8, 9, 10, 11, 12, 13, 14, 23 (monto) | Marcar un monto como pagado desde el ⋮ en "Pendientes" y ver a dónde va el foco | `DebtRowItem.js`, `montoFilaHelpers.js`, `montoAcciones.js`, `DebtList.js`, `test/monto-menu.test.js`, `test/deudas.test.js`, `test/resumen.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 200 | pendiente |
| T06 | Revisión a mano y ajustes: 320 px, PC, teclado, lector y contraste | Escenarios de mobile y PC; tabla de accesibilidad | Recorrer todo con teclado y lector, a 320 px y en PC, en claro y oscuro | `main.scss` y lo que haga falta según lo encontrado, `tareas.md` | 60 | pendiente |

Estados: pendiente · en curso · en PR · mergeada.
Solo una tarea puede estar **en curso**.

## Orden y dependencias

T01 → T02 → T03 → T04 → T05 → T06

T02 es la primera que cambia lo que ve la persona: se valida en el teléfono antes de seguir. T04 se valida en el
teléfono antes de T05, porque las dos tocan la fila. Antes de T04 se mergea el cambio a la spec que conserva la
etiqueta del tipo de deuda.
