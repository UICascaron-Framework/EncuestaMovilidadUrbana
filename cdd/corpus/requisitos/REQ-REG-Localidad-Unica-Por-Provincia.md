---
id: REQ-REG-Localidad-Unica-Por-Provincia
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Localidad-Unica-Por-Provincia

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

El nombre de una localidad es único dentro de su provincia, sin distinguir mayúsculas; dos provincias pueden tener localidades con el mismo nombre.

## 2. Criterios

- Dada «San Martín» en Mendoza, cuando se carga «san martín» en Mendoza, entonces se rechaza.
- Dada «San Martín» en Mendoza, cuando se carga «San Martín» en Buenos Aires, entonces se acepta.

## 3. Trazas

- Sube de: REQ-HIS-Localidades.
- Fuente: planteo D-1; INT §5 («Localidad»); ADR-0002.
- Material de partida, en UICascaron @ antes-del-corte (648ef6c) (ADR-0001): `Demo/src/UICascaron.Core/Domain/Rules/LocalidadRules.cs:28-32`; `Demo/src/UICascaron.Core/Application/Localidades/LocalidadService.cs:18-23`.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
