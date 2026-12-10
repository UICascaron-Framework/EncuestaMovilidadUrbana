---
id: REQ-HIS-Tomar-Encuesta
version: 1
epica: REQ-EPI-Toma-Sin-Senal
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-HIS-Tomar-Encuesta

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

El encuestador recorre los tres pasos del cuestionario, ve el requisito de cada pregunta antes de responder y confirma el resumen con la persona.

## 2. Criterios

- Dada una pregunta, cuando se muestra, entonces su requisito está a la vista antes de responder.
- Dados los tres pasos completos, cuando el encuestador termina, entonces ve un resumen que confirma con la persona antes de guardar.
- Dado un valor fuera de regla, cuando el encuestador intenta avanzar, entonces la app no avanza y dice qué falta.

## 3. Trazas

- Sube de: REQ-EPI-Toma-Sin-Senal.
- Fuente: intake §4; planteo D-6, D-7; INT §5 («Cuestionario»).
- Material de partida, en UICascaron @ antes-del-corte (648ef6c) (ADR-0001): `Demo/src/UICascaron.Content/Pages/Encuesta.razor:1-208`; `Demo/src/UICascaron.Core/Application/Encuestas/EncuestaService.cs:12-98`.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
