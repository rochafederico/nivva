# 006 — Plan técnico

Spec: `specs/006-filas-iguales/spec.md` · Flujo: `flujo.md`

## Enfoque

Primero editar y eliminar un ingreso. Se copia la forma de los gastos (spec 003): `IngresoRow` arma la fila con su ⋮,
`ingresoAcciones` conecta el menú con la ventana, y la ventana guarda,
muestra el error y emite su evento recién al cerrarse, con a quién darle el
foco. El formulario solo valida y avisa; guardar pasa a la ventana. Para
agregar no cambia nada: mismos campos, textos y eventos.

Después, la fila común (`tipo · fecha` y columna fija del ⋮) y, al final, el ⋮ del monto en lugar del interruptor.

`IngresoList` reexporta `createIngresoRow` para no tocar `test/ingresos.test.js`.

## Archivos

| Archivo | Nuevo o cambia | Responsabilidad | Líneas hoy |
|---|---|---|---|
| `src/features/ingresos/ingresoRepository.js` | Cambia (T01) | `updateIngreso` y `deleteIngreso` | 80 |
| `src/features/ingresos/components/IngresoForm.js` | Cambia (T01): guardar pasa a la ventana | `preparar(ingreso)`, título del botón y valores | 101 → ~85 |
| `src/features/ingresos/components/IngresoModal.js` | Cambia (T01) | `openEdit`, guardar, error, mensajes y foco | 51 |
| `src/features/ingresos/components/IngresoRow.js` | Nuevo (T02), sale de `IngresoList` | Fila del ingreso y su ⋮ | — |
| `src/features/ingresos/components/ingresoAcciones.js` | Nuevo (T02, T03) | Editar y eliminar desde el ⋮ y el foco después | — |
| `src/features/ingresos/components/IngresoList.js` | Cambia (T02) | Usa `IngresoRow` y `ingresoAcciones` | 68 → ~55 |
| `src/features/deudas/components/DebtList.js` | Cambia (T02, T05): borra `fmtMoneda` y `_fmtMoneda`, que nadie usa | Conecta ingresos; foco al marcar | 270 → ~262 |
| `src/features/stats/components/StatsIndicators.js` | Cambia (T02, T03) | Escucha `ingreso:updated` e `ingreso:deleted` en la misma línea | 99 |
| `src/shared/components/ListRow.js` | Cambia (T04), extrae avatar y columna del monto a `listRowPartes.js` | Forma común y columna fija del ⋮ | 138 → ~95 |
| `src/shared/components/textoDoble.js` | Nuevo (T04), sale de `GastoRow` | Texto visible y forma hablada | — |
| `src/features/gastos/components/GastoRow.js` | Cambia (T04) | Usa `textoDoble` y la forma común | 40 |
| `src/features/deudas/components/DebtRowItem.js` | Cambia (T04, T05), extrae los helpers a `montoFilaHelpers.js` y la acción de pago a `montoAcciones.js` | `Vence · fecha`, estado y ⋮ | 168 → ~70 |
| `src/styles/main.scss` | Cambia (T04) | Alineación de montos y ⋮ | 161 |
| `test/ingreso-*.test.js`, `test/fila-comun.test.js`, `test/monto-menu.test.js` | Nuevos | Un test por criterio | — |
| `test/iteraciones.suite.js` | Cambia en cada tarea | Registra los tests de la 006 | 24 |

## Datos

Sin cambios de esquema. `updateIngreso` hace `put` con el `id` y recalcula `periodo`; `deleteIngreso` borra por `id`.

## Eventos

| Evento | Emite | Escuchan | `detail` |
|---|---|---|---|
| `ingreso:added` | `IngresoModal`, como hoy | igual que hoy | `{ id, ingreso }` |
| `ingreso:updated` | `IngresoModal`, al cerrarse | `IngresoList`, `DebtList`, `StatsIndicators` | `{ id, ingreso, foco }` |
| `ingreso:deleted` | `ingresoAcciones` | `IngresoList`, `DebtList`, `StatsIndicators` | `{ id, foco }` |
| `ingreso:edit`, `ingreso:delete` | ⋮ de `IngresoRow` | `ingresoAcciones` de su lista | `{ ingreso, boton }` |
| `monto:updated` | `montoAcciones`, como hoy | igual que hoy | `{ id, pagado }` |

`foco` es el id de la fila o `'agregar'` (botón +), como en los gastos.

## Accesibilidad

| Criterio | Técnica | Test |
|---|---|---|
| 1.3.1 | [G117](https://www.w3.org/WAI/WCAG22/Techniques/general/G117) `tipo · fecha` como texto; [C7](https://www.w3.org/WAI/WCAG22/Techniques/css/C7) forma hablada en `visually-hidden` | `fila-comun` |
| 1.4.1 | [G14](https://www.w3.org/WAI/WCAG22/Techniques/general/G14) `Ingreso`, `Gasto` y el estado como texto | `fila-comun`, `monto-menu` |
| 1.4.3 y 1.4.11 | [G18](https://www.w3.org/WAI/WCAG22/Techniques/general/G18), [G207](https://www.w3.org/WAI/WCAG22/Techniques/general/G207) | A mano (T06) |
| 1.4.10 | [C31](https://www.w3.org/WAI/WCAG22/Techniques/css/C31) flex; monto con `text-nowrap` | A mano, 320 px (T06) |
| 2.1.1 | [H91](https://www.w3.org/WAI/WCAG22/Techniques/html/H91) controles nativos; menú de la spec 001 | `ingreso-acciones`, `monto-menu` |
| 2.4.3 | [G59](https://www.w3.org/WAI/WCAG22/Techniques/general/G59) foco explícito tras cada acción | `ingreso-modal`, `ingreso-acciones`, `monto-menu` |
| 2.4.7 y 2.4.11 | [C15](https://www.w3.org/WAI/WCAG22/Techniques/css/C15); `scroll-margin` como en `GastoRow` | A mano |
| 2.5.8 | [C42](https://www.w3.org/WAI/WCAG22/Techniques/css/C42) | A mano, teléfono |
| 3.3.1 y 3.3.3 | [ARIA21](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA21) `aria-invalid` y `aria-describedby`, ya en `AppForm` | `ingreso-modal` |
| 4.1.2 | [ARIA14](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA14) nombre de cada ⋮ | `ingreso-row`, `fila-comun`, `monto-menu` |
| 4.1.3 | [ARIA22](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA22) región `role="status"` de la spec 003 | `ingreso-modal`, `ingreso-acciones`, `monto-menu` |

## Riesgos

- Pasar guardar a la ventana puede cambiar cómo se agrega: `ingreso-modal`
  prueba también que agregar emite `ingreso:added` como hoy.
- `stepMismatch` de happy-dom en campos numéricos: los tests emiten
  `form:submit`, como `debt-form-agregar`.
- Sacar el interruptor rompe tests de `deudas.test.js` (1302 líneas) y
  `resumen.test.js` (255): T05 los cambia por el ⋮ y cada uno queda con
  menos líneas que antes.

## Cambio a la spec antes de T04

El criterio 1 pide solo `tipo · fecha` debajo del título, pero la etiqueta
del tipo de deuda (`Préstamo`, `Tarjeta`) tiene que seguir en la fila de un
monto. Antes de T04 se ajusta la spec en su propio PR, y T04 la conserva.

## Principios de la constitución involucrados

1, 3 y 4 (IndexedDB, 320 px y AA), 5 (textos de la spec), 7, 8 (archivos chicos), 9 (eventos), 10 (errores) y 12.
