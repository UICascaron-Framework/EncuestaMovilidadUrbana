---
id: LAZ-0004
fecha: 2026-12-19
origen: maqueta
clase: requerimiento
estado: descartado
alcance: corpus
ids:
deuda:
normalizado:
parcela:
---
# LAZ-0004 · Encuesta empezada ante una versión nueva del cuestionario

## Índice

1. [Duda o hallazgo](#1-duda-o-hallazgo)
2. [Clasificación](#2-clasificación)
3. [Propagación](#3-propagación)
4. [Decisión](#4-decisión)

## 1. Duda o hallazgo

Mesa 01 de validación de la maqueta, iteración 1, 2026-12-19 (observación M-04): «No hay estado para una encuesta empezada cuando llega la versión siguiente. “Versión del cuestionario” no tiene destino». VIEW-05 cita REQ-HIS-Terminar-Con-Su-Version, pero ninguna pantalla lo muestra.

## 2. Clasificación

Requerimiento: sumaría el estado `version-nueva` a VIEW-05, o sacaría la historia de la columna «Historia» de VIEW-05 en `REQ-CON-Maqueta` §2.

## 3. Propagación

| Documento | Antes | Después |
|---|---|---|
| `REQ-CON-Maqueta` §2 | VIEW-05 cita REQ-HIS-Terminar-Con-Su-Version sin estado | Sin cambio en esta maqueta |

## 4. Decisión

Descartado de esta maqueta (K3, cambia el alcance).

decide: mesa 01 2026-12-19 descartado — firma de mesa por delegación (`CDD/Testimonios/13-Respuestas.md`, P1)

- **Motivo:** no es el corazón de la iteración; la mesa sólo hace entrar el retorno de la señal (LAZ-0003).
- **Destino y dueño:** el dueño del producto decide si entra el estado `version-nueva` en VIEW-05 o si la historia sale de la columna «Historia» y queda como deuda declarada.
