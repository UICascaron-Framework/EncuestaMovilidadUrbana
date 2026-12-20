---
id: REQ-CAT-Frecuencias
version: 2
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-CAT-Frecuencias

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Con qué frecuencia usa esos medios: todos los días, algunos días por semana u ocasionalmente.

## 2. Criterios

- Dada una respuesta, cuando se guarda, entonces tiene una frecuencia del catálogo.

- (v2, LAZ-0011) Se revisa contra el cuestionario por hábitos (D13).

## 3. Trazas

- Sube de: REQ-HIS-Tomar-Encuesta.
- Fuente: INT §5 («Catálogos»).
- Material de partida, en UICascaron @ antes-del-corte (648ef6c) (ADR-0001): `Demo/src/UICascaron.Core/Domain/Catalogos.cs:28-33`.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0011 (devolución 0004) | Se revisa contra el cuestionario por hábitos (D13).. Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
