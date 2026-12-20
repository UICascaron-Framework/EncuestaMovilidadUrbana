---
id: REQ-ENT-Corte
version: 2
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-ENT-Corte

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Un corte es una foto fija de las cifras, con número de corte, fecha, cantidad, rango de fechas de toma, versiones incluidas y las claves de las respuestas que entraron. Congela también el estado de las repetidas. Retirarlo lo oculta sin borrarlo.

## 2. Criterios

- Dado un corte, cuando se publica, entonces guarda esos datos y no cambia después.
- Dado un corte retirado, cuando la coordinación lo vuelve a publicar, entonces se ve igual que antes.

- (v2, LAZ-0022) Lo procesado no vuelve atrás; lo que llega después queda «Llegó después de procesar» (D7).

## 3. Trazas

- Sube de: REQ-HIS-Publicar-Corte.
- Fuente: intake §4 («Publicar es cortar»); INT §5 («Resultados»); DT §2.1.3.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0022 (devolución 0004) | Lo procesado no vuelve atrás. Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
