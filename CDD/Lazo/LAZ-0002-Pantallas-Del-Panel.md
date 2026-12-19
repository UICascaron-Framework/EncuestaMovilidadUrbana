---
id: LAZ-0002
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
# LAZ-0002 · Pantallas para cuatro historias del panel

## Índice

1. [Duda o hallazgo](#1-duda-o-hallazgo)
2. [Clasificación](#2-clasificación)
3. [Propagación](#3-propagación)
4. [Decisión](#4-decisión)

## 1. Duda o hallazgo

Pasada de usuario a ciegas 01 sobre la maqueta (evidencia E3), 2026-12-19, gravedad «bloquea»: «No aparece ninguna pantalla para Localidades, Publicar-Corte, Consultar-Resultados ni Validar-Y-Ver». Las historias `REQ-HIS-Localidades`, `REQ-HIS-Publicar-Corte`, `REQ-HIS-Consultar-Resultados` y `REQ-HIS-Validar-Y-Ver` no tienen fila en la sección 2 del contrato de la maqueta. Propuesta: una vista por historia, con los cuatro estados de piso (`vacio`, `cargando`, `datos`, `error`), o la decisión explícita de dejarlas fuera de la maqueta con su motivo.

## 2. Clasificación

Requerimiento: suma pantallas que la sección 2 del contrato de la maqueta (`REQ-CON-Maqueta`) no tiene. No se toca la maqueta hasta que este registro quede especificado; mientras tanto, la página de entrada de la maqueta dice que esas pantallas todavía no están.

## 3. Propagación

| Documento | Antes | Después |
|---|---|---|
| `REQ-CON-Maqueta` §2 | Sin vistas para esas cuatro historias | Una vista por historia, o su exclusión con motivo |

## 4. Decisión

Descartado de esta maqueta (K3, cambia el alcance).

decide: mesa 01 2026-12-19 descartado — firma de mesa por delegación (`CDD/Testimonios/13-Respuestas.md`, P1)

- **Motivo:** no es de los casos 2 y 4 que valida esta maqueta, y el panel tiene su propia maqueta.
- **Destino:** la maqueta del panel, que retoma el hallazgo tal como está en §1.
