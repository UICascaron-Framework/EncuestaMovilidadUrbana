---
id: REQ-REG-Requisito-Visible
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Requisito-Visible

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Cada regla del cuestionario se muestra antes de responder, con el texto que sale de la definición.

## 2. Criterios

- Dada una pregunta con regla, cuando se muestra, entonces su requisito se lee antes del campo y coincide con la regla que se controla.

## 3. Trazas

- Sube de: REQ-HIS-Tomar-Encuesta.
- Fuente: planteo D-6; INT §5 («Cuestionario»).
- Material de partida, en UICascaron @ antes-del-corte (648ef6c) (ADR-0001): `Demo/src/UICascaron.Core/Application/Encuestas/EncuestaPolicy.cs:10-31`.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
