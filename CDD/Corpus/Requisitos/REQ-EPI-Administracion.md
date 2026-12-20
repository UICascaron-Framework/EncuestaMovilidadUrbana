---
id: REQ-EPI-Administracion
version: 2
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-EPI-Administracion

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

La coordinación administra las localidades y los encuestadores, y valida y ve las ediciones del cuestionario desde el panel de control. Lanzar una edición es del equipo de UICascaron, fuera del panel (REQ-HIS-Lanzar-Edicion).

## 2. Criterios

- Dado un administrador con cuenta, cuando entra al panel de control, entonces puede dar de alta, cambiar y dar de baja localidades, administrar encuestadores y validar y ver ediciones.

- (v2, LAZ-0022) Dos roles: el administrador es el único que entra al panel; sale «coordinación» (D3).

## 3. Trazas

- Sube de: VIS §4.
- Fuente: intake §3, §4 («Administración de usuarios», «Cuestionario»).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0022 (devolución 0004) | Dos roles: el administrador es el único que entra al panel. Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
