---
id: REQ-REG-Baja-Corta-Sesion
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Baja-Corta-Sesion

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Dar de baja o inhabilitar a un encuestador corta la sesión de su teléfono; lo que ese teléfono no envió no llega.

## 2. Criterios

- Dado un encuestador inhabilitado con encuestas sin enviar, cuando su teléfono intenta enviar, entonces el servidor no las recibe.

## 3. Trazas

- Sube de: REQ-HIS-Encuestadores.
- Fuente: intake §4 («Administración de usuarios»; supuesto de la baja), §6 («Riesgo aceptado»).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
