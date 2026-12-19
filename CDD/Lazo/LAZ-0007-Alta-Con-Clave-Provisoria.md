---
id: LAZ-0007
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
# LAZ-0007 · Alta con clave provisoria

## Índice

1. [Duda o hallazgo](#1-duda-o-hallazgo)
2. [Clasificación](#2-clasificación)
3. [Propagación](#3-propagación)
4. [Decisión](#4-decisión)

## 1. Duda o hallazgo

Mesa 01 de validación de la maqueta, iteración 2, 2026-12-19 (observación N-11): «Guardar y generar la clave», en el alta de VIEW-07, no cambia el estado ni muestra la clave provisoria, y ningún estado de VIEW-07 la muestra. LAZ-0005 cubre la baja, el reseteo y la inhabilitación, no el alta.

## 2. Clasificación

Requerimiento: sumaría a VIEW-07, en `REQ-CON-Maqueta` §2, un estado que muestre la clave provisoria generada en el alta.

## 3. Propagación

| Documento | Antes | Después |
|---|---|---|
| `REQ-CON-Maqueta` §2 | VIEW-07 sin estado que muestre la clave provisoria del alta | Sin cambio en esta maqueta |

## 4. Decisión

Descartado de esta maqueta (K3, cambia el alcance).

decide: mesa 01 iteración 2 2026-12-19 descartado — firma de mesa por delegación (`CDD/Testimonios/13-Respuestas.md`, P1)

- **Motivo:** como en LAZ-0005, no es de los casos 2 y 4 que valida esta maqueta, y el panel tiene su propia maqueta.
- **Destino y dueño:** la maqueta del panel, con su contrato.
