---
id: LAZ-0008
fecha: 2026-12-19
origen: maqueta
clase: requerimiento
estado: descartado
alcance: corpus
ids: [REQ-HIS-Actualizar-Cuestionario, REQ-CON-Maqueta]
deuda:
normalizado:
parcela:
---
# LAZ-0008 · Actualizar el cuestionario sin estados en la maqueta

## Índice

1. [Duda o hallazgo](#1-duda-o-hallazgo)
2. [Clasificación](#2-clasificación)
3. [Propagación](#3-propagación)
4. [Decisión](#4-decisión)

## 1. Duda o hallazgo

Mesa 01 de validación de la maqueta, iteración 3, 2026-12-19 (observación H30): VIEW-01 «Inicio de la app» cita `REQ-HIS-Actualizar-Cuestionario`, pero sólo tiene el estado «Actualización fallida», que corresponde al criterio 3 de la historia («Dada una definición con firma inválida o una actualización que falla, cuando la app arranca, entonces sigue con la versión anterior»). Los otros dos criterios no tienen pantalla:

- **Criterio 1:** «Dada una definición firmada nueva con textos, preguntas de los tipos existentes o reglas aflojadas, cuando el teléfono la baja, entonces la app dibuja sus pantallas sin reinstalar».
- **Criterio 2:** «Dada una definición que trae un tipo o una regla nuevos, entonces entra antes de la primera instalación o pide reinstalar».

## 2. Clasificación

Requerimiento: sumaría estados nuevos a VIEW-01 (la definición nueva que se dibuja sin reinstalar y el pedido de reinstalar) en `REQ-CON-Maqueta` §2, o acotaría la cita de la historia en la fila de VIEW-01.

## 3. Propagación

| Documento | Antes | Después |
|---|---|---|
| `REQ-CON-Maqueta` §2 | VIEW-01 cita `REQ-HIS-Actualizar-Cuestionario` sin acotar | La cita vale sólo por el criterio 3 («Actualización fallida»); los criterios 1 y 2 quedan fuera de esta maqueta por LAZ-0008. Sin estados nuevos |
| `REQ-HIS-Actualizar-Cuestionario` | Sin cambio | Sin cambio: los criterios siguen vigentes; sólo quedan fuera de esta maqueta |

## 4. Decisión

Descartado de esta maqueta (K3, cambia el alcance).

decide: mesa 01 iteración 3 2026-12-19 descartado — firma de mesa por delegación (`CDD/Testimonios/13-Respuestas.md`, P1)

- **Motivo:** sumar estados al inicio de la app cambia el alcance de esta maqueta. El criterio 1 se comprueba como prueba de aceptación de la historia, y el criterio 2 es una decisión de producto que el corpus no toma, ligada a la de LAZ-0004. La maqueta no decide nada.
- **Destino y dueño:**
  - Criterio 1: la parcela de la historia, como prueba de aceptación.
  - Criterio 2: el dueño del producto, junto con LAZ-0004 (encuesta empezada ante una versión nueva del cuestionario).
