# 007 — Plan técnico

Spec: `specs/007-mis-monedas/spec.md` · Flujo: `flujo.md`

## Enfoque

Los montos, ingresos y gastos siguen guardando un código de moneda (`ARS`, `USD`); no se migra ninguna tabla. Las
monedas viven en un registro aparte con su código, nombre, signo y si están elegidas. Un módulo las carga una vez
al iniciar y las deja en memoria, así `formatMoneda`, los formularios y la forma hablada las leen sin esperar.

## Archivos

| Archivo | Nuevo o cambia | Responsabilidad | Líneas hoy |
|---|---|---|---|
| `src/shared/database/schema.js`, `initDB.js`, `localStorageFallback.js` | Cambia (T01) | Almacén `ajustes`, versión 9 | 10, 68, 233 → <233 |
| `src/features/monedas/monedasRepository.js` | Nuevo (T01) | Leer, sembrar y guardar; memoria y regla "ya usaba" | — |
| `src/main.js` | Cambia (T01), extrae `src/layout/avisosInicio.js` | Carga las monedas antes de dibujar | 128 → <110 |
| `src/features/monedas/components/MisMonedas.js`, `misMonedasFila.js` | Nuevo (T02 a T04, T07) | Lista, casillas, principal, guardar, salir | — |
| `src/features/monedas/components/monedaCampos.js` | Nuevo (T04) | Nombre, Signo y errores | — |
| `src/layout/UserMenuButton.js`, `SettingsDataModal.js` | Cambia (T02) | Opción `Mis monedas` y `Mis datos` en el menú; título `Mis datos` | 79, 97 → <100 |
| `src/layout/dataActions.js` | Cambia (T02) | Abre "Mis monedas" con el foco de vuelta en el menú | 99 → <100 |
| `src/features/stats/components/StatsIndicators.js` | Cambia (T03), extrae `kpiBanner.js` | Indicadores en la principal | 117 → <100 |
| `src/shared/config/monedas.js` | Cambia (T03, T05) | Signo y opciones desde la memoria | 11 |
| `src/shared/components/AppForm.js` | Cambia (T05), extrae `appFormSelect.js` | Opciones `{ value, label }` | 283 → <265 |
| `GastoForm.js`, `gastoFormErrores.js`, `IngresoForm.js` | Cambia (T05) | Solo las elegidas, sin elegir | 60, 40, 109 → <109 |
| `MontoForm.js`, `RefinanciarForm.js` | Cambia (T06), `MontoForm` extrae `montoCampos.js` | Ídem | 157 → <140, 100 |
| `src/features/montos/utils/montoHablado.js` | Cambia (T06) | Nombre de cada moneda | 52 |
| `src/features/deudas/components/DebtDetailModal.js` | Cambia (T07), extrae `detalleResumen.js` | Nombre en "Moneda" | 177 → <160 |
| `ExportDataModal.js`, `ImportDataModal.js` | Cambia (T08), `Import` extrae `importarMonedas.js` | Copia con monedas | 93, 308 → <300 |

## Datos

Almacén `ajustes`, `keyPath: id` (el respaldo sin IndexedDB solo maneja `id`), `VERSION` 8 → 9, solo se agrega. Un registro:
`{ id: 'monedas', lista: [{ id, nombre, signo, elegida }], principal: 'ARS', guardada: false }`.
Semilla: `ARS` Pesos `$`, `USD` Dólares `US$`, `EUR` Euros `€`, `BRL` Reales `R$`. Una propia usa `id` `propia-` más `crypto.randomUUID()`, para que no choque con otra copia.
Si al iniciar no hay registro, se crea: con algún egreso, gasto o ingreso, `ARS` y `USD` elegidas; si no, `ARS`
(criterio 3). Desde T09 cada interruptor, `Moneda principal` y cada vista guardan el registro entero al momento;
`guardada` queda solo para saber si se tocó alguna vez. "En uso" (6) se calcula al abrir, con
los códigos de montos, gastos e ingresos. Forma hablada: la semilla con su nombre sin cambios usa singular y plural
(peso, dólar, euro, real); si no, el nombre tal cual. La copia agrega `monedas` con el registro; una copia sin él
deja `ARS` y `USD` con `ARS` principal (15). Al importar sobre datos existentes, una propia de la copia con el
mismo nombre que una local (sin importar mayúsculas) se une a la local y sus registros cambian de `id`; si no, se suma.

## Eventos

| Evento | Emite | Escuchan | `detail` |
|---|---|---|---|
| `monedas:saved` | `monedasRepository`, en cada cambio guardado | `StatsIndicators` (T03); el resto se dibuja al volver a la pantalla | `{}` |
| `app:notify` | `MisMonedas`, al agregar o editar, o si falla | `AppToast` | `{ message, type }` |

## Accesibilidad

| Criterio | Técnica | Test |
|---|---|---|
| 1.3.1 | [H71](https://www.w3.org/WAI/WCAG22/Techniques/html/H71) `fieldset`/`legend` con la bajada; [H44](https://www.w3.org/WAI/WCAG22/Techniques/html/H44) `label` en casillas y campos | `mis-monedas` |
| 1.4.3 y 1.4.11 | [G18](https://www.w3.org/WAI/WCAG22/Techniques/general/G18), [G207](https://www.w3.org/WAI/WCAG22/Techniques/general/G207) | A mano (T08) |
| 1.4.10 | [C31](https://www.w3.org/WAI/WCAG22/Techniques/css/C31) list group apilado | A mano, 320 px (T08) |
| 2.1.1 | [H91](https://www.w3.org/WAI/WCAG22/Techniques/html/H91) interruptores y botones nativos; en la vista, `Escape` vuelve a la lista y no cierra la ventana | `mis-monedas`, `mis-monedas-salir` |
| 2.4.3 | [G59](https://www.w3.org/WAI/WCAG22/Techniques/general/G59) foco explícito en cada paso | `mis-monedas`, `mis-monedas-agregar` |
| 2.4.7 y 2.4.11 | [C15](https://www.w3.org/WAI/WCAG22/Techniques/css/C15) | A mano (T08) |
| 2.5.8 | [C42](https://www.w3.org/WAI/WCAG22/Techniques/css/C42) | A mano, teléfono (T08) |
| 3.3.1 y 3.3.3 | [ARIA21](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA21) `aria-invalid` y `aria-describedby`; [G85](https://www.w3.org/WAI/WCAG22/Techniques/general/G85) | `mis-monedas-agregar` |
| 4.1.2 | Interruptor `role="switch"` con `aria-disabled` (no `disabled`, para el contraste) y `aria-describedby` a su ayuda; `Moneda principal` es un `select` con `label`; [ARIA14](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA14) `aria-label="Editar Pesos chilenos"` | `mis-monedas` |
| 4.1.3 | [ARIA22](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA22) región de `AppToast` | `mis-monedas` |

## Riesgos

- La versión 9 cierra la base en otras pestañas abiertas (#306), como la 7 y la 8.
- Si las monedas no cargan antes de dibujar, las cifras saldrían con el signo por defecto: `main.js` espera la carga;
  lo cubre `monedas-repositorio`.
- La 005 (en PR #335) usa `Pesos` y `Dólares` fijos: cuando se rehaga, toma las opciones de `monedas.js`.

## Principios de la constitución involucrados

Los datos no salen del navegador: el registro vive en IndexedDB y en la copia local. Mobile primero: wireframe a
320 px. Claridad: nombres en vez de códigos.
