---
id: REQ-HIS-Localidades
version: 1
epica: REQ-EPI-Administracion
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-HIS-Localidades

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

La coordinación da de alta, cambia y da de baja las localidades, que la app baja en el ingreso.

## 2. Criterios

- Dada una localidad nueva válida, cuando la coordinación la guarda, entonces queda disponible para el próximo ingreso de cada encuestador.
- Dada una localidad con nombre repetido en la misma provincia, cuando la coordinación la guarda, entonces el panel la rechaza y dice por qué.

## 3. Trazas

- Sube de: REQ-EPI-Administracion.
- Fuente: intake §3; planteo D-1, D-3.
- Material de partida, en UICascaron @ antes-del-corte (648ef6c) (ADR-0001): `Demo/src/UICascaron.Content/Pages/Localidades.razor:1-220`; `Demo/src/UICascaron.Core/Application/Localidades/LocalidadService.cs:8-96`; `Demo/src/UICascaron.Content/Bridge/LocalidadBridgeRepository.cs:1-94`.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
