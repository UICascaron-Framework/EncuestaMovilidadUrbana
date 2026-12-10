---
id: REQ-ENT-Localidad
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-ENT-Localidad

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Una localidad tiene nombre, provincia, código postal y habitantes.

## 2. Criterios

- Dada una localidad, cuando se guarda, entonces tiene los cuatro datos y cumple REQ-REG-Datos-De-Localidad y REQ-REG-Localidad-Unica-Por-Provincia.

## 3. Trazas

- Sube de: REQ-HIS-Localidades.
- Fuente: INT §5 («Localidad»); planteo D-1.
- Material de partida, en UICascaron @ antes-del-corte (648ef6c) (ADR-0001): `Demo/src/UICascaron.Core/Domain/Entities/Localidad.cs:8-21` (el `SessionId` de la demo no pasa: las localidades son de la coordinación).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
