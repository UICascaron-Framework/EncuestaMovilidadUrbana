---
id: REQ-CAT-Provincias
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-CAT-Provincias

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Las provincias del catálogo, para la localidad: las siete de la demo (Buenos Aires, Chaco, Córdoba, Corrientes, Entre Ríos, Mendoza y Santa Fe), por simplicidad (DEC-006).

## 2. Criterios

- Dada una localidad, cuando se guarda con una provincia fuera del catálogo, entonces se rechaza.

## 3. Trazas

- Sube de: REQ-ENT-Localidad.
- Fuente: INT §5 («Localidad»); DEC-006.
- Material de partida, en UICascaron @ antes-del-corte (648ef6c) (ADR-0001): `Demo/src/UICascaron.Core/Domain/Catalogos.cs:6-16`.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
