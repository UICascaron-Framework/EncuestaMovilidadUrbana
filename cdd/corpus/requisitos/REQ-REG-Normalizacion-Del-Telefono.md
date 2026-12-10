---
id: REQ-REG-Normalizacion-Del-Telefono
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Normalizacion-Del-Telefono

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

El teléfono se normaliza a 10 dígitos nacionales con una regla configurable, que no queda fija en el código y es la misma en la app y en el servidor.

## 2. Criterios

- Dados «0261 15 555-1234», «+54 9 261 555 1234» y «261 5551234», cuando se normalizan, entonces dan el mismo número y la misma huella (DT §2.2.8).
- Dada una regla de normalización nueva, cuando se cambia, entonces no pide recompilar.

## 3. Trazas

- Sube de: REQ-REG-Repetidos-Por-Huella.
- Fuente: INT §5 («Persona encuestada»); DT §2.2.4, §2.2.8. Depende del pedido F4 al framework y entra antes de la primera instalación (DT §4).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
