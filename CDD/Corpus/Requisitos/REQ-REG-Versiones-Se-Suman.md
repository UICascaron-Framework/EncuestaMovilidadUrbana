---
id: REQ-REG-Versiones-Se-Suman
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Versiones-Se-Suman

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

Las respuestas de las distintas versiones se suman, y cada cifra dice su base. La pregunta se identifica por su id: una pregunta que cambia de sentido lleva un id nuevo y no se suma con la vieja. Propuesta de la mesa del Arranque, que ninguna fuente fija: un corte suma por id de pregunta también entre ediciones, porque la edición nueva se copia de la anterior (DT §2.3.2).

## 2. Criterios

- Dada una opción que existe sólo en la v2, cuando se publica, entonces su reparto se calcula sólo con las respuestas de la v2 y dice su base; las de la v1 no cuentan como que no la eligieron.
- Dada esa opción con 4 respuestas de la v2, cuando se publica, entonces se lee «menos de 5 respuestas» aunque el total pase de N (DT §2.1.5).
- Dada una pregunta con id nuevo que reemplaza a otra por cambio de sentido, cuando se publica, entonces no se suma con la vieja.

## 3. Trazas

- Sube de: REQ-HIS-Publicar-Corte.
- Fuente: planteo D-17, en el intake 1.2 §4; C03:18-19; DT §2.1, §2.3.2; DEC-005.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
