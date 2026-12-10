---
id: REQ-REG-Enviada-Es-Confirmada
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Enviada-Es-Confirmada

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Una respuesta está «enviada» cuando el servidor la acepta, o cuando contesta como la primera vez a la misma clave de idempotencia. Un duplicado es la misma clave, no la misma persona (eso es REQ-REG-Repetidos-Por-Huella), y cuenta una vez.

## 2. Criterios

- Dadas dos respuestas distintas con los mismos valores y claves distintas, cuando llegan, entonces cuentan dos.
- Dada una respuesta reenviada con la misma clave, cuando se calcula el seguimiento o un corte, entonces cuenta una.
- Dada una respuesta sin confirmación (corte de red, error 5xx o tiempo agotado), cuando pasa, entonces sigue en «Por enviar».
- Dada una respuesta observada (422), ilegible o de otra identidad (400 o 403), cuando el servidor contesta, entonces sale de «Por enviar» con el estado de REQ-REG-Estado-De-Lo-No-Confirmado.

## 3. Trazas

- Sube de: REQ-HIS-Envio-Automatico.
- Fuente: planteo D-9, en el intake 1.2 §4; intake §5, §9 (CE-1); DT §2.5; DEC-004.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
