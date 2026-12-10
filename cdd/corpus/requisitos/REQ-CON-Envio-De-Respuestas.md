---
id: REQ-CON-Envio-De-Respuestas
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-CON-Envio-De-Respuestas

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

La app envía cada respuesta con una clave idempotente; el servidor confirma lo que guardó y responde 422 a lo observado.

## 2. Criterios

- Dada la misma clave enviada dos veces, cuando llega, entonces el servidor confirma las dos y guarda una.

## 3. Trazas

- Sube de: REQ-HIS-Envio-Automatico.
- Fuente: intake §4 («Respuesta fuera de regla»), §5; INT §9 (R-2).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
