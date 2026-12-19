---
id: LAZ-0005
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
# LAZ-0005 · Confirmación de las acciones sobre un encuestador en el panel

## Índice

1. [Duda o hallazgo](#1-duda-o-hallazgo)
2. [Clasificación](#2-clasificación)
3. [Propagación](#3-propagación)
4. [Decisión](#4-decisión)

## 1. Duda o hallazgo

Mesa 01 de validación de la maqueta, iteración 1, 2026-12-19 (observación M-19): «En VIEW-07 no hay estado para dar de baja, resetear ni inhabilitar». REQ-HIS-Encuestadores pide esas acciones y la maqueta sólo muestra «vacío» y «alta».

## 2. Clasificación

Requerimiento: sumaría el estado `baja` con su confirmación, y una respuesta visible para resetear e inhabilitar, a VIEW-07 en `REQ-CON-Maqueta` §2.

## 3. Propagación

| Documento | Antes | Después |
|---|---|---|
| `REQ-CON-Maqueta` §2 | VIEW-07 sin confirmación de baja, reseteo ni inhabilitación | Sin cambio en esta maqueta |

## 4. Decisión

Descartado de esta maqueta (K3, cambia el alcance).

decide: mesa 01 2026-12-19 descartado — firma de mesa por delegación (`CDD/Testimonios/13-Respuestas.md`, P1)

- **Motivo:** no es de los casos 2 y 4 que valida esta maqueta, y el panel tiene su propia maqueta.
- **Destino y dueño:** la maqueta del panel, con su contrato.
