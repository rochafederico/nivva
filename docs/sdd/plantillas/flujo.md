# NNN — Flujo de interacción

Propuesta: `proposals/idea-name/propuesta.md`, o `no aplica` si es una mejora
Spec: `specs/NNN-description/spec.md`, cuando exista

Lo escribe `/ux` antes de la spec: qué contenido hay, cómo se ordena y cómo
se recorre. `/plan` completa después los componentes de Bootstrap y los
números de criterio.

Lienzo: link al lienzo recorrible, o `no disponible en este entorno`.
Lo que vale es este archivo: si el lienzo cambia la interacción, se corrige
acá. El lienzo es privado: compartilo con quien tenga que validarlo.

## Objetivo y necesidad

Cómo lo resuelve hoy la gente, qué necesita y qué fuente lo muestra. Después,
qué busca Nivva, como límite, y cómo se nota que funcionó.

## Artefactos

Lo que se usó para decidir. Origen: aportado, repo, externo o agente.

| Artefacto | Origen | Qué muestra | Hecho o supuesto |
|---|---|---|---|
| … | … | … | … |

## Contenido

Todo lo que la persona ve o puede hacer acá, de lo más a lo menos importante.

| Contenido o acción | Para qué le sirve | Prioridad |
|---|---|---|
| … | … | entra · después · no entra |

## Orden

Cómo se agrupa el contenido, dónde vive en la app y desde dónde se llega.

## Recorrido

Camino principal y alternativos: cancelar, vacío y error. Cada caja es lo
que la persona ve; cada flecha, lo que hace. `/plan` suma el número de criterio.

```mermaid
flowchart LR
  A[Lo que ve al entrar] -->|acción · criterio N| B[Lo que ve después]
  B -->|cancelar| A
```

## Componentes de Bootstrap

Lo completa `/plan`.

Cada paso elige su componente de `docs/sdd/bootstrap.md`, que dice qué
trae Bootstrap 5.3 y qué agrega Nivva. No se inventan componentes: si un
paso pide algo que Bootstrap no hace, se ajusta la spec a lo que Bootstrap
ofrece o se justifica acá el componente propio.

| Paso del recorrido | Componente de Bootstrap (link a su doc) | ¿Cubre lo que pide la spec? |
|---|---|---|
| … | … | sí · no: qué falta y qué se decide |

## Wireframe

Cada pantalla o estado que cambia, en texto a 320 px de ancho. Solo
elementos, orden y textos. `/plan` suma el componente de Bootstrap a la
derecha. Sin colores ni medidas: alcanza con ver qué entra y qué se ve.

Con datos reales, no con un solo ejemplo: vacío, uno, varios, dos del mismo
día, valores distintos y textos largos. Cada pantalla que muestra lo que se
guardó se dibuja después de guardar dos veces.

```
Notación: [Botón]  (◯─) interruptor  [__] campo  [▾] desplegable
          ⋮ menú  ── separador  «texto» texto que ve la persona

┌──────────────────────────────────┐  320 px
│ «Título de la pantalla»          │
│ …un elemento por línea, en el    │  componente de Bootstrap
│   orden en que se ve…            │  de cada elemento
└──────────────────────────────────┘
```

## Heurísticas de Nielsen

Se evalúan sobre el recorrido y el wireframe. Una línea por heurística:
respuesta corta y, si hay un hallazgo, qué se decide.

1. ¿Después de cada acción, la persona ve o escucha qué pasó?
2. ¿Las palabras son las de la persona y del glosario, no las del sistema?
3. ¿Puede cancelar o volver atrás sin perder lo que hizo?
4. ¿Se ve y se usa igual que en el resto de Nivva y que en Bootstrap?
5. ¿Qué error es fácil cometer acá y cómo se evita?
6. ¿Tiene a la vista lo que necesita, sin recordarlo de otra pantalla?
7. ¿Lo frecuente se hace en pocos pasos?
8. ¿Sobra algo en la pantalla que no ayude a la tarea?
9. ¿Los errores dicen qué pasó y cómo seguir?
10. ¿Hace falta alguna ayuda o texto de apoyo?

## Qué falta probar con personas

Los supuestos que quedan y cómo se comprobarían. Si no hay, "nada".
