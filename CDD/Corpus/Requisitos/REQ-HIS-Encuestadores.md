---
id: REQ-HIS-Encuestadores
version: 2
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

Un administrador da de alta encuestadores, resetea su contraseña, los da de baja y los inhabilita.

## 2. Criterios

- Dado un encuestador nuevo, cuando el administrador lo da de alta, entonces recibe una clave provisoria que cambia en su primer ingreso.
- Dado un encuestador, cuando el administrador le resetea la contraseña, entonces queda una clave provisoria que cambia en su próximo ingreso con señal.
- Dado un encuestador, cuando el administrador lo da de baja o lo inhabilita, entonces su sesión en el teléfono se corta.

- (v2, LAZ-0018, LAZ-0020, LAZ-0022) El reseteo genera un código nuevo; el administrador ve y revoca equipos (D18); la plantilla de encuestadores (D2).

## 3. Trazas

- Sube de: REQ-EPI-Administracion.
- Fuente: intake §3, §4 («Administración de usuarios»; supuestos de la administración por la API del emisor y de la baja, intake §4); el reset con clave provisoria es supuesto de la siembra, que extiende la clave provisoria del alta (DT §2.7).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0018, LAZ-0020, LAZ-0022 (devolución 0004) | El reseteo genera un código nuevo. Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
