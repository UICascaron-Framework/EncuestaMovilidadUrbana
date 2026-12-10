---
id: REQ-REG-Reloj
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Reloj

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Se guardan la hora de llegada y la de toma, y el número de orden por teléfono va en los valores de la respuesta. Se marca «fecha dudosa», sin rechazar, si la toma es posterior a la llegada más 1 día (criterio de la demo) o anterior al lanzamiento de la edición.

## 2. Criterios

- Dada una toma igual a la llegada más 1 día, cuando llega, entonces se acepta sin marca; con 1 segundo más, se acepta con la marca «fecha dudosa».
- Dada una toma 1 segundo anterior al lanzamiento de la edición, cuando llega, entonces se acepta con la marca «fecha dudosa».

## 3. Trazas

- Sube de: REQ-ENT-Respuesta.
- Fuente: INT §5 («Reloj»); DT §2.4.6.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
