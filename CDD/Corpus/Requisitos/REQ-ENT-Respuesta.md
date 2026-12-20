---
id: REQ-ENT-Respuesta
version: 2
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-ENT-Respuesta

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Una respuesta guarda la fecha de toma y la de llegada, el encuestador, la edición y su versión, la localidad con su provincia y lo contestado. Los datos personales, si los hay, siguen REQ-REG-Datos-Personales.

## 2. Criterios

- Dada una respuesta, cuando llega al servidor, entonces tiene la edición, la versión, la localidad con su provincia, la hora de toma y la de llegada.
- Dada una respuesta, cuando se guarda, entonces no guarda el nombre obligatorio de la demo: el nombre es opcional y sigue REQ-REG-Datos-Personales.

- (v2, LAZ-0010, LAZ-0011, LAZ-0013, LAZ-0009) Los estados son los de la tabla de P3 de la devolución (D9); guarda la hora de toma y la de llegada (D6); el email y no el DNI (D14); una clave única por encuesta (D10).

## 3. Trazas

- Sube de: REQ-HIS-Tomar-Encuesta.
- Fuente: planteo D-8; INT §5 («Respuesta», «Reloj»); intake §4 («Persona encuestada»).
- Material de partida, en UICascaron @ antes-del-corte (648ef6c) (ADR-0001): `Demo/src/UICascaron.Core/Domain/Entities/RespuestaDeEncuesta.cs:4-37`.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0010, LAZ-0011, LAZ-0013, LAZ-0009 (devolución 0004) | Los estados son los de la tabla de P3 de la devolución (D9). Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
