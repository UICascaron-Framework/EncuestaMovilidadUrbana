---
id: REQ-HIS-Publicar-Corte
version: 1
epica: REQ-EPI-Seguimiento-Y-Publicacion
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-HIS-Publicar-Corte

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

La coordinación publica un corte cuando decide y puede retirarlo.

## 2. Criterios

- Dado un corte publicado, cuando siguen llegando respuestas, entonces lo publicado no cambia hasta el corte siguiente.
- Dado un corte publicado, cuando la coordinación lo retira, entonces el panel público deja de mostrarlo.

## 3. Trazas

- Sube de: REQ-EPI-Seguimiento-Y-Publicacion.
- Fuente: intake §4 («Publicar es cortar»); planteo D-15.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
