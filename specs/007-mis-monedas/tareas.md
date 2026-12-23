# 007 — Tareas

Spec: `specs/007-mis-monedas/spec.md` · Plan: `plan.md`

| ID | Tarea | Criterios que cubre | Cómo se prueba en la app | Archivos | Líneas estimadas | Estado |
|---|---|---|---|---|---|---|
| T01 | Base sin UI: almacén `ajustes`, versión 9, semilla y carga al iniciar | 3 | Sin UI: la app abre con los datos de antes; los tests cubren la semilla | `schema.js`, `initDB.js`, `localStorageFallback.js`, `monedasRepository.js`, `main.js`, `avisosInicio.js`, `test/monedas-repositorio.test.js`, `test/refinanciar-repositorio.test.js`, `test/iteraciones.suite.js`, `plan.md`, `tareas.md` | 170 | en PR |
| T02 | `Mis monedas` y `Mis datos` en el menú de usuario: lista, casillas, bloqueadas, guardar y cancelar | 1, 2, 3, 4, 6, 11, 14 | Abrir desde el menú, marcar Euros, guardar y volver a abrir; validar en el teléfono | `UserMenuButton.js`, `SettingsDataModal.js`, `MisMonedas.js`, `misMonedasFila.js`, `monedasRepository.js`, `test/notifications.test.js`, `test/mis-monedas.test.js`, `test/mis-monedas-guardar.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 195 | en PR |
| T03 | Moneda principal e indicadores del Inicio en ella | 5, 16 | Hacer principal Dólares, guardar y ver los indicadores en `US$` | `MisMonedas.js`, `misMonedasFila.js`, `monedas.js`, `StatsIndicators.js`, `kpiBanner.js`, `test/mis-monedas-principal.test.js`, `test/mis-monedas.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 180 | en PR |
| T04 | Agregar y cambiar monedas, con errores | 7, 8, 9, 10 | Agregar `Pesos chilenos (CLP)`, repetir el nombre, cambiar el signo | `MisMonedas.js`, `monedaCampos.js`, `misMonedasFila.js`, `misMonedasPlantilla.js`, `test/mis-monedas-agregar.test.js`, `test/mis-monedas-principal.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 190 | en PR |
| T05 | Gastos e ingresos: solo las elegidas, por nombre y sin elegir | 12 | Cargar un gasto en Euros y verlo con `€` | `monedas.js`, `AppForm.js`, `appFormSelect.js`, `GastoForm.js`, `gastoFormErrores.js`, `IngresoForm.js`, `test/monedas-formularios.test.js`, `test/gasto-form.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 180 | en PR |
| T06 | Montos, refinanciar y forma hablada con las monedas | 12 e introducción | Agregar un monto en Reales y escucharlo con el lector | `MontoForm.js`, `montoCampos.js`, `RefinanciarForm.js`, `montoHablado.js`, `monedas.js`, `test/monedas-montos.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 170 | en PR |
| T07 | Aviso al salir sin configurar y nombre en el detalle | 13 | Con la app vacía, cancelar y ver el aviso; abrir el detalle de un egreso | `MisMonedas.js`, `DebtDetailModal.js`, `detalleResumen.js`, `test/mis-monedas-salir.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 170 | en PR |
| T08 | Copia de seguridad con monedas y revisión a mano | 15 y escenarios | Exportar, borrar todo e importar; importar una copia vieja; importar una copia con una moneda propia sobre datos que ya tienen otra; recorrer a 320 px, con teclado y lector | `ExportDataModal.js`, `ImportDataModal.js`, `importarMonedas.js`, `test/monedas-copia.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 160 | en PR |
| T09 | Lista que se guarda al instante: interruptores, sin pie ni avisos de salida, pantalla completa en el teléfono | 2, 3, 4, 13 | Activar Euros, cerrar con `✕` y volver a abrir: sigue activada; ya no aparece el aviso de pesos | `MisMonedas.js`, `misMonedasFila.js`, `misMonedasSalir.js`, `monedasRepository.js`, `test/mis-monedas.test.js`, `test/mis-monedas-salir.test.js`, `tareas.md` | 180 | pendiente |
| T10 | `Moneda principal`, ayudas con el porqué, sin candado y aclaración en el Inicio | 5, 6, 15, 16 | Elegir Dólares en `Moneda principal`, ver el Inicio en `US$` con la aclaración; Pesos dice por qué no se quita | `MisMonedas.js`, `misMonedasPrincipal.js`, `misMonedasFila.js`, `StatsIndicators.js`, `kpiBanner.js`, `test/mis-monedas-principal.test.js`, `tareas.md` | 190 | pendiente |
| T11 | Vistas `Nueva moneda` y `Editar moneda`: solo propias, vista previa, signo sin repetir y cambios sin guardar | 7, 8, 9, 10, 11 | Agregar `Pesos chilenos (CLP$)`, intentar con `$`, editarla y salir con algo escrito | `MisMonedas.js`, `monedaVista.js`, `monedaCampos.js`, `misMonedasFila.js`, `test/mis-monedas-agregar.test.js`, `test/mis-monedas-vista.test.js`, `tareas.md` | 200 | pendiente |
| T12 | Las monedas en la vista previa de importar y el mismo conteo que el aviso final | 14 | Elegir una copia con monedas y ver `Monedas: Pesos (principal), Dólares` y `N egresos · N ingresos · N monedas`, y el aviso final con los mismos números; con una copia vieja no aparecen las monedas | `ImportDataModal.js`, `vistaPreviaImportar.js`, `test/monedas-copia-vista-previa.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 120 | pendiente |
| T13 | `Eliminar todo` vacía toda la base y reinicia las monedas | 17 | Importar una copia con una moneda propia como principal, eliminar todo y ver el Inicio en `$` y `Mis monedas` con solo Pesos | `dataActions.js`, `resultadoBorrado.js`, `test/monedas-eliminar-todo.test.js`, `test/iteraciones.suite.js`, `tareas.md` | 120 | pendiente |

Estados: pendiente · en curso · en PR · mergeada.
Solo una tarea puede estar **en curso**.

## Orden y dependencias

T01 → T02 → T03 → T04 → T05 → T06 → T07 → T08 → T09 → T10 → T11 → T12 → T13

T09 a T11 cambian el patrón de la ventana después de probarla en el teléfono: la lista se guarda al instante y
crear o editar es una vista aparte. Quitan el aviso de T07 y el candado del ajuste #363.

T02 es la primera que cambia lo que ve la persona: se valida en el teléfono antes de seguir. T08 incluye la revisión a
mano: teclado, lector de pantalla, contraste, zoom al 200 % y ancho de 320 px.
