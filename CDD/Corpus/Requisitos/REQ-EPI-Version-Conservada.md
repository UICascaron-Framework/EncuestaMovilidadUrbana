---
id: REQ-EPI-Version-Conservada
version: 2
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-EPI-Version-Conservada

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Una encuesta conserva la versión del cuestionario con la que empezó, aunque llegue otra.

## 2. Criterios

- Dada una encuesta empezada con la v1, cuando llega la v2, entonces esa encuesta termina con la v1 y la siguiente usa la v2 (CE-3).

- (v2, LAZ-0017) Sale «el cuestionario puede cambiar en curso»: cada encuesta conserva el formulario de su período (D1).

## 3. Trazas

- Sube de: VIS §4.
- Fuente: intake §5, §9 (CE-3).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0017 (devolución 0004) | Sale «el cuestionario puede cambiar en curso»: cada encuesta conserva el formulario de su . Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
