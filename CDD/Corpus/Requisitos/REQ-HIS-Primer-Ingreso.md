---
id: REQ-HIS-Primer-Ingreso
version: 3
epica: REQ-EPI-Toma-Sin-Senal
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-HIS-Primer-Ingreso

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Con señal, el encuestador entra la primera vez con el código de alta de un solo uso, y elige su clave, o con la cuenta del teléfono; configura el desbloqueo con huella o PIN, y la app baja el cuestionario vigente y las localidades.

## 2. Criterios

- Dado un encuestador recién dado de alta, cuando ingresa por primera vez con señal, entonces la app le pide el código de alta o la cuenta del teléfono, según lo que habilitó el administrador; con el código, elige su clave; y configura el desbloqueo antes de encuestar.
- Dado un ingreso exitoso, cuando termina, entonces el teléfono tiene el cuestionario vigente y las localidades para trabajar sin señal.

- (v2, LAZ-0020) Alta con código de un solo uso, con QR y en texto, con vencimiento configurable, o con la cuenta del teléfono; el administrador habilita una o las dos (D18).

## 3. Trazas

- Sube de: REQ-EPI-Toma-Sin-Senal.
- Fuente: intake §4 («Señal y acceso»); planteo D-3.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0020 (devolución 0004) | Alta con código de un solo uso, con QR y en texto, con vencimiento configurable, o con la cuenta del teléfono. Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
| v3 | mesa 02 de la maqueta (Validacion-Maqueta/mesa-02/Dictamen.md §3.4) | El enunciado y los criterios dejan «usuario y clave» y la clave provisoria: el alta es sin clave provisoria, con código de un solo uso o con la cuenta del teléfono (propagación de la D18, ronda 14). |
