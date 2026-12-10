# Ronda 09 · Firma de la visión de EncuestaMovilidadUrbana

> Va en `cdd/testimonios/09-preguntas.md` del repo principal. Es la ronda de la K3 de la visión y del Product Goal (orquestador 01, paso 4), versión 1 de [`cdd/corpus/vision.md`](../corpus/vision.md). La contestás vos. Quien conduce copia tu respuesta, literal y fechada, en `cdd/testimonios/09-respuestas.md`, con la forma de la plantilla de respuestas de IA.CDD, y te la muestra antes de publicarla. No hay plazo ni opción por omisión: sin tu respuesta, la visión no queda firmada y no se abren parcelas.
>
> `fecha: 2026-12-10` · `persona: PO de EncuestaMovilidadUrbana` · `entrevistador: conductor del Arranque` · `ronda: 09` · `clase: K3`

## Índice

1. [Objetivo de la ronda](#1-objetivo-de-la-ronda)
2. [Preguntas](#2-preguntas)

## 1. Objetivo de la ronda

**Qué firmás.** La visión versión 1, huella `0462b1f6514ee23564a2eceef3f411880da5aec1c1089c258bdcd68b97424874`. Es la huella de `vision.md` sin su línea `aprobado:` (`cdd.py ready --huella-vision`).

**De dónde sale.** Del intake 1.2 que firmaste el 9/12 («ok la opcion A»), sin nada nuevo. Por eso esta ronda trae una sola pregunta, la firma: la norma pide de 3 a 5 preguntas en una K3, pero lo que la visión dice ya lo respondiste en la Fase Previa y no se vuelve a preguntar.

**Lo que dice la visión:**
1. **Problema:** el encuestador trabaja sin señal, a veces durante meses, y no puede perder respuestas; la coordinación quiere seguir y publicar sin planillas; el cuestionario cambia en curso; y es un ejercicio académico sencillo para mostrar UICascaron (intake §2).
2. **Producto:** la app hecha con UICascaron, el panel de control, el panel público, el servidor y el emisor de cuentas, con .NET 10, Blazor, SQLite, Keycloak y Docker detrás de un túnel, y datos simulados con aviso (intake §4, §6, §8).
3. **Product Goal:** tras un ingreso con señal, toda encuesta tomada sin señal, aunque pasen meses, llega sola al servidor, sin que se pierda ni se duplique ninguna. Se mide con las 3.600 respuestas sembradas (intake §5, §9).
4. **Ocho épicas:** las cuatro metas del intake, en su orden (envío sin pérdida, actualización sin reinstalar, versión conservada, seguimiento y publicación), más la toma sin señal, los datos de la persona, la administración y el funcionamiento en internet. Cada una lleva su criterio de éxito del intake. En la administración, el panel valida y muestra las ediciones; lanzarlas sigue siendo del equipo de UICascaron, que tiene la clave de firma, como lo dejó la Fase Previa.

**Lo que no se te pregunta acá.** Tres decisiones de la siembra son K2 y se te presentan en lote en la primera Review: qué se reutiliza de la demo de UICascaron (ADR-0001), cómo se distinguen las localidades homónimas (ADR-0002) y cómo ingresa el panel de control (ADR-0005). Las K1 (ADR-0004, DEC-005 y DEC-006) las juzgó la mesa del Arranque y las podés vetar.

## 2. Preguntas

### P1 · ¿Aprobás la visión versión 1, huella `0462b1f6514ee23564a2eceef3f411880da5aec1c1089c258bdcd68b97424874`, con su Product Goal?

- **A.** Sí, tal como está.
  - Lo que se pierde: nada. Cualquier cambio posterior abre una versión nueva, que vuelve a vos.
- **B.** No: decí qué cambiar.
  - Lo que se pierde: las parcelas esperan. Se arma la versión 2 con tus cambios y vuelve a vos para un «sí» explícito.

Recomendación: A. La visión repite lo que firmaste en el intake.
