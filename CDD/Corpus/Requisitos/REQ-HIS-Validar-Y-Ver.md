---
id: REQ-HIS-Validar-Y-Ver
version: 1
epica: REQ-EPI-Administracion
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-HIS-Validar-Y-Ver

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

La coordinación valida una edición del cuestionario y ve cómo la dibuja la app antes de lanzarla. El editor visual queda para una versión siguiente.

## 2. Criterios

- Dada una definición con un error de esquema o de reglas, cuando la coordinación la valida, entonces el panel dice qué falla y no deja descargarla lista para firmar.
- Dada una definición válida, cuando la coordinación pide verla, entonces el panel muestra las pantallas como las va a dibujar la app.

## 3. Trazas

- Sube de: REQ-EPI-Administracion.
- Fuente: intake §4 («Cuestionario»).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
