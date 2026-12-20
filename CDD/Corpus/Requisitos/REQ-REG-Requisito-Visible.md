---
id: REQ-REG-Requisito-Visible
version: 2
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

- (v2, LAZ-0012, LAZ-0016) El dato no válido se marca en su control y dice cuál y por qué (D11); la versión del formulario va siempre a la vista en un pie chico, con el detalle en Diagnóstico (D20).

## 3. Trazas

- Sube de: REQ-HIS-Tomar-Encuesta.
- Fuente: planteo D-6; INT §5 («Cuestionario»).
- Material de partida, en UICascaron @ antes-del-corte (648ef6c) (ADR-0001): `Demo/src/UICascaron.Core/Application/Encuestas/EncuestaPolicy.cs:10-31`.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0012, LAZ-0016 (devolución 0004) | El dato no válido se marca en su control y dice cuál y por qué (D11). Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
