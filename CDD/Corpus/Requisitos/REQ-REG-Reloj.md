---
id: REQ-REG-Reloj
version: 2
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Reloj

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Se guardan la hora de llegada y la de toma, y el número de orden por teléfono va en los valores de la respuesta. Se marca «fecha dudosa», sin rechazar, si la toma es posterior a la llegada más 1 día (criterio de la demo) o anterior al lanzamiento de la edición.

## 2. Criterios

- Dada una toma igual a la llegada más 1 día, cuando llega, entonces se acepta sin marca; con 1 segundo más, se acepta con la marca «fecha dudosa».
- Dada una toma 1 segundo anterior al lanzamiento de la edición, cuando llega, entonces se acepta con la marca «fecha dudosa».

- (v2, LAZ-0013) Decide la hora de toma: el teléfono fiscaliza. Una hora de toma imposible llega «Fecha dudosa, para revisar» y la revisa el administrador; sale el [MC] de la hora de llegada (D6).

## 3. Trazas

- Sube de: REQ-ENT-Respuesta.
- Fuente: INT §5 («Reloj»); DT §2.4.6.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0013 (devolución 0004) | Decide la hora de toma: el teléfono fiscaliza. Una hora de toma imposible llega «Fecha dud. Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
