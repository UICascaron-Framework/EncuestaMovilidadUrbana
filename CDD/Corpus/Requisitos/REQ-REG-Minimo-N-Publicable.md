---
id: REQ-REG-Minimo-N-Publicable
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Minimo-N-Publicable

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Ninguna cifra publicada sale con una base menor que N = 5, configurable; si la base no llega, se lee «menos de 5 respuestas». Del total se publica todo; de cada localidad, sólo la cantidad.

## 2. Criterios

- Dada una cifra con base 4, cuando se publica el corte, entonces se lee «menos de 5 respuestas»; con base 5, se publica.
- Dada una localidad, cuando se publica el corte, entonces se ve sólo su cantidad, sin repartos ni promedios.

## 3. Trazas

- Sube de: REQ-HIS-Publicar-Corte.
- Fuente: intake §4 («Publicar es cortar»), §9 (CE-4); INT §5 («Resultados»).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
