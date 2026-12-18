# 007 — Flujo de interacción

Spec: `specs/007-mis-monedas/spec.md`

Lienzo: no disponible en este entorno. Lo que vale es este archivo.

## Recorrido

```mermaid
flowchart TD
  U[Menú de usuario: Mis monedas · Mis datos] -->|Mis monedas · 1| M[Mis monedas: lista con casillas · 2, 3]
  M -->|marca o desmarca · 4| M
  M -->|Hacer principal · 5| M
  M -->|Agregar moneda o Cambiar · 7, 9| F[Nombre y Signo]
  F -->|Agregar o Enter · 8, 9| M
  F -->|vacío o repetido · 10| F
  F -->|Cancelar| M
  M -->|Guardar · 11| C2[Se cierra, foco en el menú de usuario, mensaje]
  M -->|no se pudo guardar| M
  M -->|Cancelar o Escape, sin configurar y sin datos · 13| A[Aviso: queda en pesos]
  A -->|Seguir| C[Se cierra, foco en el menú de usuario]
  A -->|Volver o Escape| M
  M -->|Cancelar o Escape, otro caso · 14| C
```

Decisión: "Mis monedas" es una opción del menú de usuario, hermana de `Mis datos` (antes `Configuración`), y abre
su propia ventana: un toque menos que pasar por `Mis datos`, y ninguna ventana sobre otra. Al cerrarse, el foco
vuelve al botón del menú de usuario (criterios 11, 13 y 14). `Escape` la cierra, salvo en el caso del aviso (13).

## Componentes de Bootstrap

| Paso del recorrido | Componente de Bootstrap | ¿Cubre lo que pide la spec? |
|---|---|---|
| Menú de usuario | [Popover](https://getbootstrap.com/docs/5.3/components/popovers/) con list group, el de hoy | sí, con una opción más |
| Ventana | [Modal](https://getbootstrap.com/docs/5.3/components/modal/) propia | sí |
| Lista de monedas | [List group](https://getbootstrap.com/docs/5.3/components/list-group/) con [casillas](https://getbootstrap.com/docs/5.3/forms/checks-radios/) | sí |
| `Principal` | [Badge](https://getbootstrap.com/docs/5.3/components/badge/) | sí |
| `Hacer principal`, `Cambiar` | Botón `btn-link` dentro de la fila | sí, la fila no es clickeable |
| Nombre y Signo | [Campos](https://getbootstrap.com/docs/5.3/forms/form-control/) con [validación](https://getbootstrap.com/docs/5.3/forms/validation/) | sí, con lo que agrega Nivva para el lector |
| Aviso al salir | [Alert](https://getbootstrap.com/docs/5.3/components/alerts/) con `Seguir` y `Volver` | sí |
| Mensaje al guardar | [Toast](https://getbootstrap.com/docs/5.3/components/toasts/) de `AppToast` | sí |

## Wireframe

```
┌──────────────────────────────────┐  320 px · quien ya usaba Nivva, una propia
│ «Mis monedas»                 ✕  │  modal-header
│ «Elegí con qué monedas cargás    │
│  tus montos.»                    │
│ [x] Pesos ($)  «Principal»       │  list group · casilla bloqueada · badge
│ [x] Dólares (US$)                │  casilla bloqueada
│   «La usás en lo que ya cargaste.»│  ayuda
│   [Hacer principal] [Cambiar]    │  btn-link
│ [ ] Euros (€)          [Cambiar] │
│ [ ] Reales (R$)        [Cambiar] │
│ [x] Pesos chilenos (CLP)         │  nombre largo: baja de línea
│   [Hacer principal] [Cambiar]    │
│ [+ Agregar moneda]               │  btn-outline-primary
│ ──                               │
│            [Cancelar] [Guardar]  │  modal-footer · secundario a la
│                                  │  izquierda, primario a la derecha
└──────────────────────────────────┘

Persona nueva, sin nada: solo «Pesos ($)» marcada y «Principal». Al tocar Cancelar:
│ ⚠ «La moneda va a quedar en pesos.│  alert
│   La podés cambiar después.»      │
│ [Seguir]  [Volver]               │

Agregar moneda (debajo de la lista, en el lugar del botón):
│ «Nombre» [Pesos chilenos______]  │  form-control · maxlength 20
│ «Por ejemplo: Pesos chilenos»    │  form-text
│ «Signo»  [CLP_]                  │  form-control · maxlength 4
│ «Por ejemplo: CLP»               │
│ [Descartar] [Agregar]            │  al cambiar: [Descartar] [Cambiar]

Con cambios sin guardar, al tocar Cancelar, ✕ o Escape:
│ ⚠ «Tenés cambios sin guardar.»   │  alert
│ [Salir sin guardar] [Guardar]    │
```

## Heurísticas de Nielsen

1. Sí: casillas y badge cambian al instante y al guardar hay mensaje.
2. Sí: nombres de moneda, no códigos. "Signo" es la palabra común.
3. Sí: nada se guarda hasta `Guardar`; `Cancelar` no pierde lo de antes, y
   si hay cambios sin guardar avisa antes de cerrar (criterio 18).
4. Sí: mismos controles que `Mis datos`, y las dos opciones juntas en el menú de usuario.
   El pie sigue el manual de UI: `Cancelar` a la izquierda y `Guardar`, el
   primario, a la derecha. Un solo `Cancelar` en pantalla: los campos usan
   `Descartar`.
5. Quitar una moneda en uso: se evita con la casilla bloqueada y su ayuda.
6. Sí: cada fila muestra el nombre y el signo.
7. Sí: lo común (marcar Dólares) es una casilla y `Guardar`.
8. No sobra nada.
9. Sí: cada campo dice qué le falta.
10. Sí: los ejemplos de `Nombre` y `Signo`.
