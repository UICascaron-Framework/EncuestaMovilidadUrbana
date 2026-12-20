---
id: REQ-ENT-Encuestador
version: 3
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-ENT-Encuestador

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Un encuestador es una cuenta del servidor (ingreso por la API, intake 1.4 §4), con estado activo, inhabilitado o dado de baja. Versión 2: hasta el intake 1.3 era una cuenta del emisor Keycloak.

## 2. Criterios

- Dado un encuestador inhabilitado o dado de baja, cuando su teléfono intenta enviar, entonces el emisor no le da sesión.

- (v3, LAZ-0022) El encuestador es de la plantilla; la vigencia está en la asignación (D2).

## 3. Trazas

- Sube de: REQ-HIS-Encuestadores.
- Fuente: intake §4 («Administración de usuarios»), §8.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v3 | LAZ-0022 (devolución 0004) | El encuestador es de la plantilla. Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
