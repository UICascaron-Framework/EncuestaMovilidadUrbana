---
id: REQ-REG-Fuera-De-Regla
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-REG-Fuera-De-Regla

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

El servidor nunca tira ni rechaza algo por llegar tarde. Lo que llega fuera de regla se clasifica en siete casos: ilegible o de otra identidad, no se guarda; repetida por clave, cuenta una vez; versión nunca publicada o valores fuera de regla, «observada» con 422; fuera de período, se guarda con la marca, se ve en el seguimiento y no entra en ningún corte (reemplaza al caso «versión retirada» del dictamen, intake §6); tardía dentro del período, entra en el corte siguiente; persona posiblemente repetida, cuenta una vez; el resto, aceptada.

## 2. Criterios

- Dada una respuesta de una versión nunca publicada, cuando llega, entonces queda «observada» y el servidor responde 422.
- Dada una respuesta que llega con el período cerrado, cuando llega, entonces se guarda con la marca «fuera de período» y no cuenta.
- Dada una respuesta tardía dentro del período, cuando llega después de publicado un corte, entonces entra en el corte siguiente.

## 3. Trazas

- Sube de: REQ-HIS-Envio-Automatico.
- Fuente: intake §4 («Respuesta fuera de regla», «Período activo»), §6 («Retiro de versiones»); INT §5; DT §2.5.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
