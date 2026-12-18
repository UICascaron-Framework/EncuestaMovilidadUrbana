---
id: REQ-REG-Exposicion-Minima
version: 2
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Exposicion-Minima

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

En internet se expone lo mínimo: una sola dirección con rutas, ninguna consola de administración publicada (versión 2: hasta el intake 1.3 era la del emisor Keycloak), bloqueo por intentos y datos simulados con aviso visible.

## 2. Criterios

- Dado un pedido a `/cuentas/admin` desde internet, cuando llega, entonces responde 404.
- Dados cinco ingresos fallidos, cuando llega el sexto, entonces queda bloqueado (CE-6).

## 3. Trazas

- Sube de: REQ-EPI-En-Internet.
- Fuente: intake §4 («Dónde corre»), §6, §9 (CE-6); INT §9 (R-9).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
