# 007 — Flujo de interacción

Spec: `specs/007-mis-monedas/spec.md`

Lienzo: no disponible en este entorno. Lo que vale es este archivo.

## Recorrido

```mermaid
flowchart TD
  U[Menú de usuario: Mis monedas · Mis datos] -->|Mis monedas · 1| M[Mis monedas: Moneda principal y lista con interruptores · 2, 3]
  M -->|activa o desactiva, se guarda · 4| M
  M -->|Moneda principal, se guarda · 5| M
  M -->|+ Agregar moneda · 7| N[Vista Nueva moneda]
  M -->|Editar, solo propias · 9| E[Vista Editar moneda]
  N -->|Guardar o Enter · 8| M
  E -->|Guardar o Enter · 9| M
  N -->|vacío o repetido · 10| N
  E -->|vacío o repetido · 10| E
  N -->|Cancelar, Volver o Escape · 11| M
  E -->|Cancelar, Volver o Escape · 11| M
  N -->|con algo escrito · 11| AN[Aviso: cambios sin guardar]
  AN -->|Descartar| M
  AN -->|Seguir editando o Escape| N
  E -->|con algo escrito · 11| AE[Aviso: cambios sin guardar]
  AE -->|Descartar| M
  AE -->|Seguir editando o Escape| E
  M -->|✕ o Escape · 13| C[Se cierra, foco en el menú de usuario]
```

Decisión: "Mis monedas" es una opción del menú de usuario, hermana de `Mis datos` (antes `Configuración`), y abre
su propia ventana. La lista se guarda al instante, como los interruptores de Ajustes del teléfono, así no hay dos
niveles de guardado. Crear y editar reemplazan el contenido de la ventana por una vista con `← Volver`, porque
Bootstrap no permite una ventana sobre otra; esa vista sí tiene `Cancelar` y `Guardar`, y guarda de verdad.

## Componentes de Bootstrap

| Paso del recorrido | Componente de Bootstrap | ¿Cubre lo que pide la spec? |
|---|---|---|
| Menú de usuario | [Popover](https://getbootstrap.com/docs/5.3/components/popovers/) con list group, el de hoy | sí, con una opción más |
| Ventana | [Modal](https://getbootstrap.com/docs/5.3/components/modal/) propia, `modal-fullscreen-sm-down`, sin `modal-footer` en la lista | sí |
| `Moneda principal` | [Select](https://getbootstrap.com/docs/5.3/forms/select/) | sí |
| Lista de monedas | [List group](https://getbootstrap.com/docs/5.3/components/list-group/) con [interruptores](https://getbootstrap.com/docs/5.3/forms/checks-radios/#switches) | sí, con `role="switch"` |
| `Editar` | Botón `btn-link` al final de la fila de una propia | sí, la fila no es clickeable |
| Vista Nueva o Editar moneda | Contenido del mismo modal, con `modal-footer` | sí, cambiando su contenido |
| Nombre y Signo | [Campos](https://getbootstrap.com/docs/5.3/forms/form-control/) con [validación](https://getbootstrap.com/docs/5.3/forms/validation/) | sí, con lo que agrega Nivva para el lector |
| Aviso de cambios sin guardar | [Alert](https://getbootstrap.com/docs/5.3/components/alerts/) con `Seguir editando` y `Descartar` | sí |
| Mensajes | [Toast](https://getbootstrap.com/docs/5.3/components/toasts/) de `AppToast` | sí |

## Wireframe

```
┌──────────────────────────────────┐  320 px · pantalla completa · ya usaba Nivva
│ «Mis monedas»                 ✕  │  modal-header
│ «Elegí con qué monedas cargás    │
│  tus montos e ingresos.»         │
│ «Moneda principal»               │  form-select · se guarda al elegir
│ [Pesos                       ▾]  │
│ «Es la que ves en el Inicio.»    │  form-text
│ Pesos ($)                  [●━]  │  list group · form-switch
│ «No la podés quitar: la usás     │  ayuda, sin candado
│  en lo que ya cargaste.»         │
│ Dólares (US$)              [●━]  │
│ Euros (€)                  [━○]  │  sugeridas: sin Editar
│ Reales (R$)                [━○]  │
│ Pesos chilenos (CLP$)      [●━]  │  propia
│   [Editar]                       │  btn-link
│ [+ Agregar moneda]               │  btn-outline-primary · sin pie
└──────────────────────────────────┘

Vista Nueva moneda (reemplaza la lista):
┌──────────────────────────────────┐
│ [← Volver]  «Nueva moneda»       │  modal-header
│ «Nombre» [Pesos chilenos______]  │  form-control · maxlength 20
│ «Por ejemplo: Pesos chilenos»    │  form-text
│ «Signo»  [CLP$]                  │  form-control · maxlength 4
│ «Por ejemplo: CLP$»              │
│ «Así se ve: CLP$ 1.500,00»       │  vista previa
│ ──                               │
│            [Cancelar] [Guardar]  │  modal-footer
└──────────────────────────────────┘

Editar moneda: igual, con lo que tiene; si tiene datos, arriba de los campos:
│ ⓘ «Lo que ya cargaste se va a ver│  alert info
│   con el nombre y el signo nuevos.»│

Con algo escrito, al tocar Cancelar, ← Volver o Escape:
│ ⚠ «Tenés cambios sin guardar.»   │  alert
│ [Seguir editando] [Descartar]    │
```

## Heurísticas de Nielsen

1. Sí: cada interruptor y `Moneda principal` se guardan al tocarlos; al agregar o editar hay mensaje.
2. Sí: nombres de moneda, no códigos. `Editar` y no `Cambiar`, que junto a una moneda se lee como cambiar divisas.
   `Es la que ves en el Inicio.` dice para qué sirve la principal.
3. Sí: en la lista no hay nada pendiente; en la vista, `Cancelar` y `← Volver` no pierden lo escrito sin avisar.
4. Sí: el pie de la vista sigue el manual de UI, `Cancelar` a la izquierda y `Guardar` a la derecha.
5. Quitar una moneda en uso se evita con el interruptor que no se desactiva y su ayuda. Las sugeridas no se
   editan, así lo cargado en Pesos no pasa a ser otra moneda. Un signo no se repite, para distinguir las cifras.
6. Sí: cada fila muestra el nombre y el signo, y la vista previa muestra cómo se va a ver la cifra.
7. Sí: lo común (activar Dólares) es un toque.
8. Sí: un solo control por decisión, como máximo una acción por fila y sin candados.
9. Sí: cada campo dice qué le falta.
10. Sí: los ejemplos de `Nombre` y `Signo`, y la vista previa.
