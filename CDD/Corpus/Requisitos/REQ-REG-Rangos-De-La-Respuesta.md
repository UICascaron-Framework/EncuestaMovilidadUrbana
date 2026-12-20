---
id: REQ-REG-Rangos-De-La-Respuesta
version: 2
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Rangos-De-La-Respuesta

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

La edad va de 16 a 110; se elige al menos un medio y una frecuencia; la distancia va de 0 a 500 km por día; el tiempo, de 1 a 600 minutos; y se elige un motivo.

## 2. Criterios

- Dada una edad de 15 o de 111, cuando se avanza, entonces se rechaza; con 16 y con 110, se acepta.
- Dada una distancia de 500,1 km o un tiempo de 0 o de 601 minutos, cuando se avanza, entonces se rechaza.

- (v2, LAZ-0012) La edad no tiene tope; un dato real que una regla deja afuera lo confirma el encuestador y la encuesta llega «Observada: confirmado por el encuestador» (D11).

## 3. Trazas

- Sube de: REQ-HIS-Tomar-Encuesta.
- Fuente: INT §5 («Cuestionario»); planteo D-6.
- Material de partida, en UICascaron @ antes-del-corte (648ef6c) (ADR-0001): `Demo/src/UICascaron.Core/Domain/Rules/EncuestaRules.cs:11-28`; `Demo/definiciones/encuesta-movilidad/v1.json:1-167`.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0012 (devolución 0004) | La edad no tiene tope. Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
