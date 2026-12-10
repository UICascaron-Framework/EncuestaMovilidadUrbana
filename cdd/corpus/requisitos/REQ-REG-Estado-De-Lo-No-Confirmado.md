---
id: REQ-REG-Estado-De-Lo-No-Confirmado
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Estado-De-Lo-No-Confirmado

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

En la app, una respuesta que el servidor no acepta no se reintenta sola: 400 y 403 la dejan «con error», visible en Diagnóstico; 422 la deja «rechazada», con su motivo. Las dos salen de «Por enviar».

## 2. Criterios

- Dada una respuesta que recibe 422, cuando la app procesa la contestación, entonces la muestra rechazada con su motivo y no la reintenta.
- Dada una respuesta que recibe 400 o 403, cuando la app procesa la contestación, entonces queda con error, se ve en Diagnóstico y no se reintenta sola.

## 3. Trazas

- Sube de: REQ-HIS-Envio-Automatico.
- Fuente: DT §2.5, casos 1 y 3; los estados del outbox de UICascaron.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
