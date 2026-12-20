---
id: REQ-REG-Sesion-Sin-Senal
version: 2
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Sesion-Sin-Senal

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Sólo el ingreso pide señal. La sesión dura 180 días sin uso, como criterio de la demo; al vencer, se reingresa al volver, sin borrar lo guardado y sin frenar la toma. El desbloqueo con huella o PIN es obligatorio.

## 2. Criterios

- Dada una sesión vencida sin señal, cuando el encuestador toma encuestas, entonces la app las guarda y las envía después del reingreso.
- Dado un teléfono sin desbloqueo configurado, cuando el encuestador quiere encuestar, entonces la app se lo exige primero.

- (v2, LAZ-0019, LAZ-0020) Al desbloquear vuelve a donde estaba (D17); no hay clave provisoria (D18).

## 3. Trazas

- Sube de: REQ-HIS-Primer-Ingreso.
- Fuente: intake §4 («Señal y acceso»), §8 («Ingreso y desbloqueo»; hasta la 1.3, «Emisor de cuentas»); INT §5 («Ingreso y señal»).
- Material de partida: el ingreso `Api` y el desbloqueo `Sistema` de UICascaron 0.3.0 (ADR-0002, piezas B y A). Hasta el intake 1.3 era el realm de Keycloak de la demo @ antes-del-corte (648ef6c), que salió por la ronda 11.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
| v2 | LAZ-0019, LAZ-0020 (devolución 0004) | Al desbloquear vuelve a donde estaba (D17). Fuente: devolución 0004 del PO (UICascaron.Documentacion, Mis-Devoluciones/0004-Informe-Respuesta-Encuesta-Planteo-Idea) y los mandatos PROMPTs/00-Fase-Previa/01-Relevamiento/OUTPUTs/mandato-historia-encuesta-2026-12-19.md y mandato-preguntas-maqueta-2026-12-20.md del mismo repositorio. |
