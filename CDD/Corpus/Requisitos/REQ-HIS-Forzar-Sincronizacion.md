---
id: REQ-HIS-Forzar-Sincronizacion
version: 2
epica: REQ-EPI-Envio-Sin-Perdida
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-HIS-Forzar-Sincronizacion

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

El encuestador puede forzar la sincronización con un botón.

## 2. Criterios

- Dado un teléfono con señal y encuestas por enviar, cuando el encuestador toca el botón, entonces el envío empieza en ese momento.

- (v2, LAZ-0009, LAZ-0021) Sincronizar sube y baja (el formulario, el período y la asignación); el botón dice «Sincronizar · 3 por enviar»; deja el comprobante «Datos sincronizados» o «incompleta: se enviaron 8 de 12.»; «Última sincronización: hoy 18:42» siempre a la vista; el modo manual está siempre (D10).

## 3. Trazas

- Sube de: REQ-EPI-Envio-Sin-Perdida.
- Fuente: intake §4 («Señal y acceso»), §6 («Riesgo aceptado»).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0009, LAZ-0021 (devolución 0004) | Sincronizar sube y baja (el formulario, el período y la asignación). Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
