---
id: REQ-HIS-Tomar-Encuesta
version: 2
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

- (v2, LAZ-0011, LAZ-0015, LAZ-0019) Los pasos del cuestionario nuevo (D13); el resumen lleva a la página del dato y vuelve; la encuesta guardada no se edita, se anula (D19); el borrador se guarda con cada dato y se recupera: «Recuperamos la encuesta en el paso 2» (D17).

## 3. Trazas

- Sube de: REQ-EPI-Toma-Sin-Senal.
- Fuente: intake §4; planteo D-6, D-7; INT §5 («Cuestionario»).
- Material de partida, en UICascaron @ antes-del-corte (648ef6c) (ADR-0001): `Demo/src/UICascaron.Content/Pages/Encuesta.razor:1-208`; `Demo/src/UICascaron.Core/Application/Encuestas/EncuestaService.cs:12-98`.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0011, LAZ-0015, LAZ-0019 (devolución 0004) | Los pasos del cuestionario nuevo (D13). Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
