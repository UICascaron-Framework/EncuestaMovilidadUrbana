---
id: REQ-CON-Definicion-Del-Cuestionario
version: 1
gobierno: parcela
tipo: referencia
rutas: []
---
# REQ-CON-Definicion-Del-Cuestionario

## Índice

1. [Enunciado](#1-enunciado)
2. [Criterios](#2-criterios)
3. [Trazas](#3-trazas)
4. [Historial](#4-historial)

## 1. Enunciado

El cuestionario es una definición JSON firmada, con identificador de edición, versión, rango de contenido compatible y pasos con preguntas y reglas; la valida el mismo validador en la app, en el servidor y en el panel.

## 2. Criterios

- Dada una definición, cuando no cumple el esquema o su firma no verifica, entonces la app, el servidor y el panel la rechazan igual.

## 3. Trazas

- Sube de: REQ-HIS-Actualizar-Cuestionario.
- Fuente: intake §4 («Cuestionario»), §10 (validador como librería).
- Material de partida, en UICascaron @ antes-del-corte (648ef6c) (ADR-0001): `Demo/definiciones/encuesta-movilidad/esquema.json:1-108`; `Demo/definiciones/encuesta-movilidad/v1.json:1-167`; `Demo/definiciones/encuesta-movilidad/v2.json:1-178`; `Demo/semilla/definiciones/encuesta-movilidad/v1.json:1-167`.
- Implementado en: sin código todavía; entra por parcela.

## 4. Historial

| Versión | Parcela | Cambio |
|---|---|---|
| v1 | siembra | Alta |
