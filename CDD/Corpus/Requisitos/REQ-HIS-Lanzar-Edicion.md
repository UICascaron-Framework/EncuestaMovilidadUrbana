---
id: REQ-HIS-Lanzar-Edicion
version: 1
epica: REQ-EPI-Actualizacion-Sin-Reinstalar
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-HIS-Lanzar-Edicion

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

El equipo de UICascaron firma y publica la edición fuera del panel, y define su período activo al lanzarla. Se toma una sola edición por vez, y las viejas quedan sólo para enviar.

## 2. Criterios

- Dada una edición lanzada, cuando llega otra, entonces la app toma sólo la nueva y la vieja sigue aceptando envíos.
- Dada una edición, cuando el equipo la lanza, entonces define su período activo.
- Dado el panel de control, cuando la coordinación valida una edición, entonces no puede firmarla ni lanzarla: la clave de firma no está en el servidor.

## 3. Trazas

- Sube de: REQ-EPI-Actualizacion-Sin-Reinstalar.
- Fuente: intake §3 (el equipo arma las ediciones), §4 («Cuestionario», «Período activo»); DT §2.3.1, §2.3.3.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
