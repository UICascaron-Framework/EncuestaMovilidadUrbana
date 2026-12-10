---
id: REQ-EPI-Datos-De-La-Persona
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-EPI-Datos-De-La-Persona

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

La persona encuestada da su teléfono, su nombre y su DNI sólo si quiere y con consentimiento; los repetidos se detectan sin exponer el número.

## 2. Criterios

- Dados los repetidos sembrados, cuando llegan al servidor, entonces se detecta el 100 %, sin falsas alarmas, y el número nunca está en el servidor (CE-5).

## 3. Trazas

- Sube de: VIS §4.
- Fuente: intake §4 («Persona encuestada»), §9 (CE-5).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
