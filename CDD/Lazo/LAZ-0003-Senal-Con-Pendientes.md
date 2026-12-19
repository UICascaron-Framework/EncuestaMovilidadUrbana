---
id: LAZ-0003
fecha: 2026-12-19
origen: maqueta
clase: requerimiento
estado: especificado
alcance: corpus
ids: [REQ-CON-Maqueta@v2]
deuda:
normalizado:
parcela:
---
# LAZ-0003 · Estado con señal y con pendientes en VIEW-06

## Índice

1. [Duda o hallazgo](#1-duda-o-hallazgo)
2. [Clasificación](#2-clasificación)
3. [Propagación](#3-propagación)
4. [Decisión](#4-decisión)

## 1. Duda o hallazgo

Mesa 01 de validación de la maqueta, iteración 1, 2026-12-19 (observación M-03): «Falta el estado “con señal y con pendientes”. “Sincronizar ahora” no tiene destino y el chip dice “Sin señal” mientras se envía». VIEW-06 cita REQ-HIS-Forzar-Sincronizacion, pero la maqueta sólo muestra el caso sin señal, así que no se ve qué pasa cuando vuelve la conexión.

## 2. Clasificación

Requerimiento: suma un estado a VIEW-06 en la tabla VIEW·estado de `REQ-CON-Maqueta` §2. Es Camino B: este registro se abre y se especifica antes de tocar la maqueta.

## 3. Propagación

| Documento | Antes | Después |
|---|---|---|
| `REQ-CON-Maqueta` §2 | VIEW-06 con cuatro estados; el chip dice «Sin señal» en todos | Estado `con-senal` «Con señal, con pendientes»: chip «Con señal» y «Sincronizar ahora» lleva a «Enviando»; en «Enviando» el chip dice «Con señal» |
| `REQ-CON-Maqueta` (versión) | v1 | v2 |
| `CDD/Corpus/CHANGELOG.md` | — | Entrada del 2026-12-19 que nombra este registro |
| `maqueta/app-envios.html` | — | El estado nuevo, el chip atado al estado y el destino de «Sincronizar ahora», después de especificar |

## 4. Decisión

Entra al contrato (K3, suma alcance).

decide: mesa 01 2026-12-19 Camino B — firma de mesa por delegación (`CDD/Testimonios/13-Respuestas.md`, P1)

La maqueta vuelve a mostrarse en la iteración 2.
