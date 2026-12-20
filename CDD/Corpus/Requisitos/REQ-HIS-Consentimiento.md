---
id: REQ-HIS-Consentimiento
version: 2
epica: REQ-EPI-Datos-De-La-Persona
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-HIS-Consentimiento

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Antes de pedir datos personales, la app explica para qué se usa cada uno y si es optativo; la persona da su teléfono, su nombre o su DNI sólo si consiente.

## 2. Criterios

- Dada una persona que no consiente, cuando sigue la encuesta, entonces no se guardan su teléfono, su nombre ni su DNI.
- Dada la pantalla de consentimiento, cuando se muestra, entonces dice la finalidad de cada dato y si es obligatorio u optativo, y no promete la llamada de control.

- (v2, LAZ-0011) El consentimiento tiene dos partes; se registran «No aceptó» y «Abandonada en el paso N»; va después de la pregunta filtro (D8, D15).

## 3. Trazas

- Sube de: REQ-EPI-Datos-De-La-Persona.
- Fuente: intake §4 («Persona encuestada»; supuesto del consentimiento, intake §4).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0011 (devolución 0004) | El consentimiento tiene dos partes. Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
