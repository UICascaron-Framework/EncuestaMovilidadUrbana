---
id: REQ-EPI-En-Internet
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-EPI-En-Internet

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Las piezas web funcionan en internet, detrás de un túnel, con lo mínimo expuesto y datos simulados con aviso visible.

## 2. Criterios

- Dada la PoC desplegada, cuando se la prueba desde afuera con un teléfono real en datos móviles, entonces el certificado es válido, `/api/salud` responde 200, `/cuentas/admin` responde 404 y el sexto intento de ingreso queda bloqueado (CE-6).

## 3. Trazas

- Sube de: VIS §4.
- Fuente: intake §4 («Dónde corre»), §6, §8, §9 (CE-6).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
