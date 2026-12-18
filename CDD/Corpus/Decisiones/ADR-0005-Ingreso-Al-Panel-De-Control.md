---
id: ADR-0005
version: 3
gobierno: humano             # material: humano; aditiva y reversible: parcela
estado: propuesto            # K2: lo aprueba el PO en lote en la primera Review
rutas: []
---
# ADR-0005 · Cómo ingresa el panel de control

## Índice

1. [Contexto](#1-contexto)
2. [Opciones](#2-opciones)
3. [Decisión](#3-decisión)
4. [Consecuencias](#4-consecuencias)

## 1. Contexto

El panel de control tiene ingreso por cuenta (intake §3). La mesa de la Fase Previa dejó para el Arranque cómo ingresa: el dictamen decide cómo se administran los encuestadores, por la API de administración del emisor y por la red interna (DT §2.8; INT §8, D-21), pero no cómo entra la coordinación al panel. El plan pide, para el panel mínimo, «ingreso y primera cuenta» (§6.8). Rige `Panel-Estructura` (ADR-0004): administrador único sobre una tabla de cuentas y primer arranque con alta atómica.

## 2. Opciones

1. **Una tabla de cuentas propia del panel** (reversible: el panel puede pasar después al emisor). Cumple `Panel-Estructura`. Los encuestadores se siguen administrando por la API de administración del emisor, por la red interna, como fijó la mesa.
2. **El panel ingresa con Keycloak,** igual que la app. Una sola fuente de cuentas, pero contradice `Panel-Estructura` §1, y por eso lleva su ficha `Knowledge-Excepcion-A-Un-Conocimiento` (orquestador 01, paso 8). *(2026-12-18: esta opción ya no existe; el intake 1.4 saca Keycloak también de la app, ronda 11.)*

## 3. Decisión

Opción 1, propuesta por el conductor del Arranque (K2: dependencia y contrato). La pidió la mesa del Arranque el 2026-12-10, al revisar la siembra. Cumple el conocimiento que rige sin excepción y es lo que pide el plan. La aprueba el PO en lote, en la primera Review.

**Observación del PO para la primera Review** (2026-12-10). El panel tiene su URL y un ingreso propio y sencillo, con usuario y contraseña, parecido al de un panel de gestión anterior. No usa Keycloak. Coincide con la opción 1.

## 4. Consecuencias

- REQ-HIS-Encuestadores: el administrador del panel opera sobre las cuentas del emisor por su API, desde el servidor y por la red interna. Las cuentas del panel no son de encuestadores.
- REQ-REG-Exposicion-Minima: la consola del emisor sigue sin publicarse.
- La parcela del ingreso al panel trae el primer arranque con alta atómica y el cambio de contraseña (plan §6.8).
