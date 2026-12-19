---
id: LAZ-0001
fecha: 2026-12-19
origen: maqueta
clase: requerimiento
estado: descartado
alcance: corpus
ids:
deuda:
normalizado:
parcela:
---
# LAZ-0001 · Pantalla de ingreso al panel

## Índice

1. [Duda o hallazgo](#1-duda-o-hallazgo)
2. [Clasificación](#2-clasificación)
3. [Propagación](#3-propagación)
4. [Decisión](#4-decisión)

## 1. Duda o hallazgo

Juicio de experiencia de usuario de la maqueta, vueltas 01 a 03 (hallazgo H03), 2026-12-19: el contrato de la maqueta no tiene pantalla para el ingreso al panel de control con cuenta propia que fija ADR-0005. La pasada de usuario a ciegas no pudo empezar ninguna historia del panel desde un ingreso. Propuesta: VIEW-09 «Ingreso al panel», en `maqueta/panel-ingreso.html`, con los estados `vacio`, `cargando`, `error` y `datos`.

## 2. Clasificación

Requerimiento: suma pantallas que la sección 2 del contrato de la maqueta (`REQ-CON-Maqueta`) no tiene. No se toca la maqueta hasta que este registro quede especificado; mientras tanto, la página de entrada de la maqueta dice que esas pantallas todavía no están.

## 3. Propagación

| Documento | Antes | Después |
|---|---|---|
| `REQ-CON-Maqueta` §2 | Sin VIEW-09 | VIEW-09 «Ingreso al panel» con sus cuatro estados en la tabla VIEW·estado |

## 4. Decisión

Descartado de esta maqueta (K3, cambia el alcance).

decide: mesa 01 2026-12-19 descartado — firma de mesa por delegación (`CDD/Testimonios/13-Respuestas.md`, P1)

- **Motivo:** no es de los casos 2 y 4 que valida esta maqueta, y el panel tiene su propia maqueta.
- **Destino:** la maqueta del panel, que retoma el hallazgo tal como está en §1.
