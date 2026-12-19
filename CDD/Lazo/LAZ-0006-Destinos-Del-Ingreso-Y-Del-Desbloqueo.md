---
id: LAZ-0006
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
# LAZ-0006 · Destinos del ingreso y del desbloqueo

## Índice

1. [Duda o hallazgo](#1-duda-o-hallazgo)
2. [Clasificación](#2-clasificación)
3. [Propagación](#3-propagación)
4. [Decisión](#4-decisión)

## 1. Duda o hallazgo

Mesa 01 de validación de la maqueta, iteración 2, 2026-12-19 (observaciones N-08 y N-09): «Desbloquear con huella o PIN» lleva al mismo estado, y el contrato no dice a dónde se va después de desbloquear, ni después de ingresar con una clave válida. La búsqueda de «después de desbloquear» o «tras desbloquear» en el corpus no da resultados. La rama con clave provisoria sí está fijada: lleva a VIEW-03 «Cambiar la clave» (REQ-HIS-Primer-Ingreso).

## 2. Clasificación

Requerimiento: fijaría la vista y el estado de llegada de «Ingresar» con clave válida y de «Desbloquear» en VIEW-02, en `REQ-CON-Maqueta` §2 y en la historia que corresponda.

## 3. Propagación

| Documento | Antes | Después |
|---|---|---|
| `REQ-CON-Maqueta` §2 | VIEW-02 sin destino para «Ingresar» con clave válida ni para «Desbloquear» | Sin cambio en esta maqueta: las dos salidas quedan rotuladas, con una nota que dice que el destino no está definido |

## 4. Decisión

Descartado de esta maqueta (K3, cambia el alcance).

decide: mesa 01 iteración 2 2026-12-19 descartado — firma de mesa por delegación (`CDD/Testimonios/13-Respuestas.md`, P1)

- **Motivo:** el destino es una decisión de producto que el corpus no toma; la maqueta no decide nada.
- **Destino y dueño:** el dueño del producto fija a dónde llevan «Ingresar» con clave válida y «Desbloquear».
