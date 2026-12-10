---
id: REQ-REG-Publicar-Es-Cortar
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Publicar-Es-Cortar

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Publicar es cortar: una foto fija, con «Publicar» y «Retirar». Un corte nuevo exige N respuestas nuevas que cuenten.

## 2. Criterios

- Dado un corte publicado, cuando llegan N-1 respuestas nuevas que cuentan, entonces no se puede publicar un corte nuevo; con N, sí.
- Dada una respuesta que ya entró en un corte, aunque esté retirado, cuando se arma el corte siguiente, entonces no cuenta como nueva.

## 3. Trazas

- Sube de: REQ-HIS-Publicar-Corte.
- Fuente: intake §4 («Publicar es cortar»); INT §5 («Resultados»); DT §2.1.3.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
