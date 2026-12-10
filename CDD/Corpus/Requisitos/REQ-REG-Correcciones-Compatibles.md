---
id: REQ-REG-Correcciones-Compatibles
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Correcciones-Compatibles

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Una edición lanzada admite sólo correcciones compatibles. Cambiar el sentido de una pregunta sin cambiar su id es incompatible.

## 2. Criterios

- Dada una edición lanzada, cuando se valida una corrección que quita una opción o achica un rango, entonces el panel la rechaza como incompatible.
- Dada una corrección, cuando se valida, entonces «Validar y ver» muestra la diferencia de texto de cada pregunta con el mismo id y pide que el equipo declare que conserva el sentido.

## 3. Trazas

- Sube de: REQ-HIS-Validar-Y-Ver.
- Fuente: intake §4 («Cuestionario»; supuesto de las correcciones compatibles, intake §4); DEC-005.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
