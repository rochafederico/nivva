---
id: investment-plan
decision: falta-informacion
---

# Tener un plan antes de invertir

## Idea

Que la persona escriba un plan de inversión sin montos, guardado en su
dispositivo, y que Nivva arme una consulta para analizar una inversión con la
IA que ya usa. Nivva no elige activos ni dice qué comprar o vender.

Investigación completa, con comparación y normas:
[Plan de inversión con IA en Nivva](https://claude.ai/artifact/DE8EpdBRmojqQDWMRBhNHK)
(documento privado).

## Objetivos y necesidades

- **Cómo lo resuelve hoy la gente:** no se sabe. Es lo primero a investigar.
- **Qué necesita la persona:** decidir para qué invierte y qué haría si baja,
  antes de elegir en qué. Hoy es un supuesto.
- **Qué busca Nivva:** sin definir. Hay que decidir si invertir vuelve a
  entrar en una app enfocada en deudas, ingresos y egresos.
- **Cómo se nota que funcionó:** la persona completa el plan sin ayuda y
  vuelve a mirarlo antes de invertir.
- **Qué pasa si no se hace:** nada empeora en el uso actual de Nivva.

## Evidencia

| Qué se sabe | A favor o en contra | Hecho o supuesto | Origen |
|---|---|---|---|
| Las [personas](../../docs/wiki/09-Personas.md) armadas con las encuestas no mencionan invertir | En contra | Hecho | Repo |
| Las inversiones se sacaron porque podían distraer del uso principal ([#195](https://github.com/rochafederico/nivva/issues/195)) | En contra | Hecho | Repo |
| El análisis con IA ya existe en Argentina, por ejemplo en [Rendi](https://rendi.finance/) | En contra | Hecho | Externo |
| Falta una herramienta para escribir el plan propio sin conectar una cuenta | A favor | Supuesto | Agente |
| Quien ya ordenó sus deudas quiere empezar a invertir | A favor | Supuesto | Agente |

## Participación

- **Métodos usados y con cuántas personas:** ninguno todavía.
- **Qué problema votaron primero:** pendiente.
- **Cómo se les devuelve lo aprendido y lo decidido:** un resumen corto a cada
  participante. Falta definir por dónde.

## Contenido

- **Entra:** seis preguntas (para qué, en cuánto tiempo, qué haría si baja,
  si podría necesitarlo antes, qué tipos mirar y cada cuánto revisarlo) y una
  consulta que se ve entera antes de copiarla.
- **Queda para después:** guardar la respuesta de la IA.
- **No entra:** montos, tenencias, rendimientos, precios, perfil de riesgo,
  carteras modelo ni señales de compra o venta.

## Opciones

1. **No hacer nada.** Mantiene el foco en deudas.
2. **Solo el plan.** Seis preguntas y una página que se puede editar.
3. **El plan y la consulta para copiar.** No necesita servidor.

Se recomienda la 2 como primera versión si la prueba muestra interés. La 3
sería una segunda spec.

## Choques con las reglas

- **Marca:** Nivva "no es un asesor financiero". Puede ordenar las preguntas,
  no responderlas.
- **Constitución, punto 1:** sin backend. La persona copia la consulta y
  Nivva no envía nada.
- **Constitución, punto 2:** la spec tiene que justificar por qué esto ayuda
  si no muestra cuánto debo, cuánto entra ni qué vence.
- **Glosario:** faltan los términos plan, inversión y análisis.
- **Issues abiertos:** #61, #62 y #63 piden registro, rendimiento y
  patrimonio, que acá quedan afuera.
- **Legal:** recomendar inversiones puede requerir inscripción en la CNV.
  Tiene que confirmarlo un abogado antes de publicar.

## Decisión

**Falta información.** No hay ningún hecho que muestre que alguien lo
necesita. Para decidir:

1. Entrevistar a cinco personas: "Contame la última vez que invertiste o
   pensaste en hacerlo. ¿Qué miraste y cómo decidiste?". Sumar más si siguen
   apareciendo cosas nuevas.
2. Con las mismas personas, observar qué app, planilla o chat usaron, sin
   montos a la vista, y dibujar juntos el recorrido.
3. Que voten qué problema va primero. Solo si aparece esta necesidad,
   mostrarles las seis preguntas y la consulta.
4. Definir si invertir vuelve a entrar en Nivva y por qué.
5. Definir si los porcentajes cuentan como montos.

Si la necesidad no aparece, la decisión pasa a `descartada`.
