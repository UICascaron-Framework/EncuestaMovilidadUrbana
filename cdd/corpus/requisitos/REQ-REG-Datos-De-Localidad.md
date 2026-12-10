---
id: REQ-REG-Datos-De-Localidad
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Datos-De-Localidad

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

El nombre de una localidad tiene de 3 a 60 caracteres, el código postal 4 dígitos y los habitantes son un entero de 1 en adelante.

## 2. Criterios

- Dado un código postal de 3 o 5 dígitos, cuando se guarda la localidad, entonces se rechaza.
- Dado un nombre de 2 o de 61 caracteres, cuando se guarda la localidad, entonces se rechaza.

## 3. Trazas

- Sube de: REQ-ENT-Localidad.
- Fuente: INT §5 («Localidad», ejemplo base).
- Material de partida, en UICascaron @ antes-del-corte (648ef6c) (ADR-0001): `Demo/src/UICascaron.Core/Domain/Rules/LocalidadRules.cs:11-27`; `Demo/src/UICascaron.Core/Application/Localidades/LocalidadPolicy.cs:13-25`.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
