---
id: REQ-ENT-Edicion
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-ENT-Edicion

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Una edición es un cuestionario con su propio identificador, su versión de definición y su período activo.

## 2. Criterios

- Dada una edición, cuando se lanza, entonces tiene identificador, versión y período activo.

## 3. Trazas

- Sube de: REQ-HIS-Lanzar-Edicion.
- Fuente: intake §4 («Período activo», «Cuestionario»); INT §5 («Cuestionario»).
- Material de partida, en UICascaron @ antes-del-corte (648ef6c) (ADR-0001): `Demo/definiciones/encuesta-movilidad/v1.json:1-167`.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
