---
id: REQ-REG-Recontrol-En-Servidor
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Recontrol-En-Servidor

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

El servidor vuelve a controlar cada respuesta con las reglas de su versión.

## 2. Criterios

- Dada una respuesta con un valor fuera de las reglas de su versión, cuando llega al servidor, entonces queda «observada» (REQ-REG-Fuera-De-Regla).

## 3. Trazas

- Sube de: REQ-HIS-Envio-Automatico.
- Fuente: planteo D-12; INT §9 (R-1).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
