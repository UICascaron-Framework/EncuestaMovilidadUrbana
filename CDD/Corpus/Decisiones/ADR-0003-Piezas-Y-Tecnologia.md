---
id: ADR-0003
version: 3
gobierno: humano             # material: humano; aditiva y reversible: parcela
estado: aceptado
rutas: []
---
# ADR-0003 · Piezas y tecnología

## Índice

1. [Contexto](#1-contexto)
2. [Opciones](#2-opciones)
3. [Decisión](#3-decisión)
4. [Consecuencias](#4-consecuencias)

## 1. Contexto

El intake firmado fija las piezas y la tecnología (intake §4, §8). Este ADR las asienta en el corpus para que las parcelas las citen. No decide nada nuevo.

## 2. Opciones

Las opciones se pesaron en la Fase Previa: el integrador las compara pieza por pieza (INT §4), y el dictamen de la mesa trae las del emisor de cuentas, el cifrado local y el despliegue. Las que el PO eligió están en el intake.

## 3. Decisión

K3 del PO, con la firma del intake 1.2 del 2026-12-09.

| Pieza | Elección | Fuente |
|---|---|---|
| App de encuestas | UICascaron, consumido como paquete con versión fija; nunca un `ProjectReference` fuera del repo | intake §8; plan de creación de UICascaron §6.1 |
| Panel de control | .NET 10 con Blazor, con cuenta | intake §8 |
| Panel público | .NET 10 con Blazor, estático y sin sesión | intake §8 |
| Servidor y base | .NET 10 con SQLite | intake §8 |
| Ingreso y desbloqueo | Alta sin clave provisoria (D18, K3 del dueño del producto, ronda 14): «Código de alta de un solo uso, con QR y en texto, y vencimiento configurable; o la cuenta del teléfono; el administrador habilita una o las dos; el reseteo genera un código nuevo; se ven y revocan equipos». Ingreso contra la API del servidor (pieza B de la ADR-0002 de UICascaron), con renovación de 180 días sin uso como criterio de la demo; desbloqueo obligatorio con la seguridad del teléfono (pieza A); OIDC con un emisor externo, sólo teórico. Versión 2: antes decía Keycloak, que salió por la ronda 11. Versión 3: antes decía usuario y clave; la D18 saca la clave provisoria | intake §4, §4.1 (D18), §8 |
| Despliegue | Docker, en un host sin KVM, detrás de un túnel, con una sola dirección con rutas | intake §4, §8 |
| Cifrado local | La criptografía de .NET, con la clave en el Keystore, sólo para los datos personales | intake §8 |
| Costo | Sin gasto mensual nuevo; túneles existentes | intake §8 |

Antes de construir se verifican el algoritmo de cifrado en el emulador y el certificado y el ruteo del túnel (INT §9, R-8). Keycloak ya no se verifica: salió en la versión 2.

## 4. Consecuencias

- REQ-REG-Sesion-Sin-Senal, REQ-REG-Datos-Personales y REQ-REG-Exposicion-Minima dependen de estas elecciones.
- Cambiar una pieza es K3: vuelve al intake (intake §12).
