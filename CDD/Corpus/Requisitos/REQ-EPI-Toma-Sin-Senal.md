---
id: REQ-EPI-Toma-Sin-Senal
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-EPI-Toma-Sin-Senal

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

El encuestador toma la encuesta en la app, con o sin señal, durante meses. Sólo el ingreso pide señal.

## 2. Criterios

- Dado un encuestador que ya ingresó con señal, cuando toma una encuesta sin señal, entonces la app la guarda en el teléfono sin pedir conexión.
- Dado un teléfono sin señal durante meses, cuando el encuestador sigue tomando encuestas, entonces nada frena la toma.

## 3. Trazas

- Sube de: VIS §4.
- Fuente: intake §2, §4 («Señal y acceso»).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
