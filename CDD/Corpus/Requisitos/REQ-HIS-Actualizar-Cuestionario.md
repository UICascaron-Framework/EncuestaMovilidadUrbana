---
id: REQ-HIS-Actualizar-Cuestionario
version: 2
epica: REQ-EPI-Actualizacion-Sin-Reinstalar
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-HIS-Actualizar-Cuestionario

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Una definición nueva del cuestionario llega firmada. Los textos, las preguntas de los tipos existentes y las reglas aflojadas llegan sin reinstalar; si la actualización falla, queda la anterior.

## 2. Criterios

- Dada una definición firmada nueva con textos, preguntas de los tipos existentes o reglas aflojadas, cuando el teléfono la baja, entonces la app dibuja sus pantallas sin reinstalar.
- Dada una definición que trae un tipo o una regla nuevos, entonces entra antes de la primera instalación o pide reinstalar (DT §2.3).
- Dada una definición con firma inválida o una actualización que falla, cuando la app arranca, entonces sigue con la versión anterior.

- (v2, LAZ-0017, LAZ-0021) El formulario vale para su período: una corrección se usa desde la próxima encuesta y baja con la sincronización. No hay pantalla de versión nueva ni estados de actualización aparte (D1).

## 3. Trazas

- Sube de: REQ-EPI-Actualizacion-Sin-Reinstalar.
- Fuente: intake §4 («Cuestionario»), §9 (CE-2); planteo D-11; INT §5 («Cuestionario»); DT §2.3, salvedad.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0017, LAZ-0021 (devolución 0004) | El formulario vale para su período: una corrección se usa desde la próxima encuesta y baja. Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
