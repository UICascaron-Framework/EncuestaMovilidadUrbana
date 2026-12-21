---
id: REQ-HIS-Encuestadores
version: 3
epica: REQ-EPI-Administracion
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-HIS-Encuestadores

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Un administrador da de alta encuestadores, resetea su cuenta, los da de baja y los inhabilita.

## 2. Criterios

- Dado un encuestador nuevo, cuando el administrador lo da de alta, entonces recibe un código de alta de un solo uso, con QR y en texto, o entra con la cuenta del teléfono, según lo que habilitó el administrador.
- Dado un encuestador, cuando el administrador le resetea la cuenta, entonces se genera un código de alta nuevo y quedan sin efecto la clave y las sesiones anteriores.
- Dado un encuestador, cuando el administrador lo da de baja o lo inhabilita, entonces su sesión en el teléfono se corta.

- (v2, LAZ-0018, LAZ-0020, LAZ-0022) El reseteo genera un código nuevo; el administrador ve y revoca equipos (D18); la plantilla de encuestadores (D2).

## 3. Trazas

- Sube de: REQ-EPI-Administracion.
- Fuente: intake §3, §4 («Administración de usuarios»; supuestos de la administración por la API del emisor y de la baja, intake §4); el reseteo con código nuevo es de la devolución 0004 (D18); el supuesto de la siembra, con clave provisoria, queda en el historial, que extiende la clave provisoria del alta (DT §2.7).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0018, LAZ-0020, LAZ-0022 (devolución 0004) | El reseteo genera un código nuevo. Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
| v3 | mesa 02 de la maqueta (Validacion-Maqueta/mesa-02/Dictamen.md §3.4) | El enunciado y los criterios dejan la clave provisoria: alta y reseteo con código de un solo uso (propagación de la D18, ronda 14). |
