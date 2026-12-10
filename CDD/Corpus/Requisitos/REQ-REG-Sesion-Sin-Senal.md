---
id: REQ-REG-Sesion-Sin-Senal
version: 1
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

## 3. Trazas

- Sube de: REQ-HIS-Primer-Ingreso.
- Fuente: intake §4 («Señal y acceso»), §8 («Emisor de cuentas»); INT §5 («Ingreso y señal»).
- Material de partida, en UICascaron @ antes-del-corte (648ef6c) (ADR-0001): `Demo/infra/keycloak/realm-fc-demo.json:11` (la demo vence a los 30 minutos sin uso; acá son 180 días).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
