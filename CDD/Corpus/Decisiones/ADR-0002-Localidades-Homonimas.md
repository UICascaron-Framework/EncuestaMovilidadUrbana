---
id: ADR-0002
version: 2
gobierno: humano             # material: humano; aditiva y reversible: parcela
estado: propuesto            # K2: lo aprueba el PO en lote en la primera Review
rutas: []
---
# ADR-0002 · Localidades homónimas: la localidad se identifica con su provincia

## Índice

1. [Contexto](#1-contexto)
2. [Opciones](#2-opciones)
3. [Decisión](#3-decisión)
4. [Consecuencias](#4-consecuencias)

## 1. Contexto

En la Argentina hay localidades con el mismo nombre en provincias distintas. El intake fija que hay que distinguirlas, y deja el esquema para la siembra como ADR (intake §13, TS-13). La idea pide que la respuesta guarde la localidad (F1:70), y el integrador propone que guarde el nombre y la provincia (INT §8, D-16).

En la demo, la unicidad ya comparaba nombre y provincia (`LocalidadRules.cs:28-32`, en `antes-del-corte`), pero la respuesta guardaba sólo el nombre (`RespuestaDeEncuesta.cs:23`). La provincia se perdía en la pantalla: la opción mostraba «nombre (provincia)» y su valor era sólo el nombre (`Encuesta.razor:139`).

## 2. Opciones

1. **La respuesta guarda el nombre y la provincia de la localidad,** tal como estaban al tomarla (reversible: se puede sumar un identificador después).
2. **La respuesta guarda un identificador de la localidad** que asigna el servidor. Distingue igual, pero una baja o un cambio posterior de la localidad afecta a la respuesta, contra la idea de guardar la localidad de la toma (F1:70).
3. **La respuesta guarda sólo el nombre,** como la demo. La descarta el intake (planteo D-8, TS-13): figura sólo como lo que hacía la demo.

## 3. Decisión

Opción 1, propuesta por el conductor del Arranque (K2: esquema). La juzgó la mesa del Arranque el 2026-12-10, con revisor, mesa y refutador: la acepta con el esquema de abajo, ya aplicado. La aprueba el PO en lote, en la primera Review.

**Esquema.** El valor de `localidad` en los valores de la respuesta lleva el nombre y la provincia en un solo valor de la opción, sin tocar el contrato del cascarón ni el esquema de definiciones. El servidor los guarda en dos columnas. El formato exacto del valor lo fija la parcela que lo implementa, con una prueba que lo lea de vuelta.

**Observación del PO para la primera Review** (2026-12-10). Las localidades se distinguen normalmente por su código postal: cada una tiene el suyo. Por ejemplo, Paraná, Entre Ríos, tiene el 3100, y Huanguelén, Buenos Aires, el 7545 ([Wikipedia](https://en.wikipedia.org/wiki/Huanguel%C3%A9n), [codigo-postal.co](https://codigo-postal.co/en-us/argentina/buenos-aires/huanguelen/)). Antes de la Review, la mesa verifica si el código postal alcanza solo o si la localidad se identifica con el nombre, la provincia y el código postal, porque localidades chicas pueden compartir el mismo código de cuatro dígitos. Sumar el código postal cambia el esquema de arriba: si la mesa lo propone, este ADR sube de versión con el resultado y va así al lote.

## 4. Consecuencias

- REQ-ENT-Respuesta guarda la localidad con su provincia, y cambia `Encuesta.razor:139`.
- REQ-REG-Localidad-Unica-Por-Provincia sigue siendo la regla de unicidad.
- La baja de una localidad es lógica, y el recontrol (REQ-REG-Recontrol-En-Servidor) acepta un par que existía al tomar la respuesta.
- Cambiar el nombre o la provincia de una localidad con respuestas no reagrupa las anteriores: el seguimiento y los cortes las muestran aparte. Es un límite declarado; el paso reversible es sumar el identificador que la app ya recibe (`Localidad.cs:10`).
- Prueba: dadas dos localidades «San Martín» en dos provincias del catálogo, con respuestas, el seguimiento y el corte muestran dos filas.
