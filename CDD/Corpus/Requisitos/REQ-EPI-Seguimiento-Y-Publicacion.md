---
id: REQ-EPI-Seguimiento-Y-Publicacion
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-EPI-Seguimiento-Y-Publicacion

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

La coordinación sigue lo que llega y publica por cortes; la ciudadanía consulta el último corte sin cuenta. Nadie es reconocible en lo publicado.

## 2. Criterios

- Dadas las pruebas de frontera N-1 y N del total, de la localidad, de la opción por versión y del corte nuevo, cuando se publica, entonces ninguna cifra sale con menos de N (CE-4).
- Dado un envío que llega con el período cerrado, cuando se calcula un corte, entonces queda guardado y visible para auditoría, fuera de todo corte (CE-7).

## 3. Trazas

- Sube de: VIS §4.
- Fuente: intake §3, §4 («Publicar es cortar», «Período activo»), §9 (CE-4, CE-7).
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
