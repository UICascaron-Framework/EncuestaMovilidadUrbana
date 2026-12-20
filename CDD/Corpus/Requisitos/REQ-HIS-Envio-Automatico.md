---
id: REQ-HIS-Envio-Automatico
version: 2
epica: REQ-EPI-Envio-Sin-Perdida
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-HIS-Envio-Automatico

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Cuando vuelve la señal, lo guardado sale solo al servidor; la app muestra siempre «Por enviar: N».

## 2. Criterios

- Dadas N encuestas guardadas sin señal, cuando vuelve la conexión, entonces salen sin que el encuestador haga nada y «Por enviar» baja a 0 cuando cada una queda confirmada, rechazada o con error (REQ-REG-Estado-De-Lo-No-Confirmado).
- Dada cualquier pantalla de la app, cuando hay encuestas sin confirmar, entonces «Por enviar: N» está a la vista.

- (v2, LAZ-0009) El modo automático es configurable; el manual sigue siempre (D10, D12).

## 3. Trazas

- Sube de: REQ-EPI-Envio-Sin-Perdida.
- Fuente: intake §4 («Señal y acceso»), §5; planteo D-9, D-10.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0009 (devolución 0004) | El modo automático es configurable. Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
