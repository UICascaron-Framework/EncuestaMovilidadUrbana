---
id: REQ-REG-Repetidos-Por-Huella
version: 2
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Repetidos-Por-Huella

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Para quien da el teléfono hay pregunta filtro y control de repetidos por la huella del número: una posible repetida se acepta, se marca y cuenta una vez.

## 2. Criterios

- Dados los repetidos sembrados, cuando llegan, entonces se detecta el 100 %, sin falsas alarmas (CE-5).
- Dada una posible repetida, cuando se calcula un corte, entonces cuenta una vez.

- (v2, LAZ-0011) Los repetidos se detectan por teléfono o email; llegan «Posible repetida» y cuál cuenta lo decide el administrador (D14, D9).

## 3. Trazas

- Sube de: REQ-HIS-Consentimiento.
- Fuente: intake §4 («Persona encuestada»; supuesto de la huella con clave, intake §4), §9 (CE-5); INT §5 («Persona encuestada»).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0011 (devolución 0004) | Los repetidos se detectan por teléfono o email. Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
