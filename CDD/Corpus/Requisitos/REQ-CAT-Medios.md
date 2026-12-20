---
id: REQ-CAT-Medios
version: 2
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-CAT-Medios

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Los medios de transporte: colectivo, auto particular, bicicleta, moto, a pie y tren.

## 2. Criterios

- Dada una respuesta, cuando se guarda, entonces tiene al menos un medio y todos son del catálogo.

- (v2, LAZ-0011) Se revisa contra el cuestionario por hábitos: cómo viaja (D13).

## 3. Trazas

- Sube de: REQ-HIS-Tomar-Encuesta.
- Fuente: INT §5 («Catálogos»).
- Material de partida, en UICascaron @ antes-del-corte (648ef6c) (ADR-0001): `Demo/src/UICascaron.Core/Domain/Catalogos.cs:18-26`.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0011 (devolución 0004) | Se revisa contra el cuestionario por hábitos: cómo viaja (D13).. Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
