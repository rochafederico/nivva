# 007 — Tareas

Spec: `specs/007-mis-monedas/spec.md` · Plan: `plan.md`

| ID | Tarea | Criterios que cubre | Cómo se prueba en la app | Archivos | Líneas estimadas | Estado |
|---|---|---|---|---|---|---|
| T01 | Base sin UI: almacén `ajustes`, versión 9, semilla y carga al iniciar | 3 | Sin UI: la app abre con los datos de antes; los tests cubren la semilla | `schema.js`, `initDB.js`, `localStorageFallback.js`, `monedasRepository.js`, `main.js`, `avisosInicio.js`, `test/monedas-repositorio.test.js`, `test/refinanciar-repositorio.test.js`, `test/iteraciones.suite.js`, `plan.md`, `tareas.md` | 170 | en PR |
| T02 | `Mis monedas` y `Mis datos` en el menú de usuario: lista, casillas, bloqueadas, guardar y cancelar | 1, 2, 3, 4, 6, 11, 14 | Abrir desde el menú, marcar Euros, guardar y volver a abrir; validar en el teléfono | `UserMenuButton.js`, `dataActions.js`, `SettingsDataModal.js`, `MisMonedas.js`, `misMonedasFila.js`, `test/mis-monedas.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 195 | pendiente |
| T03 | Moneda principal e indicadores del Inicio en ella | 5, 16 | Hacer principal Dólares, guardar y ver los indicadores en `US$` | `MisMonedas.js`, `misMonedasFila.js`, `monedas.js`, `StatsIndicators.js`, `kpiBanner.js`, `test/mis-monedas-principal.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 180 | pendiente |
| T04 | Agregar y cambiar monedas, con errores | 7, 8, 9, 10 | Agregar `Pesos chilenos (CLP)`, repetir el nombre, cambiar el signo | `MisMonedas.js`, `monedaCampos.js`, `test/mis-monedas-agregar.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 190 | pendiente |
| T05 | Gastos e ingresos: solo las elegidas, por nombre y sin elegir | 12 | Cargar un gasto en Euros y verlo con `€` | `monedas.js`, `AppForm.js`, `appFormSelect.js`, `GastoForm.js`, `gastoFormErrores.js`, `IngresoForm.js`, `test/monedas-formularios.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 180 | pendiente |
| T06 | Montos, refinanciar y forma hablada con las monedas | 12 e introducción | Agregar un monto en Reales y escucharlo con el lector | `MontoForm.js`, `montoCampos.js`, `RefinanciarForm.js`, `montoHablado.js`, `test/monedas-montos.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 170 | pendiente |
| T07 | Aviso al salir sin configurar y nombre en el detalle | 13 | Con la app vacía, cancelar y ver el aviso; abrir el detalle de un egreso | `MisMonedas.js`, `DebtDetailModal.js`, `detalleResumen.js`, `test/mis-monedas-salir.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 170 | pendiente |
| T08 | Copia de seguridad con monedas y revisión a mano | 15 y escenarios | Exportar, borrar todo e importar; importar una copia vieja; importar una copia con una moneda propia sobre datos que ya tienen otra; recorrer a 320 px, con teclado y lector | `ExportDataModal.js`, `ImportDataModal.js`, `importarMonedas.js`, `test/monedas-copia.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 160 | pendiente |
| T09 | Cambios sin guardar, `Descartar` y orden del pie | 7, 9, 18 | Agregar una moneda y tocar `Cancelar`: ver el aviso; `Descartar` en los campos; pie con `Guardar` a la derecha | `MisMonedas.js`, `misMonedasSalir.js`, `misMonedasPlantilla.js`, `monedaCampos.js`, `test/mis-monedas-cambios.test.js`, `test/mis-monedas-agregar.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 180 | pendiente |
| T10 | Aclaración en los indicadores del Inicio | 17 | Con montos en Pesos y Dólares como principal, ver la aclaración debajo de los indicadores | `StatsIndicators.js`, `kpiBanner.js`, `test/mis-monedas-principal.test.js`, `tareas.md` | 60 | pendiente |

Estados: pendiente · en curso · en PR · mergeada.
Solo una tarea puede estar **en curso**.

## Orden y dependencias

T01 → T02 → T03 → T04 → T05 → T06 → T07 → T08 → T09 → T10

T02 es la primera que cambia lo que ve la persona: se valida en el teléfono antes de seguir. T08 incluye la revisión a
mano: teclado, lector de pantalla, contraste, zoom al 200 % y ancho de 320 px.
