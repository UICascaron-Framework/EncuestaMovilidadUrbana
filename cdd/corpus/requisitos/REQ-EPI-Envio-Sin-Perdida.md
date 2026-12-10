---
id: REQ-EPI-Envio-Sin-Perdida
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-EPI-Envio-Sin-Perdida

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Product Goal: tras un ingreso con señal, toda encuesta tomada sin señal, aunque pasen meses, llega sola al servidor, sin que se pierda ni se duplique ninguna.

## 2. Criterios

- Dado un teléfono con 3.600 respuestas sembradas sin señal, cuando vuelve la conexión, entonces el servidor cuenta 3.600 exactas, ninguna dos veces, y la app no se cuelga (CE-1).

## 3. Trazas

- Sube de: VIS §3.
- Fuente: intake §5, §9 (CE-1).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
