---
id: REQ-ENT-Encuestador
version: 1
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

Un encuestador es una cuenta del emisor de cuentas, con estado activo, inhabilitado o dado de baja.

## 2. Criterios

- Dado un encuestador inhabilitado o dado de baja, cuando su teléfono intenta enviar, entonces el emisor no le da sesión.

## 3. Trazas

- Sube de: REQ-HIS-Encuestadores.
- Fuente: intake §4 («Administración de usuarios»), §8.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
