---
id: REQ-CAT-Motivos
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-CAT-Motivos

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

El motivo principal del viaje: trabajo, estudio, salud u otros.

## 2. Criterios

- Dada una respuesta, cuando se guarda, entonces tiene un motivo del catálogo.

## 3. Trazas

- Sube de: REQ-HIS-Tomar-Encuesta.
- Fuente: INT §5 («Catálogos»).
- Material de partida, en UICascaron @ antes-del-corte (648ef6c) (ADR-0001): `Demo/src/UICascaron.Core/Domain/Catalogos.cs:35-41`.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
